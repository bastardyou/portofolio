// ─── MOBILE MENU ──────────────────────────────────────────────────────────────
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu   = document.getElementById('mobileMenu');
const closeMenu    = document.getElementById('closeMenu');
const mobileLinks  = document.querySelectorAll('.mobile-nav-link');

hamburgerBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenu.addEventListener('click',    () => mobileMenu.classList.remove('open'));
mobileLinks.forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ─── FADE-IN ON SCROLL ─────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ─── CONTACT FORM ──────────────────────────────────────────────────────────────
function handleSend() {
  const name    = document.getElementById('inputName').value.trim();
  const email   = document.getElementById('inputEmail').value.trim();
  const message = document.getElementById('inputMessage').value.trim();

  if (!name || !email || !message) {
    alert('Mohon lengkapi semua field sebelum mengirim.');
    return;
  }

  alert(`Terima kasih, ${name}! Pesan Anda sudah diterima. Saya akan membalas secepatnya 🙌`);

  document.getElementById('inputName').value    = '';
  document.getElementById('inputEmail').value   = '';
  document.getElementById('inputMessage').value = '';
}
