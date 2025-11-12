        // Create floating elements
        const floatingElements = document.getElementById('floatingElements');
        const colors = [
            'rgba(255, 107, 149, 0.3)', 
            'rgba(255, 142, 83, 0.3)', 
            'rgba(35, 166, 213, 0.3)', 
            'rgba(35, 213, 171, 0.3)',
            'rgba(255, 255, 255, 0.2)'
        ];
        
        for (let i = 0; i < 30; i++) {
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

        // Button functionality
        document.getElementById('registerBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-user-plus"></i> Register';
                // In a real application, you would redirect to the register page
                // window.location.href = 'register.html';
            }, 1500);
        });

        document.getElementById('loginBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
                // In a real application, you would redirect to the login page
                // window.location.href = 'login.html';
            }, 1500);
        });

        document.getElementById('profileBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-user"></i> Profile';
                // In a real application, you would redirect to the profile page
                // window.location.href = 'profile.html';
            }, 1500);
        });


        // Additional buttons
        document.getElementById('heroShortBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Started...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-rocket"></i> Get Started';
            }, 1500);
        });

        document.getElementById('learnMoreBtn').addEventListener('click', function() {
            alert('LuvToShort offers:\n\n• Fast URL shortening\n• Detailed analytics\n• Custom short URLs\n• Secure and reliable service\n• Beautiful user interface');
        });

        document.getElementById('ctaRegisterBtn').addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-user-plus"></i> Register Now';
            }, 1500);
        });


        // Add hover effects to feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });