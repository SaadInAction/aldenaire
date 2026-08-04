// Live Chat Functionality
document.addEventListener('DOMContentLoaded', function() {
  const chatBubble = document.getElementById('livechat-bubble');
  const chatWindow = document.getElementById('livechat-window');
  const closeButton = document.getElementById('livechat-close');
  const chatForm = document.querySelector('.livechat-form');
  const chatInput = document.getElementById('livechat-input');
  const messagesContainer = document.querySelector('.livechat-messages');

  // Show chat window when bubble is clicked
  chatBubble.addEventListener('click', function() {
    chatWindow.style.display = 'flex';
    chatInput.focus();
  });

  // Hide chat window when close button is clicked
  closeButton.addEventListener('click', function() {
    chatWindow.style.display = 'none';
  });

  // Handle form submission
  chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    // Add user message
    addMessage('user', userMessage);
    chatInput.value = '';

    // Simulate AI response (you can integrate with actual AI service here)
    setTimeout(() => {
      const responses = [
        "Thank you for your message! Our team will get back to you soon.",
        "I understand your query. Let me connect you with our expert team.",
        "That's a great question! One of our specialists will assist you shortly.",
        "Thanks for reaching out! We'll help you with that right away."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage('ai', randomResponse);
    }, 1000);
  });

  function addMessage(type, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `livechat-msg ${type}`;
    
    if (type === 'ai') {
      messageDiv.innerHTML = `
        <i class="fas fa-robot"></i>
        <div class="msg-content">
          <p>${text}</p>
        </div>
      `;
    } else {
      messageDiv.innerHTML = `
        <i class="fas fa-user"></i>
        <div class="msg-content">
          <p>${text}</p>
        </div>
      `;
    }
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Close chat when clicking outside (optional)
  document.addEventListener('click', function(e) {
    if (!chatWindow.contains(e.target) && !chatBubble.contains(e.target)) {
      chatWindow.style.display = 'none';
    }
  });
}); 