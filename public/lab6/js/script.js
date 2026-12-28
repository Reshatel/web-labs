const toggleBtn = document.querySelector('#color-toggle-btn');
const colorBox = document.querySelector('#color-box');

toggleBtn.addEventListener('click', () => colorBox.classList.toggle('active'));

const openModalBtn = document.querySelector('#open-modal-btn');
const closeModalBtn = document.querySelector('#close-modal-btn');
const modal = document.querySelector('#modal');

openModalBtn.addEventListener('click', () => modal.classList.remove('hidden'));
closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));

const form = document.querySelector('#feedback-form');
const input = document.querySelector('#feedback-input');
const message = document.querySelector('#form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (input.value.trim() === '') {
    message.textContent = 'Помилка: поле не може бути порожнім.';
    message.className = 'error';
  } else {
    message.textContent = 'Успіх: форму надіслано!';
    message.className = 'success';
    input.value = '';
  }
});
