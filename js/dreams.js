// ==========================================
// Dream System
// ==========================================

const Dreams = {
  // Create a dream card
  createDream(id, name, icon, difficulty) {
    // Don't add duplicate dreams
    if (GameState.holdingCards.some(c => c.type === 'dream' && c.dreamId === id)) {
      return null;
    }
    const dream = {
      id: id + '_' + Utils.uuid(),
      dreamId: id,
      type: 'dream',
      name,
      icon,
      description: `需要持续投入精力来实现`,
      progress: 0,
      difficulty, // Higher = harder, affects EP to progress ratio
      consecutiveIdle: 0, // Turns without investment
      draggable: true,
      keepable: true
    };
    GameState.holdingCards.push(dream);
    GameState.activeDreams.push(dream);
    return dream;
  },

  // Invest EP into a dream
  invest(dreamId, ep) {
    const dream = GameState.holdingCards.find(c => c.id === dreamId && c.type === 'dream');
    if (!dream) return false;
    if (!GameState.spendEnergy(ep)) return false;

    // Progress calculation: lower difficulty = more progress per EP
    const progressPerEP = Math.max(5, 30 - dream.difficulty * 0.25);
    const bonus = this.getBonus(dream.dreamId);
    dream.progress = Math.min(100, dream.progress + progressPerEP * ep * bonus);
    dream.consecutiveIdle = 0;

    if (dream.progress >= 100) {
      this.completeDream(dream);
    }

    return true;
  },

  // Get bonus multiplier from resources
  getBonus(dreamId) {
    let bonus = 1.0;
    const resources = GameState.holdingCards.filter(c => c.type === 'resource');

    // Specific bonuses
    if (dreamId === 'painter' && resources.some(c => c.resourceId === 'art_supplies')) bonus *= 1.5;
    if (dreamId === 'write_book' && resources.some(c => c.resourceId === 'diploma')) bonus *= 1.3;
    if (dreamId === 'entrepreneur' && resources.some(c => c.resourceId === 'savings')) bonus *= 1.3;
    if (dreamId === 'travel_world' && resources.some(c => c.resourceId === 'savings')) bonus *= 1.2;

    // General knowledge bonus
    if (GameState.attributes.knowledge >= 60) bonus *= 1.1;
    if (GameState.attributes.creativity >= 60) bonus *= 1.1;

    return bonus;
  },

  // Complete a dream
  completeDream(dream) {
    // Record in diary
    GameState.addDiary(`实现了梦想: ${dream.name}！`, true);
    Utils.notify(`🎉 梦想实现: ${dream.name}！`, 'positive', 3000);

    // Apply completion effects
    const effects = this.getCompletionEffects(dream.dreamId);
    GameState.applyEffects(effects);

    // Remove dream card
    GameState.holdingCards = GameState.holdingCards.filter(c => c.id !== dream.id);
    GameState.activeDreams = GameState.activeDreams.filter(d => d.id !== dream.id);

    // Set flag
    GameState.setFlag('dream_' + dream.dreamId + '_complete');
  },

  // Get completion rewards
  getCompletionEffects(dreamId) {
    const rewards = {
      astronaut: { knowledge: 30, fame: 20, happiness: 25 },
      painter: { creativity: 30, happiness: 20, fame: 10 },
      musician: { creativity: 25, happiness: 20, social: 10 },
      write_book: { creativity: 20, knowledge: 15, fame: 15, happiness: 15 },
      entrepreneur: { wealth: 30, fame: 15, creativity: 10 },
      travel_world: { happiness: 25, creativity: 15, knowledge: 10 },
      pet: { happiness: 15, social: 5 },
      memoir: { creativity: 15, happiness: 15, social: 10 }
    };
    return rewards[dreamId] || { happiness: 15, creativity: 10 };
  },

  // Process end-of-turn decay for all dreams
  endTurnDecay() {
    GameState.holdingCards.forEach(card => {
      if (card.type !== 'dream') return;
      card.consecutiveIdle++;
      // Decay after 3 consecutive idle turns
      if (card.consecutiveIdle >= 3 && card.progress > 0) {
        card.progress = Math.max(0, card.progress - 10);
        if (card.consecutiveIdle === 3) {
          Utils.notify(`梦想「${card.name}」进度在衰减...`, 'negative');
        }
      }
    });
  },

  // Abandon a dream
  abandon(dreamId) {
    const dream = GameState.holdingCards.find(c => c.id === dreamId && c.type === 'dream');
    if (!dream) return;

    GameState.holdingCards = GameState.holdingCards.filter(c => c.id !== dream.id);
    GameState.activeDreams = GameState.activeDreams.filter(d => d.id !== dream.id);

    // Add regret status
    Cards.addStatus('regret_' + dream.dreamId, '遗憾', '😔',
      `放弃了「${dream.name}」(进度${Math.round(dream.progress)}%)`, undefined);

    GameState.addDiary(`放弃了梦想「${dream.name}」(进度${Math.round(dream.progress)}%)`, dream.progress > 50);
  },

  // Get all active dreams summary
  getSummary() {
    return GameState.holdingCards
      .filter(c => c.type === 'dream')
      .map(d => ({
        name: d.name,
        progress: Math.round(d.progress),
        dreamId: d.dreamId,
        idle: d.consecutiveIdle
      }));
  }
};
