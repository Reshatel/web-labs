const loadUsersBtn = document.querySelector('#load-users-btn');
const usersContainer = document.querySelector('#users-container');
const API_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchUsers() {
  usersContainer.innerHTML = '<p>Завантаження...</p>';
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Статус відповіді ${response.status}`);
    }
    const users = await response.json();
    renderUsers(users);
  } catch (error) {
    usersContainer.innerHTML = `<p>Не вдалося завантажити: ${error.message}</p>`;
    console.error('Fetch error:', error);
  }
}

function renderUsers(users) {
  usersContainer.innerHTML = '';
  users.forEach((user, index) => {
    const userCard = document.createElement('div');
    userCard.className = 'user-card';
    userCard.style.animationDelay = `${index * 50}ms`;
    userCard.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Телефон:</strong> ${user.phone}</p>
    `;
    usersContainer.append(userCard);
  });
}

loadUsersBtn.addEventListener('click', fetchUsers);
