const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatBox = document.getElementById('chat-box');

chatForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const question = chatInput.value;

  chatBox.innerHTML += '<div class="msg-user">You: ' + question + '</div>';
  chatBox.innerHTML += '<div class="msg-bot">Bot: The backend is not connected yet.</div>';

  chatInput.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
});

const feedbackForm = document.getElementById('feedback-form');
const feedbackMessage = document.getElementById('feedback-message');

feedbackForm.addEventListener('submit', function (event) {
  event.preventDefault();
  feedbackMessage.textContent = 'Thank you for your feedback!';
  feedbackForm.reset();
});