
// Módulo de Avaliações
export class ReviewsModule {
  constructor(productId) {
    this.productId = productId;
    this.reviews = this.loadReviews();
  }

  loadReviews() {
    const saved = localStorage.getItem(`reviews_${this.productId}`);
    return saved ? JSON.parse(saved) : [];
  }

  saveReviews() {
    localStorage.setItem(`reviews_${this.productId}`, JSON.stringify(this.reviews));
  }

  getAverageRating() {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / this.reviews.length).toFixed(1);
  }

  addReview(review) {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    if (!currentUser) {
      this.showNotification('Você precisa estar logado para avaliar', 'error');
      return false;
    }

    const newReview = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      rating: review.rating,
      comment: review.comment,
      date: new Date().toISOString(),
      helpful: 0
    };

    this.reviews.unshift(newReview);
    this.saveReviews();
    return true;
  }

  markHelpful(reviewId) {
    const review = this.reviews.find(r => r.id === reviewId);
    if (review) {
      review.helpful++;
      this.saveReviews();
    }
  }

  render(container) {
    const average = this.getAverageRating();
    const totalReviews = this.reviews.length;

    container.innerHTML = `
      <div class="reviews-section">
        <div class="reviews-header">
          <div class="reviews-summary">
            <div class="rating-average">${average}</div>
            <div>
              <div class="rating-stars">
                ${this.renderStars(parseFloat(average))}
              </div>
              <p class="rating-count">${totalReviews} ${totalReviews === 1 ? 'avaliação' : 'avaliações'}</p>
            </div>
          </div>
          <button class="add-review-btn" id="add-review-btn">
            <i class="fas fa-plus"></i> Adicionar Avaliação
          </button>
        </div>

        <div class="reviews-list">
          ${this.reviews.length === 0 ? this.renderEmptyState() : this.reviews.map(r => this.renderReview(r)).join('')}
        </div>
      </div>
    `;

    this.attachEvents(container);
  }

  renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      stars += `<i class="fas fa-star ${i > rating ? 'empty' : ''}"></i>`;
    }
    return stars;
  }

  renderEmptyState() {
    return `
      <div class="empty-state">
        <i class="fas fa-star"></i>
        <h3>Nenhuma avaliação ainda</h3>
        <p>Seja o primeiro a avaliar este produto!</p>
      </div>
    `;
  }

  renderReview(review) {
    const date = new Date(review.date).toLocaleDateString('pt-BR');
    const initials = review.userName.split(' ').map(n => n[0]).join('').substring(0, 2);

    return `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-info">
            <div class="reviewer-avatar">${initials}</div>
            <div class="reviewer-details">
              <h4>${review.userName}</h4>
              <span class="review-date">${date}</span>
            </div>
          </div>
          <div class="review-rating">
            ${this.renderStars(review.rating)}
          </div>
        </div>
        <p class="review-content">${review.comment}</p>
        <div class="review-helpful">
          <button onclick="reviewsModule.markHelpful(${review.id}); reviewsModule.render(document.querySelector('#reviews-container'));">
            <i class="fas fa-thumbs-up"></i> Útil (${review.helpful})
          </button>
        </div>
      </div>
    `;
  }

  attachEvents(container) {
    const addBtn = container.querySelector('#add-review-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        this.showReviewModal();
      });
    }
  }

  showReviewModal() {
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content review-modal-content">
        <button class="modal-close">
          <i class="fas fa-times"></i>
        </button>
        
        <h2><i class="fas fa-star"></i> Avaliar Produto</h2>

        <div class="star-rating-input">
          ${[1, 2, 3, 4, 5].map(i => `<i class="fas fa-star" data-rating="${i}"></i>`).join('')}
        </div>

        <div class="form-group">
          <label class="form-label">Seu Comentário</label>
          <textarea class="form-input" id="review-comment" rows="5" placeholder="Conte sua experiência com o produto..."></textarea>
        </div>

        <button class="btn-primary" id="submit-review">
          <i class="fas fa-paper-plane"></i> Enviar Avaliação
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    let selectedRating = 0;
    const stars = modal.querySelectorAll('.star-rating-input i');
    
    stars.forEach(star => {
      star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.rating);
        stars.forEach((s, i) => {
          s.classList.toggle('active', i < selectedRating);
        });
      });
    });

    const submitBtn = modal.querySelector('#submit-review');
    submitBtn.addEventListener('click', () => {
      const comment = modal.querySelector('#review-comment').value.trim();
      
      if (selectedRating === 0) {
        this.showNotification('Selecione uma classificação', 'error');
        return;
      }

      if (!comment) {
        this.showNotification('Escreva um comentário', 'error');
        return;
      }

      if (this.addReview({ rating: selectedRating, comment })) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
        this.showNotification('Avaliação adicionada com sucesso!', 'success');
        this.render(document.querySelector('#reviews-container'));
      }
    });

    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    [closeBtn, overlay].forEach(el => {
      el.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
      });
    });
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

// Exportar globalmente para uso inline
window.reviewsModule = null;
