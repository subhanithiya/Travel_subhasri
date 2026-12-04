
document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Smooth Scrolling
    const navLinks = document.querySelectorAll('.travlenav a, .logo, .back-to-top');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                if (targetId === '#top' || targetId === '#') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        });
    });

    // 2. Hero Section Buttons ("Explore More" & "Book Now")
    const heroButtons = document.querySelectorAll('.home .button a');
    heroButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = btn.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // 3. Flight Booking Form Submission
    const flightForm = document.querySelector('.booform form');
    if (flightForm) {
        flightForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = flightForm.querySelectorAll('input, select');
            const fromCity = inputs[0].value.trim();
            const toCity = inputs[1].value.trim();
            const date = inputs[2].value;
            const passengers = inputs[3].value;
            const flightClass = inputs[4].value;

            if (!fromCity || !toCity || !date) {
                alert('Please fill in all required flight details.');
                return;
            }

            alert(` Searching Flights!\n\nFrom: ${fromCity}\nTo: ${toCity}\nDate: ${date}\nPassengers: ${passengers}\nClass: ${flightClass}`);
            flightForm.reset();
        });
    }

    // 4. Contact Form Submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const contactInfo = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            if (!name || !contactInfo) {
                alert('Please provide your name and contact info.');
                return;
            }

            alert(` Thank you, ${name}!\n\nYour inquiry for "${service}" has been received. We will get back to you shortly at ${contactInfo}.`);
            contactForm.reset();
        });
    }

    // 5. Download Theme Button
    const downloadBtn = document.querySelector('.worddownlode .btn-solid');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert(' Thank you for downloading the MINI WORLD travel theme!');
        });
    }

});
