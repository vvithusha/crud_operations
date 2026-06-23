document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const agree = document.getElementById('agree').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!validateName(firstName)) {
        alert('First name should contain only letters and spaces');
        return;
    }
    
    if (!validateName(lastName)) {
        alert('Last name should contain only letters and spaces');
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
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (!agree) {
        alert('Please agree to the Terms and Conditions');
        return;
    }
    
    // Log user info (in a real app, you'd send this to a server)
    console.log('Signup attempt:', {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: '***',
        confirmPassword: '***'
    });
    
    // Store user data temporarily (in a real app, send to server)
    localStorage.setItem('newUser', JSON.stringify({
        firstName: firstName,
        lastName: lastName,
        email: email
    }));
    
    // Simulate successful signup
    alert(`Welcome ${firstName} ${lastName}! Your account has been created successfully.`);
    console.log('User signed up successfully');
    
    // Redirect to login page
    setTimeout(function() {
        window.location.href = 'index.html';
    }, 1500);
});

// Email validation function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Name validation function
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s]*$/;
    return nameRegex.test(name) && name.length > 0;
}

// Real-time password match validation
document.getElementById('password').addEventListener('input', function() {
    checkPasswordMatch();
});

document.getElementById('confirmPassword').addEventListener('input', function() {
    checkPasswordMatch();
});

function checkPasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password && confirmPassword && password !== confirmPassword) {
        document.getElementById('confirmPassword').style.borderColor = '#d32f2f';
    } else if (password && confirmPassword && password === confirmPassword) {
        document.getElementById('confirmPassword').style.borderColor = '#4caf50';
    } else {
        document.getElementById('confirmPassword').style.borderColor = '#ddd';
    }
}
