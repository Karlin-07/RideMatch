const loginTabBtn = document.getElementById('loginTabBtn');
const signupTabBtn = document.getElementById('signupTabBtn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const countrySelect = document.getElementById('countrySelect');
const languageSelect = document.getElementById('languageSelect');

// Switch between Login and Signup tabs
loginTabBtn.addEventListener('click', () => {
  loginTabBtn.classList.add('active');
  signupTabBtn.classList.remove('active');
  loginForm.classList.remove('hidden');
  signupForm.classList.add('hidden');
});

signupTabBtn.addEventListener('click', () => {
  signupTabBtn.classList.add('active');
  loginTabBtn.classList.remove('active');
  signupForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
});

// When the user picks a country, auto-suggest a matching language
countrySelect.addEventListener('change', () => {
  const country = countrySelect.value;
  const suggestedLang = countryDefaultLanguage[country];
  if (suggestedLang) {
    languageSelect.value = suggestedLang;
  }
});

// LOGIN form submit (demo only - no real backend)
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // For now, just go to the homepage with existing saved preferences
  window.location.href = 'home.html';
});

// SIGNUP form submit - save country/language preferences
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const country = countrySelect.value;
  const language = languageSelect.value;

  localStorage.setItem('ridematch_country', country);
  localStorage.setItem('ridematch_language', language);

  window.location.href = 'home.html';
});
