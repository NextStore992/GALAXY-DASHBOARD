
// Módulo de Push Notifications
export class PushNotificationsModule {
  constructor() {
    this.isSupported = 'Notification' in window && 'serviceWorker' in navigator;
    this.permission = Notification.permission;
    this.init();
  }

  init() {
    if (!this.isSupported) {
      console.warn('Push notifications not supported');
      return;
    }

    this.checkPermission();
    this.setupNotificationButton();
  }

  checkPermission() {
    if (this.permission === 'default') {
      setTimeout(() => this.showPermissionPrompt(), 5000);
    }
  }

  showPermissionPrompt() {
    const prompt = document.createElement('div');
    prompt.className = 'notification-prompt';
    prompt.innerHTML = `
      <div class="prompt-content">
        <i class="fas fa-bell"></i>
        <div class="prompt-text">
          <h4>Ativar Notificações?</h4>
          <p>Receba atualizações sobre ofertas e novidades!</p>
        </div>
        <div class="prompt-actions">
          <button class="btn-secondary deny-notifications">Agora Não</button>
          <button class="btn-primary allow-notifications">Ativar</button>
        </div>
      </div>
    `;

    document.body.appendChild(prompt);
    setTimeout(() => prompt.classList.add('active'), 10);

    prompt.querySelector('.allow-notifications').addEventListener('click', () => {
      this.requestPermission();
      prompt.remove();
    });

    prompt.querySelector('.deny-notifications').addEventListener('click', () => {
      prompt.remove();
      localStorage.setItem('notifications_denied', 'true');
    });
  }

  setupNotificationButton() {
    const button = document.createElement('button');
    button.className = 'notification-toggle-btn';
    button.innerHTML = '<i class="fas fa-bell"></i>';
    button.title = 'Notificações';
    
    button.addEventListener('click', () => {
      if (this.permission === 'granted') {
        this.showNotificationSettings();
      } else {
        this.requestPermission();
      }
    });

    // Adicionar ao header
    setTimeout(() => {
      const header = document.querySelector('.user-actions');
      if (header) {
        header.appendChild(button);
      }
    }, 1000);
  }

  async requestPermission() {
    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;

      if (permission === 'granted') {
        this.showNotification('Notificações Ativadas!', {
          body: 'Você receberá atualizações sobre ofertas e novidades.',
          icon: '/assets/logo.png',
          badge: '/assets/logo.png'
        });

        // Registrar para push
        this.subscribeToPush();
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  }

  async subscribeToPush() {
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(
          'BCF8vZN0Qv-5pKQZ8xNQqWqYxP0HqHxJlJqKzCvLp9Z3tYqN8xNQqWqYxP0HqHxJlJqKzCvLp9Z3tY'
        )
      });

      console.log('✅ Push subscription:', subscription);
      // Aqui você enviaria a subscription para seu servidor
    } catch (error) {
      console.error('Failed to subscribe to push:', error);
    }
  }

  showNotification(title, options = {}) {
    if (this.permission !== 'granted') return;

    const defaultOptions = {
      icon: '/assets/logo.png',
      badge: '/assets/logo.png',
      vibrate: [200, 100, 200],
      tag: 'super-engine',
      requireInteraction: false
    };

    new Notification(title, { ...defaultOptions, ...options });
  }

  showNotificationSettings() {
    const modal = document.createElement('div');
    modal.className = 'notification-settings-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3><i class="fas fa-bell"></i> Configurações de Notificações</h3>
          <button class="close-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <div class="notification-setting">
            <div class="setting-info">
              <h4>Ofertas e Promoções</h4>
              <p>Receba notificações sobre descontos especiais</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
          
          <div class="notification-setting">
            <div class="setting-info">
              <h4>Novos Produtos</h4>
              <p>Seja o primeiro a saber sobre novidades</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
          
          <div class="notification-setting">
            <div class="setting-info">
              <h4>Atualizações de Pedidos</h4>
              <p>Acompanhe o status dos seus pedidos</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" checked>
              <span class="slider"></span>
            </label>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="btn-primary save-settings">Salvar Preferências</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    modal.querySelector('.close-modal').addEventListener('click', () => {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    });

    modal.querySelector('.save-settings').addEventListener('click', () => {
      this.showNotification('Preferências Salvas!', {
        body: 'Suas configurações foram atualizadas.'
      });
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
    });
  }

  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }
}
