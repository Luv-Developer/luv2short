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
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            
            // Get form values
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            const remember = this.querySelector('input[type="checkbox"]').checked;
            
            // Simple validation
            if(email && password) {
                // In a real application, you would send this data to a server
                const btn = this.querySelector('.btn');
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
                btn.disabled = true;
                
                setTimeout(() => {
                    
                    // Reset form
                    btn.innerHTML = 'Login';
                    btn.disabled = false;
                }, 1500);
            } else {
                alert('Please fill in all fields');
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
