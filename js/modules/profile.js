
// Módulo de Perfil do Usuário
import { CONFIG } from '../core/config.js';

export class ProfileModule {
  constructor() {
    this.profilePage = document.getElementById('profile-page');
    this.currentUser = JSON.parse(localStorage.getItem('user'));
    
    if (this.profilePage) {
      if (!this.currentUser) {
        window.location.href = '/';
        return;
      }
      this.loadOrders();
      this.render();
    }
  }

  loadOrders() {
    const saved = localStorage.getItem('orders');
    this.orders = saved ? JSON.parse(saved) : [];
    // Filtrar apenas pedidos do usuário atual
    this.orders = this.orders.filter(o => o.userId === this.currentUser.id);
  }

  render() {
    this.profilePage.innerHTML = `
      <div class="profile-container">
        <div class="profile-sidebar">
          <div class="profile-card">
            <div class="profile-avatar">
              <i class="fas fa-user-circle"></i>
            </div>
            <h2 class="profile-name">${this.currentUser.name}</h2>
            <p class="profile-email">${this.currentUser.email}</p>
          </div>

          <nav class="profile-nav">
            <button class="profile-nav-item active" data-section="orders">
              <i class="fas fa-receipt"></i> Meus Pedidos
            </button>
            <button class="profile-nav-item" data-section="profile">
              <i class="fas fa-user"></i> Meu Perfil
            </button>
            <button class="profile-nav-item" data-section="addresses">
              <i class="fas fa-map-marker-alt"></i> Endereços
            </button>
            <button class="profile-nav-item logout-btn">
              <i class="fas fa-sign-out-alt"></i> Sair
            </button>
          </nav>
        </div>

        <div class="profile-content">
          <div class="profile-section active" id="orders-section">
            ${this.renderOrders()}
          </div>

          <div class="profile-section" id="profile-section">
            ${this.renderProfileEdit()}
          </div>

          <div class="profile-section" id="addresses-section">
            ${this.renderAddresses()}
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  renderOrders() {
    if (this.orders.length === 0) {
      return `
        <div class="empty-state">
          <i class="fas fa-shopping-bag"></i>
          <h3>Nenhum pedido ainda</h3>
          <p>Você ainda não fez nenhum pedido.</p>
          <a href="/" class="btn-primary">
            <i class="fas fa-store"></i> Ir às Compras
          </a>
        </div>
      `;
    }

    return `
      <h2 class="section-title">
        <i class="fas fa-receipt"></i> Meus Pedidos
      </h2>
      
      <div class="orders-list">
        ${this.orders.map(order => this.renderOrderCard(order)).join('')}
      </div>
    `;
  }

  renderOrderCard(order) {
    const statusConfig = {
      pending: { label: 'Aguardando Pagamento', icon: 'clock', color: '#FFA500' },
      processing: { label: 'Processando', icon: 'spinner', color: '#4682B4' },
      completed: { label: 'Entregue', icon: 'check-circle', color: '#4CAF50' },
      cancelled: { label: 'Cancelado', icon: 'times-circle', color: '#FF3B30' }
    };

    const status = statusConfig[order.status] || statusConfig.pending;
    const hoursRemaining = this.calculateHoursRemaining(order.createdAt);

    return `
      <div class="order-card" data-id="${order.id}">
        <div class="order-header">
          <div class="order-info">
            <span class="order-number">Pedido #${order.id}</span>
            <span class="order-date">${new Date(order.createdAt).toLocaleDateString('pt-BR')}</span>
          </div>
          <div class="order-status" style="background: ${status.color}15; color: ${status.color}">
            <i class="fas fa-${status.icon}"></i>
            ${status.label}
          </div>
        </div>

        ${order.status === 'pending' ? `
          <div class="order-alert">
            <i class="fas fa-info-circle"></i>
            <div>
              <strong>Pagamento Pendente</strong>
              <p>Complete o pagamento via PIX para processar seu pedido.</p>
            </div>
          </div>
        ` : ''}

        ${order.status === 'processing' ? `
          <div class="order-countdown">
            <i class="fas fa-hourglass-half"></i>
            <span>Seu produto será entregue em até <strong>${hoursRemaining}h</strong></span>
          </div>
        ` : ''}

        <div class="order-items">
          ${order.items.map(item => `
            <div class="order-item">
              <img src="${item.image}" alt="${item.name}">
              <div class="order-item-info">
                <span class="order-item-name">${item.name}</span>
                <span class="order-item-qty">Qtd: ${item.quantity}</span>
              </div>
              <span class="order-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          `).join('')}
        </div>

        <div class="order-footer">
          <div class="order-total">
            <span>Total:</span>
            <strong>R$ ${order.total.toFixed(2)}</strong>
          </div>
          <button class="btn-secondary view-ticket-btn" data-id="${order.id}">
            <i class="fas fa-ticket-alt"></i> Ver Ticket
          </button>
        </div>
      </div>
    `;
  }

  calculateHoursRemaining(createdAt) {
    const created = new Date(createdAt);
    const now = new Date();
    const diff = 24 - Math.floor((now - created) / (1000 * 60 * 60));
    return Math.max(0, diff);
  }

  renderProfileEdit() {
    return `
      <h2 class="section-title">
        <i class="fas fa-user"></i> Meu Perfil
      </h2>
      
      <div class="profile-form">
        <div class="form-group">
          <label class="form-label">Nome Completo</label>
          <input type="text" class="form-input" value="${this.currentUser.name}">
        </div>
        <div class="form-group">
          <label class="form-label">E-mail</label>
          <input type="email" class="form-input" value="${this.currentUser.email}" disabled>
        </div>
        <button class="btn-primary">
          <i class="fas fa-save"></i> Salvar Alterações
        </button>
      </div>
    `;
  }

  renderAddresses() {
    return `
      <h2 class="section-title">
        <i class="fas fa-map-marker-alt"></i> Meus Endereços
      </h2>
      
      <div class="empty-state">
        <i class="fas fa-map"></i>
        <h3>Nenhum endereço cadastrado</h3>
        <button class="btn-primary">
          <i class="fas fa-plus"></i> Adicionar Endereço
        </button>
      </div>
    `;
  }

  attachEvents() {
    // Navegação
    const navItems = document.querySelectorAll('.profile-nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        if (item.classList.contains('logout-btn')) {
          this.logout();
          return;
        }

        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const section = item.dataset.section;
        document.querySelectorAll('.profile-section').forEach(s => {
          s.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');
      });
    });

    // Ver ticket
    document.querySelectorAll('.view-ticket-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = parseInt(e.currentTarget.dataset.id);
        this.showTicketModal(orderId);
      });
    });
  }

  showTicketModal(orderId) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;

    const modal = document.createElement('div');
    modal.className = 'ticket-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content ticket-modal-content">
        <button class="modal-close">
          <i class="fas fa-times"></i>
        </button>
        
        <div class="ticket-header">
          <i class="fas fa-ticket-alt"></i>
          <h2>Ticket #${order.id}</h2>
        </div>

        ${order.pixCode ? `
          <div class="pix-section">
            <h3>Pagamento via PIX</h3>
            <div class="pix-code">
              <code>${order.pixCode}</code>
              <button class="copy-btn" data-code="${order.pixCode}">
                <i class="fas fa-copy"></i> Copiar
              </button>
            </div>
            <div class="pix-qr">
              <div class="qr-placeholder">
                <i class="fas fa-qrcode"></i>
                <p>QR Code PIX</p>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="ticket-timeline">
          <div class="timeline-item ${order.status === 'pending' ? 'active' : 'completed'}">
            <div class="timeline-icon">
              <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="timeline-content">
              <h4>Pedido Criado</h4>
              <p>${new Date(order.createdAt).toLocaleString('pt-BR')}</p>
            </div>
          </div>

          ${order.status !== 'pending' ? `
            <div class="timeline-item ${order.status === 'processing' ? 'active' : 'completed'}">
              <div class="timeline-icon">
                <i class="fas fa-credit-card"></i>
              </div>
              <div class="timeline-content">
                <h4>Pagamento Confirmado</h4>
                <p>Processando seu pedido...</p>
              </div>
            </div>
          ` : ''}

          ${order.status === 'completed' ? `
            <div class="timeline-item completed">
              <div class="timeline-icon">
                <i class="fas fa-check-circle"></i>
              </div>
              <div class="timeline-content">
                <h4>Produto Entregue</h4>
                <p>Verifique seu e-mail</p>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="ticket-info">
          <p><i class="fas fa-info-circle"></i> <strong>Atenção:</strong> O processamento do seu pedido é manual. Após a confirmação do pagamento, você receberá o produto em até <strong>24 horas</strong> via e-mail ou neste ticket.</p>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    [closeBtn, overlay].forEach(el => {
      el.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
      });
    });

    const copyBtn = modal.querySelector('.copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(copyBtn.dataset.code);
        this.showNotification('Código PIX copiado!', 'success');
      });
    }
  }

  logout() {
    localStorage.removeItem('user');
    window.location.href = '/';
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
