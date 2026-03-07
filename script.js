document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('zoomed-image');
    const closeBtn = document.getElementById('close-modal');

    // List of provided images in the 'images' folder
    const images = [
        "1.jpeg",
        "2.jpeg",
        "3.jpeg",
        "4.jpeg",
        "5.jpeg",
        "6.jpeg",
        "7.jpeg",
        "8.jpeg",
        "9 .jpeg"
    ];

    // Render Images
    images.forEach((imgFile, index) => {
        const imagePath = `images/${imgFile}`;

        const wrapper = document.createElement('div');
        wrapper.className = 'menu-image-wrapper reveal';

        const imgElement = document.createElement('img');
        imgElement.className = 'menu-image';
        imgElement.src = imagePath;
        imgElement.alt = `Restaurant Menu Page ${index + 1}`;

        // Add zoom click listener
        wrapper.addEventListener('click', () => {
            modalImg.src = imagePath;
            modal.style.display = "flex";
            modal.classList.add('show');
        });

        wrapper.appendChild(imgElement);
        menuGrid.appendChild(wrapper);
    });

    // Close Modal Logic
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = "none";
        }, 300); // Matches CSS transition time
    };

    closeBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside the image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && (modal.style.display === "flex" || modal.classList.contains('show'))) {
            closeModal();
        }
    });

    // Aesthetic Reveal Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
});
