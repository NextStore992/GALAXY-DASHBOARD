
// Módulo de Checkout
import { CONFIG } from '../core/config.js';

export class CheckoutModule {
  constructor() {
    this.checkoutPage = document.getElementById('checkout-page');
    this.currentStep = 1;
    this.formData = {
      customer: {},
      shipping: {},
      payment: {}
    };

    if (this.checkoutPage) {
      this.loadCart();
      this.render();
    }
  }

  loadCart() {
    const saved = localStorage.getItem('cart');
    this.cartItems = saved ? JSON.parse(saved) : [];
  }

  getTotal() {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  render() {
    const subtotal = this.getTotal();
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    this.checkoutPage.innerHTML = `
      <div class="checkout-container">
        <h1 class="page-title">
          <i class="fas fa-lock"></i> Finalizar Compra
        </h1>

        <div class="checkout-steps">
          <div class="step ${this.currentStep >= 1 ? 'active' : ''} ${this.currentStep > 1 ? 'completed' : ''}">
            <div class="step-number">1</div>
            <span class="step-label">Dados</span>
          </div>
          <div class="step ${this.currentStep >= 2 ? 'active' : ''} ${this.currentStep > 2 ? 'completed' : ''}">
            <div class="step-number">2</div>
            <span class="step-label">Entrega</span>
          </div>
          <div class="step ${this.currentStep >= 3 ? 'active' : ''}">
            <div class="step-number">3</div>
            <span class="step-label">Pagamento</span>
          </div>
        </div>

        <div class="checkout-grid">
          <div class="checkout-form">
            ${this.renderStep()}
          </div>

          <div class="order-summary">
            <h2 class="summary-title">Resumo do Pedido</h2>
            
            <div class="summary-items">
              ${this.cartItems.map(item => this.renderSummaryItem(item)).join('')}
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
              <div class="summary-row total">
                <span>Total</span>
                <span>R$ ${total.toFixed(2)}</span>
              </div>
            </div>

            ${this.currentStep === 3 ? `
              <button class="place-order-btn">
                <i class="fas fa-check-circle"></i> Finalizar Pedido
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  renderStep() {
    switch(this.currentStep) {
      case 1:
        return this.renderCustomerInfo();
      case 2:
        return this.renderShippingInfo();
      case 3:
        return this.renderPaymentInfo();
      default:
        return '';
    }
  }

  renderCustomerInfo() {
    return `
      <div class="checkout-section">
        <h2 class="section-title">
          <i class="fas fa-user"></i> Dados Pessoais
        </h2>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nome Completo</label>
            <input type="text" class="form-input" name="fullName" required>
          </div>
          <div class="form-group">
            <label class="form-label">CPF</label>
            <input type="text" class="form-input" name="cpf" required>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">E-mail</label>
            <input type="email" class="form-input" name="email" required>
          </div>
          <div class="form-group">
            <label class="form-label">Telefone</label>
            <input type="tel" class="form-input" name="phone" required>
          </div>
        </div>

        <button class="btn-primary next-step">
          Continuar <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    `;
  }

  renderShippingInfo() {
    return `
      <div class="checkout-section">
        <h2 class="section-title">
          <i class="fas fa-truck"></i> Endereço de Entrega
        </h2>
        
        <div class="form-group">
          <label class="form-label">CEP</label>
          <input type="text" class="form-input" name="zipCode" required>
        </div>

        <div class="form-group">
          <label class="form-label">Endereço</label>
          <input type="text" class="form-input" name="address" required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Número</label>
            <input type="text" class="form-input" name="number" required>
          </div>
          <div class="form-group">
            <label class="form-label">Complemento</label>
            <input type="text" class="form-input" name="complement">
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Bairro</label>
            <input type="text" class="form-input" name="neighborhood" required>
          </div>
          <div class="form-group">
            <label class="form-label">Cidade</label>
            <input type="text" class="form-input" name="city" required>
          </div>
        </div>

        <div class="form-actions">
          <button class="btn-secondary prev-step">
            <i class="fas fa-arrow-left"></i> Voltar
          </button>
          <button class="btn-primary next-step">
            Continuar <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;
  }

  renderPaymentInfo() {
    return `
      <div class="checkout-section">
        <h2 class="section-title">
          <i class="fas fa-credit-card"></i> Forma de Pagamento
        </h2>
        
        <div class="payment-methods">
          <div class="payment-method active" data-method="credit">
            <i class="fas fa-credit-card"></i>
            <div>Cartão de Crédito</div>
          </div>
          <div class="payment-method" data-method="pix">
            <i class="fas fa-qrcode"></i>
            <div>Pix</div>
          </div>
          <div class="payment-method" data-method="boleto">
            <i class="fas fa-barcode"></i>
            <div>Boleto</div>
          </div>
        </div>

        <div class="payment-details">
          <div class="form-group">
            <label class="form-label">Número do Cartão</label>
            <input type="text" class="form-input" name="cardNumber" placeholder="0000 0000 0000 0000">
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Validade</label>
              <input type="text" class="form-input" name="cardExpiry" placeholder="MM/AA">
            </div>
            <div class="form-group">
              <label class="form-label">CVV</label>
              <input type="text" class="form-input" name="cardCvv" placeholder="000">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Nome no Cartão</label>
            <input type="text" class="form-input" name="cardName">
          </div>
        </div>

        <div class="form-actions">
          <button class="btn-secondary prev-step">
            <i class="fas fa-arrow-left"></i> Voltar
          </button>
        </div>
      </div>
    `;
  }

  renderSummaryItem(item) {
    return `
      <div class="summary-item">
        <img src="${item.image}" alt="${item.name}" class="summary-item-image">
        <div class="summary-item-details">
          <div class="summary-item-name">${item.name}</div>
          <div class="summary-item-qty">Qtd: ${item.quantity}</div>
        </div>
        <div class="summary-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    `;
  }

  attachEvents() {
    // Próximo passo
    const nextBtns = document.querySelectorAll('.next-step');
    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.validateStep()) {
          this.currentStep++;
          this.render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    // Passo anterior
    const prevBtns = document.querySelectorAll('.prev-step');
    prevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentStep--;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Métodos de pagamento
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
      method.addEventListener('click', () => {
        paymentMethods.forEach(m => m.classList.remove('active'));
        method.classList.add('active');
      });
    });

    // Finalizar pedido
    const placeOrderBtn = document.querySelector('.place-order-btn');
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener('click', () => {
        this.placeOrder();
      });
    }
  }

  validateStep() {
    const inputs = document.querySelectorAll('.checkout-section input[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#FF3B30';
        isValid = false;
      } else {
        input.style.borderColor = '';
      }
    });

    return isValid;
  }

  placeOrder() {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    
    if (!currentUser) {
      this.showNotification('Você precisa estar logado para finalizar a compra', 'error');
      setTimeout(() => window.location.href = '/', 2000);
      return;
    }

    this.showTermsModal();
  }

  showTermsModal() {
    const modal = document.createElement('div');
    modal.className = 'terms-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content terms-modal-content">
        <div class="terms-header">
          <i class="fas fa-file-contract"></i>
          <h2>Termos de Compra e Processamento</h2>
        </div>

        <div class="terms-content">
          <div class="terms-section">
            <h3><i class="fas fa-info-circle"></i> Processamento Manual</h3>
            <p>
              Este é um sistema de compra com <strong>processamento manual</strong>. 
              Nosso time irá verificar seu pagamento e processar seu pedido de forma personalizada.
            </p>
          </div>

          <div class="terms-section">
            <h3><i class="fas fa-clock"></i> Prazo de Entrega</h3>
            <p>
              Após a confirmação do pagamento, você terá seu produto entregue em até <strong>24 horas</strong>. 
              O produto será enviado para o e-mail cadastrado e também ficará disponível na seção 
              <strong>Perfil > Meus Pedidos</strong>, onde você poderá acompanhar o status do seu ticket.
            </p>
          </div>

          <div class="terms-section">
            <h3><i class="fas fa-qrcode"></i> Forma de Pagamento</h3>
            <p>
              O pagamento é realizado exclusivamente via <strong>PIX</strong>. 
              Após confirmar este pedido, você receberá um código PIX e QR Code para efetuar o pagamento.
              Assim que identificarmos o pagamento, seu pedido entrará em processamento.
            </p>
          </div>

          <div class="terms-section">
            <h3><i class="fas fa-headset"></i> Suporte e Garantia</h3>
            <p>
              Nossa equipe está disponível para atendê-lo durante todo o processo. 
              Caso tenha qualquer dúvida ou problema, entre em contato através do ticket do pedido 
              ou pelo nosso WhatsApp. Garantimos a entrega de todos os produtos adquiridos.
            </p>
          </div>

          <div class="terms-section">
            <h3><i class="fas fa-shield-alt"></i> Segurança e Privacidade</h3>
            <p>
              Seus dados pessoais são protegidos e utilizados apenas para processar seu pedido. 
              Não compartilhamos informações com terceiros. O pagamento via PIX é seguro e rastreável.
            </p>
          </div>

          <div class="terms-section highlight">
            <h3><i class="fas fa-exclamation-triangle"></i> Importante</h3>
            <ul>
              <li>Verifique se todos os dados do pedido estão corretos antes de prosseguir</li>
              <li>O código PIX tem validade de 24 horas</li>
              <li>Após o pagamento, aguarde a confirmação em seu ticket</li>
              <li>Não é possível cancelar o pedido após a confirmação do pagamento</li>
            </ul>
          </div>
        </div>

        <div class="terms-acceptance">
          <label class="checkbox-container">
            <input type="checkbox" id="accept-terms">
            <span class="checkmark"></span>
            Li e aceito os termos de compra e processamento
          </label>
        </div>

        <div class="terms-actions">
          <button class="btn-secondary cancel-order">
            <i class="fas fa-times"></i> Cancelar
          </button>
          <button class="btn-primary confirm-order" disabled>
            <i class="fas fa-check-circle"></i> Confirmar Pedido
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    const acceptCheckbox = modal.querySelector('#accept-terms');
    const confirmBtn = modal.querySelector('.confirm-order');
    const cancelBtn = modal.querySelector('.cancel-order');
    const overlay = modal.querySelector('.modal-overlay');

    acceptCheckbox.addEventListener('change', (e) => {
      confirmBtn.disabled = !e.target.checked;
    });

    confirmBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
      this.createOrder();
    });

    [cancelBtn, overlay].forEach(el => {
      el.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
      });
    });
  }

  createOrder() {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    const orderId = Date.now();
    const pixCode = this.generatePixCode();
    
    const order = {
      id: orderId,
      userId: currentUser.id,
      items: this.cartItems,
      total: this.getTotal() + (this.getTotal() > 100 ? 0 : 15),
      status: 'pending',
      pixCode: pixCode,
      createdAt: new Date().toISOString()
    };

    // Salvar pedido
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Limpar carrinho
    localStorage.removeItem('cart');

    // Mostrar confirmação
    this.showNotification('Pedido criado com sucesso!', 'success');
    
    setTimeout(() => {
      window.location.href = '/profile';
    }, 1500);
  }

  generatePixCode() {
    // Gera código PIX simulado
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 32; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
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
}
