// ===== CONTACT PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.contact-form')) return;

    const contactForm = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('message');
    const messageCount = document.getElementById('messageCount');

    // Character counter for message
    if (messageTextarea && messageCount) {
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            messageCount.textContent = length;

            if (length > 500) {
                this.value = this.value.substring(0, 500);
                messageCount.textContent = 500;
            }
        });
    }

    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            const newsletter = document.getElementById('newsletter').checked;

            // Validation
            if (!firstName || !lastName || !email || !subject || !message) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // Simulate form submission (replace with actual API call)
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Reset form
                contactForm.reset();
                messageCount.textContent = '0';

                // Show success message
                showNotification('Thank you! Your message has been sent successfully.', 'success');

                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Log data (for demonstration)
                console.log({
                    firstName,
                    lastName,
                    email,
                    subject,
                    message,
                    newsletter
                });
            }, 1500);
        });
    }
});

// Live chat function
window.openLiveChat = function() {
    showNotification('Live chat feature coming soon!', 'success');
    // Implement actual live chat integration (e.g., Intercom, Zendesk)
};
