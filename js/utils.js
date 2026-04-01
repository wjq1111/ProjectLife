// ==========================================
// Utility Functions
// ==========================================

const Utils = {
  // Random integer between min and max (inclusive)
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Random float between 0 and 1
  rand() {
    return Math.random();
  },

  // Pick random element from array
  randPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  // Pick N random elements from array (no duplicates)
  randPickN(arr, n) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(n, arr.length));
  },

  // Clamp value between min and max
  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },

  // Simple UUID
  uuid() {
    return 'xxxx-xxxx'.replace(/x/g, () =>
      Math.floor(Math.random() * 16).toString(16)
    );
  },

  // Show notification
  notify(text, type = 'neutral', duration = 2000) {
    const el = document.getElementById('notification');
    el.textContent = text;
    el.className = `notification ${type}`;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.className = 'notification hidden';
    }, duration);
  },

  // Spawn floating particles at position
  spawnParticles(x, y, emojis = ['✨', '💫'], count = 5) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.textContent = Utils.randPick(emojis);
      p.style.left = (x + Utils.randInt(-30, 30)) + 'px';
      p.style.top = y + 'px';
      p.style.animationDuration = (1.5 + Math.random()) + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2500);
    }
  },

  // Screen shake effect
  screenShake() {
    const el = document.getElementById('game-screen');
    el.classList.add('screen-shake');
    setTimeout(() => el.classList.remove('screen-shake'), 500);
  },

  // Format effects text for display
  formatEffects(effects) {
    const labels = {
      knowledge: '知识', creativity: '创造力', wealth: '财富',
      health: '健康', social: '社交', happiness: '幸福',
      luck: '运气', experience: '阅历', fame: '名声'
    };
    return Object.entries(effects).map(([key, val]) => {
      const name = labels[key] || key;
      const sign = val > 0 ? '+' : '';
      const cls = val > 0 ? 'choice-effect-positive' : 'choice-effect-negative';
      return `<span class="${cls}">${name}${sign}${val}</span>`;
    }).join(' ');
  },

  // Get life phase name
  getPhaseName(age) {
    if (age <= 6) return '童年';
    if (age <= 17) return '少年';
    if (age <= 30) return '青年';
    if (age <= 50) return '壮年';
    if (age <= 65) return '中年';
    return '老年';
  },

  // Get phase key
  getPhaseKey(age) {
    if (age <= 6) return 'childhood';
    if (age <= 17) return 'youth';
    if (age <= 30) return 'youngAdult';
    if (age <= 50) return 'middleAge';
    if (age <= 65) return 'mature';
    return 'elderly';
  },

  // Background gradient for phase
  getPhaseBackground(age) {
    const phases = {
      childhood: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      youth: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      youngAdult: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      middleAge: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
      mature: 'linear-gradient(135deg, #fda085 0%, #f6d365 100%)',
      elderly: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 50%, #667eea 100%)'
    };
    return phases[Utils.getPhaseKey(age)];
  }
};
