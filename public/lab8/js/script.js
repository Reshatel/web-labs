const usersContainer = document.querySelector('#users-container');
const searchInput = document.querySelector('#search-input');
const API_URL = 'https://jsonplaceholder.typicode.com/users';

let allUsers = [];

async function fetchUsers() {
  usersContainer.innerHTML = '<p>Завантаження...</p>';
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`Статус відповіді ${response.status}`);
    allUsers = await response.json();
    renderUsers(allUsers);
  } catch (error) {
    usersContainer.innerHTML = `<p>Не вдалося завантажити: ${error.message}</p>`;
  }
}

function renderUsers(users) {
  usersContainer.innerHTML = '';
  if (users.length === 0) {
    usersContainer.innerHTML = '<p>Користувачів не знайдено</p>';
    return;
  }
  users.forEach((user) => {
    const userCard = document.createElement('div');
    userCard.className = 'user-card';
    userCard.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Телефон:</strong> ${user.phone}</p>
    `;
    usersContainer.append(userCard);
  });
}

searchInput.addEventListener('input', (event) => {
  const searchQuery = event.target.value.toLowerCase();
  const filteredUsers = allUsers.filter((user) => user.name.toLowerCase().includes(searchQuery));
  renderUsers(filteredUsers);
});

fetchUsers();
