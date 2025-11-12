// Create floating elements
        const floatingElements = document.getElementById('floatingElements');
        const colors = [
            'rgba(255, 107, 149, 0.3)', 
            'rgba(255, 142, 83, 0.3)', 
            'rgba(35, 166, 213, 0.3)', 
            'rgba(35, 213, 171, 0.3)',
            'rgba(255, 255, 255, 0.2)'
        ];
        
        for (let i = 0; i < 20; i++) {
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

        // Form submission
        document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {

            // Get form values
            const email = this.querySelector('input[type="email"]').value;
            
            // Simple validation
            if(email) {
                const btn = this.querySelector('.btn');
                const originalText = btn.innerHTML;
                
                // Show loading state
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                btn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Show success message
                    document.getElementById('successMessage').style.display = 'block';
                    
                    // Reset button
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    
                    // Reset form
                    this.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        document.getElementById('successMessage').style.display = 'none';
                    }, 5000);
                }, 2000);
            } else {
                alert('Please enter your email address');
            }
        });

        // Input focus effects
        const inputFields = document.querySelectorAll('.input-field');
        inputFields.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1.2)';
                this.parentElement.querySelector('.input-icon').style.color = 'white';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1)';
                if(!this.value) {
                    this.parentElement.querySelector('.input-icon').style.color = 'rgba(255, 255, 255, 0.7)';
                }
            });
        });

        // Back to login link
        document.querySelector('.back-link a').addEventListener('click', function(e) {
            alert('Redirecting to login page...');
            // In a real application, you would redirect to the login page
            // window.location.href = 'login.html';
        });