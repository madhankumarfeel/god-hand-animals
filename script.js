const animals = [
    {
        id: 1,
        name: "African Lion",
        category: "mammal",
        image: "https://loremflickr.com/800/600/lion",
        description: "The lion is a species in the family Felidae and a member of the genus Panthera. It has a muscular, deep-chested body, short, rounded head, round ears, and a hairy tuft at the end of its tail.",
        weight: "190kg",
        height: "1.2m",
        lifespan: "10-14 yrs"
    },
    {
        id: 2,
        name: "African Elephant",
        category: "mammal",
        image: "https://loremflickr.com/800/600/elephant",
        description: "Elephants are the largest existing land animals. Distinctive features of all elephants include a long proboscis called a trunk, tusks, large ear flaps, massive legs, and tough but sensitive skin.",
        weight: "6000kg",
        height: "3.2m",
        lifespan: "60-70 yrs"
    },
    {
        id: 3,
        name: "Golden Eagle",
        category: "bird",
        image: "https://loremflickr.com/800/600/eagle",
        description: "The golden eagle is one of the best-known birds of prey in the Northern Hemisphere. It is the most widely distributed species of eagle.",
        weight: "3-7kg",
        height: "0.6-1m",
        lifespan: "30 yrs"
    },
    {
        id: 4,
        name: "Giant Panda",
        category: "mammal",
        image: "https://loremflickr.com/800/600/panda",
        description: "The giant panda is a bear species endemic to China. It is characterized by its bold black-and-white coat and rotund body.",
        weight: "100kg",
        height: "0.9m",
        lifespan: "20 yrs"
    },
    {
        id: 5,
        name: "Bottlenose Dolphin",
        category: "marine",
        image: "https://loremflickr.com/800/600/dolphin",
        description: "Bottlenose dolphins are the most common members of the family Delphinidae, the family of oceanic dolphins.",
        weight: "300kg",
        height: "2-4m",
        lifespan: "40 yrs"
    },
    {
        id: 6,
        name: "Gray Wolf",
        category: "mammal",
        image: "https://loremflickr.com/800/600/wolf",
        description: "The wolf is a large canine native to Eurasia and North America. It is the largest extant member of the family Canidae.",
        weight: "40kg",
        height: "0.8m",
        lifespan: "14 yrs"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('animal-modal');
const closeModal = document.querySelector('.close-modal');
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

// Custom Cursor Logic
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add trailing effect to outline
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Click animation
window.addEventListener('mousedown', () => {
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.8)';
    cursorOutline.style.borderColor = 'var(--accent)';
});

window.addEventListener('mouseup', () => {
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorOutline.style.borderColor = 'var(--text-dim)';
});

// Render Gallery
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';

    const filteredAnimals = filter === 'all'
        ? animals
        : animals.filter(animal => animal.category === filter);

    filteredAnimals.forEach((animal, index) => {
        const card = document.createElement('div');
        card.classList.add('animal-card');
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <img src="${animal.image}" alt="${animal.name}">
            <div class="card-overlay">
                <span class="card-category">${animal.category}</span>
                <h3 class="card-title">${animal.name}</h3>
            </div>
        `;

        card.addEventListener('click', () => openModal(animal));
        galleryGrid.appendChild(card);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class
        btn.classList.add('active');
        // Render
        renderGallery(btn.dataset.filter);
    });
});

// Modal Logic
function openModal(animal) {
    document.getElementById('modal-img').src = animal.image;
    document.getElementById('modal-category').innerText = animal.category;
    document.getElementById('modal-title').innerText = animal.name;
    document.getElementById('modal-desc').innerText = animal.description;
    document.getElementById('modal-weight').innerText = animal.weight;
    document.getElementById('modal-height').innerText = animal.height;
    document.getElementById('modal-lifespan').innerText = animal.lifespan;

    modal.classList.add('active');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Initialize
renderGallery();
