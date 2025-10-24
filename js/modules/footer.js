
// Módulo Footer
import { CONFIG } from '../core/config.js';

export class FooterModule {
  constructor() {
    this.footerElement = document.getElementById('main-footer');
    if (this.footerElement) {
      this.render();
    }
  }

  render() {
    this.footerElement.innerHTML = `
      <div class="footer-container">
        <div class="footer-logo">
          <img src="assets/logo.png" alt="${CONFIG.store.name}" class="footer-logo-image">
          <span class="logo-text">${CONFIG.store.name}</span>
        </div>
        
        <nav class="footer-nav">
          <a href="/" class="footer-link">Página Inicial</a>
          <a href="/products" class="footer-link">Produtos</a>
          <a href="/terms" class="footer-link">Termos de Serviço</a>
          <a href="/privacy" class="footer-link">Privacidade</a>
          <a href="${CONFIG.social.whatsapp}" target="_blank" class="footer-link">Suporte</a>
        </nav>
        
        <div class="footer-social">
          <a href="${CONFIG.social.instagram}" target="_blank" class="social-icon" aria-label="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="${CONFIG.social.discord}" target="_blank" class="social-icon" aria-label="Discord">
            <i class="fab fa-discord"></i>
          </a>
          <a href="${CONFIG.social.whatsapp}" target="_blank" class="social-icon" aria-label="WhatsApp">
            <i class="fab fa-whatsapp"></i>
          </a>
        </div>
        
        <p class="footer-copyright">
          Copyright ${new Date().getFullYear()} © ${CONFIG.store.name}. Todos os direitos reservados.
        </p>
      </div>
    `;
  }
}
