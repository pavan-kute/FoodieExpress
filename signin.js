const form = document.querySelector('.signin-form');
const ACCOUNT_KEY = 'foodie_account';

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const rawAccount = localStorage.getItem(ACCOUNT_KEY);
    const signinEmail = form.querySelector('input[name="email"]').value.trim().toLowerCase();
    const signinPassword = form.querySelector('input[name="password"]').value;

    if (!rawAccount) {
      alert('First create account on Sign Up page.');
      window.location.href = 'signup.html';
      return;
    }

    let accountData;
    try {
      accountData = JSON.parse(rawAccount);
    } catch (error) {
      alert('Account data is invalid. Please create account again.');
      localStorage.removeItem(ACCOUNT_KEY);
      localStorage.removeItem('foodie_account_created');
      window.location.href = 'signup.html';
      return;
    }

    if (signinEmail !== accountData.email || signinPassword !== accountData.password) {
      alert('Invalid email or password. Use the same account created in Sign Up.');
      return;
    }

    window.location.href = 'index.html';
  });
}
