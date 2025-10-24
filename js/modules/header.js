// Módulo Header
import { CONFIG } from '../core/config.js';

export class HeaderModule {
  constructor() {
    this.headerElement = document.getElementById('main-header');
    if (this.headerElement) {
      this.render();
      this.attachEvents();
    }
  }

  render() {
    this.headerElement.innerHTML = `
      <div class="header-container">
        <div class="header-logo">
          <img src="assets/logo.png" alt="${CONFIG.store.name}" class="logo-image">
          <span class="logo-text">${CONFIG.store.name}</span>
        </div>

        <nav class="header-nav">
          <a href="/" class="nav-link active">Início</a>
          <a href="#products" class="nav-link">Produtos</a>
          <a href="#about" class="nav-link">Sobre</a>
          <a href="#contact" class="nav-link">Contato</a>
        </nav>

        <div class="header-search">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" class="search-input" placeholder="Buscar produtos...">
          </div>
        </div>

        <div class="header-actions">
          <button class="icon-btn wishlist-btn" aria-label="Favoritos">
            <i class="fas fa-heart"></i>
            <span class="wishlist-count">0</span>
          </button>
          <button class="header-btn auth-button">
            <i class="fas fa-sign-in-alt"></i> <span>Entrar</span>
          </button>
          <a href="/cart" class="icon-btn cart-btn" aria-label="Carrinho">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count">0</span>
          </a>
        </div>

        <button class="mobile-menu-toggle" aria-label="Menu">
          <i class="fas fa-bars"></i>
        </button>
      </div>
    `;
  }

  attachEvents() {
    const mobileToggle = this.headerElement.querySelector('.mobile-menu-toggle');
    const nav = this.headerElement.querySelector('.header-nav');

    mobileToggle?.addEventListener('click', () => {
      nav?.classList.toggle('active');
    });

    // Scroll header effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        this.headerElement.classList.add('scrolled');
      } else {
        this.headerElement.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    });
  }
}