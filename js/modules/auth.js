
// Módulo de Autenticação
import { CONFIG } from '../core/config.js';

export class AuthModule {
  constructor() {
    this.initializeDefaultUsers();
    this.currentUser = this.loadUser();
    this.updateAuthUI();
  }

  initializeDefaultUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Adicionar usuário owner padrão se não existir
    const ownerEmail = 'galaxylinkk@gmail.com';
    if (!users.find(u => u.email === ownerEmail)) {
      const ownerUser = {
        id: 1,
        name: 'Admin Owner',
        email: ownerEmail,
        password: '32155604',
        phone: '',
        role: 'owner',
        createdAt: new Date().toISOString()
      };
      users.push(ownerUser);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  loadUser() {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  }

  saveUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser = user;
    this.updateAuthUI();
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser = null;
    this.updateAuthUI();
    window.location.href = '/';
  }

  isAuthenticated() {
    return this.currentUser !== null;
  }

  isOwner() {
    return this.currentUser?.role === 'owner';
  }

  isAdmin() {
    return this.currentUser?.role === 'admin' || this.currentUser?.role === 'owner';
  }

  hasRole(role) {
    return this.currentUser?.role === role;
  }

  updateAuthUI() {
    const authButtons = document.querySelectorAll('.auth-button');
    authButtons.forEach(btn => {
      if (this.currentUser) {
        btn.innerHTML = `
          <i class="fas fa-user-circle"></i>
          <span>${this.currentUser.name}</span>
        `;
        btn.onclick = () => window.location.href = '/profile';
      } else {
        btn.innerHTML = `<i class="fas fa-sign-in-alt"></i> Entrar`;
        btn.onclick = () => this.showLoginModal();
      }
    });
  }

  showLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'auth-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content auth-modal-content">
        <button class="modal-close">
          <i class="fas fa-times"></i>
        </button>
        
        <div class="auth-tabs">
          <button class="auth-tab active" data-tab="login">Entrar</button>
          <button class="auth-tab" data-tab="register">Criar Conta</button>
        </div>

        <div class="auth-form" id="login-form">
          <h2>Bem-vindo de volta!</h2>
          <div class="form-group">
            <label class="form-label">E-mail</label>
            <input type="email" class="form-input" name="email" required>
          </div>
          <div class="form-group">
            <label class="form-label">Senha</label>
            <input type="password" class="form-input" name="password" required>
          </div>
          <button class="btn-primary" id="login-btn">
            <i class="fas fa-sign-in-alt"></i> Entrar
          </button>
        </div>

        <div class="auth-form hidden" id="register-form">
          <h2>Criar sua conta</h2>
          <div class="form-group">
            <label class="form-label">Nome Completo</label>
            <input type="text" class="form-input" name="name" required>
          </div>
          <div class="form-group">
            <label class="form-label">E-mail</label>
            <input type="email" class="form-input" name="email" required>
          </div>
          <div class="form-group">
            <label class="form-label">Telefone</label>
            <input type="tel" class="form-input" name="phone" required>
          </div>
          <div class="form-group">
            <label class="form-label">Senha</label>
            <input type="password" class="form-input" name="password" required>
          </div>
          <div class="form-group">
            <label class="form-label">Confirmar Senha</label>
            <input type="password" class="form-input" name="password_confirm" required>
          </div>
          <button class="btn-primary" id="register-btn">
            <i class="fas fa-user-plus"></i> Criar Conta
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('active'), 10);

    this.attachModalEvents(modal);
  }

  attachModalEvents(modal) {
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    const tabs = modal.querySelectorAll('.auth-tab');
    const loginForm = modal.querySelector('#login-form');
    const registerForm = modal.querySelector('#register-form');

    [closeBtn, overlay].forEach(el => {
      el.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
      });
    });

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        if (tab.dataset.tab === 'login') {
          loginForm.classList.remove('hidden');
          registerForm.classList.add('hidden');
        } else {
          loginForm.classList.add('hidden');
          registerForm.classList.remove('hidden');
        }
      });
    });

    modal.querySelector('#login-btn').addEventListener('click', () => {
      const email = loginForm.querySelector('[name="email"]').value;
      const password = loginForm.querySelector('[name="password"]').value;
      this.login(email, password, modal);
    });

    modal.querySelector('#register-btn').addEventListener('click', () => {
      const name = registerForm.querySelector('[name="name"]').value;
      const email = registerForm.querySelector('[name="email"]').value;
      const phone = registerForm.querySelector('[name="phone"]').value;
      const password = registerForm.querySelector('[name="password"]').value;
      const passwordConfirm = registerForm.querySelector('[name="password_confirm"]').value;
      
      if (password !== passwordConfirm) {
        this.showNotification('As senhas não coincidem', 'error');
        return;
      }
      
      this.register({ name, email, phone, password }, modal);
    });
  }

  login(email, password, modal) {
    // TODO: Integrar com API do painel administrativo
    // const response = await fetch(`${CONFIG.apiUrl}/auth/login`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password })
    // });
    
    // Simulação - em produção, validar no backend
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      this.saveUser({ 
        id: user.id, 
        name: user.name, 
        email: user.email,
        role: user.role || 'user'
      });
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 300);
      this.showNotification('Login realizado com sucesso!', 'success');
      
      // Redirecionar para painel admin se for owner/admin
      if (user.role === 'owner' || user.role === 'admin') {
        setTimeout(() => {
          this.showNotification('Acesso administrativo detectado!', 'info');
        }, 1000);
      }
    } else {
      this.showNotification('E-mail ou senha incorretos', 'error');
    }
  }

  register(userData, modal) {
    // TODO: Integrar com API do painel administrativo
    // const response = await fetch(`${CONFIG.apiUrl}/auth/register`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userData)
    // });
    
    // Simulação - em produção, enviar ao backend
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === userData.email)) {
      this.showNotification('E-mail já cadastrado', 'error');
      return;
    }
    
    const newUser = {
      id: Date.now(),
      ...userData,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    this.saveUser({ 
      id: newUser.id, 
      name: newUser.name, 
      email: newUser.email,
      role: newUser.role
    });
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
    this.showNotification('Conta criada com sucesso!', 'success');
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
