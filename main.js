const touristDestinations = [
    {
        id: "valugan",
        name: "Valugan Boulder Beach",
        municipality: "Basco",
        category: "Beach",
        image: "./images/valugan.jpeg",
        description: "A dramatic shoreline filled with smooth volcanic boulders formed from Mt. Iraya's ancient eruptions.",
        fullDescription: "Valugan Boulder Beach is one of the most recognizable natural attractions in Basco. Instead of fine sand, the shore is covered with smooth volcanic stones shaped by waves and time. It is a peaceful place for sightseeing, photography, and listening to the strong waves of the northern sea.",
        location: "Basco, Batanes",
        activities: ["Photography", "Sightseeing", "Coastal walks", "Nature appreciation"],
        bestTime: "Early morning or late afternoon when the light is softer and the weather is cooler.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Wear sturdy shoes because the boulders can be slippery.", "Swimming is not recommended because of strong waves.", "Keep distance from the waterline during rough weather."]
    },
    {
        id: "basco-lighthouse",
        name: "Basco Lighthouse",
        municipality: "Basco",
        category: "Historical Site",
        image: "./images/lighthouse.jpg",
        description: "An iconic landmark on Naidi Hills with sweeping views of Batan Island and the surrounding sea.",
        fullDescription: "Basco Lighthouse stands on Naidi Hills and serves as one of the most photographed landmarks in Batanes. The area gives visitors a wide view of Basco town, the coastline, and the open sea, making it a favorite stop for sunset watching and relaxed sightseeing.",
        location: "Naidi Hills, Basco, Batanes",
        activities: ["Sightseeing", "Sunset viewing", "Photography", "Short walks around Naidi Hills"],
        bestTime: "Late afternoon to sunset for cooler weather and scenic views.",
        entranceFee: "Free",
        openingHours: "Daytime visits recommended",
        travelTips: ["Bring a camera for panoramic views.", "Visit before sunset to avoid rushing back in the dark.", "Expect windy conditions on the hill."]
    },
    {
        id: "mount-iraya",
        name: "Mount Iraya",
        municipality: "Basco",
        category: "Mountain",
        image: "./images/iraya.jpg",
        description: "A dormant volcano and the highest point in Batanes, ideal for hikers who want a challenging nature trip.",
        fullDescription: "Mount Iraya is a dormant volcano that rises above Basco and gives the island its dramatic natural backdrop. It is best suited for prepared hikers who want a more adventurous experience beyond the usual sightseeing route.",
        location: "Basco, Batanes",
        activities: ["Hiking", "Nature trekking", "Bird watching", "Landscape photography"],
        bestTime: "Morning during fair weather, preferably in the drier months.",
        entranceFee: "Guide fee may apply",
        openingHours: "Best visited in the morning",
        travelTips: ["Hire a local guide for safety.", "Wear proper hiking shoes.", "Bring water, snacks, and rain protection."]
    },
    {
        id: "marlboro-hills",
        name: "Marlboro Hills",
        municipality: "Mahatao",
        category: "Adventure",
        image: "./images/marlboro.jpg",
        description: "Rolling green hills overlooking the Pacific Ocean, perfect for sightseeing, photography, and peaceful walks.",
        fullDescription: "Marlboro Hills, also known as Racuh a Payaman, is a wide pastureland with rolling green slopes, grazing animals, and ocean views. It is one of the best places to appreciate the open landscapes that make Batanes feel calm and spacious.",
        location: "Mahatao, Batanes",
        activities: ["Sightseeing", "Photography", "Walking", "Picnic stops"],
        bestTime: "Morning or late afternoon when the sun is gentler.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Stay on safe walking paths.", "Respect grazing areas and animals.", "Bring sun protection because shade is limited."]
    },
    {
        id: "tayid-lighthouse",
        name: "Tayid Lighthouse",
        municipality: "Mahatao",
        category: "Historical Site",
        image: "./images/tayidlighthouse.jpg",
        description: "A scenic lighthouse facing the Pacific side of Batan Island, surrounded by quiet hills and sea views.",
        fullDescription: "Tayid Lighthouse is a quiet landmark in Mahatao with a different view from Basco Lighthouse. It faces the Pacific side of Batan Island and is surrounded by open hills, making it a good stop for travelers who enjoy calm viewpoints.",
        location: "Mahatao, Batanes",
        activities: ["Photography", "Sightseeing", "Scenic walking", "Viewing nearby hills and coastline"],
        bestTime: "Daytime, especially morning or late afternoon.",
        entranceFee: "Free",
        openingHours: "Daytime visits recommended",
        travelTips: ["Prepare for strong wind.", "Visit with a guide or tour route for easier access.", "Keep the area clean and avoid climbing restricted parts."]
    },
    {
        id: "honesty-coffee-shop",
        name: "Honesty Coffee Shop",
        municipality: "Ivana",
        category: "Food Destination",
        image: "./images/honesty.jpg",
        description: "A self-service store where visitors pay honestly for coffee, snacks, and souvenirs.",
        fullDescription: "Honesty Coffee Shop is a famous Ivatan cultural stop where visitors buy snacks, drinks, and souvenirs without a cashier. Guests list what they take and leave payment in a box, showing the trust and honesty valued by the local community.",
        location: "Near Ivana Port, Ivana, Batanes",
        activities: ["Trying local snacks", "Buying souvenirs", "Signing the guestbook", "Learning about Ivatan honesty culture"],
        bestTime: "Anytime during a day tour, especially before or after visiting Ivana Port.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Bring small bills and coins.", "Pay the correct amount for every item.", "Respect the self-service system."]
    },
    {
        id: "homoron-blue-lagoon",
        name: "Homoron Blue Lagoon",
        municipality: "Ivana",
        category: "Beach",
        image: "./images/homoron.webp",
        description: "A peaceful coastal lagoon known for clear blue water, rock formations, and relaxing seaside scenery.",
        fullDescription: "Homoron Blue Lagoon is a coastal spot in Ivana known for clear water and natural rock scenery. It is a relaxing destination for travelers who want a quieter beach stop and a closer look at the province's coastal beauty.",
        location: "Ivana, Batanes",
        activities: ["Sightseeing", "Photography", "Relaxing by the shore", "Swimming when conditions are safe"],
        bestTime: "Morning to early afternoon during calm weather.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Check wave conditions before swimming.", "Wear water-friendly footwear.", "Do not leave trash along the coast."]
    },
    {
        id: "songsong-ruins",
        name: "Songsong Ruins",
        municipality: "Uyugan",
        category: "Historical Site",
        image: "./images/songsong.jpg",
        description: "A quiet heritage site with stone-house ruins that tell stories of old Ivatan village life.",
        fullDescription: "Songsong Ruins is a heritage area in Uyugan where old stone structures remain as reminders of past Ivatan settlement. The site offers a quiet look into local history, traditional building materials, and the resilience of communities in Batanes.",
        location: "Songsong, Uyugan, Batanes",
        activities: ["Heritage sightseeing", "Photography", "Learning about Ivatan stone houses", "Quiet walking"],
        bestTime: "Morning or late afternoon for comfortable walking.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Do not climb fragile stone ruins.", "Keep noise low because the area is peaceful.", "Ask guides about the history of the village."]
    },
    {
        id: "mutchong-viewpoint",
        name: "Mutchong Viewpoint",
        municipality: "Uyugan",
        category: "Adventure",
        image: "./images/mutchong.webp",
        description: "A viewpoint with wide island scenery, rugged cliffs, and refreshing coastal landscapes.",
        fullDescription: "Mutchong Viewpoint offers broad views of Uyugan's rugged landscapes and nearby coastal scenery. It is a good stop for appreciating the island's cliffs, green slopes, and open horizons.",
        location: "Uyugan, Batanes",
        activities: ["Viewpoint sightseeing", "Photography", "Nature viewing", "Short scenic stops"],
        bestTime: "Clear mornings or late afternoons.",
        entranceFee: "Free",
        openingHours: "Open daily",
        travelTips: ["Secure loose items because it can be windy.", "Stay away from cliff edges.", "Visit during clear weather for better views."]
    },
    {
        id: "sabtang-island",
        name: "Sabtang Island",
        municipality: "Sabtang",
        category: "Island",
        image: "./images/sabtang.jpg",
        description: "An island destination known for Ivatan stone houses, coastal villages, and preserved cultural landscapes.",
        fullDescription: "Sabtang Island is one of the inhabited islands of Batanes and is known for its traditional Ivatan villages, stone houses, quiet coastal roads, and scenic viewpoints. It is a strong match for the Island category because travelers usually visit it as a separate island day trip from Batan Island.",
        location: "Sabtang, Batanes",
        activities: ["Island hopping", "Village sightseeing", "Photography", "Cultural tours", "Coastal sightseeing"],
        bestTime: "Morning day trips during calm sea conditions.",
        entranceFee: "Tour and boat fees may apply",
        openingHours: "Daytime visits recommended",
        travelTips: ["Check boat schedules and sea conditions before traveling.", "Bring motion sickness medicine if needed.", "Respect local villages and ask permission before taking close photos of residents."]
    }
];

function createDestinationCard(destination) {
    return `
        <div class="col-12 col-md-6 col-xl-4">
            <div class="destination-card">
                <img src="${destination.image}" alt="${destination.name}">
                <div class="destination-content">
                    <span class="destination-category">${destination.category}</span>
                    <h3>${destination.name}</h3>
                    <p class="destination-place"><b>Municipality:</b> ${destination.municipality}</p>
                    <p class="destination-desc">${destination.description}</p>
                    <ul class="destination-info">
                        <li><b>Entrance Fee:</b> ${destination.entranceFee}</li>
                        <li><b>Opening Hours:</b> ${destination.openingHours}</li>
                    </ul>
                    <button type="button" class="details-btn destination-details-btn" data-destination-id="${destination.id}">View Details</button>
                </div>
            </div>
        </div>
    `;
}

function displayDestinations(destinations = touristDestinations) {
    const destinationCards = document.getElementById("destinationCards");
    const resultCount = document.getElementById("destinationResultCount");

    if (!destinationCards) {
        return;
    }

    if (resultCount) {
        resultCount.textContent = `Showing ${destinations.length} destination${destinations.length === 1 ? "" : "s"}`;
    }

    if (destinations.length === 0) {
        destinationCards.innerHTML = `
            <div class="col-12">
                <p class="no-results">No destinations found. Try searching by destination name, municipality, or category.</p>
            </div>
        `;
        return;
    }

    destinationCards.innerHTML = destinations.map(createDestinationCard).join("");
}

function filterDestinations() {
    const searchInput = document.getElementById("destinationSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "All";

    const filteredDestinations = touristDestinations.filter(destination => {
        const matchesSearch = destination.name.toLowerCase().includes(keyword) ||
            destination.municipality.toLowerCase().includes(keyword) ||
            destination.category.toLowerCase().includes(keyword);
        const matchesCategory = selectedCategory === "All" || destination.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayDestinations(filteredDestinations);
}

function renderList(items) {
    return items.map(item => `<li>${item}</li>`).join("");
}

function showDestinationDetails(destinationId) {
    const destination = touristDestinations.find(item => item.id === destinationId);

    if (!destination) {
        return;
    }

    document.getElementById("destinationModalLabel").textContent = destination.name;
    document.getElementById("modalCategory").textContent = destination.category;
    document.getElementById("modalImage").src = destination.image;
    document.getElementById("modalImage").alt = destination.name;
    document.getElementById("modalFullDescription").textContent = destination.fullDescription;
    document.getElementById("modalLocation").textContent = destination.location;
    document.getElementById("modalBestTime").textContent = destination.bestTime;
    document.getElementById("modalEntranceFee").textContent = destination.entranceFee;
    document.getElementById("modalOpeningHours").textContent = destination.openingHours;
    document.getElementById("modalActivities").innerHTML = renderList(destination.activities);
    document.getElementById("modalTravelTips").innerHTML = renderList(destination.travelTips);

    const modalElement = document.getElementById("destinationModal");
    const destinationModal = new bootstrap.Modal(modalElement);
    destinationModal.show();
}

function setupDestinationFilters() {
    const searchInput = document.getElementById("destinationSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const clearFiltersButton = document.getElementById("clearDestinationFilters");

    if (searchInput) {
        searchInput.addEventListener("input", filterDestinations);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterDestinations);
    }

    if (clearFiltersButton) {
        clearFiltersButton.addEventListener("click", function () {
            if (searchInput) {
                searchInput.value = "";
            }

            if (categoryFilter) {
                categoryFilter.value = "All";
            }

            displayDestinations();
        });
    }
}

function setupDestinationModal() {
    const destinationCards = document.getElementById("destinationCards");

    if (!destinationCards) {
        return;
    }

    destinationCards.addEventListener("click", function (event) {
        const detailsButton = event.target.closest(".destination-details-btn");

        if (!detailsButton) {
            return;
        }

        showDestinationDetails(detailsButton.dataset.destinationId);
    });
}

const galleryItems = [];
let currentGalleryIndex = 0;

function collectGalleryItems() {
    const cards = document.querySelectorAll(".gallery-card");

    cards.forEach(card => {
        const image = card.querySelector("img");
        const caption = card.querySelector(".gallery-overlay span");

        if (!image || !caption) {
            return;
        }

        galleryItems.push({
            src: image.getAttribute("src"),
            alt: image.getAttribute("alt"),
            caption: caption.textContent
        });
    });
}

function showGalleryItem(index) {
    if (galleryItems.length === 0) {
        return;
    }

    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;

    const item = galleryItems[currentGalleryIndex];
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxTitle = document.getElementById("galleryLightboxLabel");

    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxTitle.textContent = item.alt || "Gallery Preview";
}

function openGalleryLightbox(index) {
    showGalleryItem(index);

    const lightboxElement = document.getElementById("galleryLightbox");
    const lightbox = new bootstrap.Modal(lightboxElement);
    lightbox.show();
}

function setupGalleryLightbox() {
    const galleryGrid = document.getElementById("galleryGrid");
    const previousButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    if (!galleryGrid) {
        return;
    }

    collectGalleryItems();

    galleryGrid.addEventListener("click", function (event) {
        const selectedCard = event.target.closest(".gallery-card");

        if (!selectedCard) {
            return;
        }

        const cards = Array.from(document.querySelectorAll(".gallery-card"));
        openGalleryLightbox(cards.indexOf(selectedCard));
    });

    previousButton.addEventListener("click", function () {
        showGalleryItem(currentGalleryIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showGalleryItem(currentGalleryIndex + 1);
    });

    document.addEventListener("keydown", function (event) {
        const lightboxElement = document.getElementById("galleryLightbox");

        if (!lightboxElement.classList.contains("show")) {
            return;
        }

        if (event.key === "ArrowLeft") {
            showGalleryItem(currentGalleryIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showGalleryItem(currentGalleryIndex + 1);
        }
    });
}

function showError(field, message) {
    clearError(field);
    field.classList.add("is-invalid");

    const errorMessage = document.createElement("p");
    errorMessage.className = "form-error-message";
    errorMessage.textContent = message;

    field.insertAdjacentElement("afterend", errorMessage);
}

function clearError(field) {
    const nextElement = field.nextElementSibling;

    field.classList.remove("is-invalid");

    if (nextElement && nextElement.classList.contains("form-error-message")) {
        nextElement.remove();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateInquiryForm() {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const contactNumber = document.getElementById("contactNumber");
    const selectedDestination = document.getElementById("selectedDestination");
    const travelDate = document.getElementById("travelDate");
    const visitors = document.getElementById("visitors");
    const message = document.getElementById("message");
    const successMessage = document.getElementById("formSuccessMessage");
    let isValid = true;

    successMessage.textContent = "";

    [fullName, email, contactNumber, selectedDestination, travelDate, visitors, message].forEach(clearError);

    if (fullName.value.trim() === "") {
        showError(fullName, "Full name is required.");
        isValid = false;
    }

    if (email.value.trim() === "") {
        showError(email, "Email address is required.");
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        isValid = false;
    }

    if (contactNumber.value.trim() === "") {
        showError(contactNumber, "Contact number is required.");
        isValid = false;
    } else if (!/^[0-9]+$/.test(contactNumber.value.trim())) {
        showError(contactNumber, "Contact number must contain numbers only.");
        isValid = false;
    }

    if (selectedDestination.value === "") {
        showError(selectedDestination, "Please select a destination.");
        isValid = false;
    }

    if (travelDate.value === "") {
        showError(travelDate, "Travel date is required.");
        isValid = false;
    }

    if (visitors.value === "" || Number(visitors.value) < 1) {
        showError(visitors, "Number of visitors must be at least 1.");
        isValid = false;
    }

    if (message.value.trim() === "") {
        showError(message, "Message is required.");
        isValid = false;
    }

    return isValid;
}

function setupInquiryValidation() {
    const inquiryForm = document.getElementById("inquiryForm");

    if (!inquiryForm) {
        return;
    }

    inquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (validateInquiryForm()) {
            document.getElementById("formSuccessMessage").textContent = "Inquiry submitted successfully. Thank you for contacting Batanes Tourism Guide.";
            inquiryForm.reset();
        }
    });
}

function populateDestinationDropdown() {
    const selectedDestination = document.getElementById("selectedDestination");

    if (!selectedDestination) {
        return;
    }

    const destinationOptions = touristDestinations
        .map(destination => `<option value="${destination.name}">${destination.name}</option>`)
        .join("");

    selectedDestination.innerHTML = `<option value="">Choose a destination</option>${destinationOptions}`;
}

displayDestinations();
setupDestinationFilters();
setupDestinationModal();
setupGalleryLightbox();
populateDestinationDropdown();
setupInquiryValidation();
