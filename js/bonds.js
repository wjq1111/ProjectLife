// ==========================================
// Bond / Relationship System
// ==========================================

const Bonds = {
  // Create a bond card
  createBond(bondId, name, icon, intimacy, type) {
    return {
      id: 'bond_' + bondId + '_' + Utils.uuid(),
      bondId,
      type: 'bond',
      name,
      icon,
      intimacy: intimacy || 50, // 0-100
      bondType: type || this.inferType(bondId),
      bondStatus: '健康',
      draggable: false,
      keepable: true,
      expiryIdle: 0 // turns without interaction
    };
  },

  // Infer bond type from id
  inferType(bondId) {
    if (['father', 'mother', 'sibling'].includes(bondId)) return 'family';
    if (['child', 'grandchild'].includes(bondId)) return 'child';
    if (['lover', 'first_love', 'college_lover'].includes(bondId)) return 'lover';
    if (['mentor'].includes(bondId)) return 'mentor';
    if (['pet'].includes(bondId)) return 'pet';
    return 'friend';
  },

  // Add a bond to permanent cards
  addBond(bondId, name, icon, intimacy) {
    // Don't add duplicate bonds
    if (GameState.permanentCards.some(c => c.bondId === bondId)) {
      // Instead modify existing
      this.modifyIntimacy(bondId, 10);
      return null;
    }
    const bond = this.createBond(bondId, name, icon, intimacy);
    GameState.permanentCards.push(bond);
    GameState.addDiary(`生命中多了一个重要的人: ${name}`, true);
    return bond;
  },

  // Modify intimacy of a bond
  modifyIntimacy(bondId, delta) {
    const bond = GameState.permanentCards.find(c => c.bondId === bondId);
    if (bond) {
      bond.intimacy = Utils.clamp(bond.intimacy + delta, 0, 100);
      if (delta > 0) bond.expiryIdle = 0;
      if (bond.intimacy <= 0) {
        this.breakBond(bondId);
      }
    }
  },

  // Remove a bond
  removeBond(bondId) {
    const bond = GameState.permanentCards.find(c => c.bondId === bondId);
    if (!bond) return;
    GameState.permanentCards = GameState.permanentCards.filter(c => c.bondId !== bondId);
    GameState.addDiary(`失去了 ${bond.name}...`, true);

    // Add regret or peace status
    if (bond.intimacy > 50) {
      Cards.addStatus('loss_' + bondId, '思念', '🕯️',
        `思念${bond.name}`, 5);
    }
  },

  // Break a bond due to drift
  breakBond(bondId) {
    const bond = GameState.permanentCards.find(c => c.bondId === bondId);
    if (!bond) return;
    GameState.permanentCards = GameState.permanentCards.filter(c => c.bondId !== bondId);

    if (bond.bondType === 'friend') {
      GameState.addDiary(`和${bond.name}渐行渐远了...`);
      Cards.addStatus('drift_' + bondId, '释然', '🍃',
        `和${bond.name}的关系淡了`, 2);
    }
  },

  // End of turn: natural decay, passive effects, event generation
  endTurnProcess() {
    const bondsToRemove = [];

    GameState.permanentCards.forEach(card => {
      if (card.type !== 'bond') return;

      // Natural intimacy decay
      card.intimacy = Math.max(0, card.intimacy - 3);
      card.expiryIdle++;

      // Friends and non-family fade away
      if (card.bondType === 'friend' && card.expiryIdle > 5 && card.intimacy < 30) {
        bondsToRemove.push(card.bondId);
      }

      // Passive effects based on bond type and age
      this.applyPassiveEffects(card);
    });

    bondsToRemove.forEach(id => this.breakBond(id));
  },

  // Apply passive effects from bonds
  applyPassiveEffects(bond) {
    const age = GameState.age;

    switch (bond.bondType) {
      case 'family':
        if (age <= 18 && bond.intimacy > 40) {
          // Parents provide support when young
          GameState.modifyAttr('happiness', 1);
        }
        break;
      case 'lover':
        if (bond.intimacy > 60) {
          GameState.modifyAttr('happiness', 2);
        } else if (bond.intimacy < 30) {
          GameState.modifyAttr('happiness', -1);
        }
        break;
      case 'child':
        if (bond.intimacy > 50) {
          GameState.modifyAttr('happiness', 1);
        }
        break;
      case 'friend':
        if (bond.intimacy > 50) {
          GameState.modifyAttr('social', 1);
        }
        break;
      case 'pet':
        GameState.modifyAttr('happiness', 1);
        // Pets have limited lifespan
        if (bond.expiryIdle > 12) {
          this.removeBond(bond.bondId);
        }
        break;
    }
  },

  // Generate bond-triggered events (returns event cards)
  generateBondEvents() {
    const events = [];
    const age = GameState.age;

    GameState.permanentCards.forEach(card => {
      if (card.type !== 'bond') return;
      if (Utils.rand() > 0.25) return; // 25% chance per bond per turn

      // Generate contextual events
      if (card.bondId === 'mother' && age > 50 && Utils.rand() < 0.2) {
        events.push({
          id: 'mom_call',
          name: '妈妈打来电话',
          icon: '📞',
          description: '妈妈打电话问你吃了没有，嘱咐你注意身体。',
          energyCost: 0,
          forceEvent: true,
          choices: [
            { text: '耐心聊一会', effects: { happiness: 5, social: 3 }, modifyBond: { id: 'mother', intimacy: 10 } },
            { text: '太忙了，说两句就挂了', effects: { happiness: -3 }, modifyBond: { id: 'mother', intimacy: -5 } }
          ]
        });
      }

      if (card.bondId === 'child' && age > 50 && Utils.rand() < 0.2) {
        events.push({
          id: 'child_visit',
          name: '孩子回来了',
          icon: '🏠',
          description: '孩子趁假期回来看你了。',
          energyCost: 0,
          forceEvent: true,
          choices: [
            { text: '做一桌好菜', effects: { happiness: 10, social: 5 }, modifyBond: { id: 'child', intimacy: 10 } },
            { text: '一起出去走走', effects: { happiness: 8, health: 3 }, modifyBond: { id: 'child', intimacy: 8 } }
          ]
        });
      }

      if (card.bondType === 'lover' && card.intimacy < 40 && Utils.rand() < 0.3) {
        events.push({
          id: 'relationship_crisis',
          name: '感情危机',
          icon: '💔',
          description: '你和爱人之间的距离越来越远...',
          energyCost: 1,
          choices: [
            { text: '认真谈一次', effects: { happiness: -3, social: 3 }, modifyBond: { id: card.bondId, intimacy: 15 } },
            { text: '先这样吧', effects: { happiness: -5 }, modifyBond: { id: card.bondId, intimacy: -10 } }
          ]
        });
      }
    });

    return events.map(e => Cards.createEventCard(e));
  },

  // Get bonds summary
  getSummary() {
    return GameState.permanentCards
      .filter(c => c.type === 'bond')
      .map(b => ({
        name: b.name,
        intimacy: b.intimacy,
        type: b.bondType,
        bondId: b.bondId
      }));
  }
};
