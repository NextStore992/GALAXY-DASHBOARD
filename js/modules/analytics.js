
// Módulo de Analytics
export class AnalyticsModule {
  constructor() {
    this.events = [];
    this.sessionStart = Date.now();
    this.init();
  }

  init() {
    this.trackPageView();
    this.trackUserBehavior();
    this.trackPerformance();
    this.setupBeforeUnload();
  }

  trackPageView() {
    this.logEvent('page_view', {
      page: window.location.pathname,
      title: document.title,
      referrer: document.referrer,
      timestamp: new Date().toISOString()
    });
  }

  trackUserBehavior() {
    // Track clicks
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button, a');
      if (target) {
        this.logEvent('click', {
          element: target.tagName,
          text: target.textContent.trim().substring(0, 50),
          class: target.className,
          timestamp: new Date().toISOString()
        });
      }
    });

    // Track scroll depth
    let maxScroll = 0;
    const trackScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > maxScroll) {
        maxScroll = Math.round(scrollPercent);
        if (maxScroll % 25 === 0) {
          this.logEvent('scroll_depth', {
            depth: maxScroll,
            timestamp: new Date().toISOString()
          });
        }
      }
    };

    window.addEventListener('scroll', this.throttle(trackScroll, 1000));

    // Track time on page
    setInterval(() => {
      const timeOnPage = Math.round((Date.now() - this.sessionStart) / 1000);
      this.logEvent('time_on_page', {
        seconds: timeOnPage,
        timestamp: new Date().toISOString()
      });
    }, 30000); // A cada 30 segundos
  }

  trackPerformance() {
    window.addEventListener('load', () => {
      const perfData = performance.getEntriesByType('navigation')[0];
      this.logEvent('performance', {
        loadTime: Math.round(perfData.loadEventEnd - perfData.fetchStart),
        domReady: Math.round(perfData.domContentLoadedEventEnd - perfData.fetchStart),
        timestamp: new Date().toISOString()
      });
    });
  }

  trackConversion(type, data) {
    this.logEvent('conversion', {
      type,
      ...data,
      timestamp: new Date().toISOString()
    });
  }

  trackError(error) {
    this.logEvent('error', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    });
  }

  logEvent(eventName, data) {
    const event = {
      name: eventName,
      data,
      sessionId: this.getSessionId()
    };

    this.events.push(event);
    console.log('📊 Analytics:', eventName, data);

    // Salvar no localStorage
    this.saveToStorage();
  }

  getSessionId() {
    let sessionId = sessionStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('analytics_session_id', sessionId);
    }
    return sessionId;
  }

  saveToStorage() {
    try {
      localStorage.setItem('analytics_events', JSON.stringify(this.events.slice(-100)));
    } catch (e) {
      console.warn('Failed to save analytics:', e);
    }
  }

  setupBeforeUnload() {
    window.addEventListener('beforeunload', () => {
      const sessionDuration = Math.round((Date.now() - this.sessionStart) / 1000);
      this.logEvent('session_end', {
        duration: sessionDuration,
        eventsCount: this.events.length,
        timestamp: new Date().toISOString()
      });
    });
  }

  getReport() {
    return {
      totalEvents: this.events.length,
      sessionDuration: Math.round((Date.now() - this.sessionStart) / 1000),
      events: this.events
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}
