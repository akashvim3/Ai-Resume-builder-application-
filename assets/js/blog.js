// ===== BLOG PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.blog-section')) return;

    // Category filter
    const categoryFilterBtns = document.querySelectorAll('.category-filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    categoryFilterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryFilterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter blog cards
            blogCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Open article
    window.openArticle = function(id) {
        showNotification(`Opening article #${id}...`, 'success');
        // Navigate to article page or open modal
        setTimeout(() => {
            // window.location.href = `article.html?id=${id}`;
        }, 500);
    };

    // Load more articles
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';

            // Simulate loading
            setTimeout(() => {
                showNotification('More articles loaded!', 'success');
                this.innerHTML = '<i class="fas fa-sync"></i> Load More Articles';
                // Add more blog cards dynamically
            }, 1000);
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = this.querySelector('input[type="email"]').value;
            const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;

            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            const submitBtn = this.querySelector('button');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('Thank you for subscribing!', 'success');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
});
