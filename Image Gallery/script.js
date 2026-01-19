// DOM Elements
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const buttons = document.querySelector('.filter-buttons').children;

let currentIndex = 0;
let visibleItems = []; // To keep track of currently filtered images for navigation

// --- 1. Filtering Logic ---
function filterGallery(category) {
    // Update Active Button
    for (let btn of buttons) {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    }

    // Filter Images
    visibleItems = []; // Reset visible items list
    galleryItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.classList.remove('hide');
            visibleItems.push(item);
        } else {
            item.classList.add('hide');
        }
    });
}

// Initial populate of visible items
visibleItems = Array.from(galleryItems);

// --- 2. Lightbox Logic ---

// Add click event to all items
galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        // Find the index of this item in the currently visible list
        const index = visibleItems.indexOf(item);
        if(index !== -1) {
            openLightbox(index);
        }
    });
});

function openLightbox(index) {
    currentIndex = index;
    const imgSrc = visibleItems[currentIndex].querySelector('img').src;
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Disable scroll
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scroll
}

function changeImage(direction) {
    currentIndex += direction;

    // Loop around if out of bounds
    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    const imgSrc = visibleItems[currentIndex].querySelector('img').src;
    lightboxImg.src = imgSrc;
}

// --- 3. Keyboard Support ---
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight') changeImage(1);
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'Escape') closeLightbox();
    }
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});