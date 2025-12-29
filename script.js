const animals = [
    {
        id: 1,
        name: "African Lion",
        category: "mammal",
        image: "https://loremflickr.com/800/600/lion",
        description: "The lion is a species in the family Felidae and a member of the genus Panthera. It has a muscular, deep-chested body, short, rounded head, round ears, and a hairy tuft at the end of its tail.",
        weight: "190kg",
        height: "1.2m",
        lifespan: "10-14 yrs",
        funFact: "A lion's roar can be heard from up to 5 miles away.",
        habitat: "Savannah, Grasslands",
        diet: "Carnivore",
        status: "Vulnerable",
        scientificName: "Panthera leo",
        speed: "80 km/h",
        activity: "Diurnal/Crepuscular",
        social: "Pride"
    },
    {
        id: 2,
        name: "African Elephant",
        category: "mammal",
        image: "https://loremflickr.com/800/600/elephant",
        description: "Elephants are the largest existing land animals. Distinctive features of all elephants include a long proboscis called a trunk, tusks, large ear flaps, massive legs, and tough but sensitive skin.",
        weight: "6000kg",
        height: "3.2m",
        lifespan: "60-70 yrs",
        funFact: "Elephants are the only mammals that can't jump.",
        habitat: "Savannah, Forest",
        diet: "Herbivore",
        status: "Endangered",
        scientificName: "Loxodonta africana",
        speed: "40 km/h",
        activity: "Diurnal",
        social: "Matriarchal Herd"
    },
    {
        id: 3,
        name: "Golden Eagle",
        category: "bird",
        image: "https://loremflickr.com/800/600/eagle",
        description: "The golden eagle is one of the best-known birds of prey in the Northern Hemisphere. It is the most widely distributed species of eagle.",
        weight: "3-7kg",
        height: "0.6-1m",
        lifespan: "30 yrs",
        funFact: "Golden eagles can reach speeds of up to 200 mph (320 km/h) when diving for prey.",
        habitat: "Mountains, Cliffs",
        diet: "Carnivore",
        status: "Least Concern",
        scientificName: "Aquila chrysaetos",
        speed: "320 km/h (Dive)",
        activity: "Diurnal",
        social: "Solitary/Pairs"
    },
    {
        id: 4,
        name: "Giant Panda",
        category: "mammal",
        image: "https://loremflickr.com/800/600/panda",
        description: "The giant panda is a bear species endemic to China. It is characterized by its bold black-and-white coat and rotund body.",
        weight: "100kg",
        height: "0.9m",
        lifespan: "20 yrs",
        funFact: "A panda spends 12-16 hours a day eating bamboo.",
        habitat: "Temperate Forests",
        diet: "Herbivore (Bamboo)",
        status: "Vulnerable",
        scientificName: "Ailuropoda melanoleuca",
        speed: "32 km/h",
        activity: "Crepuscular",
        social: "Solitary"
    },
    {
        id: 5,
        name: "Bottlenose Dolphin",
        category: "marine",
        image: "https://loremflickr.com/800/600/dolphin",
        description: "Bottlenose dolphins are the most common members of the family Delphinidae, the family of oceanic dolphins.",
        weight: "300kg",
        height: "2-4m",
        lifespan: "40 yrs",
        funFact: "Dolphins sleep with one eye open and one half of their brain awake.",
        habitat: "Oceans",
        diet: "Carnivore (Fish)",
        status: "Least Concern",
        scientificName: "Tursiops truncatus",
        speed: "30 km/h",
        activity: "Diurnal/Nocturnal",
        social: "Pod (Fission-Fusion)"
    },
    {
        id: 6,
        name: "Gray Wolf",
        category: "mammal",
        image: "https://loremflickr.com/800/600/wolf",
        description: "The wolf is a large canine native to Eurasia and North America. It is the largest extant member of the family Canidae.",
        weight: "40kg",
        height: "0.8m",
        lifespan: "14 yrs",
        funFact: "Wolves have webbed feet which make them excellent swimmers.",
        habitat: "Forests, Tundra",
        diet: "Carnivore",
        status: "Least Concern",
        scientificName: "Canis lupus",
        speed: "60 km/h",
        activity: "Crepuscular/Nocturnal",
        social: "Pack"
    },
    {
        id: 7,
        name: "Snow Leopard",
        category: "mammal",
        image: "https://loremflickr.com/800/600/snow_leopard",
        description: "The snow leopard is a large cat native to the mountain ranges of Central and South Asia. Ideally adapted to the cold, they use their thick fur and long tails for warmth.",
        weight: "32-55kg",
        height: "0.6m",
        lifespan: "15-18 yrs",
        funFact: "Snow leopards cannot roar like other big cats; they chuff, hiss, and growl.",
        habitat: "High Mountains",
        diet: "Carnivore",
        status: "Vulnerable",
        scientificName: "Panthera uncia",
        speed: "64 km/h",
        activity: "Crepuscular",
        social: "Solitary"
    },
    {
        id: 8,
        name: "Polar Bear",
        category: "mammal",
        image: "https://loremflickr.com/800/600/polar_bear",
        description: "The polar bear is a hypercarnivorous bear whose native range lies largely within the Arctic Circle. It is the largest extant bear species.",
        weight: "450kg",
        height: "1.3-1.6m",
        lifespan: "25-30 yrs",
        funFact: "Underneath their white fur, polar bears actually have black skin to soak up the sun's heat.",
        habitat: "Arctic Ice, Tundra",
        diet: "Carnivore (Seals)",
        status: "Vulnerable",
        scientificName: "Ursus maritimus",
        speed: "40 km/h",
        activity: "Diurnal",
        social: "Solitary"
    },
    {
        id: 9,
        name: "Peacock",
        category: "bird",
        image: "https://loremflickr.com/800/600/peacock",
        description: "Peafowl are forest birds that nest on the ground, but roost in trees. They are best known for the male's extravagant eye-spotted tail covert feathers.",
        weight: "4-6kg",
        height: "1m",
        lifespan: "10-25 yrs",
        funFact: "Only the males are called 'peacocks'; the females are 'peahens'.",
        habitat: "Forests, Rainforests",
        diet: "Omnivore",
        status: "Least Concern",
        scientificName: "Pavo cristatus",
        speed: "16 km/h",
        activity: "Diurnal",
        social: "Party/Harem"
    },
    {
        id: 10,
        name: "Red Panda",
        category: "mammal",
        image: "https://loremflickr.com/800/600/red_panda",
        description: "The red panda is a carnivoran native to the eastern Himalayas and southwestern China. It is arboreal and feeds mainly on bamboo.",
        weight: "3-6kg",
        height: "0.5m",
        lifespan: "8-10 yrs",
        funFact: "Red pandas use their bushy tails as blankets to keep warm in the snow.",
        habitat: "Temperate Forests",
        diet: "Herbivore (Bamboo)",
        status: "Endangered",
        scientificName: "Ailurus fulgens",
        speed: "38 km/h",
        activity: "Crepuscular",
        social: "Solitary"
    },
    {
        id: 11,
        name: "Komodo Dragon",
        category: "reptile",
        image: "https://loremflickr.com/800/600/komodo_dragon",
        description: "The Komodo dragon is a member of the monitor lizard family Varanidae that is endemic to the Indonesian islands of Komodo, Rinca, Flores, and Gili Motang.",
        weight: "70-90kg",
        height: "2-3m",
        lifespan: "30 yrs",
        funFact: "Komodo dragons have venom glands loaded with toxins to bring down prey.",
        habitat: "Islands, Savannah",
        diet: "Carnivore",
        status: "Endangered",
        scientificName: "Varanus komodoensis",
        speed: "20 km/h",
        activity: "Diurnal",
        social: "Solitary"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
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
function renderGallery(filter = 'all', searchQuery = '') {
    galleryGrid.innerHTML = '';

    // 1. Filter by Category
    let filteredAnimals = filter === 'all'
        ? animals
        : animals.filter(animal => animal.category === filter);

    // 2. Filter by Search Query (Smart Search)
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredAnimals = filteredAnimals.filter(animal => {
            return (
                animal.name.toLowerCase().includes(query) ||
                animal.habitat.toLowerCase().includes(query) ||
                animal.diet.toLowerCase().includes(query) ||
                animal.status.toLowerCase().includes(query) ||
                animal.funFact.toLowerCase().includes(query)
            );
        });
    }

    if (filteredAnimals.length === 0) {
        galleryGrid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: var(--text-dim);">No animals found matching your journey.</p>';
        return;
    }

    filteredAnimals.forEach((animal, index) => {
        const card = document.createElement('div');
        card.classList.add('animal-card');
        card.style.animationDelay = `${index * 0.1}s`; // Staggered animation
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

        // Reset search input on filter change (optional choice)
        // searchInput.value = '';

        // Render with current search query (allows filtering within search results)
        renderGallery(btn.dataset.filter, searchInput.value);
    });
});

// Search Logic
searchInput.addEventListener('input', (e) => {
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    renderGallery(activeFilter, e.target.value);
});

// Modal Logic
function openModal(animal) {
    document.getElementById('modal-img').src = animal.image;
    document.getElementById('modal-category').innerText = animal.category;
    document.getElementById('modal-title').innerHTML = `${animal.name} <span class="scientific-name">(${animal.scientificName})</span>`;
    document.getElementById('modal-desc').innerText = animal.description;
    document.getElementById('modal-weight').innerText = animal.weight;
    document.getElementById('modal-height').innerText = animal.height;
    document.getElementById('modal-lifespan').innerText = animal.lifespan;
    document.getElementById('modal-fact').innerText = animal.funFact;

    // Inject new data fields dynamically if not present, or update separate UI elements
    // For simplicity, appending to stats for now or we could add specific slots in HTML.
    // Let's create a "Tags" section in the modal description for this exercise

    // check if tags exist, else create
    let tagsContainer = document.getElementById('modal-tags');
    if (!tagsContainer) {
        tagsContainer = document.createElement('div');
        tagsContainer.id = 'modal-tags';
        tagsContainer.style.display = 'flex';
        tagsContainer.style.gap = '0.5rem';
        tagsContainer.style.marginTop = '1rem';
        tagsContainer.style.flexWrap = 'wrap';
        document.getElementById('modal-desc').after(tagsContainer);
    }

    tagsContainer.innerHTML = `
        <span class="tag tag-habitat"><i class="fa-solid fa-earth-americas"></i> ${animal.habitat}</span>
        <span class="tag tag-diet"><i class="fa-solid fa-utensils"></i> ${animal.diet}</span>
        <span class="tag tag-status"><i class="fa-solid fa-heart"></i> ${animal.status}</span>
        <span class="tag tag-speed"><i class="fa-solid fa-bolt"></i> ${animal.speed}</span>
        <span class="tag tag-activity"><i class="fa-solid fa-clock"></i> ${animal.activity}</span>
        <span class="tag tag-social"><i class="fa-solid fa-users"></i> ${animal.social}</span>
    `;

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

// AI Chat Logic (Local RAG)
const chatToggle = document.getElementById('chat-toggle');
const chatWidget = document.getElementById('chat-widget');
const closeChat = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');
const chatMessages = document.getElementById('chat-messages');

// Toggle Chat
chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('active');
    if (chatWidget.classList.contains('active')) chatInput.focus();
});

closeChat.addEventListener('click', () => chatWidget.classList.remove('active'));

// Send Message
function handleChat() {
    const query = chatInput.value.trim();
    if (!query) return;

    // Add User Message
    addMessage(query, 'user');
    chatInput.value = '';

    // Simulate thinking delay
    addMessage('Thinking...', 'bot', true);

    setTimeout(() => {
        // Remove 'Thinking...'
        const thinkingMsg = document.querySelector('.thinking');
        if (thinkingMsg) thinkingMsg.remove();

        const response = generateAIResponse(query);
        addMessage(response, 'bot');
    }, 800);
}

sendChat.addEventListener('click', handleChat);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
});

function addMessage(text, sender, isThinking = false) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', `${sender}-message`);
    if (isThinking) msgDiv.classList.add('thinking');
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// RAG Core Logic
function generateAIResponse(query) {
    const lowerQuery = query.toLowerCase();

    // 1. Retrieval: Find relevant animal
    // Basic scoring based on name match
    let bestMatch = null;
    let highestScore = 0;

    animals.forEach(animal => {
        let score = 0;
        if (lowerQuery.includes(animal.name.toLowerCase())) score += 10;
        if (lowerQuery.includes(animal.category.toLowerCase())) score += 5;
        // Check for specific matches in categories to help disambiguate
        if (lowerQuery.includes('bear') && animal.name.includes('Bear')) score += 3;

        if (score > highestScore) {
            highestScore = score;
            bestMatch = animal;
        }
    });

    // 2. Intent Recognition (What field to retrieve?)
    let intent = 'general';
    if (lowerQuery.includes('eat') || lowerQuery.includes('diet') || lowerQuery.includes('food')) intent = 'diet';
    if (lowerQuery.includes('live') || lowerQuery.includes('habitat') || lowerQuery.includes('where')) intent = 'habitat';
    if (lowerQuery.includes('fact') || lowerQuery.includes('know')) intent = 'funFact';
    if (lowerQuery.includes('weight') || lowerQuery.includes('heavy')) intent = 'weight';
    if (lowerQuery.includes('old') || lowerQuery.includes('lifespan') || lowerQuery.includes('live for')) intent = 'lifespan';
    if (lowerQuery.includes('fast') || lowerQuery.includes('speed')) intent = 'speed';
    if (lowerQuery.includes('scientific') || lowerQuery.includes('latin') || lowerQuery.includes('name')) intent = 'scientific';
    if (lowerQuery.includes('sleep') || lowerQuery.includes('awake') || lowerQuery.includes('day') || lowerQuery.includes('night') || lowerQuery.includes('active') || lowerQuery.includes('routine')) intent = 'activity';
    if (lowerQuery.includes('family') || lowerQuery.includes('pack') || lowerQuery.includes('group') || lowerQuery.includes('alone') || lowerQuery.includes('solitary') || lowerQuery.includes('lifestyle')) intent = 'social';

    // 3. Generation
    if (!bestMatch || highestScore < 5) {
        // General fallback if no specific animal is found
        if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) return "Hello fellow explorer! Ask me about lions, pandas, or eagles.";
        return "I'm searching my field notes, but I'm not sure which animal you're asking about. Try mentioning a specific animal name!";
    }

    // Response Templates
    const prefix = `Regarding the ${bestMatch.name}: `;

    switch (intent) {
        case 'diet':
            return `${prefix}They are a ${bestMatch.diet}.`;
        case 'habitat':
            return `${prefix}You can find them in ${bestMatch.habitat}.`;
        case 'funFact':
            return `${prefix}${bestMatch.funFact}`;
        case 'weight':
            return `${prefix}They can weigh up to ${bestMatch.weight}.`;
        case 'lifespan':
            return `${prefix}They typically live for ${bestMatch.lifespan}.`;
        case 'speed':
            return `${prefix}They can reach speeds up to ${bestMatch.speed}.`;
        case 'scientific':
            return `${prefix}Their scientific name is ${bestMatch.scientificName}.`;
        case 'activity':
            return `${prefix}They are primarily ${bestMatch.activity}.`;
        case 'social':
            return `${prefix}They live in a ${bestMatch.social} structure.`;
        default:
            return `${prefix}${bestMatch.description}`;
    }
}
