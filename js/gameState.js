// ==========================================
// Game State Manager
// ==========================================

// 资源类型枚举
const ResourceType = {
  ENERGY: 'energy',
  KNOWLEDGE: 'knowledge',
  CREATIVITY: 'creativity',
  WEALTH: 'wealth',
  HEALTH: 'health',
  SOCIAL: 'social',
  HAPPINESS: 'happiness',
  LUCK: 'luck',
  EXPERIENCE: 'experience',
  FAME: 'fame'
};

const GameState = {
  // Core state
  age: 0,
  maxAge: 80,
  turn: 0,

  // Energy
  energy: 3,
  maxEnergy: 3,

  // Attributes (0-100)
  attributes: {
    knowledge: 10,
    creativity: 10,
    wealth: 10,
    health: 80,
    social: 10,
    happiness: 60
  },

  // Hidden attributes
  hidden: {
    luck: 50,
    experience: 0,
    fame: 0
  },

  // Birth choices
  birthFamily: 'ordinary',
  birthPersonality: 'balanced',

  // Cards on board
  permanentCards: [],  // Identity + Bonds
  holdingCards: [],    // Resources + Dreams
  eventCards: [],      // Current turn events
  statusCards: [],     // Active statuses

  // Dream tracking
  activeDreams: [],

  // Diary entries
  diary: [],

  // Key moments for review
  keyMoments: [],

  // Flags for tracking life events
  flags: {},

  // Used event IDs (to avoid repeating)
  usedEvents: new Set(),

  // Initialize new game
  init(family, personality) {
    this.age = 0;
    this.turn = 0;
    this.birthFamily = family;
    this.birthPersonality = personality;
    this.permanentCards = [];
    this.holdingCards = [];
    this.eventCards = [];
    this.statusCards = [];
    this.activeDreams = [];
    this.diary = [];
    this.keyMoments = [];
    this.flags = {};
    this.usedEvents = new Set();
    this.scheduledEvents = []; // 链条系统的定时事件

    // Set initial attributes based on birth
    this.attributes = {
      knowledge: 10,
      creativity: 10,
      wealth: 10,
      health: 80,
      social: 10,
      happiness: 60
    };

    this.hidden = { luck: 50, experience: 0, fame: 0 };

    // Apply family background
    switch (family) {
      case 'wealthy':
        this.attributes.wealth = 40;
        this.attributes.knowledge = 15;
        break;
      case 'poor':
        this.attributes.wealth = 0;
        this.attributes.health = 70;
        this.hidden.luck = 40;
        this.flags.poor_family_origin = true;
        break;
      case 'single':
        this.attributes.social = 5;
        this.attributes.happiness = 45;
        this.hidden.experience = 5;
        break;
    }

    // Apply personality
    switch (personality) {
      case 'curious':
        this.attributes.knowledge = Math.min(100, this.attributes.knowledge + 10);
        this.attributes.creativity += 5;
        break;
      case 'social':
        this.attributes.social += 15;
        this.attributes.happiness += 5;
        break;
      case 'creative':
        this.attributes.creativity += 15;
        this.attributes.knowledge += 5;
        break;
    }

    // Create identity card
    this.permanentCards.push(Cards.createIdentityCard());

    // Create family bond cards
    this.createInitialBonds(family);

    // Calculate initial energy
    this.calculateEnergy();
  },

  createInitialBonds(family) {
    if (family === 'single') {
      this.permanentCards.push(Bonds.createBond('mother', '妈妈', '👩', 80));
    } else {
      this.permanentCards.push(Bonds.createBond('father', '爸爸', '👨', 70));
      this.permanentCards.push(Bonds.createBond('mother', '妈妈', '👩', 80));
    }
  },

  // Calculate max energy for current age
  calculateEnergy() {
    let base;
    if (this.age <= 6) base = Utils.randInt(2, 3);
    else if (this.age <= 17) base = Utils.randInt(4, 5);
    else if (this.age <= 30) base = Utils.randInt(6, 7);
    else if (this.age <= 50) base = Utils.randInt(5, 6);
    else if (this.age <= 65) base = Utils.randInt(4, 5);
    else base = Utils.randInt(2, 3);

    // Modifiers
    if (this.attributes.health >= 70) base += 1;
    if (this.hasStatus('anxiety')) base -= 1;
    if (this.hasStatus('inspiration')) base += 2;
    if (this.hasStatus('serious_illness')) base -= 2;

    this.maxEnergy = Math.max(1, base);
    this.energy = this.maxEnergy;
  },

  // Check if has a status
  hasStatus(statusId) {
    return this.statusCards.some(c => c.statusId === statusId);
  },

  // Remove a status
  removeStatus(statusId) {
    this.statusCards = this.statusCards.filter(c => c.statusId !== statusId);
  },

  // Modify attribute
  modifyAttr(attr, delta) {
    if (this.attributes[attr] !== undefined) {
      this.attributes[attr] = Utils.clamp(this.attributes[attr] + delta, 0, 100);
    } else if (this.hidden[attr] !== undefined) {
      this.hidden[attr] = Utils.clamp(this.hidden[attr] + delta, 0, 100);
    }
  },

  // Modify resource (通用资源修改方法，支持精力和属性)
  modifyResource(resourceType, delta) {
    switch (resourceType) {
      case ResourceType.ENERGY:
        this.energy = Utils.clamp(this.energy + delta, 0, this.maxEnergy);
        break;
      case ResourceType.KNOWLEDGE:
      case ResourceType.CREATIVITY:
      case ResourceType.WEALTH:
      case ResourceType.HEALTH:
      case ResourceType.SOCIAL:
      case ResourceType.HAPPINESS:
        this.modifyAttr(resourceType, delta);
        break;
      case ResourceType.LUCK:
      case ResourceType.EXPERIENCE:
      case ResourceType.FAME:
        this.hidden[resourceType] = Utils.clamp(this.hidden[resourceType] + delta, 0, 100);
        break;
    }
  },

  // Apply effects object { knowledge: 5, health: -10, ... }
  applyEffects(effects) {
    for (const [attr, val] of Object.entries(effects)) {
      this.modifyAttr(attr, val);
    }
  },

  // Spend energy
  spendEnergy(amount) {
    if (this.energy >= amount) {
      this.energy -= amount;
      return true;
    }
    return false;
  },

  // Add diary entry
  addDiary(text, important = false) {
    this.diary.push({ age: this.age, text, important });
    if (important) {
      this.keyMoments.push({ age: this.age, text });
    }
  },

  // Set a flag
  setFlag(key, value = true) {
    this.flags[key] = value;
  },

  // Get a flag
  getFlag(key) {
    return this.flags[key];
  },

  // Check if alive (health > 0)
  isAlive() {
    return this.attributes.health > 0 && this.age <= this.maxAge;
  },

  // Get number of events to draw based on age
  getDrawCount() {
    if (this.age <= 6) return Utils.randInt(2, 3);
    if (this.age <= 17) return Utils.randInt(3, 5);
    if (this.age <= 30) return Utils.randInt(4, 6);
    if (this.age <= 50) return Utils.randInt(3, 5);
    if (this.age <= 65) return Utils.randInt(2, 4);
    return Utils.randInt(2, 3);
  },

  // Advance to next turn
  advanceTurn() {
    this.age++;
    this.turn++;
    this.hidden.experience = Math.min(100, this.hidden.experience + 1);
    this.calculateEnergy();

    // Natural health decay in old age
    if (this.age > 60) {
      this.modifyAttr('health', -Utils.randInt(1, 3));
    }

    // Process ongoing status effects
    const toRemove = [];  // 记录需要移除的状态
    this.statusCards.forEach(s => {
      // 处理 costRounds 数组模式
      if (s.costRounds && s.costRounds.length > 0) {
        s.currentRound++;
        // 检查是否超过最大执行回合
        if (s.costMaxRound !== null && s.currentRound >= s.costMaxRound) {
          toRemove.push(s.id);
          return;
        }
        // 执行对应回合的消耗（currentRound-1 是因为从0开始）
        const roundIndex = Math.min(s.currentRound - 1, s.costRounds.length - 1);
        const costThisRound = s.costRounds[roundIndex];
        if (costThisRound) {
          for (const [resource, amount] of Object.entries(costThisRound)) {
            this.modifyResource(resource, -amount);
          }
        }
      } else {
        // 原有 costPerTurn 模式
        if (s.costPerTurn) {
          for (const [resource, amount] of Object.entries(s.costPerTurn)) {
            this.modifyResource(resource, -amount);
          }
        }
      }

      // 每回合获得
      if (s.gainPerTurn) {
        for (const [resource, amount] of Object.entries(s.gainPerTurn)) {
          this.modifyResource(resource, amount);
        }
      }
    });

    // 移除到期的状态卡
    this.statusCards = this.statusCards.filter(s => !toRemove.includes(s.id));

    // Status decay (duration 倒计时)
    this.statusCards = this.statusCards.filter(s => {
      if (s.duration !== undefined) {
        s.duration--;
        return s.duration > 0;
      }
      return true;
    });
  }
};
