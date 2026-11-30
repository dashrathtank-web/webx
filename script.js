const navToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const modal = document.querySelector('#auth-modal');
const authTitle = document.querySelector('#auth-title');
const authKicker = document.querySelector('#auth-kicker');
const authSubtitle = document.querySelector('#auth-subtitle');
const switchAuth = document.querySelector('#switch-auth');
let mode = 'login';

function setAuthMode(nextMode) {
  mode = nextMode;
  const signup = mode === 'signup';
  modal.querySelector('.auth-panel').classList.toggle('signup', signup);
  authKicker.textContent = signup ? 'Create your account' : 'Welcome back';
  authTitle.textContent = signup ? 'Join Webx' : 'Login to Webx';
  authSubtitle.textContent = signup ? 'A few details and you’re ready to go.' : 'Enter your details to continue.';
  switchAuth.innerHTML = signup ? 'Already have an account? <button>Login</button>' : 'New to Webx? <button>Sign up</button>';
}

function openAuth(nextMode) { setAuthMode(nextMode); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); }
function closeAuth() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
document.querySelectorAll('[data-auth]').forEach((button) => button.addEventListener('click', () => openAuth(button.dataset.auth)));
document.querySelector('.close').addEventListener('click', closeAuth);
modal.addEventListener('click', (event) => { if (event.target === modal) closeAuth(); });
switchAuth.addEventListener('click', (event) => { if (event.target.tagName === 'BUTTON') setAuthMode(mode === 'login' ? 'signup' : 'login'); });

const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3500); }
document.querySelectorAll('[data-level]').forEach((button) => button.addEventListener('click', () => showToast(`${button.dataset.level} demo will be added soon.`)));
document.querySelector('[data-contact]').addEventListener('click', () => showToast('Contact form will be added next.'));
document.querySelector('#auth-form').addEventListener('submit', (event) => { event.preventDefault(); showToast(mode === 'signup' ? 'Sign up feature will be connected soon.' : 'Login feature will be connected soon.'); closeAuth(); });
