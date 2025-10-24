
// Módulo de Wishlist
export class WishlistModule {
  constructor() {
    this.wishlist = this.loadWishlist();
    this.updateWishlistUI();
  }

  loadWishlist() {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  }

  saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    this.updateWishlistUI();
  }

  addItem(product) {
    const exists = this.wishlist.find(item => item.id === product.id);
    if (!exists) {
      this.wishlist.push(product);
      this.saveWishlist();
      this.showNotification(`${product.name} adicionado aos favoritos!`, 'success');
      return true;
    }
    return false;
  }

  removeItem(productId) {
    this.wishlist = this.wishlist.filter(item => item.id !== productId);
    this.saveWishlist();
  }

  isInWishlist(productId) {
    return this.wishlist.some(item => item.id === productId);
  }

  updateWishlistUI() {
    const count = this.wishlist.length;
    const wishlistCounts = document.querySelectorAll('.wishlist-count');
    wishlistCounts.forEach(el => el.textContent = count);
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'heart'}"></i>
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
