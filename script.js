const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatBox = document.getElementById('chat-box');

function addMessage(className, text) {
  const div = document.createElement('div');
  div.className = className;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

chatForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  const question = chatInput.value;
  chatInput.value = '';

  addMessage('msg-user', 'You: ' + question);
  const waiting = addMessage('msg-bot', 'Bot: thinking...');

  try {
    const response = await fetch(
      'https://portfolio-backend-iuqs.onrender.com/chat?message=' + encodeURIComponent(question)
    );
    const answer = await response.text();
    waiting.textContent = 'Bot: ' + answer;
  } catch (error) {
    waiting.textContent = 'Bot: sorry, I could not reach the server.';
  }
});

const feedbackForm = document.getElementById('feedback-form');
const feedbackMessage = document.getElementById('feedback-message');

feedbackForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const text = document.getElementById('feedback-text').value;

  try {
    const response = await fetch('https://portfolio-backend-iuqs.onrender.com/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    feedbackMessage.textContent = await response.text();
  } catch (error) {
    feedbackMessage.textContent = 'Sorry, feedback could not be sent right now.';
  }

  feedbackForm.reset();
});

const fills = document.querySelectorAll('.fill');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + '%';
    }
  });
});

fills.forEach(function (fill) {
  observer.observe(fill);
});