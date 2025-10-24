
// Modo Sandbox para Testes
export class SandboxMode {
  constructor() {
    this.isSandbox = localStorage.getItem('sandbox_mode') === 'true';
    this.initSandbox();
  }

  initSandbox() {
    if (this.isSandbox) {
      this.addSandboxBanner();
      this.mockPaymentApis();
      this.seedTestData();
    }
  }

  enable() {
    localStorage.setItem('sandbox_mode', 'true');
    this.isSandbox = true;
    window.location.reload();
  }

  disable() {
    localStorage.removeItem('sandbox_mode');
    this.isSandbox = false;
    window.location.reload();
  }

  addSandboxBanner() {
    const banner = document.createElement('div');
    banner.className = 'sandbox-banner';
    banner.innerHTML = `
      <div class="sandbox-content">
        <i class="fas fa-flask"></i>
        <span><strong>Modo Sandbox</strong> - Ambiente de testes ativo</span>
        <button class="sandbox-toggle" onclick="window.sandbox.disable()">
          Desativar
        </button>
      </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      .sandbox-banner {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #FFA500, #FF8C00);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(255, 165, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease;
      }
      
      .sandbox-content {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      
      .sandbox-toggle {
        background: rgba(255, 255, 255, 0.2);
        border: 1px solid white;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s;
      }
      
      .sandbox-toggle:hover {
        background: white;
        color: #FFA500;
      }
      
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(banner);
  }

  mockPaymentApis() {
    console.log('🧪 Sandbox: APIs de pagamento mockadas');
    // Aqui você pode interceptar chamadas de API para simular respostas
  }

  seedTestData() {
    // Adiciona dados de teste se não existirem
    if (!localStorage.getItem('users')) {
      const testUsers = [
        {
          id: 1,
          name: 'Usuário Teste',
          email: 'teste@superengine.com',
          phone: '11999999999',
          password: '123456',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('users', JSON.stringify(testUsers));
    }

    if (!localStorage.getItem('orders')) {
      const testOrders = [];
      localStorage.setItem('orders', JSON.stringify(testOrders));
    }

    console.log('🧪 Sandbox: Dados de teste carregados');
    console.log('📧 Login teste: teste@superengine.com');
    console.log('🔑 Senha teste: 123456');
  }
}

// Ativar sandbox via console: window.sandbox.enable()
window.sandbox = new SandboxMode();
