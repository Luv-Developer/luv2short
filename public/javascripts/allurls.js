        // Create floating elements
        const floatingElements = document.getElementById('floatingElements');
        const colors = [
            'rgba(255, 107, 149, 0.3)', 
            'rgba(255, 142, 83, 0.3)', 
            'rgba(35, 166, 213, 0.3)', 
            'rgba(35, 213, 171, 0.3)',
            'rgba(255, 255, 255, 0.2)'
        ];
        
        for (let i = 0; i < 25; i++) {
            const element = document.createElement('div');
            element.classList.add('floating-element');
            
            // Random properties
            const size = Math.random() * 80 + 20;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const animationDuration = Math.random() * 25 + 15;
            const animationDelay = Math.random() * 5;
            
            element.style.width = `${size}px`;
            element.style.height = `${size}px`;
            element.style.background = color;
            element.style.left = `${left}%`;
            element.style.animationDuration = `${animationDuration}s`;
            element.style.animationDelay = `${animationDelay}s`;
            
            floatingElements.appendChild(element);
        }

        // DOM Elements
        const searchInput = document.getElementById('searchInput');
        const filterSelect = document.getElementById('filterSelect');
        const urlCards = document.querySelectorAll('.url-card');

        // Setup event listeners
        document.addEventListener('DOMContentLoaded', () => {
            setupEventListeners();
        });

        // Setup event listeners
        function setupEventListeners() {
            // Copy URL functionality
            document.addEventListener('click', (e) => {
                if (e.target.closest('.action-btn.copy')) {
                    const url = e.target.closest('.action-btn.copy').getAttribute('data-url');
                    copyToClipboard(url);
                }
                
                if (e.target.closest('.action-btn.analytics')) {
                    const id = e.target.closest('.action-btn.analytics').getAttribute('data-id');
                    viewAnalytics(id);
                }
                
                if (e.target.closest('.action-btn.delete')) {
                    const id = e.target.closest('.action-btn.delete').getAttribute('data-id');
                    deleteUrl(id);
                }
            });
            
            // Search functionality
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                urlCards.forEach(card => {
                    const shortUrl = card.querySelector('.short-url').textContent.toLowerCase();
                    const originalUrl = card.querySelector('.original-url').textContent.toLowerCase();
                    
                    if (shortUrl.includes(searchTerm) || originalUrl.includes(searchTerm)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
            
            // Filter functionality
            filterSelect.addEventListener('change', (e) => {
                const filterValue = e.target.value;
                
                // In a real application, you would re-fetch or re-sort data
                // For this demo, we'll just show a message
                if (filterValue !== 'all') {
                    alert(`Filtering by: ${filterValue}`);
                }
            });
            
            // Navigation buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const buttonText = this.textContent.trim();
                    
                    if (buttonText.includes('New URL') || buttonText.includes('Create')) {
                        window.location.href = 'shortener.html';
                    } else if (buttonText.includes('Home')) {
                        window.location.href = 'index.html';
                    } else if (buttonText.includes('Logout')) {
                        alert('Logging out...');
                        // In a real application, you would redirect to login page
                    }
                });
            });

            // Pagination buttons
            document.querySelectorAll('.page-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    alert(`Loading page ${this.textContent}...`);
                });
            });
        }

        // Copy to clipboard
        function copyToClipboard(text) {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(() => {
                    showCopySuccess(text);
                });
            } else {
                // Fallback method
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                    document.execCommand('copy');
                    showCopySuccess(text);
                } catch (err) {
                    console.error('Fallback: Oops, unable to copy', err);
                    alert('Failed to copy URL to clipboard');
                }
                document.body.removeChild(textArea);
            }
        }

        // Show copy success
        function showCopySuccess(url) {
            // Create a temporary notification
            const notification = document.createElement('div');
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.background = 'linear-gradient(45deg, var(--accent), var(--accent2))';
            notification.style.color = 'white';
            notification.style.padding = '15px 25px';
            notification.style.borderRadius = '50px';
            notification.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            notification.style.zIndex = '1000';
            notification.style.animation = 'slideIn 0.3s ease-out';
            notification.innerHTML = `<i class="fas fa-check" style="margin-right: 8px;"></i> Copied: ${url}`;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease-in forwards';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
            
            // Add animation styles if not already present
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideIn {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes slideOut {
                        from { transform: translateX(0); opacity: 1; }
                        to { transform: translateX(100%); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }

        // View analytics
        function viewAnalytics(id) {
            alert(`Opening analytics for URL ID: ${id}`);
            // In a real application, you would redirect to analytics page
        }
