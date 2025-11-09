// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    /* --- Logic for client index.html (Login) --- */
    const clientLoginForm = document.getElementById('clientLoginForm');
    if (clientLoginForm) {
        clientLoginForm.addEventListener('submit', (event) => {
            // 1. Prevent the form from actually submitting
            event.preventDefault();

            // 2. Get the values from the form
            const email = document.getElementById('clientEmail').value;
            const password = document.getElementById('clientPassword').value;
            const errorDiv = document.getElementById('loginError');

            // 3. This is our "mock" login check
            // In a real app, you'd send this to a server
            if (email === 'user@example.com' && password === 'pass123') {
                // Success!
                alert('Login successful! Redirecting to homepage...');
                // Redirect to the home.html page
                window.location.href = 'home.html';
            } else {
                // Failed login
                errorDiv.textContent = 'Invalid email or password. (Hint: user@example.com / pass123)';
                errorDiv.classList.remove('d-none'); // Show the error message
            }
        });
    }

    /* --- Logic for client register.html --- */
    // We can add this in the next step!
    
    /* --- Logic for client contact.html --- */
    // We can add this in the next step!

}); // End of DOMContentLoaded