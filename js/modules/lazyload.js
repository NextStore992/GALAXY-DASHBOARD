
// Módulo de Lazy Loading
export class LazyLoadModule {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.loadImage(entry.target);
            }
          });
        },
        {
          rootMargin: '50px'
        }
      );

      this.observeImages();
    } else {
      // Fallback para navegadores sem IntersectionObserver
      this.loadAllImages();
    }
  }

  observeImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => this.observer.observe(img));
  }

  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;

    img.src = src;
    img.classList.add('blur-up');
    
    img.onload = () => {
      img.removeAttribute('data-src');
      img.classList.add('loaded');
      this.observer.unobserve(img);
    };
  }

  loadAllImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => this.loadImage(img));
  }

  refresh() {
    this.observeImages();
  }
}
