document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const fname = document.getElementById('fname').value;
    const surname = document.getElementById('surname').value;
    const company = document.getElementById('company').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const comments = document.getElementById('comments').value;

    // Basic client-side validation
    if (!name || !email || !comments) {
        showMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Validate email format
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Create FormData
    const fname = document.getElementById('fname').value;
    const surname = document.getElementById('surname').value;
    const company = document.getElementById('company').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const comments = document.getElementById('comments').value;

    // Send to PHP backend
    fetch('process_form.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            showMessage(data.message, 'success');
            document.getElementById('contactForm').reset();
        } else {
            showMessage(data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred while sending your message. Please try again.', 'error');
    });
});

// Helper function to display messages
function showMessage(message, type) {
    const messageDiv = document.getElementById('responseMessage');
    
    if (!messageDiv) {
        console.error('Response message div not found in HTML!');
        alert(message); // Fallback to alert if div doesn't exist
        return;
    }

    messageDiv.textContent = message;
    messageDiv.className = 'show ' + type;
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.className = '';
        }, 5000);
    }
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}