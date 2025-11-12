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
        const originalUrl = document.getElementById('originalUrl');
        const shortUrl = document.getElementById('shortUrl');
        const copyBtn = document.getElementById('copyBtn');
        const shareBtn = document.getElementById('shareBtn');
        const analyticsBtn = document.getElementById('analyticsBtn');
        const newUrlBtn = document.getElementById('newUrlBtn');


        // Set URL data on page load
        window.addEventListener('DOMContentLoaded', () => {
            const urlParams = getUrlParams();
            
            // Start click counter animation
            animateCounter('.stat-card:nth-child(1) .stat-value', 0, 42, 2000);
            animateCounter('.stat-card:nth-child(2) .stat-value', 0, 127, 2500);
        });

        // Animate counter
        function animateCounter(selector, start, end, duration) {
            const element = document.querySelector(selector);
            let startTimestamp = null;
            
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                element.textContent = value;
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            
            window.requestAnimationFrame(step);
        }

        // Copy URL to clipboard
        copyBtn.addEventListener('click', function() {
            const textToCopy = shortUrl.textContent;
            
            // Use Clipboard API if available
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showCopySuccess();
                });
            } else {
                // Fallback method
                const textArea = document.createElement('textarea');
                textArea.value = textToCopy;
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                    document.execCommand('copy');
                    showCopySuccess();
                } catch (err) {
                    console.error('Fallback: Oops, unable to copy', err);
                    alert('Failed to copy URL to clipboard');
                }
                document.body.removeChild(textArea);
            }
        });

        // Show copy success feedback
        function showCopySuccess() {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.classList.add('copied');
            
            // Add confetti effect
            createConfetti();
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.classList.remove('copied');
            }, 3000);
        }

        // Create confetti effect
        function createConfetti() {
            const confettiContainer = document.querySelector('.success-card');
            const colors = ['#ff6b95', '#ff8e53', '#23a6d5', '#23d5ab', '#4ade80', '#ffffff'];
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.style.position = 'absolute';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-20px';
                confetti.style.opacity = '0.8';
                confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
                
                confettiContainer.appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
            
            // Add confetti animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes confettiFall {
                    0% { transform: translateY(0) rotate(0deg); opacity: 0.8; }
                    100% { transform: translateY(500px) rotate(360deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        // Share URL
        shareBtn.addEventListener('click', function() {
            const shareUrl = shortUrl.textContent;
            const shareText = `Check out this short URL: ${shareUrl}`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'My Short URL',
                    text: shareText,
                    url: shareUrl
                })
                .catch(error => console.log('Error sharing:', error));
            } else {
                // Fallback
                navigator.clipboard.writeText(shareText).then(() => {
                    alert('Share message copied to clipboard!');
                });
            }
        });

        // View Analytics
        analyticsBtn.addEventListener('click', function() {
            alert('Redirecting to analytics dashboard...');
            // In a real application, redirect to analytics page
        });

        // Create Another URL
        newUrlBtn.addEventListener('click', function() {
            window.location.href = 'shortener.html';
        });

        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const buttonText = this.textContent.trim();
                alert(`Redirecting to ${buttonText} page...`);
                // In a real application, you would redirect to the appropriate page
            });
        });