// ==========================================
// Card System
// ==========================================

const Cards = {
  // Card type definitions
  TYPES: {
    identity: { label: '身份', color: 'identity', icon: '🟡' },
    event: { label: '事件', color: 'event', icon: '🔵' },
    resource: { label: '资源', color: 'resource', icon: '🟢' },
    dream: { label: '梦想', color: 'dream', icon: '🟣' },
    bond: { label: '羁绊', color: 'bond', icon: '🔴' },
    status: { label: '状态', color: 'status', icon: '⚪' }
  },

  // Create identity card
  createIdentityCard() {
    return {
      id: 'identity_self',
      type: 'identity',
      name: '我',
      icon: '👤',
      description: '这就是你',
      draggable: false
    };
  },

  // Create event card from event data
  createEventCard(eventData) {
    return {
      id: eventData.id + '_' + Utils.uuid(),
      eventId: eventData.id,
      type: 'event',
      name: eventData.name, // 可以是 string 或 function
      icon: eventData.icon || '📋',
      description: eventData.description, // 可以是 string 或 function
      cost: eventData.cost || eventData.energyCost || null,  // 兼容 energyCost
      costMaxRound: eventData.costMaxRound || null,
      currentCostRound: 0,
      choices: eventData.choices,
      keepable: eventData.keepable || false
    };
  },

  // Create resource card
  createResourceCard(id, name, icon, value, description) {
    return {
      id: id + '_' + Utils.uuid(),
      resourceId: id,
      type: 'resource',
      name,
      icon,
      value,
      description: description || '',
      draggable: true,
      keepable: true
    };
  },

  // Create status card
  // config = { costRounds: [{energy:2}, {}], costMaxRound: 5, gainPerTurn: {wealth:5} }
  createStatusCard(id, name, icon, description, duration, config) {
    return {
      id: id + '_' + Utils.uuid(),
      statusId: id,
      type: 'status',
      name,
      icon,
      description,
      duration, // undefined = permanent until removed
      // 每回合消耗/获得
      costPerTurn: config?.costPerTurn,
      gainPerTurn: config?.gainPerTurn,
      // 回合数组模式
      costRounds: config?.costRounds || null,  // [{energy:2}, {wealth:5}, {}]
      costMaxRound: config?.costMaxRound || null, // 最大执行回合数
      currentRound: 0  // 当前已执行回合数
    };
  },

  // Render a card to DOM element
  render(cardData) {
    const div = document.createElement('div');
    const typeDef = this.TYPES[cardData.type];
    div.className = `card card-${typeDef.color} card-dealing`;
    div.dataset.cardId = cardData.id;
    div.dataset.cardType = cardData.type;

    if (cardData.draggable !== false) {
      div.setAttribute('draggable', 'true');
    }

    let html = `<div class="card-header">${typeDef.label}</div>`;
    html += `<div class="card-icon">${cardData.icon}</div>`;

    // 支持动态名称
    const displayName = typeof cardData.name === 'function' ? cardData.name(GameState) : cardData.name;
    html += `<div class="card-name">${displayName}</div>`;

    // Type-specific content
    if (cardData.type === 'event') {
      const displayDesc = typeof cardData.description === 'function' ? cardData.description(GameState) : cardData.description;
      html += `<div class="card-detail">${displayDesc.substring(0, 30)}...</div>`;
    }

    if (cardData.type === 'identity') {
      html += '<div class="card-attrs">';
      const attrIcons = {
        knowledge: '📚', creativity: '🎨', wealth: '💰',
        health: '❤️', social: '👥', happiness: '😊'
      };
      for (const [key, val] of Object.entries(GameState.attributes)) {
        html += `<div class="card-attr-item">${attrIcons[key]}${val}</div>`;
      }
      html += '</div>';
    }

    if (cardData.type === 'resource') {
      html += `<div class="card-value">${cardData.value || ''}</div>`;
    }

    if (cardData.type === 'dream') {
      const progress = cardData.progress || 0;
      html += `<div class="card-detail">${progress}%</div>`;
      html += `<div class="card-progress"><div class="card-progress-fill" style="width:${progress}%"></div></div>`;
    }

    if (cardData.type === 'bond') {
      const hearts = Math.round((cardData.intimacy || 0) / 10);
      html += `<div class="card-intimacy">${'♥'.repeat(hearts)}${'♡'.repeat(10 - hearts)}</div>`;
      if (cardData.bondStatus) {
        html += `<div class="card-detail">${cardData.bondStatus}</div>`;
      }
    }

    if (cardData.type === 'status') {
      html += `<div class="card-detail">${cardData.description.substring(0, 25)}</div>`;
      if (cardData.duration) {
        html += `<div class="card-detail">剩余${cardData.duration}年</div>`;
      }
    }

    div.innerHTML = html;
    return div;
  },

  // Find card by ID in all zones
  findCard(cardId) {
    const allCards = [
      ...GameState.permanentCards,
      ...GameState.holdingCards,
      ...GameState.eventCards,
      ...GameState.statusCards
    ];
    return allCards.find(c => c.id === cardId);
  },

  // Remove card from its zone
  removeCard(cardId) {
    GameState.permanentCards = GameState.permanentCards.filter(c => c.id !== cardId);
    GameState.holdingCards = GameState.holdingCards.filter(c => c.id !== cardId);
    GameState.eventCards = GameState.eventCards.filter(c => c.id !== cardId);
    GameState.statusCards = GameState.statusCards.filter(c => c.id !== cardId);
  },

  // Add status card
  // config = { costPerTurn: {energy: 2}, gainPerTurn: {wealth: 5}, costRounds: [], costMaxRound: 5 }
  addStatus(id, name, icon, description, duration, config) {
    // Don't add duplicate statuses
    if (GameState.hasStatus(id)) return null;
    const card = this.createStatusCard(id, name, icon, description, duration, config);
    GameState.statusCards.push(card);
    return card;
  },

  // Add resource card to holding zone
  addResource(id, name, icon, value, description) {
    const card = this.createResourceCard(id, name, icon, value, description);
    GameState.holdingCards.push(card);
    return card;
  }
};
