
// Módulo de Histórico de Pedidos
export class OrderHistoryModule {
  constructor() {
    this.orders = this.loadOrders();
  }

  loadOrders() {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  }

  saveOrder(order) {
    const orderData = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: order.items,
      total: order.total,
      status: 'pending',
      paymentMethod: 'PIX',
      ...order
    };
    
    this.orders.unshift(orderData);
    localStorage.setItem('orders', JSON.stringify(this.orders));
    return orderData;
  }

  render(container) {
    if (this.orders.length === 0) {
      container.innerHTML = `
        <div class="empty-orders">
          <i class="fas fa-shopping-bag"></i>
          <h3>Nenhum pedido encontrado</h3>
          <p>Você ainda não realizou nenhuma compra</p>
          <a href="/" class="btn-primary">
            <i class="fas fa-shopping-cart"></i>
            Começar a Comprar
          </a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="orders-history">
        <h2><i class="fas fa-history"></i> Histórico de Pedidos</h2>
        <div class="orders-list">
          ${this.orders.map(order => this.renderOrder(order)).join('')}
        </div>
      </div>
    `;
  }

  renderOrder(order) {
    const statusIcons = {
      pending: 'clock',
      processing: 'spinner',
      completed: 'check-circle',
      cancelled: 'times-circle'
    };

    const statusLabels = {
      pending: 'Aguardando Pagamento',
      processing: 'Em Processamento',
      completed: 'Concluído',
      cancelled: 'Cancelado'
    };

    return `
      <div class="order-card" data-order-id="${order.id}">
        <div class="order-header">
          <div class="order-info">
            <span class="order-id">#${order.id}</span>
            <span class="order-date">${new Date(order.date).toLocaleDateString('pt-BR')}</span>
          </div>
          <span class="order-status status-${order.status}">
            <i class="fas fa-${statusIcons[order.status]}"></i>
            ${statusLabels[order.status]}
          </span>
        </div>
        
        <div class="order-items">
          ${order.items.map(item => `
            <div class="order-item">
              <img src="${item.image}" alt="${item.name}">
              <div class="order-item-info">
                <h4>${item.name}</h4>
                <span class="order-item-qty">Quantidade: ${item.quantity}</span>
              </div>
              <span class="order-item-price">R$ ${item.price.toFixed(2)}</span>
            </div>
          `).join('')}
        </div>
        
        <div class="order-footer">
          <div class="order-total">
            <span>Total:</span>
            <strong>R$ ${order.total.toFixed(2)}</strong>
          </div>
          <button class="btn-view-order" data-order-id="${order.id}">
            <i class="fas fa-eye"></i>
            Ver Detalhes
          </button>
        </div>
      </div>
    `;
  }
}
