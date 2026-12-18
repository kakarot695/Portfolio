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

feedbackForm.addEventListener('submit', function (event) {
  event.preventDefault();
  feedbackMessage.textContent = 'Thank you for your feedback!';
  feedbackForm.reset();
});