
// Módulo de Carrinho
import { CONFIG } from '../core/config.js';

export class CartModule {
  constructor() {
    this.cartItems = this.loadCart();
    this.cartPage = document.getElementById('cart-page');
    
    if (this.cartPage) {
      this.render();
    }
  }

  loadCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.updateCartCount();
  }

  addItem(product, quantity = 1) {
    const existing = this.cartItems.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cartItems.push({ ...product, quantity });
    }
    
    this.saveCart();
    this.render();
  }

  removeItem(productId) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCart();
    this.render();
  }

  updateQuantity(productId, quantity) {
    const item = this.cartItems.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.render();
    }
  }

  getTotal() {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  updateCartCount() {
    const count = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => el.textContent = count);
  }

  applyCoupon(code) {
    // Simulação de cupons
    const coupons = {
      'BEMVINDO': { discount: 10, type: 'percent' },
      'PRIMEIRACOMPRA': { discount: 15, type: 'percent' },
      'FRETE10': { discount: 10, type: 'fixed' }
    };

    return coupons[code.toUpperCase()] || null;
  }

  render() {
    if (!this.cartPage) return;

    if (this.cartItems.length === 0) {
      this.cartPage.innerHTML = `
        <div class="cart-container">
          <div class="empty-cart">
            <i class="fas fa-shopping-cart"></i>
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione produtos incríveis para começar suas compras!</p>
            <a href="/" class="btn-primary">
              <i class="fas fa-store"></i> Ir às Compras
            </a>
          </div>
        </div>
      `;
      return;
    }

    const subtotal = this.getTotal();
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    this.cartPage.innerHTML = `
      <div class="cart-container">
        <div class="cart-content">
          <div class="cart-items-section">
            <h1 class="cart-title">
              <i class="fas fa-shopping-cart"></i> Meu Carrinho
              <span class="items-count">${this.cartItems.length} ${this.cartItems.length === 1 ? 'item' : 'itens'}</span>
            </h1>

            <div class="cart-items">
              ${this.cartItems.map(item => this.renderCartItem(item)).join('')}
            </div>
          </div>

          <div class="cart-summary">
            <h2 class="summary-title">Resumo do Pedido</h2>

            <div class="coupon-section">
              <input type="text" class="coupon-input" placeholder="Código do cupom">
              <button class="coupon-btn">Aplicar</button>
            </div>

            <div class="summary-details">
              <div class="summary-row">
                <span>Subtotal</span>
                <span>R$ ${subtotal.toFixed(2)}</span>
              </div>
              <div class="summary-row">
                <span>Frete</span>
                <span>${shipping === 0 ? 'Grátis' : 'R$ ' + shipping.toFixed(2)}</span>
              </div>
              ${shipping === 0 ? '<div class="free-shipping-badge">🎉 Você ganhou frete grátis!</div>' : ''}
              <div class="summary-row total">
                <span>Total</span>
                <span>R$ ${total.toFixed(2)}</span>
              </div>
            </div>

            <button class="checkout-btn">
              <i class="fas fa-lock"></i> Finalizar Compra
            </button>

            <div class="security-badges">
              <div class="badge">
                <i class="fas fa-shield-alt"></i>
                <span>Compra Segura</span>
              </div>
              <div class="badge">
                <i class="fas fa-truck"></i>
                <span>Entrega Rápida</span>
              </div>
            </div>
          </div>
        </div>

        <div class="continue-shopping">
          <a href="/" class="continue-link">
            <i class="fas fa-arrow-left"></i> Continuar Comprando
          </a>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  renderCartItem(item) {
    return `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="item-image">
        
        <div class="item-details">
          <h3 class="item-name">${item.name}</h3>
          <p class="item-category">${item.category}</p>
        </div>

        <div class="item-quantity">
          <button class="qty-btn minus" data-id="${item.id}">
            <i class="fas fa-minus"></i>
          </button>
          <input type="number" class="qty-input" value="${item.quantity}" min="1" data-id="${item.id}">
          <button class="qty-btn plus" data-id="${item.id}">
            <i class="fas fa-plus"></i>
          </button>
        </div>

        <div class="item-price">R$ ${(item.price * item.quantity).toFixed(2)}</div>

        <button class="remove-item" data-id="${item.id}">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
  }

  attachEvents() {
    // Remover item
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        this.removeItem(id);
      });
    });

    // Atualizar quantidade
    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const item = this.cartItems.find(i => i.id === id);
        if (item) this.updateQuantity(id, item.quantity - 1);
      });
    });

    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const item = this.cartItems.find(i => i.id === id);
        if (item) this.updateQuantity(id, item.quantity + 1);
      });
    });

    document.querySelectorAll('.qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = parseInt(e.target.dataset.id);
        const quantity = parseInt(e.target.value);
        this.updateQuantity(id, quantity);
      });
    });

    // Cupom
    const couponBtn = document.querySelector('.coupon-btn');
    if (couponBtn) {
      couponBtn.addEventListener('click', () => {
        const input = document.querySelector('.coupon-input');
        const code = input.value.trim();
        const coupon = this.applyCoupon(code);
        
        if (coupon) {
          this.showNotification('Cupom aplicado com sucesso!', 'success');
        } else {
          this.showNotification('Cupom inválido', 'error');
        }
      });
    }

    // Checkout
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        window.location.href = '/checkout';
      });
    }
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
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
