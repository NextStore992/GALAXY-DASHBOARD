
// Módulo Hero Banner
import { CONFIG } from '../core/config.js';

export class HeroModule {
  constructor() {
    this.mainContent = document.getElementById('main-content');
    this.currentSlide = 0;
    this.autoPlayInterval = null;
    
    if (this.mainContent) {
      this.render();
      this.initCarousel();
    }
  }

  render() {
    const slides = CONFIG.hero.slides.filter(s => s.src);
    
    this.mainContent.innerHTML = `
      <section class="hero-banner">
        <div class="hero-content">
          <div class="hero-text">
            <span class="quality-badge">
              <i class="fas fa-star"></i> Destaque
            </span>
            <h1>${CONFIG.store.tagline}</h1>
            <p>${CONFIG.store.description}</p>
            
            <div class="hero-buttons">
              <button class="btn-primary" id="explore-btn">
                <i class="fas fa-store"></i> Explorar Catálogo
              </button>
              <a href="${CONFIG.social.whatsapp}" target="_blank" class="btn-secondary">
                <i class="fab fa-whatsapp"></i> Grupo WhatsApp
              </a>
            </div>
            
            <div class="hero-features">
              <span><i class="fas fa-money-bill"></i> Preço Baixo</span>
              <span><i class="fas fa-headset"></i> Suporte 24/7</span>
              <span><i class="fas fa-rocket"></i> Envio Rápido</span>
            </div>
          </div>
          
          <div class="hero-carousel">
            <div class="carousel-track">
              ${slides.map((slide, i) => `
                <a href="${slide.href || '#'}" class="carousel-slide ${i === 0 ? 'active' : ''}" ${slide.href ? 'target="_blank"' : ''}>
                  <img src="${slide.src}" alt="Banner ${i + 1}" class="carousel-image">
                </a>
              `).join('')}
            </div>
            
            ${slides.length > 1 ? `
              <button class="carousel-arrow prev" aria-label="Anterior">
                <i class="fas fa-chevron-left"></i>
              </button>
              <button class="carousel-arrow next" aria-label="Próximo">
                <i class="fas fa-chevron-right"></i>
              </button>
              
              <div class="carousel-dots">
                ${slides.map((_, i) => `
                  <button class="dot ${i === 0 ? 'active' : ''}" data-slide="${i}"></button>
                `).join('')}
              </div>
              
              <div class="carousel-progress">
                <div class="progress-bar"></div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
      
      <section id="products" class="products-section">
        <!-- Produtos serão carregados aqui -->
      </section>
    `;
    
    this.attachEvents();
  }

  initCarousel() {
    const slides = CONFIG.hero.slides.filter(s => s.src);
    if (slides.length <= 1) return;
    
    this.startAutoPlay();
  }

  showSlide(index) {
    const slides = this.mainContent.querySelectorAll('.carousel-slide');
    const dots = this.mainContent.querySelectorAll('.dot');
    const progressBar = this.mainContent.querySelector('.progress-bar');
    
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    
    this.currentSlide = index;
    
    // Anima progress bar
    if (progressBar) {
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      setTimeout(() => {
        progressBar.style.transition = `width ${CONFIG.hero.autoPlayDuration}ms linear`;
        progressBar.style.width = '100%';
      }, 50);
    }
  }

  nextSlide() {
    const totalSlides = CONFIG.hero.slides.filter(s => s.src).length;
    this.showSlide((this.currentSlide + 1) % totalSlides);
  }

  prevSlide() {
    const totalSlides = CONFIG.hero.slides.filter(s => s.src).length;
    this.showSlide((this.currentSlide - 1 + totalSlides) % totalSlides);
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, CONFIG.hero.autoPlayDuration);
  }

  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  }

  attachEvents() {
    // Setas
    this.mainContent.querySelector('.carousel-arrow.prev')?.addEventListener('click', () => {
      this.prevSlide();
      this.resetAutoPlay();
    });
    
    this.mainContent.querySelector('.carousel-arrow.next')?.addEventListener('click', () => {
      this.nextSlide();
      this.resetAutoPlay();
    });
    
    // Dots
    this.mainContent.querySelectorAll('.dot').forEach((dot, i) => {
      dot.addEventListener('click', () => {
        this.showSlide(i);
        this.resetAutoPlay();
      });
    });
    
    // Botão explorar
    document.getElementById('explore-btn')?.addEventListener('click', () => {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
