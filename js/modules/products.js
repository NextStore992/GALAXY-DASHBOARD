// Módulo de Produtos
import { CONFIG } from '../core/config.js';

export class ProductsModule {
  constructor() {
    this.productsSection = document.getElementById('products');
    this.products = [];

    if (this.productsSection) {
      this.loadProducts();
    }
  }

  async loadProducts() {
    try {
      // TODO: Integrar com API do painel administrativo
      // Exemplo de chamada à API:
      // const response = await fetch(`${CONFIG.apiUrl}/products`);
      // this.products = await response.json();
      
      // Por enquanto, os produtos serão adicionados através do painel
      this.products = [];
      
      this.render();
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
      this.showNotification('Erro ao carregar produtos. Tente novamente mais tarde.', 'error');
    }
  }

  render() {
    const featuredProducts = this.products.filter(p => p.featured);

    this.productsSection.innerHTML = `
      <div class="products-container">
        <div class="section-header">
          <h2 class="section-title">
            <i class="fas fa-fire"></i> Produtos em Destaque
          </h2>
          <div class="section-controls">
            <div class="section-filters">
              <button class="filter-btn active" data-filter="all">Todos</button>
              <button class="filter-btn" data-filter="games">Games</button>
              <button class="filter-btn" data-filter="streaming">Streaming</button>
              <button class="filter-btn" data-filter="social">Social</button>
            </div>
            <select class="sort-select" id="sort-products">
              <option value="featured">Destaques</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
              <option value="name-asc">A-Z</option>
              <option value="name-desc">Z-A</option>
            </select>
          </div>
        </div>

        <div class="products-grid">
          ${this.products.map(product => this.createProductCard(product)).join('')}
        </div>
      </div>
    `;

    this.attachEvents();
  }

  createProductCard(product) {
    return `
      <div class="product-card" data-category="${product.category}" data-id="${product.id}">
        ${product.featured ? '<div class="product-badge">Destaque</div>' : ''}

        <div class="product-image-wrapper">
          <img src="${product.image}" alt="${product.name}" class="product-image">
          <div class="product-overlay">
            <button class="quick-view-btn" data-id="${product.id}">
              <i class="fas fa-eye"></i> Ver Detalhes
            </button>
          </div>
        </div>

        <div class="product-info">
          <h3 class="product-title">${product.name}</h3>

          <div class="product-footer">
            <div class="product-price-wrapper">
              <span class="product-price">R$ ${product.price.toFixed(2)}</span>
            </div>

            <button class="add-to-cart-btn" data-id="${product.id}">
              <i class="fas fa-shopping-cart"></i> Adicionar
            </button>
          </div>
        </div>
      </div>
    `;
  }

  attachEvents() {
    // Filtros
    const filterBtns = this.productsSection.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.filterProducts(e.target.dataset.filter);
      });
    });

    // Ordenação
    const sortSelect = this.productsSection.querySelector('#sort-products');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.sortProducts(e.target.value);
      });
    }

    // Adicionar ao carrinho
    const addBtns = this.productsSection.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.currentTarget.dataset.id);
        this.addToCart(productId);
      });
    });

    // Ver detalhes
    const viewBtns = this.productsSection.querySelectorAll('.quick-view-btn');
    viewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.currentTarget.dataset.id);
        this.showProductDetails(productId);
      });
    });
  }

  filterProducts(category) {
    const cards = this.productsSection.querySelectorAll('.product-card');

    cards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 300);
      }
    });
  }

  sortProducts(sortBy) {
    let sortedProducts = [...this.products];

    switch(sortBy) {
      case 'price-asc':
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'featured':
      default:
        sortedProducts.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    const grid = this.productsSection.querySelector('.products-grid');
    grid.innerHTML = sortedProducts.map(product => this.createProductCard(product)).join('');

    // Re-anexar eventos
    this.attachProductEvents();
  }

  attachProductEvents() {
    // Adicionar ao carrinho
    const addBtns = this.productsSection.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.currentTarget.dataset.id);
        this.addToCart(productId);
      });
    });

    // Ver detalhes
    const viewBtns = this.productsSection.querySelectorAll('.quick-view-btn');
    viewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.currentTarget.dataset.id);
        this.showProductDetails(productId);
      });
    });
  }

  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    // Atualizar contador do carrinho
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      const current = parseInt(cartCount.textContent) || 0;
      cartCount.textContent = current + 1;
    }

    // Feedback visual
    this.showNotification(`${product.name} adicionado ao carrinho!`, 'success');
  }

  showProductDetails(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <button class="modal-close">
          <i class="fas fa-times"></i>
        </button>

        <div class="modal-body">
          <img src="${product.image}" alt="${product.name}" class="modal-image">

          <div class="modal-info">
            <h2>${product.name}</h2>
            <p class="modal-category">Categoria: ${product.category}</p>
            <p class="modal-description">
              Produto de alta qualidade com entrega imediata. 
              Suporte 24/7 disponível para qualquer dúvida.
            </p>

            <div class="modal-price">R$ ${product.price.toFixed(2)}</div>

            <div class="modal-actions">
              <button class="btn-primary modal-add-cart" data-id="${product.id}">
                <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
              </button>
              <a href="${CONFIG.social.whatsapp}" target="_blank" class="btn-secondary">
                <i class="fab fa-whatsapp"></i> Dúvidas? Fale Conosco
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    // Eventos do modal
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    const addBtn = modal.querySelector('.modal-add-cart');

    [closeBtn, overlay].forEach(el => {
      el?.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
      });
    });

    addBtn?.addEventListener('click', () => {
      this.addToCart(productId);
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    });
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

  // Adicionar newsletter após produtos
  addNewsletter() {
    const { NewsletterModule } = require('./newsletter.js'); // Assumindo que newsletter.js exporta NewsletterModule
    const newsletterContainer = document.createElement('div');
    this.productsSection.appendChild(newsletterContainer); // Adiciona o container no final da seção de produtos

    const newsletter = new NewsletterModule();
    newsletter.render(newsletterContainer); // Renderiza o módulo de newsletter no container criado
  }
}