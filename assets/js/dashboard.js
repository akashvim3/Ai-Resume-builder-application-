// ===== DASHBOARD FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('.dashboard-container')) return;

    // User menu toggle
    window.toggleUserMenu = function() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.toggle('active');
        }
    };

    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.user-menu')) {
            const dropdown = document.getElementById('userDropdown');
            if (dropdown) {
                dropdown.classList.remove('active');
            }
        }
    });

    // Resume actions
    window.editResume = function(id) {
        showNotification(`Opening resume #${id} for editing...`, 'success');
        setTimeout(() => {
            window.location.href = 'builder.html';
        }, 500);
    };

    window.duplicateResume = function(id) {
        showNotification(`Resume #${id} duplicated successfully!`, 'success');
        // Implement duplication logic
    };

    window.downloadResumeItem = function(id) {
        showNotification(`Downloading resume #${id}...`, 'success');
        // Implement download logic
    };

    window.deleteResumeItem = function(id) {
        if (confirm('Are you sure you want to delete this resume?')) {
            showNotification(`Resume #${id} deleted successfully!`, 'success');
            // Implement deletion logic
            const resumeItem = document.querySelector(`.resume-item[data-id="${id}"]`);
            if (resumeItem) {
                resumeItem.remove();
            }
        }
    };

    window.viewAllResumes = function() {
        showNotification('Loading all resumes...', 'success');
        // Navigate to resumes page or expand list
    };

    // Animate numbers on page load
    animateStats();

    // Load chart if Chart.js is available
    if (typeof Chart !== 'undefined') {
        loadPerformanceChart();
    }
});

// Animate statistics
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-info h3');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 20);
    });
}

// Load performance chart
function loadPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Resume Score',
                data: [65, 72, 78, 85, 88, 92],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}
