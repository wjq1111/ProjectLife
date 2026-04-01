// ==========================================
// Life Review / Ending System
// ==========================================

const Review = {
  // Generate the full review
  generate() {
    this.renderTimeline();
    this.renderStats();
    this.renderTags();
    this.renderSummary();
    Attributes.drawRadar('review-radar', GameState.attributes, 350);
  },

  // Render timeline of key moments
  renderTimeline() {
    const container = document.getElementById('review-timeline');
    container.innerHTML = '<h3>📜 人生走马灯</h3>';

    const moments = GameState.keyMoments;
    if (moments.length === 0) {
      // Use diary entries instead
      const importantEntries = GameState.diary.filter(d => d.important);
      importantEntries.forEach(entry => {
        moments.push({ age: entry.age, text: entry.text });
      });
    }

    // Always include some moments even if diary is sparse
    if (moments.length === 0) {
      GameState.diary.slice(0, 10).forEach(entry => {
        moments.push({ age: entry.age, text: entry.text });
      });
    }

    // Deduplicate and sort
    const unique = [];
    const seen = new Set();
    moments.sort((a, b) => a.age - b.age).forEach(m => {
      const key = m.age + m.text;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(m);
      }
    });

    unique.forEach(moment => {
      const div = document.createElement('div');
      const isHighlight = moment.text.includes('梦想') || moment.text.includes('重要') ||
                          moment.text.includes('结婚') || moment.text.includes('孩子');
      div.className = `timeline-entry${isHighlight ? ' highlight' : ''}`;
      div.innerHTML = `
        <div class="timeline-age">${moment.age}岁</div>
        <div class="timeline-text">${moment.text}</div>
      `;
      container.appendChild(div);
    });
  },

  // Render stats
  renderStats() {
    const container = document.getElementById('review-stats');
    container.innerHTML = '<h3>📊 人生档案</h3>';

    const stats = [];
    stats.push(`📅 你活了 ${GameState.age} 年`);

    // Dreams
    const completedDreams = Object.keys(GameState.flags).filter(f => f.startsWith('dream_') && f.endsWith('_complete'));
    const totalDreams = completedDreams.length + GameState.holdingCards.filter(c => c.type === 'dream').length +
      GameState.statusCards.filter(c => c.statusId && c.statusId.startsWith('regret_')).length;
    stats.push(`🌟 实现了 ${completedDreams.length}/${Math.max(totalDreams, completedDreams.length)} 个梦想`);

    // Relationships
    const totalBonds = GameState.diary.filter(d => d.text.includes('重要的人')).length +
      GameState.permanentCards.filter(c => c.type === 'bond').length;
    stats.push(`❤️ 拥有过 ${Math.max(totalBonds, 2)} 段深刻的关系`);

    // Happiest year
    const happyEntries = GameState.diary.filter(d =>
      d.text.includes('开心') || d.text.includes('梦想实现') || d.text.includes('幸福') ||
      d.text.includes('结婚') || d.text.includes('孩子出生'));
    if (happyEntries.length > 0) {
      const happiest = happyEntries[0];
      stats.push(`😊 最幸福的一年: ${happiest.age}岁 — ${happiest.text}`);
    }

    // Hardest year
    const hardEntries = GameState.diary.filter(d =>
      d.text.includes('失去') || d.text.includes('失败') || d.text.includes('裁员') ||
      d.text.includes('离世') || d.text.includes('心碎'));
    if (hardEntries.length > 0) {
      const hardest = hardEntries[0];
      stats.push(`😢 最艰难的一年: ${hardest.age}岁 — ${hardest.text}`);
    }

    // Unfinished dreams
    const unfinishedDreams = GameState.holdingCards.filter(c => c.type === 'dream');
    unfinishedDreams.forEach(d => {
      stats.push(`🔮 未完成的梦想: ${d.name} (进度${Math.round(d.progress)}%)`);
    });

    // Attribute highlights
    const maxAttr = Object.entries(GameState.attributes).sort((a, b) => b[1] - a[1])[0];
    const attrNames = { knowledge: '知识', creativity: '创造力', wealth: '财富', health: '健康', social: '社交', happiness: '幸福感' };
    stats.push(`🏆 最突出的品质: ${attrNames[maxAttr[0]]} (${maxAttr[1]})`);

    stats.forEach(s => {
      const div = document.createElement('div');
      div.className = 'stat-line';
      div.textContent = s;
      container.appendChild(div);
    });
  },

  // Generate life tags
  renderTags() {
    const container = document.getElementById('review-tags');
    container.innerHTML = '';

    const tags = [];
    const a = GameState.attributes;

    // Knowledge tags
    if (a.knowledge >= 70) tags.push('终身学习者');
    if (a.knowledge >= 90) tags.push('学识渊博');

    // Creativity tags
    if (a.creativity >= 70) tags.push('创意灵魂');
    if (GameState.getFlag('dream_painter_complete')) tags.push('画家');
    if (GameState.getFlag('dream_musician_complete')) tags.push('音乐家');
    if (GameState.getFlag('dream_write_book_complete')) tags.push('作家');

    // Wealth tags
    if (a.wealth >= 70) tags.push('财务自由');
    if (a.wealth <= 20) tags.push('淡泊名利');

    // Social tags
    if (a.social >= 70) tags.push('人缘极好');
    if (GameState.getFlag('married')) tags.push('好伴侣');
    if (GameState.getFlag('has_child')) tags.push('好父母');

    // Health tags
    if (a.health >= 60 && GameState.age >= 70) tags.push('健康长寿');

    // Happiness tags
    if (a.happiness >= 70) tags.push('幸福的人');
    if (a.happiness <= 30) tags.push('孤独的灵魂');

    // Special tags
    if (GameState.getFlag('dream_travel_world_complete')) tags.push('环游世界');
    if (GameState.getFlag('dream_entrepreneur_complete')) tags.push('创业者');
    if (GameState.hidden.fame >= 50) tags.push('小有名气');
    if (GameState.hidden.experience >= 80) tags.push('阅历丰富');

    // Regret tags
    const regretStatuses = GameState.statusCards.filter(c => c.statusId && c.statusId.startsWith('regret_'));
    if (regretStatuses.length >= 3) tags.push('满怀遗憾');
    if (regretStatuses.length === 0 && GameState.age >= 70) tags.push('无怨无悔');

    // Fallback tags
    if (tags.length === 0) {
      tags.push('平凡的一生');
    }
    if (a.happiness >= 50 && a.social >= 40) tags.push('平凡但充实');

    tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'review-tag';
      span.textContent = tag;
      container.appendChild(span);
    });
  },

  // Generate summary sentence
  renderSummary() {
    const container = document.getElementById('review-summary');
    const a = GameState.attributes;

    let summary = '';

    if (a.happiness >= 70 && a.social >= 50) {
      summary = '这是被爱包围的一生，温暖而充实。';
    } else if (a.creativity >= 70) {
      summary = '这是充满创造力的一生，你为世界留下了独特的印记。';
    } else if (a.knowledge >= 70) {
      summary = '这是追求真知的一生，智慧是你最珍贵的财富。';
    } else if (a.wealth >= 70) {
      summary = '这是物质丰盈的一生，但最珍贵的东西无法用钱衡量。';
    } else if (a.happiness <= 30) {
      summary = '这一路走来并不轻松，但你坚持到了最后。';
    } else if (a.social >= 70) {
      summary = '这是被朋友和家人环绕的一生，你从不孤单。';
    } else {
      summary = '平凡而真实的一生——这也许就是生活本来的模样。';
    }

    container.textContent = `「${summary}」`;
  }
};
