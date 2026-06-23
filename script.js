document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const remember = document.getElementById('remember').checked;
    
    // Basic validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    // Log user info (in a real app, you'd send this to a server)
    console.log('Login attempt:', {
        email: email,
        password: '***',
        remember: remember
    });
    
    // Store remember me preference if checked
    if (remember) {
        localStorage.setItem('userEmail', email);
    } else {
        localStorage.removeItem('userEmail');
    }
    
    // Simulate successful login
    alert('Login successful! (This is a demo - no actual authentication)');
    console.log('User logged in successfully');
    
    // Reset form
    document.getElementById('loginForm').reset();
});

// Email validation function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Pre-fill email if "Remember me" was previously checked
window.addEventListener('load', function() {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
        document.getElementById('email').value = savedEmail;
        document.getElementById('remember').checked = true;
    }
});
