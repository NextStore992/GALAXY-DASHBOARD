
// Módulo de Tema
export class ThemeModule {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'dark';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.render();
  }

  render() {
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle';
    toggle.setAttribute('aria-label', 'Alternar tema');
    toggle.innerHTML = `<i class="fas fa-${this.currentTheme === 'dark' ? 'sun' : 'moon'}"></i>`;
    
    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
      this.toggleTheme();
    });
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(this.currentTheme);
    localStorage.setItem('theme', this.currentTheme);

    const toggle = document.querySelector('.theme-toggle i');
    if (toggle) {
      toggle.className = `fas fa-${this.currentTheme === 'dark' ? 'sun' : 'moon'}`;
    }

    this.showNotification(`Tema ${this.currentTheme === 'dark' ? 'escuro' : 'claro'} ativado`, 'success');
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}
