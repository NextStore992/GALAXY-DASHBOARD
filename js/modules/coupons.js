
// Módulo de Cupons
export class CouponsModule {
  constructor() {
    this.coupons = [
      { code: 'BEMVINDO10', discount: 10, type: 'percentage', description: '10% de desconto' },
      { code: 'PRIMEIRACOMPRA', discount: 15, type: 'percentage', description: '15% OFF primeira compra' },
      { code: 'FRETE50', discount: 50, type: 'fixed', description: 'R$ 50 de desconto' },
      { code: 'VIP20', discount: 20, type: 'percentage', description: '20% para clientes VIP' }
    ];
    this.appliedCoupon = null;
  }

  render(container) {
    container.innerHTML = `
      <div class="coupon-section">
        <div class="coupon-header">
          <i class="fas fa-ticket-alt"></i>
          <span>Cupom de Desconto</span>
        </div>
        
        <div class="coupon-input-group">
          <input 
            type="text" 
            class="coupon-input" 
            id="coupon-input"
            placeholder="Digite seu cupom"
            maxlength="20"
          >
          <button class="apply-coupon-btn" id="apply-coupon">
            Aplicar
          </button>
        </div>

        <div id="coupon-status"></div>

        <div class="available-coupons">
          <p class="available-coupons-title">Cupons disponíveis:</p>
          ${this.coupons.map(c => `
            <span class="coupon-badge" data-code="${c.code}">
              <i class="fas fa-tag"></i>
              ${c.code} - ${c.description}
            </span>
          `).join('')}
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const input = document.getElementById('coupon-input');
    const applyBtn = document.getElementById('apply-coupon');
    
    applyBtn?.addEventListener('click', () => {
      this.applyCoupon(input.value.trim().toUpperCase());
    });

    input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.applyCoupon(input.value.trim().toUpperCase());
      }
    });

    const badges = document.querySelectorAll('.coupon-badge');
    badges.forEach(badge => {
      badge.addEventListener('click', () => {
        const code = badge.dataset.code;
        input.value = code;
        this.applyCoupon(code);
      });
    });
  }

  applyCoupon(code) {
    if (!code) {
      this.showStatus('Digite um cupom válido', 'error');
      return;
    }

    const coupon = this.coupons.find(c => c.code === code);
    
    if (!coupon) {
      this.showStatus('Cupom inválido ou expirado', 'error');
      return;
    }

    this.appliedCoupon = coupon;
    this.showAppliedCoupon();
    this.showStatus('Cupom aplicado com sucesso!', 'success');
    
    // Disparar evento para atualizar carrinho
    window.dispatchEvent(new CustomEvent('couponApplied', { detail: coupon }));
  }

  showAppliedCoupon() {
    const statusDiv = document.getElementById('coupon-status');
    const discount = this.appliedCoupon.type === 'percentage' 
      ? `${this.appliedCoupon.discount}%`
      : `R$ ${this.appliedCoupon.discount.toFixed(2)}`;

    statusDiv.innerHTML = `
      <div class="coupon-applied">
        <div class="coupon-applied-info">
          <i class="fas fa-check-circle"></i>
          <span>${this.appliedCoupon.code} - ${discount} de desconto</span>
        </div>
        <button class="coupon-remove-btn" id="remove-coupon">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `;

    document.getElementById('remove-coupon')?.addEventListener('click', () => {
      this.removeCoupon();
    });
  }

  removeCoupon() {
    this.appliedCoupon = null;
    document.getElementById('coupon-status').innerHTML = '';
    document.getElementById('coupon-input').value = '';
    window.dispatchEvent(new CustomEvent('couponRemoved'));
    this.showStatus('Cupom removido', 'info');
  }

  calculateDiscount(subtotal) {
    if (!this.appliedCoupon) return 0;

    if (this.appliedCoupon.type === 'percentage') {
      return subtotal * (this.appliedCoupon.discount / 100);
    } else {
      return this.appliedCoupon.discount;
    }
  }

  showStatus(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  getAppliedCoupon() {
    return this.appliedCoupon;
  }
}
