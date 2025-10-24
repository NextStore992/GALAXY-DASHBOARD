
// Módulo de Comparação de Produtos
export class ProductCompareModule {
  constructor() {
    this.compareList = this.loadCompareList();
    this.maxCompare = 4;
  }

  loadCompareList() {
    const saved = localStorage.getItem('compareList');
    return saved ? JSON.parse(saved) : [];
  }

  saveCompareList() {
    localStorage.setItem('compareList', JSON.stringify(this.compareList));
    this.updateBadge();
  }

  addToCompare(product) {
    if (this.compareList.length >= this.maxCompare) {
      this.showNotification(`Você pode comparar no máximo ${this.maxCompare} produtos`, 'warning');
      return false;
    }

    if (this.compareList.find(p => p.id === product.id)) {
      this.showNotification('Produto já está na comparação', 'info');
      return false;
    }

    this.compareList.push(product);
    this.saveCompareList();
    this.showNotification('Produto adicionado à comparação', 'success');
    return true;
  }

  removeFromCompare(productId) {
    this.compareList = this.compareList.filter(p => p.id !== productId);
    this.saveCompareList();
  }

  updateBadge() {
    const badge = document.querySelector('.compare-badge');
    if (badge) {
      badge.textContent = this.compareList.length;
      badge.style.display = this.compareList.length > 0 ? 'flex' : 'none';
    }
  }

  render(container) {
    if (this.compareList.length === 0) {
      container.innerHTML = `
        <div class="empty-compare">
          <i class="fas fa-balance-scale"></i>
          <h3>Nenhum produto para comparar</h3>
          <p>Adicione produtos para comparar suas características</p>
          <a href="/" class="btn-primary">
            <i class="fas fa-shopping-cart"></i>
            Ver Produtos
          </a>
        </div>
      `;
      return;
    }

    const features = this.extractFeatures();

    container.innerHTML = `
      <div class="compare-container">
        <div class="compare-header">
          <h2><i class="fas fa-balance-scale"></i> Comparar Produtos</h2>
          <button class="btn-clear-compare" id="clear-compare">
            <i class="fas fa-trash"></i>
            Limpar Comparação
          </button>
        </div>

        <div class="compare-grid">
          ${this.compareList.map(product => `
            <div class="compare-product-card">
              <button class="remove-compare-btn" data-id="${product.id}">
                <i class="fas fa-times"></i>
              </button>
              <img src="${product.image}" alt="${product.name}">
              <h3>${product.name}</h3>
              <div class="compare-price">R$ ${product.price.toFixed(2)}</div>
              <button class="btn-add-cart" data-id="${product.id}">
                <i class="fas fa-cart-plus"></i>
                Adicionar ao Carrinho
              </button>
            </div>
          `).join('')}
        </div>

        <div class="compare-features">
          <h3>Comparação de Características</h3>
          <table class="compare-table">
            <tbody>
              ${features.map(feature => `
                <tr>
                  <td class="feature-name">${feature.name}</td>
                  ${this.compareList.map(product => `
                    <td>${product[feature.key] || '-'}</td>
                  `).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  extractFeatures() {
    return [
      { name: 'Categoria', key: 'category' },
      { name: 'Avaliação', key: 'rating' },
      { name: 'Preço', key: 'price' },
      { name: 'Em Estoque', key: 'inStock' }
    ];
  }

  attachEvents() {
    document.querySelectorAll('.remove-compare-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        this.removeFromCompare(id);
        window.location.reload();
      });
    });

    document.getElementById('clear-compare')?.addEventListener('click', () => {
      this.compareList = [];
      this.saveCompareList();
      window.location.reload();
    });
  }

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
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
