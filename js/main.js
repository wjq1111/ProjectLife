// ==========================================
// Main Game Controller
// ==========================================

const Game = {
  init() {
    this.setupEventListeners();
    UI.showScreen('title-screen');
    this.createTitleParticles();
  },

  setupEventListeners() {
    // Title screen
    document.getElementById('btn-new-game').addEventListener('click', () => {
      UI.showScreen('birth-screen');
    });

    // Birth screen options
    document.querySelectorAll('.option-group').forEach(group => {
      group.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
    });

    // Start life
    document.getElementById('btn-start-life').addEventListener('click', () => {
      const family = document.querySelector('#family-options .selected').dataset.value;
      const personality = document.querySelector('#personality-options .selected').dataset.value;
      this.startNewGame(family, personality);
    });

    // End turn
    document.getElementById('btn-end-turn').addEventListener('click', () => {
      this.endTurn();
    });

    // Panels
    document.getElementById('btn-attributes').addEventListener('click', () => UI.toggleAttributes());
    document.getElementById('btn-diary').addEventListener('click', () => UI.toggleDiary());
    document.getElementById('close-attributes').addEventListener('click', () => {
      document.getElementById('attributes-panel').classList.add('hidden');
    });
    document.getElementById('close-diary').addEventListener('click', () => {
      document.getElementById('diary-panel').classList.add('hidden');
    });

    // New life (from review)
    document.getElementById('btn-new-life').addEventListener('click', () => {
      UI.showScreen('birth-screen');
    });

    // Initialize drag & drop
    DragDrop.init();
  },

  // Start a new game
  startNewGame(family, personality) {
    GameState.init(family, personality);
    EventChains.init(); // 初始化事件链系统
    GameState.addDiary('你出生了。', true);

    UI.showScreen('game-screen');
    this.startTurn();
  },

  // Start a new turn
  startTurn() {
    if (!GameState.isAlive()) {
      this.endGame();
      return;
    }

    // Update UI
    UI.updateTopBar();

    // 事件链系统：检查新触发的链条
    EventChains.checkTriggers(GameState.age, GameState.flags);

    // 事件链系统：获取本回合定时事件
    const chainEvents = EventChains.getScheduledEvents(GameState.age);

    // 事件链系统：生成回忆事件 (60岁+)
    const memoryEvents = EventChains.generateMemoryEvents(GameState.age);

    // Draw event cards
    const drawnEvents = EventDB.drawEvents(GameState.age);

    // Generate bond-triggered events
    const bondEvents = Bonds.generateBondEvents();

    // Combine all events (链条事件优先)
    GameState.eventCards = [...chainEvents, ...memoryEvents, ...drawnEvents, ...bondEvents];

    // Process auto-resolve events first (纯叙事事件，显示确认弹窗)
    this.processAutoResolveEvents();

    // Process zero-cost events (0消耗事件自动弹出选择)
    const zeroCostEvents = GameState.eventCards.filter(c => {
      const cost = UI.getCurrentCost(c);
      return cost && Object.keys(cost).length === 0;
    });
    if (zeroCostEvents.length > 0) {
      this.processForcedEvents([...zeroCostEvents]);
    }

    // Render
    UI.renderBoard();

    // Phase change notification
    const prevPhase = GameState.age > 0 ? Utils.getPhaseName(GameState.age - 1) : '';
    const currentPhase = Utils.getPhaseName(GameState.age);
    if (prevPhase !== currentPhase && GameState.age > 0) {
      Utils.notify(`进入${currentPhase}阶段`, 'neutral', 2500);
      GameState.addDiary(`进入了人生的${currentPhase}阶段。`, true);
    }
  },

  // Process forced events queue
  processForcedEvents(queue) {
    if (queue.length === 0) return;
    const event = queue.shift();
    // Delay slightly so UI has time to render
    setTimeout(() => {
      UI.showEventChoice(event);
      // After modal closes, process next
      const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
          if (mutation.target.classList.contains('hidden')) {
            observer.disconnect();
            this.processForcedEvents(queue);
          }
        });
      });
      observer.observe(document.getElementById('choice-modal'), {
        attributes: true,
        attributeFilter: ['class']
      });
    }, 500);
  },

  // Process auto-resolve events (纯叙事事件，显示确认弹窗)
  processAutoResolveEvents() {
    const autoResolveEvents = GameState.eventCards.filter(c => c.autoResolve);
    if (autoResolveEvents.length === 0) return;

    // 逐个处理，先处理第一个
    const event = autoResolveEvents[0];

    // 显示确认弹窗
    UI.showAutoResolveConfirm(event, () => {
      // 用户确认后执行
      this.executeAutoResolveEvent(event);

      // 从事件列表移除
      GameState.eventCards = GameState.eventCards.filter(c => c.id !== event.id);

      // 更新界面
      UI.updateTopBar();
      UI.renderBoard();

      // 递归处理下一个
      this.processAutoResolveEvents();
    });
  },

  // 执行自动结算事件
  executeAutoResolveEvent(event) {
    if (event.choices && event.choices.length > 0) {
      const choice = event.choices[0];
      const displayName = typeof event.name === 'function' ? event.name(GameState) : event.name;

      // 应用效果
      if (choice.effects) {
        GameState.applyEffects(choice.effects);
      }

      // 始终执行的状态/羁绊修改
      if (choice.addStatus) {
        const s = choice.addStatus;
        Cards.addStatus(s.id, s.name, s.icon, s.desc, s.duration, {
          costPerTurn: s.costPerTurn,
          gainPerTurn: s.gainPerTurn,
          costRounds: s.costRounds,
          costMaxRound: s.costMaxRound
        });
      }
      if (choice.modifyBond) {
        Bonds.modifyIntimacy(choice.modifyBond.id, choice.modifyBond.intimacy);
      }

      // 添加日记
      GameState.addDiary(`${GameState.age}岁: ${displayName} — ${choice.text}`);
    }
  },

  // End current turn
  endTurn() {
    // Check for unresolved events
    if (GameState.eventCards.length > 0) {
      Utils.notify('还有事件需要处理！', 'negative');
      // Show the first event
      UI.showEventChoice(GameState.eventCards[0]);
      return;
    }

    // Clear remaining event cards (they expire)
    GameState.eventCards = [];

    // Dream decay
    Dreams.endTurnDecay();

    // Bond processing
    Bonds.endTurnProcess();

    // Natural attribute changes
    this.naturalChanges();

    // Advance age
    GameState.advanceTurn();

    // Check death
    if (!GameState.isAlive()) {
      this.endGame();
      return;
    }

    // Start next turn
    this.startTurn();
  },

  // Natural attribute changes per turn
  naturalChanges() {
    const age = GameState.age;

    // Happiness naturally regresses toward 50
    if (GameState.attributes.happiness > 55) {
      GameState.modifyAttr('happiness', -1);
    } else if (GameState.attributes.happiness < 45) {
      GameState.modifyAttr('happiness', 1);
    }

    // Health naturally declines after 50
    if (age > 50) {
      GameState.modifyAttr('health', -1);
    }

    // Experience always grows
    GameState.hidden.experience = Math.min(100, GameState.hidden.experience + 1);
  },

  // End game - show review
  endGame() {
    // Final diary
    if (GameState.attributes.health <= 0) {
      GameState.addDiary(`在${GameState.age}岁时，你的人生旅程到达了终点。`, true);
    } else {
      GameState.addDiary(`${GameState.age}岁，一生走到了尽头。`, true);
    }

    // Show review screen
    UI.showScreen('review-screen');
    Review.generate();
  },

  // Title screen particles
  createTitleParticles() {
    const container = document.getElementById('title-particles');
    const emojis = ['✨', '🌟', '💫', '🎵', '🌸', '🍃', '☁️', '⭐'];

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        p.className = 'particle';
        p.textContent = Utils.randPick(emojis);
        p.style.left = Utils.randInt(5, 95) + '%';
        p.style.top = '100%';
        p.style.animationDuration = Utils.randInt(6, 12) + 's';
        p.style.animationDelay = Utils.randInt(0, 5) + 's';
        p.style.fontSize = Utils.randInt(12, 24) + 'px';
        p.style.animation = `particleFloat ${Utils.randInt(6, 12)}s ease-in-out infinite`;
        p.style.animationDelay = Utils.randInt(0, 8) + 's';
        container.appendChild(p);
      }, i * 200);
    }
  }
};

// Start the game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Game.init();
});
