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
        const urlInput = document.getElementById('urlInput');
        const generateBtn = document.getElementById('generateBtn');
        const resultSection = document.getElementById('resultSection');
        const resultUrl = document.getElementById('resultUrl');
        const copyBtn = document.getElementById('copyBtn');
        const newUrlBtn = document.getElementById('newUrlBtn');

        // Generate short URL
        generateBtn.addEventListener('click', function() {
            const originalUrl = urlInput.value.trim();
            
            // Validate URL
            if (!originalUrl) {
                alert('Please enter a URL to shorten');
                urlInput.focus();
                return;
            }
            
            // Simple URL validation
            if (!isValidUrl(originalUrl)) {
                alert('Please enter a valid URL (e.g., https://example.com)');
                urlInput.focus();
                return;
            }
            
            // Show loading state
            const originalText = generateBtn.innerHTML;
            
            // Simulate API call
            setTimeout(() => {
                // Generate random short code
                const shortCode = Math.random().toString(36).substring(2, 8);
                const shortUrl = `luv2short.cc/${shortCode}`;
                
                // Display result
                resultUrl.textContent = shortUrl;
                resultSection.style.display = 'block';
                
                // Scroll to result
                resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            }, 1500);
        });

        // Copy URL to clipboard
        copyBtn.addEventListener('click', function() {
            const textToCopy = resultUrl.textContent;
            
            // Use Clipboard API if available
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showCopyFeedback();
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
                    showCopyFeedback();
                } catch (err) {
                    console.error('Fallback: Oops, unable to copy', err);
                }
                document.body.removeChild(textArea);
            }
        });

        // Show copy feedback
        function showCopyFeedback() {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = 'linear-gradient(45deg, #23d5ab, #23a6d5)';
            
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy URL';
                copyBtn.style.background = 'linear-gradient(45deg, var(--accent), var(--accent2))';
            }, 2000);
        }

        // Create new short URL
        newUrlBtn.addEventListener('click', function() {
            urlInput.value = '';
            resultSection.style.display = 'none';
            urlInput.focus();
        });

        // URL validation function
        function isValidUrl(string) {
            try {
                new URL(string);
                return true;
            } catch (_) {
                return false;
            }
        }

        // Input focus effects
        urlInput.addEventListener('focus', function() {
            this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1.2)';
            this.parentElement.querySelector('.input-icon').style.color = 'white';
        });
        
        urlInput.addEventListener('blur', function() {
            this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1)';
            if(!this.value) {
                this.parentElement.querySelector('.input-icon').style.color = 'rgba(255, 255, 255, 0.7)';
            }
        });

        // Allow Enter key to submit form
        urlInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                generateBtn.click();
            }
        });

        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const buttonText = this.textContent.trim();
                alert(`Redirecting to ${buttonText} page...`);
                // In a real application, you would redirect to the appropriate page
            });
        });