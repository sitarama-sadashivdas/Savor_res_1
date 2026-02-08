document.addEventListener('DOMContentLoaded', function() {
    // Tab Switching for Forms
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('form');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Hide all forms
                forms.forEach(f => {
                    f.classList.add('hidden-form');
                    f.classList.remove('active-form');
                });
                
                // Show target form
                const targetId = this.getAttribute('data-tab');
                const targetForm = document.getElementById(targetId === 'reservation-form' ? 'reservationForm' : 'contactForm');
                if (targetForm) {
                    targetForm.classList.remove('hidden-form');
                    targetForm.classList.add('active-form');
                }
            });
        });
    }

    // Handle Reservation Form
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Processing...';
            submitBtn.disabled = true;

            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            try {
                // Save to database
                if (window.LeadGenRuntime && window.LeadGenRuntime.insertData) {
                   await window.LeadGenRuntime.insertData('reservations', data);
                }
                
                alert('Reservation Request Received! We will confirm shortly via email.');
                this.reset();
            } catch (err) {
                console.error('Error submitting reservation:', err);
                alert('There was an error submitting your reservation. Please try again.');
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Handle Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            try {
                // Save to database
                if (window.LeadGenRuntime && window.LeadGenRuntime.insertData) {
                   await window.LeadGenRuntime.insertData('contacts', data);
                }
                
                alert('Message Sent! Thank you for contacting us.');
                this.reset();
            } catch (err) {
                console.error('Error sending message:', err);
                alert('There was an error sending your message. Please try again.');
            } finally {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Check for hash to open reservation immediately if needed
    if(window.location.hash === '#reservation') {
       const resTab = document.querySelector('[data-tab="reservation-form"]');
       if(resTab) resTab.click();
    }
});