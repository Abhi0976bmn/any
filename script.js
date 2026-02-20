document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('lead-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    message.textContent = 'Please complete all required fields.';
    return;
  }

  const name = form.elements.name.value.trim();
  message.textContent = `Thanks ${name || 'there'}! Your proposal request has been received.`;
  form.reset();
});
