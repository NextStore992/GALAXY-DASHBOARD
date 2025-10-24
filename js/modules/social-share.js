
// Módulo de Compartilhamento Social
export class SocialShareModule {
  constructor() {
    this.baseUrl = window.location.origin;
  }

  render(product) {
    const productUrl = `${this.baseUrl}/?product=${product.id}`;
    const text = `Confira ${product.name} na Super Engine!`;
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(productUrl);

    return `
      <div class="social-share">
        <span class="social-share-label">
          <i class="fas fa-share-alt"></i>
          Compartilhar:
        </span>
        <div class="social-share-buttons">
          <button class="share-btn share-whatsapp" data-platform="whatsapp" data-url="${productUrl}" data-text="${text}">
            <i class="fab fa-whatsapp"></i>
            <span class="share-tooltip">WhatsApp</span>
          </button>
          
          <button class="share-btn share-facebook" data-platform="facebook" data-url="${productUrl}">
            <i class="fab fa-facebook-f"></i>
            <span class="share-tooltip">Facebook</span>
          </button>
          
          <button class="share-btn share-twitter" data-platform="twitter" data-url="${productUrl}" data-text="${text}">
            <i class="fab fa-twitter"></i>
            <span class="share-tooltip">Twitter</span>
          </button>
          
          <button class="share-btn share-telegram" data-platform="telegram" data-url="${productUrl}" data-text="${text}">
            <i class="fab fa-telegram-plane"></i>
            <span class="share-tooltip">Telegram</span>
          </button>
          
          <button class="share-btn share-copy" data-platform="copy" data-url="${productUrl}">
            <i class="fas fa-link"></i>
            <span class="share-tooltip">Copiar Link</span>
          </button>
        </div>
      </div>
    `;
  }

  attachEvents() {
    document.querySelectorAll('.share-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const platform = e.currentTarget.dataset.platform;
        const url = e.currentTarget.dataset.url;
        const text = e.currentTarget.dataset.text;

        this.share(platform, url, text);
      });
    });
  }

  share(platform, url, text) {
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(text);
    let shareUrl;

    switch(platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case 'telegram':
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
        break;
      case 'copy':
        this.copyToClipboard(url);
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  }

  copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      this.showToast('Link copiado! 📋', 'success');
    }).catch(() => {
      this.showToast('Erro ao copiar link', 'error');
    });
  }

  showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}
