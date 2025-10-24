
// Módulo de Breadcrumbs
export class BreadcrumbsModule {
  constructor() {
    this.routes = {
      '/': 'Início',
      '/cart': 'Carrinho',
      '/checkout': 'Finalizar Compra',
      '/profile': 'Perfil',
      '/wishlist': 'Favoritos',
      '/orders': 'Pedidos',
      '/compare': 'Comparar'
    };
  }

  render(currentPath, customItems = []) {
    const items = customItems.length > 0 ? customItems : this.getPathItems(currentPath);
    
    return `
      <nav class="breadcrumbs" aria-label="Navegação">
        ${items.map((item, index) => {
          const isLast = index === items.length - 1;
          return `
            ${index > 0 ? '<i class="fas fa-chevron-right breadcrumb-separator"></i>' : ''}
            ${isLast 
              ? `<span class="breadcrumb-item active">${item.label}</span>`
              : `<a href="${item.path}" class="breadcrumb-item">
                   <i class="${item.icon || 'fas fa-home'}"></i>
                   ${item.label}
                 </a>`
            }
          `;
        }).join('')}
      </nav>
    `;
  }

  getPathItems(path) {
    const items = [{ path: '/', label: 'Início', icon: 'fas fa-home' }];
    
    if (path !== '/' && this.routes[path]) {
      items.push({ 
        path: path, 
        label: this.routes[path],
        icon: this.getIconForPath(path)
      });
    }

    return items;
  }

  getIconForPath(path) {
    const icons = {
      '/cart': 'fas fa-shopping-cart',
      '/checkout': 'fas fa-credit-card',
      '/profile': 'fas fa-user',
      '/wishlist': 'fas fa-heart',
      '/orders': 'fas fa-box',
      '/compare': 'fas fa-balance-scale'
    };
    return icons[path] || 'fas fa-circle';
  }
}
