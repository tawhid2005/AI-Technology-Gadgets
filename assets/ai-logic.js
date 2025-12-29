// AI Gadget Logic for Theme App Extension
// Handles Predictive Search, Chatbot, and Auto-Description with secure API calls and error handling

document.addEventListener('DOMContentLoaded', function() {
  try {
    // AI Gadget Chatbot Logic
    const chatbotElement = document.getElementById('ai-gadget-chatbot');
    if (chatbotElement) {
      initChatbot(chatbotElement);
    }

    // AI Gadget Auto-Description Logic
    const descriptionElement = document.querySelector('.ai-gadget-ai-auto-description');
    if (descriptionElement) {
      initAutoDescription(descriptionElement);
    }

    // AI Gadget Predictive Search Logic
    const searchInput = document.querySelector('.ai-gadget-search-input');
    if (searchInput) {
      initPredictiveSearch(searchInput);
    }
  } catch (error) {
    console.error('Error initializing AI Gadget logic:', error);
    // Graceful degradation: AI features will not work, but site remains functional
  }
});

function initChatbot(chatbotElement) {
  try {
    const toggle = chatbotElement.querySelector('#ai-gadget-ai-chatbot-toggle');
    const windowEl = chatbotElement.querySelector('#ai-gadget-ai-chatbot-window');
    const close = chatbotElement.querySelector('#ai-gadget-ai-chatbot-close');
    const input = chatbotElement.querySelector('#ai-gadget-ai-chatbot-input');
    const send = chatbotElement.querySelector('#ai-gadget-ai-chatbot-send');
    const messages = chatbotElement.querySelector('#ai-gadget-ai-chatbot-messages');

    const productId = chatbotElement.dataset.productId;
    const proxyUrl = chatbotElement.dataset.proxyUrl;
    const provider = chatbotElement.dataset.provider;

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
          const response = await fetch(proxyUrl + '/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: message,
              product_id: productId,
              provider: provider,
            }),
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          addMessage(messages, 'ai', data.response || 'I\'m sorry, I couldn\'t process that request.');

        } catch (error) {
          console.error('Error fetching AI chatbot response:', error);
          addMessage(messages, 'ai', 'Sorry, I encountered an error. Please try again later.');
        }
      });
    }

    // Allow Enter key to send
    if (input) {
      input.setAttribute('aria-label', 'Type your message');
      input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          send.click();
        }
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
    const proxyUrl = descriptionElement.dataset.proxyUrl;
    const provider = descriptionElement.dataset.provider;

    const contentDiv = descriptionElement.querySelector('#ai-gadget-ai-description-content');
    const productId = descriptionElement.dataset.productId;
    const tags = descriptionElement.dataset.tags;

    if (!contentDiv) {
      console.warn('AI Gadget: Description content div not found.');
      return;
    }

    contentDiv.setAttribute('aria-live', 'polite');
    contentDiv.innerHTML = 'Generating description...';

    fetch(proxyUrl + '/description', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_id: productId,
        tags: tags.split(','),
        provider: provider,
      }),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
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
    const proxyUrl = searchInput.dataset.proxyUrl;
    const provider = searchInput.dataset.provider;

    let debounceTimer;
    let suggestionsContainer = null;

    // Create suggestions container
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
          const response = await fetch(proxyUrl + '/search', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              query: query,
              provider: provider,
            }),
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          displaySuggestions(data.suggestions || [], suggestionsContainer, searchInput);

        } catch (error) {
          console.error('Error fetching search suggestions:', error);
          suggestionsContainer.style.display = 'none';
        }
      }, 300);
    });

    // Hide suggestions on focus out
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
        // Optionally submit the form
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