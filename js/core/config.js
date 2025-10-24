
// Configurações Centralizadas do Projeto
export const CONFIG = {
  // API Configuration - Integração com painel administrativo
  apiUrl: import.meta.env?.VITE_API_URL || '/api',
  
  // API Keys - IMPORTANTE: Usar variáveis de ambiente
  // Nunca commitar chaves de API diretamente no código
  GROQ_API_KEY: import.meta.env?.VITE_GROQ_API_KEY || '',
  
  // Informações da Loja
  store: {
    name: "Super Engine",
    tagline: "Sua experiência gamer, elevada a outro nível",
    description: "Fornecedor de confiança com os melhores preços, qualidade premium e suporte humanizado.",
    whatsappNumber: "5511999999999",
    email: "contato@superengine.com"
  },
  
  // Links Sociais
  social: {
    instagram: "https://instagram.com/superengine",
    discord: "https://discord.gg/superengine",
    whatsapp: "https://wa.me/5511999999999"
  },
  
  // Banner Hero - Configurar imagens através do painel
  hero: {
    slides: [
      // TODO: Adicionar banners através do painel administrativo
      // Exemplo de formato:
      // { href: "url-destino", src: "url-da-imagem.jpg" }
    ],
    autoPlayDuration: 5000
  },
  
  // Partículas
  particles: {
    count: 120,
    color: "#3b82f6",
    linkDistance: 120,
    speed: 0.4
  },
  
  // Chatbot IA
  chatbot: {
    name: "Apx AI",
    model: "llama-3.1-8b-instant",
    temperature: 0.7,
    systemPrompt: `Você é o Apx IA, assistente especialista da loja Super Engine. 
    Seja amigável, prestativo e direto ao ponto.
    Ajude usuários com dúvidas sobre produtos, compras e suporte técnico.`
  }
};
