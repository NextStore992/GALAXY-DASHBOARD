
// Módulo de Newsletter
export class NewsletterModule {
  constructor() {
    this.subscribers = this.loadSubscribers();
  }

  loadSubscribers() {
    const saved = localStorage.getItem('newsletter_subscribers');
    return saved ? JSON.parse(saved) : [];
  }

  saveSubscriber(email) {
    if (this.subscribers.includes(email)) {
      return { success: false, message: 'Email já cadastrado!' };
    }

    if (!this.validateEmail(email)) {
      return { success: false, message: 'Email inválido!' };
    }

    this.subscribers.push(email);
    localStorage.setItem('newsletter_subscribers', JSON.stringify(this.subscribers));
    
    return { success: true, message: 'Inscrito com sucesso! 🎉' };
  }

  validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  render(container) {
    container.innerHTML = `
      <section class="newsletter-section">
        <div class="newsletter-content">
          <h2>
            <i class="fas fa-envelope"></i>
            Newsletter Exclusiva
          </h2>
          <p>Receba ofertas especiais, lançamentos e dicas direto no seu email!</p>
          
          <form class="newsletter-form" id="newsletter-form">
            <input 
              type="email" 
              class="newsletter-input" 
              placeholder="seu@email.com"
              required
              id="newsletter-email"
            >
            <button type="submit" class="newsletter-btn">
              <i class="fas fa-paper-plane"></i>
              Inscrever-se
            </button>
          </form>
          
          <div class="newsletter-success" id="newsletter-success"></div>
        </div>
      </section>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const successMsg = document.getElementById('newsletter-success');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const result = this.saveSubscriber(email);

      if (result.success) {
        emailInput.value = '';
        successMsg.textContent = result.message;
        successMsg.classList.add('show');
        this.showToast(result.message, 'success');
        
        setTimeout(() => successMsg.classList.remove('show'), 3000);
      } else {
        this.showToast(result.message, 'error');
      }
    });
  }

  showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}
