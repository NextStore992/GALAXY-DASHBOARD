
// Módulo de Busca Avançada
import { CONFIG } from '../core/config.js';

export class SearchModule {
  constructor() {
    this.searchInput = null;
    this.searchResults = null;
    this.products = [];
    this.debounceTimer = null;
    this.init();
  }

  async init() {
    this.searchInput = document.querySelector('.search-input');
    if (!this.searchInput) return;

    this.createSearchDropdown();
    this.attachEvents();
    await this.loadProducts();
  }

  async loadProducts() {
    // Em produção, buscar da API
    this.products = [
      { id: 1, name: "Conta Steam Premium", price: 29.90, category: "games", image: "https://via.placeholder.com/60x60" },
      { id: 2, name: "V-Bucks Fortnite", price: 45.00, category: "games", image: "https://via.placeholder.com/60x60" },
      { id: 3, name: "Robux Roblox", price: 35.00, category: "games", image: "https://via.placeholder.com/60x60" },
      { id: 4, name: "Netflix Premium", price: 120.00, category: "streaming", image: "https://via.placeholder.com/60x60" },
      { id: 5, name: "Spotify Premium", price: 19.90, category: "streaming", image: "https://via.placeholder.com/60x60" },
    ];
  }

  createSearchDropdown() {
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    dropdown.innerHTML = '<div class="search-results"></div>';
    this.searchInput.parentElement.appendChild(dropdown);
    this.searchResults = dropdown.querySelector('.search-results');
  }

  attachEvents() {
    this.searchInput.addEventListener('input', (e) => {
      clearTimeout(this.debounceTimer);
      const query = e.target.value.trim();

      if (query.length < 2) {
        this.hideResults();
        return;
      }

      this.debounceTimer = setTimeout(() => {
        this.performSearch(query);
      }, 300);
    });

    this.searchInput.addEventListener('focus', () => {
      if (this.searchInput.value.length >= 2) {
        this.showResults();
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) {
        this.hideResults();
      }
    });
  }

  performSearch(query) {
    const results = this.products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase())
    );

    this.renderResults(results, query);
    this.showResults();
  }

  renderResults(results, query) {
    if (results.length === 0) {
      this.searchResults.innerHTML = `
        <div class="search-empty">
          <i class="fas fa-search"></i>
          <p>Nenhum resultado para "${query}"</p>
        </div>
      `;
      return;
    }

    this.searchResults.innerHTML = results.map(product => `
      <a href="#product-${product.id}" class="search-result-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="search-result-info">
          <div class="search-result-name">${this.highlightQuery(product.name, query)}</div>
          <div class="search-result-price">R$ ${product.price.toFixed(2)}</div>
        </div>
      </a>
    `).join('');
  }

  highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  showResults() {
    document.querySelector('.search-dropdown').classList.add('active');
  }

  hideResults() {
    document.querySelector('.search-dropdown').classList.remove('active');
  }
}
