
// Módulo Pop-ups
export class PopupModule {
  constructor() {
    this.names = ['Rhuan S.', 'Maria C.', 'João P.', 'Ana B.', 'Lucas M.'];
    this.render();
    this.startCycle();
  }

  render() {
    const popup = document.createElement('div');
    popup.className = 'sales-popup';
    popup.innerHTML = `
      <div class="popup-icon">
        <i class="fas fa-shopping-cart"></i>
      </div>
      <div class="popup-text">
        <strong class="popup-name"></strong> se tornou cliente
      </div>
    `;
    document.body.appendChild(popup);
    this.popup = popup;
  }

  show() {
    const randomName = this.names[Math.floor(Math.random() * this.names.length)];
    const nameElement = this.popup.querySelector('.popup-name');
    
    if (nameElement) {
      nameElement.textContent = randomName;
      this.popup.classList.add('show');
      
      setTimeout(() => {
        this.popup.classList.remove('show');
      }, 4000);
    }
  }

  startCycle() {
    setTimeout(() => {
      this.show();
      const nextInterval = Math.random() * (15000 - 7000) + 7000;
      setTimeout(() => this.startCycle(), nextInterval);
    }, 5000);
  }
}
