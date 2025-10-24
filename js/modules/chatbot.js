
// Módulo Chatbot
import { CONFIG } from '../core/config.js';

export class ChatbotModule {
  constructor() {
    this.container = document.getElementById('chat-container');
    this.conversationHistory = [
      { role: 'system', content: CONFIG.chatbot.systemPrompt }
    ];
    
    if (this.container) {
      this.render();
      this.attachEvents();
    }
  }

  render() {
    this.container.innerHTML = `
      <button class="chat-toggle" aria-label="Abrir chat">
        <i class="fas fa-comments"></i>
      </button>
      
      <div class="chat-window">
        <div class="chat-header">
          <div class="chat-title">
            <i class="fas fa-robot"></i>
            <span>${CONFIG.chatbot.name}</span>
          </div>
          <button class="chat-close" aria-label="Fechar">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="chat-messages">
          <div class="message assistant">
            Olá! Sou o ${CONFIG.chatbot.name}. Como posso ajudar você hoje?
          </div>
        </div>
        
        <form class="chat-form">
          <input type="text" class="chat-input" placeholder="Digite sua mensagem..." autocomplete="off">
          <button type="submit" class="chat-send" aria-label="Enviar">
            <i class="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    `;
  }

  attachEvents() {
    const toggle = this.container.querySelector('.chat-toggle');
    const close = this.container.querySelector('.chat-close');
    const form = this.container.querySelector('.chat-form');
    const input = this.container.querySelector('.chat-input');
    const window = this.container.querySelector('.chat-window');
    
    toggle?.addEventListener('click', () => {
      this.container.classList.add('active');
      input?.focus();
    });
    
    close?.addEventListener('click', () => {
      this.container.classList.remove('active');
    });
    
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const message = input.value.trim();
      
      if (message) {
        this.addMessage('user', message);
        input.value = '';
        await this.sendToAI(message);
      }
    });
  }

  addMessage(role, content) {
    const messagesContainer = this.container.querySelector('.chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = content;
    messagesContainer?.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  showTyping(show) {
    const messagesContainer = this.container.querySelector('.chat-messages');
    let typing = messagesContainer?.querySelector('.typing-indicator');
    
    if (show && !typing) {
      typing = document.createElement('div');
      typing.className = 'message assistant typing-indicator';
      typing.innerHTML = '<span></span><span></span><span></span>';
      messagesContainer?.appendChild(typing);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    } else if (!show && typing) {
      typing.remove();
    }
  }

  async sendToAI(userMessage) {
    this.conversationHistory.push({ role: 'user', content: userMessage });
    this.showTyping(true);
    
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CONFIG.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: CONFIG.chatbot.model,
          messages: this.conversationHistory,
          temperature: CONFIG.chatbot.temperature
        })
      });
      
      if (!response.ok) throw new Error('Erro na API');
      
      const data = await response.json();
      const aiResponse = data.choices?.[0]?.message?.content || 'Desculpe, não entendi.';
      
      this.conversationHistory.push({ role: 'assistant', content: aiResponse });
      this.showTyping(false);
      this.addMessage('assistant', aiResponse);
      
    } catch (error) {
      console.error('Erro no chatbot:', error);
      this.showTyping(false);
      this.addMessage('assistant', 'Desculpe, ocorreu um erro. Tente novamente.');
    }
  }
}
