// Inicializador Principal
import { CONFIG } from './config.js';
import './sandbox.js';
import { HeaderModule } from '../modules/header.js';
import { HeroModule } from '../modules/hero.js';
import { ProductsModule } from '../modules/products.js';
import { FooterModule } from '../modules/footer.js';
import { ChatbotModule } from '../modules/chatbot.js';
import { ParticlesModule } from '../modules/particles.js';
import { PopupModule } from '../modules/popup.js';
import { AuthModule } from '../modules/auth.js';
import { CartModule } from '../modules/cart.js';
import { CheckoutModule } from '../modules/checkout.js';
import { ProfileModule } from '../modules/profile.js';
import { SearchModule } from '../modules/search.js';
import { WishlistModule } from '../modules/wishlist.js';
import { ThemeModule } from '../modules/theme.js';
import { LazyLoadModule } from '../modules/lazyload.js';
import { CouponsModule } from '../modules/coupons.js';
import { OrderHistoryModule } from '../modules/order-history.js';
import { ProductCompareModule } from '../modules/product-compare.js';
import { NewsletterModule } from '../modules/newsletter.js';
import { SocialShareModule } from '../modules/social-share.js';
import { BreadcrumbsModule } from '../modules/breadcrumbs.js';
import { OnboardingModule } from '../modules/onboarding.js';
import { PerformanceModule } from '../modules/performance.js';
import { AnalyticsModule } from '../modules/analytics.js';
import { PushNotificationsModule } from '../modules/push-notifications.js';
import { FilterManager } from '../modules/filters.js';
import { RecommendationEngine } from '../modules/recommendations.js';

class App {
  constructor() {
    this.modules = [];
    this.init();
  }

  async init() {
    // Aguarda carregamento do DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.loadModules());
    } else {
      this.loadModules();
    }
  }

  loadModules() {
    // Detecta rota e carrega conteúdo apropriado
    const path = window.location.pathname;
    this.loadContent(path);

    // Registrar Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('✅ Service Worker registrado'))
        .catch(err => console.log('❌ Service Worker falhou:', err));
    }

    // Módulos de otimização (carregar primeiro)
    this.modules = [
      new PerformanceModule(),
      new AnalyticsModule(),
      new ParticlesModule(),
      new AuthModule(),
      new HeaderModule(),
      new FooterModule(),
      new ChatbotModule(),
      new PopupModule(),
      new SearchModule(),
      new WishlistModule(),
      new ThemeModule(),
      new LazyLoadModule(),
      new SocialShareModule(),
      new BreadcrumbsModule(),
      new OnboardingModule(),
      new PushNotificationsModule()
    ];

    // Analytics
    window.analytics = new AnalyticsManager();

    // Push Notifications
    window.pushNotifications = new PushNotificationManager();

    // Filters
    window.filterManager = new FilterManager();

    // Recommendations
    window.recommendationEngine = new RecommendationEngine();

    console.log('✅ Super Engine carregado com sucesso!');
  }

  loadContent(path) {
    const mainContent = document.getElementById('main-content');

    if (path === '/' || path === '/index.html') {
      mainContent.innerHTML = `
        <section id="hero"></section>
        <section id="products"></section>
      `;
      this.modules.push(new HeroModule());
      this.modules.push(new ProductsModule());
    } else if (path === '/cart' || path.includes('cart')) {
      mainContent.innerHTML = `<section id="cart-page"></section>`;
      this.modules.push(new CartModule());
    } else if (path === '/checkout' || path.includes('checkout')) {
      mainContent.innerHTML = `<section id="checkout-page"></section>`;
      this.modules.push(new CheckoutModule());
    } else if (path === '/profile' || path.includes('profile')) {
      mainContent.innerHTML = `<section id="profile-page"></section>`;
      this.modules.push(new ProfileModule());
    }
  }
}

// Inicia aplicação
new App();