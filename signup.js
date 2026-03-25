const form = document.querySelector('.signup-form');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const fullName = form ? form.querySelector('input[name="full_name"]') : null;
const phone = form ? form.querySelector('input[name="phone"]') : null;
const email = form ? form.querySelector('input[name="email"]') : null;
const ACCOUNT_KEY = 'foodie_account';

if (form && password && confirmPassword && fullName && phone && email) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!fullName.value.trim()) {
      fullName.setCustomValidity('Please enter full name. Example: Gaurav Kumar');
      fullName.reportValidity();
      return;
    }

    fullName.setCustomValidity('');

    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match.');
      confirmPassword.reportValidity();
      return;
    }

    confirmPassword.setCustomValidity('');
    const accountData = {
      fullName: fullName.value.trim(),
      phone: phone.value.trim(),
      email: email.value.trim().toLowerCase(),
      password: password.value
    };

    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accountData));
    localStorage.setItem('foodie_account_created', 'true');
    window.location.href = 'signin.html';
  });

  confirmPassword.addEventListener('input', () => {
    confirmPassword.setCustomValidity('');
  });

  fullName.addEventListener('input', () => {
    fullName.setCustomValidity('');
  });
}
