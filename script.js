// Interactive Element 1: Toggleable Mobile Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Interactive Element 2: Car Color Configurator
const carImage = document.getElementById('carImage');
const colorButtons = document.querySelectorAll('.color-btn');

// Object storing different high-quality car images from Unsplash based on color
const carColors = {
    grey: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop", // Grey Porsche
    red: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=800&auto=format&fit=crop", // Red car
    blue: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop"  // Blue car
};

// Add click events to all color buttons
colorButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        colorButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get the color selected from the 'data-color' attribute in HTML
        const selectedColor = this.getAttribute('data-color');
        
        // Update the image source
        carImage.src = carColors[selectedColor];
    });
});