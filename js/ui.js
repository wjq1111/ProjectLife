// ==========================================
// UI Manager
// ==========================================

const UI = {
  // Switch active screen
  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
  },

  // Update top bar
  updateTopBar() {
    document.getElementById('age-text').textContent = `${GameState.age}岁`;
    document.getElementById('phase-text').textContent = Utils.getPhaseName(GameState.age);
    document.getElementById('energy-text').textContent = `${GameState.energy}/${GameState.maxEnergy}`;
    document.getElementById('turn-text').textContent = `第 ${GameState.turn}/${GameState.maxAge} 年`;

    const fill = document.getElementById('energy-fill');
    fill.style.width = `${(GameState.energy / GameState.maxEnergy) * 100}%`;

    // Change background based on age
    document.body.style.background = Utils.getPhaseBackground(GameState.age);
  },

  // Render all cards on the board
  renderBoard() {
    this.renderZone('permanent-cards', GameState.permanentCards);
    this.renderZone('holding-cards', GameState.holdingCards);
    this.renderZone('event-cards', GameState.eventCards);
    this.renderStatusBar();
    this.updateIdentityCard();
  },

  // Render cards into a zone
  renderZone(containerId, cards) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    cards.forEach(card => {
      const el = Cards.render(card);
      container.appendChild(el);
      // Setup drag events
      DragDrop.setupCard(el, card);
      // Click to interact
      el.addEventListener('click', () => this.onCardClick(card));
    });
  },

  // Render status bar
  renderStatusBar() {
    const bar = document.getElementById('status-bar');
    bar.innerHTML = '';
    GameState.statusCards.forEach(card => {
      const tag = document.createElement('div');
      tag.className = 'status-tag';
      tag.textContent = `${card.icon} ${card.name}${card.duration ? ` (${card.duration})` : ''}`;
      tag.title = card.description;
      bar.appendChild(tag);
    });
  },

  // Update identity card attributes display
  updateIdentityCard() {
    const identityEl = document.querySelector('.card-identity');
    if (!identityEl) return;
    const attrsDiv = identityEl.querySelector('.card-attrs');
    if (!attrsDiv) return;
    const attrIcons = {
      knowledge: '📚', creativity: '🎨', wealth: '💰',
      health: '❤️', social: '👥', happiness: '😊'
    };
    attrsDiv.innerHTML = '';
    for (const [key, val] of Object.entries(GameState.attributes)) {
      attrsDiv.innerHTML += `<div class="card-attr-item">${attrIcons[key]}${val}</div>`;
    }
  },

  // Handle card click
  onCardClick(card) {
    if (card.type === 'event') {
      this.showEventChoice(card);
    } else if (card.type === 'dream') {
      this.showDreamAction(card);
    } else if (card.type === 'bond') {
      this.showBondInfo(card);
    }
  },

  // Show auto-resolve event confirmation modal
  showAutoResolveConfirm(card, onConfirm) {
    const modal = document.getElementById('choice-modal');

    const displayName = typeof card.name === 'function' ? card.name(GameState) : card.name;
    const displayDesc = typeof card.description === 'function' ? card.description(GameState) : card.description;

    document.getElementById('choice-title').textContent = `${card.icon} ${displayName}`;
    document.getElementById('choice-description').textContent = displayDesc;

    const btnContainer = document.getElementById('choice-buttons');
    btnContainer.innerHTML = '';

    // 显示自动执行的选项
    const choice = card.choices[0];
    const choiceText = choice ? choice.text : '确定';
    const effectsHtml = choice && choice.effects ? Utils.formatEffects(choice.effects) : '';

    btnContainer.innerHTML = `
      <div style="text-align:center; padding: 10px;">
        <div style="color:#666; margin-bottom:15px;">事件将自动结算</div>
        <div style="margin-bottom:15px;">${effectsHtml || '无属性变化'}</div>
      </div>
    `;

    // 确认按钮
    const confirmBtn = document.createElement('button');
    confirmBtn.className = 'choice-btn';
    confirmBtn.innerHTML = `<div class="choice-text">确定</div>`;
    confirmBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      if (onConfirm) onConfirm();
    });
    btnContainer.appendChild(confirmBtn);

    // 取消按钮
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'choice-btn';
    cancelBtn.innerHTML = '<div class="choice-text">取消</div>';
    cancelBtn.style.borderColor = '#e74c3c';
    cancelBtn.addEventListener('click', () => {
      this.discardEvent(card);
      modal.classList.add('hidden');
    });
    btnContainer.appendChild(cancelBtn);

    modal.classList.remove('hidden');
  },

  // Show event choice modal
  showEventChoice(card) {
    const modal = document.getElementById('choice-modal');

    // 支持动态文本
    const displayName = typeof card.name === 'function' ? card.name(GameState) : card.name;
    const displayDesc = typeof card.description === 'function' ? card.description(GameState) : card.description;

    document.getElementById('choice-title').textContent = `${card.icon} ${displayName}`;
    document.getElementById('choice-description').textContent = displayDesc;

    const btnContainer = document.getElementById('choice-buttons');
    btnContainer.innerHTML = '';

    // 过滤条件选项 (showIf)
    const visibleChoices = card.choices.filter(choice => {
      if (!choice.showIf) return true;
      return EventDB.checkShowIf(choice.showIf);
    });

    // 确保至少有一个选项
    if (visibleChoices.length === 0) {
      visibleChoices.push({ text: '顺其自然', effects: {}, newCards: [] });
    }

    // 计算当前回合的消耗
    const currentCost = this.getCurrentCost(card);

    visibleChoices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';

      let effectsHtml = '';
      if (choice.effects) {
        effectsHtml = Utils.formatEffects(choice.effects);
      }
      if (choice.riskChance) {
        effectsHtml += ` <span class="choice-effect-risky">⚠️ 风险${Math.round(choice.riskChance * 100)}%</span>`;
      }

      btn.innerHTML = `
        <div class="choice-text">${choice.text}</div>
        <div class="choice-effects">${effectsHtml}</div>
        ${currentCost ? `<div class="choice-effects">消耗 ${this.formatCost(currentCost)}</div>` : ''}
      `;

      btn.addEventListener('click', () => {
        this.executeChoice(card, choice);
        modal.classList.add('hidden');
      });

      // Check if can afford
      if (!this.canAffordCost(currentCost)) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
        btn.title = '资源不足';
      }

      btnContainer.appendChild(btn);
    });

    // Cancel button (所有事件都可以放弃)
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'choice-btn';
    cancelBtn.innerHTML = '<div class="choice-text">放弃这个事件</div>';
    cancelBtn.style.borderColor = '#e74c3c';
    cancelBtn.addEventListener('click', () => {
      this.discardEvent(card);
      modal.classList.add('hidden');
    });
    btnContainer.appendChild(cancelBtn);

    modal.classList.remove('hidden');
  },

  // 获取当前回合的消耗
  getCurrentCost(card) {
    if (!card.cost) return null;
    if (Array.isArray(card.cost)) {
      // 数组模式：按回合执行
      if (card.currentCostRound === undefined) card.currentCostRound = 0;
      const roundIndex = Math.min(card.currentCostRound, card.cost.length - 1);
      const costThisRound = card.cost[roundIndex];
      // 如果 costMaxRound 设置了且当前回合已超过，不再消耗
      if (card.costMaxRound !== undefined && card.costMaxRound !== null) {
        if (card.currentCostRound >= card.costMaxRound) return null;
      }
      return costThisRound;
    }
    // 对象模式：直接消耗
    return card.cost;
  },

  // 判断是否能负担消耗
  canAffordCost(cost) {
    if (!cost) return true;
    for (const [resource, amount] of Object.entries(cost)) {
      if (resource === 'energy') {
        if (GameState.energy < amount) return false;
      }
      // 其他资源暂时忽略，属性可以扣到负数
    }
    return true;
  },

  // 格式化消耗显示
  formatCost(cost) {
    if (!cost) return '';
    const labels = {
      energy: '⚡精力',
      knowledge: '📚知识',
      creativity: '🎨创造力',
      wealth: '💰财富',
      health: '❤️健康',
      social: '👥社交',
      happiness: '😊幸福'
    };
    return Object.entries(cost)
      .map(([k, v]) => `${labels[k] || k}:${v}`)
      .join(', ');
  },

  // Execute a choice
  executeChoice(card, choice) {
    // Spend cost (支持数组模式和对象模式)
    const cost = this.getCurrentCost(card);
    if (cost) {
      for (const [resource, amount] of Object.entries(cost)) {
        if (resource === 'energy') {
          if (!GameState.spendEnergy(amount)) {
            Utils.notify('精力不足！', 'negative');
            return;
          }
        } else {
          GameState.modifyResource(resource, -amount);
        }
      }
      // 如果是数组模式，更新当前回合
      if (Array.isArray(card.cost)) {
        card.currentCostRound = (card.currentCostRound || 0) + 1;
      }
    }

    // Check risk - 运气和阅历影响风险
    let failed = false;
    if (choice.riskChance) {
      let actualRisk = choice.riskChance;
      actualRisk -= GameState.hidden.luck * 0.002;      // 运气降低风险
      actualRisk -= GameState.hidden.experience * 0.001; // 阅历降低风险
      actualRisk = Utils.clamp(actualRisk, 0.05, 0.95);  // 永远有最低/最高风险

      if (Utils.rand() < actualRisk) {
        // Risk triggered
        failed = true;
        if (choice.risk) {
          const riskEffects = {};
          for (const [k, v] of Object.entries(choice.risk)) {
            if (k !== 'desc') riskEffects[k] = v;
          }
          GameState.applyEffects(riskEffects);
          Utils.notify(choice.risk.desc || '事情没有如预期...', 'negative', 3000);
          Utils.screenShake();
          GameState.addDiary(`${GameState.age}岁: ${typeof card.name === 'function' ? card.name(GameState) : card.name} — ${choice.risk.desc}`);
        }
        // Risk set flag (only on failure)
        if (choice.riskSetFlag) {
          GameState.setFlag(choice.riskSetFlag);
        }
      }
    }

    if (!failed) {
      // Success
      if (choice.effects) {
        GameState.applyEffects(choice.effects);
      }
      if (choice.successEffects) {
        GameState.applyEffects(choice.successEffects);
      }

      // Good effects particles
      const cardEl = document.querySelector(`[data-card-id="${card.id}"]`);
      if (cardEl) {
        const rect = cardEl.getBoundingClientRect();
        Utils.spawnParticles(rect.left + rect.width/2, rect.top, ['✨', '💫', '🌟']);
      }

      const displayName = typeof card.name === 'function' ? card.name(GameState) : card.name;
      GameState.addDiary(`${GameState.age}岁: ${displayName} — ${choice.text}`);

      // Success set flag
      if (choice.successSetFlag) {
        GameState.setFlag(choice.successSetFlag);
      }
    }

    // Process special choice properties
    if (!failed) {
      // Add new bond
      if (choice.addBond) {
        const b = choice.addBond;
        Bonds.addBond(b.id, b.name, b.icon, b.intimacy);
      }

      // Add dream
      if (choice.addDream) {
        const d = choice.addDream;
        Dreams.createDream(d.id, d.name, d.icon, d.difficulty);
      }

      // Add resource
      if (choice.addResource) {
        const r = choice.addResource;
        Cards.addResource(r.id, r.name, r.icon, r.value);
      }

      // Success new cards
      if (choice.successNewCards) {
        choice.successNewCards.forEach(cardId => {
          if (cardId === 'resource_award') {
            Cards.addResource('award', '获奖证书', '🏆', '竞赛奖', '努力的回报');
          }
        });
      }
    }

    // Add status (regardless of risk)
    if (choice.addStatus) {
      const s = choice.addStatus;
      Cards.addStatus(s.id, s.name, s.icon, s.desc, s.duration, {
        costPerTurn: s.costPerTurn,
        gainPerTurn: s.gainPerTurn,
        costRounds: s.costRounds,
        costMaxRound: s.costMaxRound
      });
    }

    // Modify bond
    if (choice.modifyBond) {
      Bonds.modifyIntimacy(choice.modifyBond.id, choice.modifyBond.intimacy);
    }

    // Remove bond
    if (choice.removeBond) {
      Bonds.removeBond(choice.removeBond);
    }

    // Set flag
    if (choice.setFlag) {
      GameState.setFlag(choice.setFlag);
    }

    // Set multiple flags
    if (choice.setFlags) {
      choice.setFlags.forEach(f => GameState.setFlag(f));
    }

    // Remove event card
    GameState.eventCards = GameState.eventCards.filter(c => c.id !== card.id);

    this.updateTopBar();
    this.renderBoard();
  },

  // Discard an event
  discardEvent(card) {
    GameState.eventCards = GameState.eventCards.filter(c => c.id !== card.id);
    const el = document.querySelector(`[data-card-id="${card.id}"]`);
    if (el) {
      el.classList.add('card-discarding');
      setTimeout(() => this.renderBoard(), 400);
    } else {
      this.renderBoard();
    }
  },

  // Show dream action dialog
  showDreamAction(card) {
    const modal = document.getElementById('choice-modal');
    document.getElementById('choice-title').textContent = `${card.icon} ${card.name}`;
    document.getElementById('choice-description').textContent =
      `进度: ${Math.round(card.progress)}%\n每投入1点精力可推进约${Math.max(5, 30 - card.difficulty * 0.25).toFixed(0)}%`;

    const btnContainer = document.getElementById('choice-buttons');
    btnContainer.innerHTML = '';

    // Invest 1 EP
    const btn1 = document.createElement('button');
    btn1.className = 'choice-btn';
    btn1.innerHTML = '<div class="choice-text">投入 1 精力</div><div class="choice-effects">⚡ 1 EP</div>';
    btn1.disabled = GameState.energy < 1;
    btn1.style.opacity = GameState.energy < 1 ? '0.5' : '1';
    btn1.addEventListener('click', () => {
      Dreams.invest(card.id, 1);
      modal.classList.add('hidden');
      this.updateTopBar();
      this.renderBoard();
    });
    btnContainer.appendChild(btn1);

    // Invest 2 EP
    const btn2 = document.createElement('button');
    btn2.className = 'choice-btn';
    btn2.innerHTML = '<div class="choice-text">投入 2 精力</div><div class="choice-effects">⚡ 2 EP</div>';
    btn2.disabled = GameState.energy < 2;
    btn2.style.opacity = GameState.energy < 2 ? '0.5' : '1';
    btn2.addEventListener('click', () => {
      Dreams.invest(card.id, 2);
      modal.classList.add('hidden');
      this.updateTopBar();
      this.renderBoard();
    });
    btnContainer.appendChild(btn2);

    // Abandon
    const abandonBtn = document.createElement('button');
    abandonBtn.className = 'choice-btn';
    abandonBtn.innerHTML = '<div class="choice-text">放弃这个梦想</div>';
    abandonBtn.style.borderColor = '#e74c3c';
    abandonBtn.addEventListener('click', () => {
      Dreams.abandon(card.id);
      modal.classList.add('hidden');
      this.renderBoard();
    });
    btnContainer.appendChild(abandonBtn);

    // Close
    const closeBtn = document.createElement('button');
    closeBtn.className = 'choice-btn';
    closeBtn.innerHTML = '<div class="choice-text">暂时不管</div>';
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    btnContainer.appendChild(closeBtn);

    modal.classList.remove('hidden');
  },

  // Show bond info
  showBondInfo(card) {
    if (card.type !== 'bond') return;
    Utils.notify(`${card.icon} ${card.name} — 亲密度: ${card.intimacy}%`, 'neutral', 2000);
  },

  // Render diary panel
  renderDiary() {
    const container = document.getElementById('diary-entries');
    container.innerHTML = '';
    // Show most recent first
    const entries = [...GameState.diary].reverse();
    entries.forEach(entry => {
      const div = document.createElement('div');
      div.className = 'diary-entry';
      div.innerHTML = `
        <div class="diary-entry-age">${entry.age}岁</div>
        <div class="diary-entry-text">${entry.text}</div>
      `;
      if (entry.important) div.style.borderLeftColor = '#e74c3c';
      container.appendChild(div);
    });
  },

  // Toggle panels
  toggleAttributes() {
    const panel = document.getElementById('attributes-panel');
    const diary = document.getElementById('diary-panel');
    diary.classList.add('hidden');
    if (panel.classList.contains('hidden')) {
      panel.classList.remove('hidden');
      Attributes.renderPanel();
    } else {
      panel.classList.add('hidden');
    }
  },

  toggleDiary() {
    const panel = document.getElementById('diary-panel');
    const attrs = document.getElementById('attributes-panel');
    attrs.classList.add('hidden');
    if (panel.classList.contains('hidden')) {
      panel.classList.remove('hidden');
      this.renderDiary();
    } else {
      panel.classList.add('hidden');
    }
  }
};
