// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}

// Simple modal helpers
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
function openModal(html) {
  if (!modal) return;
  modalBody.innerHTML = html;
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
}
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('modal-close')) {
      closeModal();
    }
  });
}
