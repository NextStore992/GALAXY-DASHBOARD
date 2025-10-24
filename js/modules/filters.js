
export class FilterManager {
  constructor() {
    this.filters = {
      priceRange: { min: 0, max: Infinity },
      category: 'all',
      rating: 0,
      sortBy: 'featured',
      inStock: false
    };
    this.products = [];
    this.filteredProducts = [];
    this.onFilterChange = null;
  }

  setProducts(products) {
    this.products = products;
    this.applyFilters();
  }

  updateFilter(filterType, value) {
    if (filterType === 'priceRange') {
      this.filters.priceRange = value;
    } else {
      this.filters[filterType] = value;
    }
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.products];

    // Filtro de preço
    filtered = filtered.filter(p => {
      const price = p.price;
      return price >= this.filters.priceRange.min && price <= this.filters.priceRange.max;
    });

    // Filtro de categoria
    if (this.filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === this.filters.category);
    }

    // Filtro de avaliação
    if (this.filters.rating > 0) {
      filtered = filtered.filter(p => (p.rating || 0) >= this.filters.rating);
    }

    // Filtro de estoque
    if (this.filters.inStock) {
      filtered = filtered.filter(p => p.stock > 0);
    }

    // Ordenação
    filtered = this.sortProducts(filtered, this.filters.sortBy);

    this.filteredProducts = filtered;
    if (this.onFilterChange) {
      this.onFilterChange(this.filteredProducts);
    }
  }

  sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'rating':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'newest':
        return sorted.sort((a, b) => (b.id || 0) - (a.id || 0));
      case 'popular':
        return sorted.sort((a, b) => (b.sales || 0) - (a.sales || 0));
      default:
        return sorted;
    }
  }

  renderFilters() {
    return `
      <div class="filters-container">
        <div class="filters-header">
          <h3><i class="fas fa-filter"></i> Filtros</h3>
          <button class="btn-clear-filters" onclick="window.filterManager.clearFilters()">
            Limpar
          </button>
        </div>

        <div class="filter-section">
          <h4>Ordenar por</h4>
          <select class="filter-select" onchange="window.filterManager.updateFilter('sortBy', this.value)">
            <option value="featured">Destaques</option>
            <option value="price-asc">Menor Preço</option>
            <option value="price-desc">Maior Preço</option>
            <option value="name-asc">Nome (A-Z)</option>
            <option value="name-desc">Nome (Z-A)</option>
            <option value="rating">Avaliação</option>
            <option value="newest">Mais Recentes</option>
            <option value="popular">Mais Populares</option>
          </select>
        </div>

        <div class="filter-section">
          <h4>Faixa de Preço</h4>
          <div class="price-range">
            <input type="number" id="min-price" placeholder="Mín" min="0">
            <span>até</span>
            <input type="number" id="max-price" placeholder="Máx" min="0">
            <button onclick="window.filterManager.applyPriceRange()">
              <i class="fas fa-check"></i>
            </button>
          </div>
        </div>

        <div class="filter-section">
          <h4>Categoria</h4>
          <select class="filter-select" onchange="window.filterManager.updateFilter('category', this.value)">
            <option value="all">Todas</option>
            <option value="hardware">Hardware</option>
            <option value="perifericos">Periféricos</option>
            <option value="games">Games</option>
            <option value="acessorios">Acessórios</option>
          </select>
        </div>

        <div class="filter-section">
          <h4>Avaliação Mínima</h4>
          <div class="rating-filter">
            ${[5, 4, 3, 2, 1].map(rating => `
              <label class="rating-option">
                <input type="radio" name="rating" value="${rating}" 
                  onchange="window.filterManager.updateFilter('rating', ${rating})">
                <span>${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</span>
                <span>${rating}+ estrelas</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="filter-section">
          <label class="checkbox-filter">
            <input type="checkbox" onchange="window.filterManager.updateFilter('inStock', this.checked)">
            <span>Apenas em estoque</span>
          </label>
        </div>
      </div>
    `;
  }

  applyPriceRange() {
    const min = parseFloat(document.getElementById('min-price').value) || 0;
    const max = parseFloat(document.getElementById('max-price').value) || Infinity;
    this.updateFilter('priceRange', { min, max });
  }

  clearFilters() {
    this.filters = {
      priceRange: { min: 0, max: Infinity },
      category: 'all',
      rating: 0,
      sortBy: 'featured',
      inStock: false
    };
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    document.querySelectorAll('.filter-select').forEach(select => {
      select.value = select.options[0].value;
    });
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.checked = false;
    });
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
      checkbox.checked = false;
    });
    this.applyFilters();
  }
}
