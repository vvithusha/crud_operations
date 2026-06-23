function showToast(message, type = 'info') {
  if (!window.toastEl) {
    const toast = document.createElement('div');
    toast.className = 'site-toast';
    document.body.appendChild(toast);
    window.toastEl = toast;
  }

  window.toastEl.textContent = message;
  window.toastEl.dataset.type = type;
  window.toastEl.classList.add('visible');

  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    window.toastEl.classList.remove('visible');
  }, 3200);
}

function postJson(url, data) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then((res) => res.json().then((json) => ({ status: res.status, body: json })));
}

function handleLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      email: formData.get('email').trim(),
      password: formData.get('password').trim()
    };

    if (!payload.email || !payload.password) {
      return showToast('Please enter both email and password.', 'error');
    }

    const result = await postJson('/api/login', payload);
    if (result.status === 200) {
      showToast('Login successful! Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 900);
    } else {
      showToast(result.body.message || 'Login failed.', 'error');
    }
  });
}

function handleSignupForm() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      firstName: formData.get('firstName').trim(),
      lastName: formData.get('lastName').trim(),
      email: formData.get('email').trim(),
      password: formData.get('password').trim(),
      confirmPassword: formData.get('confirmPassword').trim()
    };

    if (!payload.firstName || !payload.lastName || !payload.email || !payload.password || !payload.confirmPassword) {
      return showToast('Please fill in every field.', 'error');
    }

    const result = await postJson('/api/signup', payload);
    if (result.status === 200) {
      showToast('Welcome! Redirecting to login...', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 900);
    } else {
      showToast(result.body.message || 'Signup failed.', 'error');
    }
  });
}

function initialize() {
  handleLoginForm();
  handleSignupForm();
}

initialize();
