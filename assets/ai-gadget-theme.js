// AI Gadget Consolidated Theme JavaScript
// Integrates all scripting with ai-gadget- naming convention, error handling, accessibility, and settings compatibility

// Load and apply settings
(function() {
  try {
    // Load settings from global object or data attribute
    const settings = window.aiGadgetSettings || JSON.parse(document.querySelector('[data-ai-gadget-settings]')?.getAttribute('data-ai-gadget-settings') || '{}');

    // Apply color scheme
    const colorScheme = settings.color_scheme || 'high_contrast_dark';
    document.documentElement.setAttribute('data-ai-gadget-color-scheme', colorScheme);

    // Apply animation type
    const animation = settings.ai_animation_type || 'glow_pulse';
    document.documentElement.setAttribute('data-ai-gadget-animation', animation);

    // Set CSS custom properties for dynamic values
    const root = document.documentElement.style;
    if (settings.primary_color) root.setProperty('--ai-gadget-primary-color', settings.primary_color);
    if (settings.secondary_color) root.setProperty('--ai-gadget-secondary-color', settings.secondary_color);
    if (settings.accent_color) root.setProperty('--ai-gadget-accent-color', settings.accent_color);
    if (settings.text_color) root.setProperty('--ai-gadget-text-color', settings.text_color);
    if (settings.background_color) root.setProperty('--ai-gadget-background-color', settings.background_color);
    if (settings.container_width) root.setProperty('--ai-gadget-container-width', settings.container_width + 'px');
    if (settings.mobile_breakpoint) root.setProperty('--ai-gadget-mobile-breakpoint', settings.mobile_breakpoint + 'px');
    if (settings.tablet_breakpoint) root.setProperty('--ai-gadget-tablet-breakpoint', settings.tablet_breakpoint + 'px');
    if (settings.desktop_breakpoint) root.setProperty('--ai-gadget-desktop-breakpoint', settings.desktop_breakpoint + 'px');
    if (settings.large_breakpoint) root.setProperty('--ai-gadget-large-breakpoint', settings.large_breakpoint + 'px');
    if (settings.animation_speed) root.setProperty('--ai-gadget-animation-speed', settings.animation_speed + 'ms');
    if (settings.transition_duration) root.setProperty('--ai-gadget-transition-duration', settings.transition_duration + 'ms');
    if (settings.glow_color) root.setProperty('--ai-gadget-glow-color', settings.glow_color);
    if (settings.focus_indicator_width) root.setProperty('--ai-gadget-focus-indicator-width', settings.focus_indicator_width + 'px');
    if (settings.focus_indicator_color) root.setProperty('--ai-gadget-focus-indicator-color', settings.focus_indicator_color);

  } catch (error) {
    console.error('Error loading AI Gadget settings:', error);
  }
})();

// Theme mode initialization
(function() {
  try {
    const settings = window.aiGadgetSettings || {};
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('ai-gadget-theme');
    const defaultDark = settings.dark_mode_default || false;
    const theme = storedTheme || (defaultDark || prefersDark ? 'dark' : 'light');

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-ai-gadget-theme', 'dark');
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!storedTheme) {
        if (e.matches) {
          document.documentElement.setAttribute('data-ai-gadget-theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-ai-gadget-theme');
        }
      }
    });
  } catch (error) {
    console.error('Error initializing theme mode:', error);
  }
})();

// Main initialization on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  try {
    const settings = window.aiGadgetSettings || {};

    // Mobile menu with ARIA
    initMobileMenu();

    // Search functionality
    initSearchForm();

    // Newsletter form
    initNewsletterForm();

    // Lazy loading
    initLazyLoading();

    // Cart count
    initCartCount();

    // Carousel
    initCarousel();

    // Theme toggle
    initThemeToggle();

    // AI features
    initAIChatbot();
    initAIAutoDescription();
    initAIPredictiveSearch();

    // Accessibility enhancements
    initAccessibility();

  } catch (error) {
    console.error('Error during AI Gadget initialization:', error);
  }
});

// Component initialization functions
function initMobileMenu() {
  try {
    const mobileToggle = document.querySelector('.ai-gadget-header__mobile-toggle');
    const nav = document.querySelector('.ai-gadget-header__nav');

    if (mobileToggle && nav) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-controls', 'ai-gadget-nav-list');
      nav.setAttribute('id', 'ai-gadget-nav-list');

      const toggleMenu = function() {
        const isOpen = nav.classList.toggle('ai-gadget-nav--open');
        mobileToggle.setAttribute('aria-expanded', isOpen.toString());
        nav.setAttribute('aria-hidden', (!isOpen).toString());
      };

      mobileToggle.addEventListener('click', toggleMenu);
      mobileToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleMenu();
        }
      });
    }
  } catch (error) {
    console.error('Error initializing mobile menu:', error);
  }
}

function initSearchForm() {
  try {
    const searchForm = document.querySelector('.ai-gadget-search-form');
    if (searchForm) {
      searchForm.setAttribute('role', 'search');
      const input = searchForm.querySelector('.ai-gadget-search-input');
      if (input) {
        input.setAttribute('aria-label', 'Search products');
        searchForm.addEventListener('submit', function(e) {
          const query = input.value.trim();
          if (!query) {
            e.preventDefault();
            alert('Please enter a search term.');
            input.focus();
          }
        });
      }
    }
  } catch (error) {
    console.error('Error initializing search form:', error);
  }
}

function initNewsletterForm() {
  try {
    const newsletterForm = document.querySelector('#ai-gadget-newsletter-form');
    if (newsletterForm) {
      newsletterForm.setAttribute('aria-labelledby', 'newsletter-heading');
      const emailInput = newsletterForm.querySelector('input[name="contact[email]"]');
      if (emailInput) {
        emailInput.setAttribute('aria-required', 'true');
        emailInput.setAttribute('aria-describedby', 'email-error');
      }

      newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = emailInput ? emailInput.value.trim() : '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && emailRegex.test(email)) {
          alert('Thank you for subscribing!');
          this.reset();
        } else {
          alert('Please enter a valid email address.');
          emailInput.focus();
        }
      });
    }
  } catch (error) {
    console.error('Error initializing newsletter form:', error);
  }
}

function initLazyLoading() {
  try {
    const lazyImages = document.querySelectorAll('img[data-ai-gadget-lazy]');
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const src = img.dataset.src;
            if (src) {
              img.src = src;
              img.classList.add('ai-gadget-lazy-img');
              img.onload = () => img.classList.add('loaded');
              img.onerror = () => {
                console.warn('AI Gadget: Failed to load image:', src);
                img.src = '/assets/placeholder.png';
              };
            }
            imageObserver.unobserve(img);
          }
        });
      }, { rootMargin: '50px' });

      lazyImages.forEach(img => imageObserver.observe(img));
    } else {
      lazyImages.forEach(img => {
        const src = img.dataset.src;
        if (src) img.src = src;
      });
    }
  } catch (error) {
    console.error('Error initializing lazy loading:', error);
  }
}

function initCartCount() {
  try {
    const cartCount = document.querySelector('.ai-gadget-cart-count');
    if (cartCount) {
      cartCount.setAttribute('aria-label', 'Items in cart');
      // Placeholder implementation
      cartCount.textContent = '0';
    }
  } catch (error) {
    console.error('Error initializing cart count:', error);
  }
}

function initCarousel() {
  try {
    const carousel = document.querySelector('.ai-gadget-products-carousel');
    if (carousel && typeof $ !== 'undefined' && $.fn.slick) {
      $(carousel).slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        dots: true,
        arrows: true,
        accessibility: true,
        responsive: [
          { breakpoint: 1024, settings: { slidesToShow: 3 } },
          { breakpoint: 768, settings: { slidesToShow: 2 } },
          { breakpoint: 480, settings: { slidesToShow: 1 } }
        ]
      });

      const prevBtn = carousel.querySelector('.slick-prev');
      const nextBtn = carousel.querySelector('.slick-next');
      if (prevBtn) prevBtn.setAttribute('aria-label', 'Previous products');
      if (nextBtn) nextBtn.setAttribute('aria-label', 'Next products');
    }
  } catch (error) {
    console.error('Error initializing carousel:', error);
  }
}

function initThemeToggle() {
  try {
    const toggleBtn = document.querySelector('.ai-gadget-theme-toggle-btn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', 'Toggle theme');
      const icon = toggleBtn.querySelector('svg use');

      function updateIcon() {
        const isDark = document.documentElement.getAttribute('data-ai-gadget-theme') === 'dark';
        if (icon) {
          icon.setAttribute('xlink:href', isDark ? '#icon-sun' : '#icon-moon');
        }
        toggleBtn.setAttribute('aria-pressed', isDark.toString());
      }

      updateIcon();

      const toggleTheme = function() {
        const isDark = document.documentElement.getAttribute('data-ai-gadget-theme') === 'dark';
        if (isDark) {
          document.documentElement.removeAttribute('data-ai-gadget-theme');
          localStorage.setItem('ai-gadget-theme', 'light');
        } else {
          document.documentElement.setAttribute('data-ai-gadget-theme', 'dark');
          localStorage.setItem('ai-gadget-theme', 'dark');
        }
        updateIcon();
      };

      toggleBtn.addEventListener('click', toggleTheme);
      toggleBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });
    }
  } catch (error) {
    console.error('Error initializing theme toggle:', error);
  }
}

// AI Features (from ai-logic.js)
function initAIChatbot() {
  try {
    const chatbotElement = document.getElementById('ai-gadget-chatbot');
    if (chatbotElement) {
      initChatbot(chatbotElement);
    }
  } catch (error) {
    console.error('Error initializing AI chatbot:', error);
  }
}

function initAIAutoDescription() {
  try {
    const descriptionElement = document.querySelector('.ai-gadget-ai-auto-description');
    if (descriptionElement) {
      initAutoDescription(descriptionElement);
    }
  } catch (error) {
    console.error('Error initializing AI auto description:', error);
  }
}

function initAIPredictiveSearch() {
  try {
    const searchInput = document.querySelector('.ai-gadget-search-input');
    if (searchInput) {
      initPredictiveSearch(searchInput);
    }
  } catch (error) {
    console.error('Error initializing AI predictive search:', error);
  }
}

function initAccessibility() {
  try {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'ai-gadget-sr-only ai-gadget-skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Focus management
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', function() {
      document.body.classList.remove('keyboard-navigation');
    });

  } catch (error) {
    console.error('Error initializing accessibility features:', error);
  }
}

// AI Functions (copied and adapted from ai-logic.js)
function initChatbot(chatbotElement) {
  try {
    const toggle = chatbotElement.querySelector('#ai-gadget-ai-chatbot-toggle');
    const windowEl = chatbotElement.querySelector('#ai-gadget-ai-chatbot-window');
    const close = chatbotElement.querySelector('#ai-gadget-ai-chatbot-close');
    const input = chatbotElement.querySelector('#ai-gadget-ai-chatbot-input');
    const send = chatbotElement.querySelector('#ai-gadget-ai-chatbot-send');
    const messages = chatbotElement.querySelector('#ai-gadget-ai-chatbot-messages');

    const productId = chatbotElement.dataset.productId;

    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', 'ai-gadget-ai-chatbot-window');
      toggle.addEventListener('click', () => {
        const isOpen = windowEl.style.display !== 'none';
        windowEl.style.display = isOpen ? 'none' : 'block';
        toggle.setAttribute('aria-expanded', (!isOpen).toString());
      });
      toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle.click();
        }
      });
    }

    if (close) {
      close.setAttribute('aria-label', 'Close chatbot');
      close.addEventListener('click', () => {
        windowEl.style.display = 'none';
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }

    if (send) {
      send.setAttribute('aria-label', 'Send message');
      send.addEventListener('click', async () => {
        const message = input.value.trim();
        if (!message) return;

        addMessage(messages, 'user', message);
        input.value = '';

        try {
          const response = await fetch('/apps/ai/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message, product_id: productId })
          });

          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

          const data = await response.json();
          addMessage(messages, 'ai', data.response || 'I\'m sorry, I couldn\'t process that request.');
        } catch (error) {
          console.error('Error fetching AI chatbot response:', error);
          addMessage(messages, 'ai', 'Sorry, I encountered an error. Please try again later.');
        }
      });
    }

    if (input) {
      input.setAttribute('aria-label', 'Type your message');
      input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') send.click();
      });
    }
  } catch (error) {
    console.error('Error initializing chatbot:', error);
  }
}

function addMessage(messagesContainer, sender, text) {
  try {
    const msgDiv = document.createElement('div');
    msgDiv.className = `ai-gadget-ai-chatbot-message ai-gadget-ai-chatbot-message--${sender}`;
    msgDiv.setAttribute('role', 'log');
    msgDiv.setAttribute('aria-live', 'polite');
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  } catch (error) {
    console.error('Error adding message:', error);
  }
}

function initAutoDescription(descriptionElement) {
  try {
    const contentDiv = descriptionElement.querySelector('#ai-gadget-ai-description-content');
    const productId = descriptionElement.dataset.productId;
    const tags = descriptionElement.dataset.tags;

    if (!contentDiv) return;

    contentDiv.setAttribute('aria-live', 'polite');
    contentDiv.innerHTML = 'Generating description...';

    fetch('/apps/ai/description', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: productId, tags: tags.split(',') })
    })
    .then(response => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    })
    .then(data => {
      contentDiv.innerHTML = data.description || 'No description available.';
    })
    .catch(error => {
      console.error('Error fetching AI description:', error);
      contentDiv.innerHTML = 'Unable to generate description at this time.';
    });
  } catch (error) {
    console.error('Error initializing auto description:', error);
  }
}

function initPredictiveSearch(searchInput) {
  try {
    let debounceTimer;
    let suggestionsContainer = null;

    suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-gadget-ai-search-suggestions';
    suggestionsContainer.style.display = 'none';
    suggestionsContainer.setAttribute('role', 'listbox');
    suggestionsContainer.setAttribute('aria-label', 'Search suggestions');
    searchInput.parentNode.appendChild(suggestionsContainer);

    searchInput.addEventListener('input', function() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(async () => {
        const query = this.value.trim();
        if (query.length < 3) {
          suggestionsContainer.style.display = 'none';
          return;
        }

        try {
          const response = await fetch('/apps/ai/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: query })
          });

          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

          const data = await response.json();
          displaySuggestions(data.suggestions || [], suggestionsContainer, searchInput);
        } catch (error) {
          console.error('Error fetching search suggestions:', error);
          suggestionsContainer.style.display = 'none';
        }
      }, 300);
    });

    searchInput.addEventListener('blur', () => {
      setTimeout(() => suggestionsContainer.style.display = 'none', 150);
    });

    // Keyboard navigation
    searchInput.addEventListener('keydown', (e) => {
      const items = suggestionsContainer.querySelectorAll('[role="option"]');
      if (items.length === 0) return;

      let activeIndex = -1;
      items.forEach((item, index) => {
        if (item.classList.contains('active')) activeIndex = index;
      });

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? items.length - 1 : activeIndex - 1;
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        items[activeIndex].click();
        return;
      } else if (e.key === 'Escape') {
        suggestionsContainer.style.display = 'none';
        return;
      }

      items.forEach((item, index) => {
        item.classList.toggle('active', index === activeIndex);
      });
    });
  } catch (error) {
    console.error('Error initializing predictive search:', error);
  }
}

function displaySuggestions(suggestions, container, input) {
  try {
    container.innerHTML = '';

    if (suggestions.length === 0) {
      container.style.display = 'none';
      return;
    }

    suggestions.forEach((suggestion, index) => {
      const item = document.createElement('div');
      item.className = 'ai-gadget-ai-search-suggestion-item';
      item.textContent = suggestion;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      item.tabIndex = -1;
      item.addEventListener('click', () => {
        input.value = suggestion;
        container.style.display = 'none';
        input.form.submit();
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          item.click();
        }
      });
      container.appendChild(item);
    });

    container.style.display = 'block';
  } catch (error) {
    console.error('Error displaying suggestions:', error);
  }
}