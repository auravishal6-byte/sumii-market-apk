let coins = 12500;
let toastTimer;

function notify(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

function filterRooms(category, button) {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');

  document.querySelectorAll('.live-card').forEach(card => {
    card.style.display =
      category === 'all' || card.dataset.category === category ? '' : 'none';
  });
}

function openModal() {
  document.getElementById('modal').classList.add('show');
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
}

function demoLogin() {
  const name = document.getElementById('userName').value.trim();
  if (!name) {
    notify('Please enter a display name.');
    return;
  }
  closeModal();
  notify('Welcome, ' + name + '! This is a frontend demo.');
}

function demoAction(feature) {
  notify(feature + ' preview — coming soon!');
}

function showWallet() {
  notify('Demo wallet balance: ' + coins.toLocaleString('en-IN') + ' coins.');
}

function showGifts() {
  notify('Gift store preview — real gifts will be added later!');
}

document.getElementById('modal').addEventListener('click', event => {
  if (event.target.id === 'modal') closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

document.getElementById('coinBalance').textContent = coins.toLocaleString('en-IN');
document.getElementById('walletBalance').textContent = coins.toLocaleString('en-IN');
