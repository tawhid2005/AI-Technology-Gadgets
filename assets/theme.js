// AI Gadget Theme JavaScript

// Settings-based initialization
(function() {
  try {
    // Load settings from data attribute or default
    const settings = JSON.parse(document.querySelector('[data-ai-gadget-settings]')?.getAttribute('data-ai-gadget-settings') || '{}');

    // Color scheme
    const colorScheme = settings.color_scheme || 'high_contrast_dark';
    document.documentElement.setAttribute('data-ai-gadget-color-scheme', colorScheme);

    // Animation
    const animation = settings.ai_animation_type || 'glow_pulse';
    document.documentElement.setAttribute('data-ai-gadget-animation', animation);

    // Theme mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('ai-gadget-theme');
    const defaultDark = settings.dark_mode_default || false;
    const theme = storedTheme || (defaultDark || prefersDark ? 'dark' : 'light');

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-ai-gadget-theme', 'dark');
    }

    // Listen for system theme changes if no manual preference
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
    console.error('Error initializing AI Gadget theme settings:', error);
    // Fallback to basic dark mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.documentElement.setAttribute('data-ai-gadget-theme', 'dark');
    }
  }
})();

document.addEventListener('DOMContentLoaded', function() {
  try {
    // Mobile menu toggle with ARIA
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

    // Search functionality with keyboard navigation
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
      } else {
        console.warn('AI Gadget: Search input not found.');
      }
    }

    // Newsletter form with validation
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

    // Enhanced lazy loading for images with error handling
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
                img.src = '/assets/placeholder.png'; // Fallback
              };
            }
            imageObserver.unobserve(img);
          }
        });
      }, { rootMargin: '50px' });

      lazyImages.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback for browsers without IntersectionObserver
      lazyImages.forEach(img => {
        const src = img.dataset.src;
        if (src) img.src = src;
      });
    }

    // Cart count update with accessibility
    function updateCartCount() {
      try {
        // In a real implementation, this would fetch from Shopify API
        const cartCount = document.querySelector('.ai-gadget-cart-count');
        if (cartCount) {
          cartCount.setAttribute('aria-label', 'Items in cart');
          // Placeholder: set to 0
          cartCount.textContent = '0';
        }
      } catch (error) {
        console.error('Error updating cart count:', error);
      }
    }

    updateCartCount();

    // Featured collection carousel with keyboard navigation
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
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1
            }
          }
        ]
      });

      // Add ARIA labels to carousel controls
      const prevBtn = carousel.querySelector('.slick-prev');
      const nextBtn = carousel.querySelector('.slick-next');
      if (prevBtn) prevBtn.setAttribute('aria-label', 'Previous products');
      if (nextBtn) nextBtn.setAttribute('aria-label', 'Next products');
    }
  } catch (error) {
    console.error('Error initializing AI Gadget components:', error);
    // Graceful degradation: continue without enhanced features
  }
});

// AI Gadget Theme toggle with enhanced accessibility
const toggleBtn = document.querySelector('.ai-gadget-theme-toggle-btn');
if (toggleBtn) {
  try {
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
  } catch (error) {
    console.error('Error setting up theme toggle:', error);
  }
} 
