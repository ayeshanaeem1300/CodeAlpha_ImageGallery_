document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.gallery-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    let visibleCards = [];

    // Filter cards and track visible ones
    function updateVisibleCards() {
        visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');
    }

    // Open Lightbox
    function openLightbox(index) {
        currentIndex = index;
        const img = visibleCards[currentIndex].querySelector('img');
        const title = visibleCards[currentIndex].querySelector('h3').textContent;

        lightboxImg.src = img.src;
        lightboxCaption.textContent = title;
        lightbox.classList.add('active');
    }

    // Close Lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    // Category Filter Handler
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            updateVisibleCards();
        });
    });

    // Card Click Event
    cards.forEach(card => {
        card.addEventListener('click', () => {
            updateVisibleCards();
            const index = visibleCards.indexOf(card);
            openLightbox(index);
        });
    });

    // Lightbox Controls
    closeBtn.addEventListener('click', closeLightbox);

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
        openLightbox(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % visibleCards.length;
        openLightbox(currentIndex);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
    });

    // Initial setup
    updateVisibleCards();
});