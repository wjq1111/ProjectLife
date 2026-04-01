// ==========================================
// Attribute System & Radar Chart
// ==========================================

const Attributes = {
  // Attribute definitions
  defs: {
    knowledge:  { name: '知识', icon: '📚', color: '#3498db' },
    creativity: { name: '创造力', icon: '🎨', color: '#9b59b6' },
    wealth:     { name: '财富', icon: '💰', color: '#f1c40f' },
    health:     { name: '健康', icon: '❤️', color: '#e74c3c' },
    social:     { name: '社交', icon: '👥', color: '#2ecc71' },
    happiness:  { name: '幸福感', icon: '😊', color: '#e67e22' }
  },

  hiddenDefs: {
    luck:       { name: '运气', icon: '🍀' },
    experience: { name: '阅历', icon: '📜' },
    fame:       { name: '名声', icon: '⭐' }
  },

  // Render attributes panel
  renderPanel() {
    // Radar chart
    this.drawRadar('radar-chart', GameState.attributes, 300);

    // Attribute list
    const list = document.getElementById('attributes-list');
    list.innerHTML = '';
    for (const [key, def] of Object.entries(this.defs)) {
      const val = GameState.attributes[key];
      const row = document.createElement('div');
      row.className = 'attr-row';
      row.innerHTML = `
        <span class="attr-name">${def.icon} ${def.name}</span>
        <div class="attr-bar-container">
          <div class="attr-bar-fill" style="width:${val}%; background:${def.color}"></div>
        </div>
        <span class="attr-value">${val}</span>
      `;
      list.appendChild(row);
    }

    // Hidden attributes
    const hidden = document.getElementById('hidden-attributes');
    hidden.innerHTML = '<h4>🔮 隐藏属性</h4>';
    for (const [key, def] of Object.entries(this.hiddenDefs)) {
      const val = GameState.hidden[key];
      const row = document.createElement('div');
      row.className = 'attr-row';
      row.innerHTML = `
        <span class="attr-name">${def.icon} ${def.name}</span>
        <div class="attr-bar-container">
          <div class="attr-bar-fill" style="width:${val}%; background:#95a5a6"></div>
        </div>
        <span class="attr-value">${val}</span>
      `;
      hidden.appendChild(row);
    }
  },

  // Draw radar chart on canvas
  drawRadar(canvasId, attrs, size) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.38;
    const keys = Object.keys(this.defs);
    const n = keys.length;

    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    // Draw grid
    for (let level = 1; level <= 5; level++) {
      const r = radius * (level / 5);
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw axes
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      ctx.stroke();

      // Labels
      const labelR = radius + 25;
      const lx = centerX + labelR * Math.cos(angle);
      const ly = centerY + labelR * Math.sin(angle);
      ctx.fillStyle = '#2c3e50';
      ctx.font = '12px Microsoft YaHei';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.defs[keys[i]].icon + this.defs[keys[i]].name, lx, ly);
    }

    // Draw data
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const idx = i % n;
      const angle = (Math.PI * 2 * idx / n) - Math.PI / 2;
      const val = (attrs[keys[idx]] || 0) / 100;
      const x = centerX + radius * val * Math.cos(angle);
      const y = centerY + radius * val * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw points
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
      const val = (attrs[keys[i]] || 0) / 100;
      const x = centerX + radius * val * Math.cos(angle);
      const y = centerY + radius * val * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = this.defs[keys[i]].color;
      ctx.fill();
    }
  }
};
