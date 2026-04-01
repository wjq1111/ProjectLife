// ==========================================
// Drag & Drop System
// ==========================================

const DragDrop = {
  draggedCard: null,
  draggedEl: null,

  init() {
    // Setup drop zones
    const discardArea = document.getElementById('discard-area');
    const permanentZone = document.getElementById('permanent-zone');
    const holdingZone = document.getElementById('holding-zone');

    // Discard zone
    discardArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      discardArea.classList.add('drag-over');
    });
    discardArea.addEventListener('dragleave', () => {
      discardArea.classList.remove('drag-over');
    });
    discardArea.addEventListener('drop', (e) => {
      e.preventDefault();
      discardArea.classList.remove('drag-over');
      if (this.draggedCard) {
        this.handleDiscard(this.draggedCard);
      }
    });

    // Permanent zone (drop events to execute)
    permanentZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      permanentZone.classList.add('drop-target');
    });
    permanentZone.addEventListener('dragleave', () => {
      permanentZone.classList.remove('drop-target');
    });
    permanentZone.addEventListener('drop', (e) => {
      e.preventDefault();
      permanentZone.classList.remove('drop-target');
      if (this.draggedCard && this.draggedCard.type === 'event') {
        UI.showEventChoice(this.draggedCard);
      }
    });

    // Holding zone
    holdingZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      holdingZone.classList.add('drop-target');
    });
    holdingZone.addEventListener('dragleave', () => {
      holdingZone.classList.remove('drop-target');
    });
    holdingZone.addEventListener('drop', (e) => {
      e.preventDefault();
      holdingZone.classList.remove('drop-target');
    });
  },

  // Setup drag events on a card element
  setupCard(el, card) {
    if (card.draggable === false) return;

    el.addEventListener('dragstart', (e) => {
      this.draggedCard = card;
      this.draggedEl = el;
      el.classList.add('dragging');
      e.dataTransfer.setData('text/plain', card.id);
      e.dataTransfer.effectAllowed = 'move';
    });

    el.addEventListener('dragend', () => {
      el.classList.remove('dragging');
      this.draggedCard = null;
      this.draggedEl = null;
      // Clean up all drop targets
      document.querySelectorAll('.drop-target, .drag-over').forEach(el => {
        el.classList.remove('drop-target', 'drag-over');
      });
    });
  },

  // Handle discarding a card
  handleDiscard(card) {
    if (card.type === 'event') {
      if (card.forceEvent) {
        Utils.notify('强制事件不能拒绝！', 'negative');
        return;
      }
      UI.discardEvent(card);
    } else if (card.type === 'dream') {
      Dreams.abandon(card.id);
      UI.renderBoard();
    }
    // Resources and bonds cannot be discarded easily
  }
};
