
        // Toast Notification System
        class ToastManager {
            constructor() {
                this.container = document.querySelector('.toast-container');
            }

            show(message, type = 'success', duration = 5000) {
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                
                const messageEl = document.createElement('p');
                messageEl.className = 'toast-message';
                messageEl.textContent = message;
                
                toast.appendChild(messageEl);
                this.container.appendChild(toast);

                setTimeout(() => {
                    this.remove(toast);
                }, duration);

                toast.addEventListener('click', () => {
                    this.remove(toast);
                });
            }

            remove(toast) {
                if (toast.parentNode) {
                    toast.style.animation = 'slideOut 0.3s ease forwards';
                    setTimeout(() => {
                        if (toast.parentNode) {
                            toast.parentNode.removeChild(toast);
                        }
                    }, 300);
                }
            }

            success(message) {
                this.show(message, 'success');
            }

            error(message) {
                this.show(message, 'error');
            }
        }

        // Initialize toast manager
        const toast = new ToastManager();

        // Navigation functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Mobile menu toggle
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const navMenu = document.querySelector('.nav-menu');
            const navLinks = document.querySelectorAll('.nav-link');

            if (mobileMenuBtn) {
                mobileMenuBtn.addEventListener('click', () => {
                    navMenu.classList.toggle('active');
                });
            }

            // Navigation active state
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Remove active class from all links
                    navLinks.forEach(l => l.classList.remove('active'));
                    
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                    }
                    
                    // Smooth scroll to target
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Update active nav on scroll
            window.addEventListener('scroll', () => {
                const sections = document.querySelectorAll('section[id]');
                let currentSection = '';

                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 100;
                    const sectionHeight = section.clientHeight;
                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        currentSection = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
            });

            // Contact form handling
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const formData = new FormData(this);
                    const data = Object.fromEntries(formData);
                    
                    // Validate form
                    if (!data.name || !data.email || !data.message) {
                        toast.error('Please fill in all required fields');
                        return;
                    }

                    // Simulate form submission
                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Sending...';
                    submitBtn.disabled = true;

                    setTimeout(() => {
                        toast.success('Message sent successfully! We will get back to you soon.');
                        this.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                });
            }

            // Job application functionality
            const applyBtns = document.querySelectorAll('.apply-btn');
            const jobModal = document.getElementById('job-modal');
            const modalClose = document.querySelector('.modal-close');
            const jobForm = document.getElementById('job-application-form');

            applyBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const position = btn.dataset.position;
                    document.getElementById('modal-title').textContent = `Apply for ${position}`;
                    jobModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            });

            if (modalClose) {
                modalClose.addEventListener('click', () => {
                    jobModal.classList.remove('active');
                    document.body.style.overflow = '';
                });
            }

            jobModal.addEventListener('click', (e) => {
                if (e.target === jobModal) {
                    jobModal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });

            if (jobForm) {
                jobForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const formData = new FormData(this);
                    const data = Object.fromEntries(formData);
                    
                    // Validate form
                    if (!data.first_name || !data.last_name || !data.email) {
                        toast.error('Please fill in all required fields');
                        return;
                    }

                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Submitting...';
                    submitBtn.disabled = true;

                    setTimeout(() => {
                        toast.success('Application submitted successfully! We will review your application and get back to you soon.');
                        jobModal.classList.remove('active');
                        document.body.style.overflow = '';
                        this.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                });
            }

            // Gallery modal functionality
            const galleryItems = document.querySelectorAll('.gallery-item');
            galleryItems.forEach(item => {
                item.addEventListener('click', () => {
                    const img = item.querySelector('img');
                    const title = item.querySelector('.gallery-overlay h4').textContent;
                    
                    // Create a simple modal for the image
                    const imageModal = document.createElement('div');
                    imageModal.className = 'modal active';
                    imageModal.innerHTML = `
                        <div class="modal-content">
                            <button class="modal-close">&times;</button>
                            <img src="${img.src}" alt="${title}" style="width: 100%; max-height: 70vh; object-fit: contain;">
                            <h3>${title}</h3>
                        </div>
                    `;
                    
                    document.body.appendChild(imageModal);
                    document.body.style.overflow = 'hidden';

                    const closeBtn = imageModal.querySelector('.modal-close');
                    closeBtn.addEventListener('click', () => {
                        document.body.removeChild(imageModal);
                        document.body.style.overflow = '';
                    });

                    imageModal.addEventListener('click', (e) => {
                        if (e.target === imageModal) {
                            document.body.removeChild(imageModal);
                            document.body.style.overflow = '';
                        }
                    });
                });
            });

            // Add fade-in animation to cards when they come into view
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            const elementsToObserve = document.querySelectorAll('.card, .gallery-item');
            elementsToObserve.forEach(el => observer.observe(el));
        });

        // Close mobile menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                const navMenu = document.querySelector('.nav-menu');
                navMenu.classList.remove('active');
            }
        });
         const fruitBox = document.getElementById("fruitBox");
    fruitBox.addEventListener("click", () => {
      fruitBox.classList.toggle("orange");
    });
    // addition
  

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const revealTop = el.getBoundingClientRect().top;
      if (revealTop < windowHeight - 80) {
        el.classList.add('active');
      }
    });
  });

 function sentmail() {
    const submitBtn = document.querySelector("#contact-form button");
    const statusEl = document.getElementById("form-status");

    // Disable button while sending
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";

    const params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value
    };

    // Send email using EmailJS
    emailjs.send("service_5p4jja4", "template_83b1k0g", params)
      .then(() => {
        statusEl.textContent = "✅ Message sent successfully!";
        statusEl.style.color = "green";
        document.getElementById("contact-form").reset();
      })
      .catch((error) => {
        statusEl.textContent = "❌ Failed to send message. Please try again.";
        statusEl.style.color = "red";
        console.error("EmailJS Error:", error);
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      });
  }


