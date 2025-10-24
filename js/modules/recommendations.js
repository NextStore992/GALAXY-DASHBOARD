
export class RecommendationEngine {
  constructor() {
    this.userHistory = this.loadUserHistory();
    this.productScores = new Map();
  }

  loadUserHistory() {
    const history = localStorage.getItem('userHistory');
    return history ? JSON.parse(history) : {
      viewed: [],
      purchased: [],
      wishlist: [],
      cart: [],
      searches: []
    };
  }

  saveUserHistory() {
    localStorage.setItem('userHistory', JSON.stringify(this.userHistory));
  }

  trackView(productId) {
    if (!this.userHistory.viewed.includes(productId)) {
      this.userHistory.viewed.unshift(productId);
      if (this.userHistory.viewed.length > 50) {
        this.userHistory.viewed.pop();
      }
      this.saveUserHistory();
    }
  }

  trackPurchase(productId) {
    if (!this.userHistory.purchased.includes(productId)) {
      this.userHistory.purchased.unshift(productId);
      this.saveUserHistory();
    }
  }

  trackSearch(query) {
    this.userHistory.searches.unshift(query);
    if (this.userHistory.searches.length > 20) {
      this.userHistory.searches.pop();
    }
    this.saveUserHistory();
  }

  getRecommendations(products, currentProductId = null, limit = 6) {
    this.calculateScores(products, currentProductId);
    
    const recommendations = Array.from(this.productScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id]) => products.find(p => p.id === id))
      .filter(p => p);

    return recommendations;
  }

  calculateScores(products, currentProductId) {
    this.productScores.clear();

    products.forEach(product => {
      if (product.id === currentProductId) return;

      let score = 0;

      // Produtos visualizados recentemente (peso: 1)
      const viewedIndex = this.userHistory.viewed.indexOf(product.id);
      if (viewedIndex !== -1) {
        score += (50 - viewedIndex) / 50;
      }

      // Produtos comprados (peso: 3)
      if (this.userHistory.purchased.includes(product.id)) {
        score += 3;
      }

      // Produtos na wishlist (peso: 2)
      if (this.userHistory.wishlist.includes(product.id)) {
        score += 2;
      }

      // Produtos no carrinho (peso: 2.5)
      if (this.userHistory.cart.includes(product.id)) {
        score += 2.5;
      }

      // Mesma categoria do produto atual (peso: 1.5)
      if (currentProductId) {
        const currentProduct = products.find(p => p.id === currentProductId);
        if (currentProduct && product.category === currentProduct.category) {
          score += 1.5;
        }
      }

      // Produtos com boa avaliação (peso: 0.5)
      if (product.rating >= 4.5) {
        score += 0.5;
      }

      // Produtos em promoção (peso: 0.3)
      if (product.discount > 0) {
        score += 0.3;
      }

      // Relevância das buscas (peso: 1)
      this.userHistory.searches.forEach((search, index) => {
        if (product.name.toLowerCase().includes(search.toLowerCase())) {
          score += (20 - index) / 20;
        }
      });

      this.productScores.set(product.id, score);
    });
  }

  renderRecommendations(products, currentProductId = null) {
    const recommendations = this.getRecommendations(products, currentProductId);
    
    if (recommendations.length === 0) {
      return '';
    }

    return `
      <section class="recommendations-section">
        <div class="section-header">
          <h2><i class="fas fa-magic"></i> Recomendado para Você</h2>
          <p>Produtos selecionados com base no seu interesse</p>
        </div>
        <div class="recommendations-grid">
          ${recommendations.map(product => this.renderRecommendationCard(product)).join('')}
        </div>
      </section>
    `;
  }

  renderRecommendationCard(product) {
    const discount = product.discount || 0;
    const finalPrice = product.price * (1 - discount / 100);
    
    return `
      <div class="recommendation-card" data-product-id="${product.id}">
        <div class="recommendation-badge">
          <i class="fas fa-star"></i>
          Recomendado
        </div>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="recommendation-info">
          <h3>${product.name}</h3>
          <div class="recommendation-rating">
            ${'★'.repeat(Math.floor(product.rating || 0))}${'☆'.repeat(5 - Math.floor(product.rating || 0))}
            <span>(${product.rating || 0})</span>
          </div>
          <div class="recommendation-price">
            ${discount > 0 ? `<span class="old-price">R$ ${product.price.toFixed(2)}</span>` : ''}
            <span class="current-price">R$ ${finalPrice.toFixed(2)}</span>
          </div>
          <button class="btn-add-cart" onclick="window.addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Adicionar
          </button>
        </div>
      </div>
    `;
  }
}
