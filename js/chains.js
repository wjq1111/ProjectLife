// ==========================================
// Event Chain System - 事件链条系统
// 让前面的选择真正影响后面的人生
// ==========================================

const EventChains = {
  // 所有链条定义
  // trigger: 触发条件 (flag/bond/status/resource)
  // delay: [最小延迟年, 最大延迟年] 从设置flag那一刻算起
  // events: 可能触发的事件ID列表 (随机选一个)
  // eventId: 固定触发的事件ID (与events二选一)
  chains: {
    // ========== 教育线 ==========
    'education': [
      { trigger: { flag: 'science_track' }, delay: [2, 3], eventId: 'science_gaokao' },
      { trigger: { flag: 'arts_track' }, delay: [2, 3], eventId: 'arts_gaokao' },
      { trigger: { flag: 'art_track' }, delay: [2, 3], eventId: 'art_gaokao' },
      { trigger: { flag: 'good_university' }, delay: [1, 2], events: ['campus_research', 'scholarship_chance'] },
      { trigger: { flag: 'normal_university' }, delay: [1, 2], events: ['campus_life_ordinary', 'part_time_job'] },
      { trigger: { flag: 'no_college' }, delay: [0, 1], events: ['factory_work', 'self_taught_start'] },
      { trigger: { flag: 'graduate_study' }, delay: [2, 3], events: ['thesis_pressure', 'academic_opportunity'] },
    ],

    // ========== 职业线 ==========
    'career': [
      { trigger: { flag: 'corporate' }, delay: [3, 5], events: ['corporate_politics', 'corporate_promotion_chance', 'burnout_996'] },
      { trigger: { flag: 'civil_servant' }, delay: [3, 5], events: ['civil_servant_stable', 'grey_area_test'] },
      { trigger: { flag: 'startup_success' }, delay: [2, 4], events: ['media_interview', 'second_startup_idea'] },
      { trigger: { flag: 'startup_fail' }, delay: [1, 2], events: ['debt_crisis', 'restart_courage'] },
      { trigger: { flag: 'factory_worker' }, delay: [2, 4], events: ['factory_promotion', 'self_taught_breakthrough'] },
    ],

    // ========== 感情线 ==========
    'relationship': [
      { trigger: { flag: 'married' }, delay: [1, 3], events: ['newlywed_life', 'family_pressure_child'] },
      { trigger: { flag: 'divorced' }, delay: [2, 4], events: ['single_life_freedom', 'second_love_chance'] },
      { trigger: { flag: 'has_child' }, delay: [3, 6], events: ['child_first_words', 'parenting_dilemma'] },
      { trigger: { flag: 'has_child' }, delay: [12, 16], events: ['child_rebel_age', 'child_gaokao'] },
      { trigger: { flag: 'has_child' }, delay: [20, 25], events: ['child_marriage', 'child_career_worry'] },
    ],

    // ========== 家庭线 ==========
    'family': [
      { trigger: { flag: 'parent_sick' }, delay: [1, 3], events: ['care_vs_work', 'parent_farewell'] },
      { trigger: { flag: 'poor_family_origin' }, delay: [5, 10], events: ['poverty_drive', 'inferiority_shadow'] },
    ],

    // ========== 健康线 ==========
    'health': [
      { trigger: { flag: 'health_neglect' }, delay: [5, 10], eventId: 'midlife_health_issue' },
      { trigger: { flag: 'health_conscious' }, delay: [10, 20], eventId: 'healthy_aging' },
      { trigger: { flag: 'serious_illness_diagnosed' }, delay: [2, 5], events: ['illness_worsen', 'illness_recovery'] },
    ],

    // ========== 梦想线 ==========
    'dream': [
      { trigger: { flag: 'dream_painter_complete' }, delay: [1, 3], eventId: 'painter_exhibition' },
      { trigger: { flag: 'dream_write_book_complete' }, delay: [1, 3], eventId: 'book_signing' },
      { trigger: { flag: 'dream_entrepreneur_complete' }, delay: [2, 4], eventId: 'business_empire' },
      { trigger: { flag: 'dream_musician_complete' }, delay: [1, 2], eventId: 'music_performance' },
    ],
  },

  // 待触发事件队列 { eventId, triggerAtAge, chainId }
  pendingEvents: [],

  // 已经处理过的 trigger 记录 (避免同一个flag重复触发同一条chain)
  processedTriggers: new Set(),

  // 初始化
  init() {
    this.pendingEvents = [];
    this.processedTriggers = new Set();
  },

  // 每回合检查：扫描所有链条，将新触发的chain加入等待队列
  checkTriggers(age, flags) {
    for (const [chainName, rules] of Object.entries(this.chains)) {
      rules.forEach((rule, index) => {
        const triggerKey = `${chainName}_${index}`;

        // 已处理过则跳过
        if (this.processedTriggers.has(triggerKey)) return;

        // 检查触发条件
        let triggered = false;

        if (rule.trigger.flag) {
          triggered = !!flags[rule.trigger.flag];
        }
        if (rule.trigger.bond) {
          triggered = GameState.permanentCards.some(c => c.bondId === rule.trigger.bond);
        }
        if (rule.trigger.status) {
          triggered = GameState.hasStatus(rule.trigger.status);
        }

        if (!triggered) return;

        // 标记为已处理
        this.processedTriggers.add(triggerKey);

        // 计算触发时间
        const delay = Utils.randInt(rule.delay[0], rule.delay[1]);
        const triggerAge = age + delay;

        // 选择要触发的事件
        let eventId;
        if (rule.eventId) {
          eventId = rule.eventId;
        } else if (rule.events) {
          eventId = Utils.randPick(rule.events);
        }

        if (eventId) {
          this.pendingEvents.push({
            eventId,
            triggerAtAge: triggerAge,
            chainId: chainName
          });
        }
      });
    }
  },

  // 获取本回合应该触发的定时事件
  getScheduledEvents(age) {
    const ready = this.pendingEvents.filter(p => p.triggerAtAge <= age);
    // 从待触发列表中移除
    this.pendingEvents = this.pendingEvents.filter(p => p.triggerAtAge > age);

    // 找到对应的事件数据
    const events = [];
    ready.forEach(p => {
      const eventData = EventDB.events.find(e => e.id === p.eventId);
      if (eventData && !GameState.usedEvents.has(eventData.id)) {
        events.push(eventData);
        if (!eventData.repeatable) {
          GameState.usedEvents.add(eventData.id);
        }
      }
    });

    return events.map(e => Cards.createEventCard(e));
  },

  // ========== 回忆系统 ==========
  // 60岁后触发回忆卡，引用过去的关键选择
  generateMemoryEvents(age) {
    if (age < 60) return [];
    // 每年 20% 概率触发一个回忆
    if (Utils.rand() > 0.2) return [];

    const memories = [];
    const importantMoments = GameState.diary.filter(d => d.important && d.age < age - 10);

    if (importantMoments.length === 0) return [];

    const moment = Utils.randPick(importantMoments);

    // 根据不同人生阶段的回忆生成不同事件
    const memoryEvent = this.createMemoryEvent(moment, age);
    if (memoryEvent) {
      memories.push(Cards.createEventCard(memoryEvent));
    }

    return memories;
  },

  // 创建回忆事件
  createMemoryEvent(moment, currentAge) {
    const yearsPast = currentAge - moment.age;
    const flags = GameState.flags;

    // 如果已经触发过太多回忆，减少频率
    if (GameState.usedEvents.has('memory_' + moment.age)) return null;
    GameState.usedEvents.add('memory_' + moment.age);

    // 教育相关回忆
    if (moment.text.includes('高考') || moment.text.includes('分科') || moment.text.includes('大学')) {
      return {
        id: 'memory_education_' + moment.age,
        name: '往事浮现',
        icon: '🌅',
        description: `坐在窗边，你想起了${moment.age}岁那年...\n"${moment.text}"\n那已经是${yearsPast}年前的事了。`,
        energyCost: 0,
        forceEvent: true,
        choices: [
          { text: '那时候的选择是对的', effects: { happiness: 8 }, newCards: [] },
          { text: '如果当时选了另一条路...', effects: { happiness: -3, creativity: 5 }, addStatus: { id: 'nostalgia_edu', name: '怀念青春', icon: '🍂', desc: '想起了年少时光', duration: 2 } },
          { text: '微微一笑，继续喝茶', effects: { happiness: 5 }, newCards: [] }
        ]
      };
    }

    // 感情相关回忆
    if (moment.text.includes('恋') || moment.text.includes('婚') || moment.text.includes('爱人') || moment.text.includes('离婚')) {
      return {
        id: 'memory_love_' + moment.age,
        name: '旧照片',
        icon: '📷',
        description: `整理相册时，看到了一张老照片...\n"${moment.text}"\n${yearsPast}年过去了，感慨万千。`,
        energyCost: 0,
        forceEvent: true,
        choices: [
          { text: '感谢那段经历', effects: { happiness: 10 }, newCards: [] },
          { text: '有些心酸', effects: { happiness: -5, social: 3 }, newCards: [] },
          { text: '把照片放回去', effects: { happiness: 3 }, newCards: [] }
        ]
      };
    }

    // 事业相关回忆
    if (moment.text.includes('工作') || moment.text.includes('创业') || moment.text.includes('职') || moment.text.includes('裁员')) {
      return {
        id: 'memory_career_' + moment.age,
        name: '老同事联系',
        icon: '📱',
        description: `以前的同事突然联系你，聊起了当年的事...\n"${moment.text}"\n那已经是${yearsPast}年前了。`,
        energyCost: 0,
        forceEvent: true,
        choices: [
          { text: '约出来聚聚', effects: { happiness: 8, social: 5 }, newCards: [] },
          { text: '感慨一番', effects: { happiness: 5 }, newCards: [] },
          { text: '人生无常啊', effects: { happiness: 3, creativity: 3 }, newCards: [] }
        ]
      };
    }

    // 家庭相关回忆
    if (moment.text.includes('父') || moment.text.includes('母') || moment.text.includes('孩子') || moment.text.includes('家人')) {
      return {
        id: 'memory_family_' + moment.age,
        name: '梦见往事',
        icon: '🌙',
        description: `昨晚做了一个梦，梦到了${moment.age}岁时...\n"${moment.text}"\n醒来后，枕头湿了一片。`,
        energyCost: 0,
        forceEvent: true,
        choices: [
          { text: '给家人打个电话', effects: { happiness: 5, social: 5 }, newCards: [] },
          { text: '珍惜当下', effects: { happiness: 8 }, newCards: [] },
          { text: '翻出老照片看看', effects: { happiness: 3, creativity: 3 }, addStatus: { id: 'memory_warmth', name: '温暖回忆', icon: '☀️', desc: '心里暖暖的', duration: 2 } }
        ]
      };
    }

    // 通用回忆
    return {
      id: 'memory_generic_' + moment.age,
      name: '回忆涌上心头',
      icon: '🍂',
      description: `不知为何，你突然想起了${moment.age}岁那年...\n"${moment.text}"\n${yearsPast}年，弹指一挥间。`,
      energyCost: 0,
      forceEvent: true,
      choices: [
        { text: '人生如梦', effects: { happiness: 5, creativity: 5 }, newCards: [] },
        { text: '不后悔走过的路', effects: { happiness: 10 }, newCards: [] },
        { text: '有些遗憾啊...', effects: { happiness: -3 }, addStatus: { id: 'late_regret', name: '淡淡遗憾', icon: '🍃', desc: '如果当初...', duration: 3 } }
      ]
    };
  },

  // 获取保存数据 (用于存档)
  getSaveData() {
    return {
      pendingEvents: this.pendingEvents,
      processedTriggers: [...this.processedTriggers]
    };
  },

  // 加载存档数据
  loadSaveData(data) {
    if (data) {
      this.pendingEvents = data.pendingEvents || [];
      this.processedTriggers = new Set(data.processedTriggers || []);
    }
  }
};
