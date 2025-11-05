// ===== ANALYTICS PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.analytics-container')) return;

    // Date filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const period = this.getAttribute('data-period');
            loadAnalyticsData(period);
        });
    });

    // Application tracker actions
    window.addApplication = function() {
        showNotification('Add application form coming soon!', 'success');
        // Open modal to add new application
    };

    window.editApplication = function(id) {
        showNotification(`Editing application #${id}`, 'success');
        // Open modal to edit application
    };

    window.deleteApplication = function(id) {
        if (confirm('Are you sure you want to delete this application?')) {
            showNotification('Application deleted successfully!', 'success');
            // Remove from table
        }
    };

    // Load charts if Chart.js is available
    if (typeof Chart !== 'undefined') {
        loadTrendChart();
        loadIndustryChart();
    }

    // Animate metrics on scroll
    animateMetrics();
});

// Load trend chart
function loadTrendChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Applications',
                data: [3, 5, 4, 7, 6, 8],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Interviews',
                data: [1, 2, 1, 3, 2, 4],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Load industry pie chart
function loadIndustryChart() {
    const canvas = document.getElementById('industryChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Technology', 'Finance', 'Healthcare', 'Other'],
            datasets: [{
                data: [42, 23, 18, 17],
                backgroundColor: [
                    '#6366f1',
                    '#10b981',
                    '#f59e0b',
                    '#ec4899'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Animate metrics
function animateMetrics() {
    const metrics = document.querySelectorAll('.metric-content h3');
    metrics.forEach(metric => {
        const text = metric.textContent;
        const number = parseInt(text);

        if (!isNaN(number)) {
            let current = 0;
            const increment = number / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    metric.textContent = text;
                    clearInterval(timer);
                } else {
                    metric.textContent = Math.floor(current);
                }
            }, 20);
        }
    });
}

// Load analytics data
function loadAnalyticsData(period) {
    showNotification(`Loading data for last ${period} days...`, 'success');
    // Fetch and update analytics data based on period
}

// ===== FAQ PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.faq-content')) return;

    // FAQ accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // Category filter
    const categoryBtns = document.querySelectorAll('.category-btn');
    const faqCategories = document.querySelectorAll('.faq-category');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter categories
            if (category === 'all') {
                faqCategories.forEach(cat => cat.style.display = 'block');
            } else {
                faqCategories.forEach(cat => {
                    if (cat.getAttribute('data-category') === category) {
                        cat.style.display = 'block';
                    } else {
                        cat.style.display = 'none';
                    }
                });
            }

            // Scroll to FAQ content
            document.querySelector('.faq-content').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search functionality
    const searchInput = document.getElementById('faqSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const allFaqItems = document.querySelectorAll('.faq-item');

            allFaqItems.forEach(item => {
                const question = item.querySelector('.faq-question span').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();

                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                    // Highlight search term
                    if (searchTerm.length > 2) {
                        item.classList.add('highlight');
                    }
                } else {
                    item.style.display = 'none';
                }
            });

            // Show all categories when searching
            if (searchTerm.length > 0) {
                faqCategories.forEach(cat => cat.style.display = 'block');
            }
        });
    }

    // Open live chat
    window.openLiveChat = function() {
        showNotification('Live chat will open soon!', 'success');
        // Implement live chat integration
    };
});
