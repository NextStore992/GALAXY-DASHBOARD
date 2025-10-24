
// Módulo de Onboarding/Tutorial
export class OnboardingModule {
  constructor() {
    this.steps = [
      {
        target: '.search-container',
        title: '🔍 Busca Rápida',
        content: 'Use a busca para encontrar produtos rapidamente. Digite o nome ou categoria!',
        position: 'bottom'
      },
      {
        target: '.wishlist-icon',
        title: '❤️ Lista de Desejos',
        content: 'Salve seus produtos favoritos para comprar depois!',
        position: 'bottom'
      },
      {
        target: '.filter-btn',
        title: '🎯 Filtros',
        content: 'Filtre produtos por categoria para encontrar exatamente o que precisa.',
        position: 'bottom'
      },
      {
        target: '.sort-select',
        title: '📊 Ordenação',
        content: 'Ordene os produtos por preço, nome ou popularidade.',
        position: 'bottom'
      },
      {
        target: '.add-to-cart-btn',
        title: '🛒 Adicionar ao Carrinho',
        content: 'Clique aqui para adicionar produtos ao seu carrinho!',
        position: 'top'
      },
      {
        target: '.theme-toggle',
        title: '🌓 Tema Claro/Escuro',
        content: 'Alterne entre modo claro e escuro conforme sua preferência.',
        position: 'bottom'
      }
    ];
    
    this.currentStep = 0;
    this.hasCompletedOnboarding = this.checkOnboardingStatus();
    
    if (!this.hasCompletedOnboarding) {
      setTimeout(() => this.start(), 2000);
    }
  }

  checkOnboardingStatus() {
    return localStorage.getItem('onboarding_completed') === 'true';
  }

  start() {
    this.showWelcomeModal();
  }

  showWelcomeModal() {
    const modal = document.createElement('div');
    modal.className = 'onboarding-welcome-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content onboarding-welcome-content">
        <div class="welcome-header">
          <i class="fas fa-rocket"></i>
          <h2>Bem-vindo à Super Engine!</h2>
        </div>
        
        <div class="welcome-body">
          <p>Olá! 👋 Parece que é sua primeira vez aqui.</p>
          <p>Que tal fazer um tour rápido para conhecer todas as funcionalidades?</p>
          
          <div class="welcome-features">
            <div class="feature-item">
              <i class="fas fa-search"></i>
              <span>Busca inteligente</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-heart"></i>
              <span>Lista de desejos</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-filter"></i>
              <span>Filtros avançados</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-moon"></i>
              <span>Modo escuro</span>
            </div>
          </div>
        </div>
        
        <div class="welcome-actions">
          <button class="btn-secondary skip-tour">
            Pular Tutorial
          </button>
          <button class="btn-primary start-tour">
            <i class="fas fa-play"></i> Começar Tour
          </button>
        </div>
        
        <label class="dont-show-again">
          <input type="checkbox" id="dont-show-onboarding">
          <span>Não mostrar novamente</span>
        </label>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    modal.querySelector('.start-tour').addEventListener('click', () => {
      this.closeModal(modal);
      this.showStep(0);
    });

    modal.querySelector('.skip-tour').addEventListener('click', () => {
      const dontShow = modal.querySelector('#dont-show-onboarding').checked;
      if (dontShow) {
        this.markAsCompleted();
      }
      this.closeModal(modal);
    });
  }

  showStep(stepIndex) {
    if (stepIndex >= this.steps.length) {
      this.complete();
      return;
    }

    this.currentStep = stepIndex;
    const step = this.steps[stepIndex];
    const targetElement = document.querySelector(step.target);

    if (!targetElement) {
      this.showStep(stepIndex + 1);
      return;
    }

    // Criar overlay de destaque
    const spotlight = document.createElement('div');
    spotlight.className = 'onboarding-spotlight';
    document.body.appendChild(spotlight);

    // Criar tooltip
    const tooltip = document.createElement('div');
    tooltip.className = `onboarding-tooltip onboarding-tooltip-${step.position}`;
    tooltip.innerHTML = `
      <div class="tooltip-header">
        <h3>${step.title}</h3>
        <button class="tooltip-close">
          <i class="fas fa-times"></i>
        </button>
      </div>
      
      <div class="tooltip-content">
        <p>${step.content}</p>
      </div>
      
      <div class="tooltip-footer">
        <span class="tooltip-progress">${stepIndex + 1} de ${this.steps.length}</span>
        <div class="tooltip-actions">
          ${stepIndex > 0 ? '<button class="btn-secondary tooltip-prev"><i class="fas fa-arrow-left"></i> Anterior</button>' : ''}
          <button class="btn-primary tooltip-next">
            ${stepIndex === this.steps.length - 1 ? 'Concluir' : 'Próximo'} <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(tooltip);

    // Posicionar tooltip
    this.positionTooltip(tooltip, targetElement, step.position);

    // Destacar elemento
    targetElement.classList.add('onboarding-highlight');
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Eventos
    tooltip.querySelector('.tooltip-next').addEventListener('click', () => {
      this.cleanupStep();
      this.showStep(stepIndex + 1);
    });

    tooltip.querySelector('.tooltip-prev')?.addEventListener('click', () => {
      this.cleanupStep();
      this.showStep(stepIndex - 1);
    });

    tooltip.querySelector('.tooltip-close').addEventListener('click', () => {
      this.cleanupStep();
      this.markAsCompleted();
    });

    spotlight.addEventListener('click', () => {
      this.cleanupStep();
      this.markAsCompleted();
    });
  }

  positionTooltip(tooltip, target, position) {
    const rect = target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let top, left;

    switch(position) {
      case 'top':
        top = rect.top - tooltipRect.height - 20;
        left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        break;
      case 'bottom':
        top = rect.bottom + 20;
        left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
        break;
      case 'left':
        top = rect.top + (rect.height / 2) - (tooltipRect.height / 2);
        left = rect.left - tooltipRect.width - 20;
        break;
      case 'right':
        top = rect.top + (rect.height / 2) - (tooltipRect.height / 2);
        left = rect.right + 20;
        break;
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
    setTimeout(() => tooltip.classList.add('active'), 10);
  }

  cleanupStep() {
    document.querySelectorAll('.onboarding-highlight').forEach(el => {
      el.classList.remove('onboarding-highlight');
    });

    document.querySelectorAll('.onboarding-tooltip, .onboarding-spotlight').forEach(el => {
      el.remove();
    });
  }

  complete() {
    this.cleanupStep();
    this.showCompletionModal();
    this.markAsCompleted();
  }

  showCompletionModal() {
    const modal = document.createElement('div');
    modal.className = 'onboarding-completion-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content onboarding-completion-content">
        <div class="completion-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        
        <h2>Parabéns! 🎉</h2>
        <p>Você completou o tour pela Super Engine!</p>
        <p>Agora você está pronto para aproveitar todas as funcionalidades.</p>
        
        <button class="btn-primary close-completion">
          <i class="fas fa-rocket"></i> Começar a Comprar
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    modal.querySelector('.close-completion').addEventListener('click', () => {
      this.closeModal(modal);
    });
  }

  closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  }

  markAsCompleted() {
    localStorage.setItem('onboarding_completed', 'true');
    this.hasCompletedOnboarding = true;
  }

  reset() {
    localStorage.removeItem('onboarding_completed');
    this.hasCompletedOnboarding = false;
    this.currentStep = 0;
  }
}
