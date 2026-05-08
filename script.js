// Liste complète des villes du Maroc
const moroccanCities = [
    "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès",
    "Oujda", "Kenitra", "Tétouan", "Safi", "El Jadida", "Nador", "Settat",
    "Khouribga", "Beni Mellal", "Berrechid", "Témara", "Mohammedia", "Essaouira",
    "Laâyoune", "Dakhla", "Guelmim", "Tan-Tan", "Taroudant", "Tiznit", "Ouarzazate",
    "Al Hoceima", "Chefchaouen", "Ifrane", "Errachidia", "Figuig", "Larache",
    "Ksar El Kebir", "Sidi Kacem", "Sidi Slimane", "Souk El Arbaa", "Taza",
    "Taourirt", "Guercif", "Jerada", "Berkane", "Ahfir", "Zaio", "Driouch",
    "Midelt", "Azrou", "Khenifra", "Sefrou", "Tahla", "Missour", "Outat El Haj",
    "Boulemane", "Imilchil", "Zagora", "Tinghir", "Rissani", "Merzouga",
    "Sidi Ifni", "Boujdour", "Smara", "Es-Semara", "Aousserd", "Bir Gandouz"
];

// Coordonnées des villes pour la carte
const cityCoordinates = {
    "Casablanca": [33.5731, -7.5898], "Rabat": [34.0209, -6.8416], "Marrakech": [31.6295, -7.9811],
    "Fès": [34.0333, -5.0000], "Tanger": [35.7595, -5.8340], "Agadir": [30.4278, -9.5981],
    "Meknès": [33.8935, -5.5473], "Oujda": [34.6869, -1.9114], "Kenitra": [34.2610, -6.5802],
    "Tétouan": [35.5793, -5.3702], "Safi": [32.2994, -9.2372], "El Jadida": [33.2315, -8.5009],
    "Nador": [35.1686, -2.9354], "Settat": [33.0014, -7.6166], "Khouribga": [32.8836, -6.9064],
    "Beni Mellal": [32.3419, -6.3495], "Berrechid": [33.2675, -7.5877], "Témara": [33.9265, -6.9060],
    "Mohammedia": [33.6867, -7.3825], "Essaouira": [31.5125, -9.7699], "Laâyoune": [27.1500, -13.2000],
    "Dakhla": [23.6848, -15.9581], "Guelmim": [28.9865, -10.0610], "Taroudant": [30.4703, -8.8762],
    "Tiznit": [29.7000, -9.7333], "Ouarzazate": [30.9189, -6.8934], "Al Hoceima": [35.2500, -3.9333],
    "Chefchaouen": [35.1667, -5.2667], "Ifrane": [33.5333, -5.1167], "Errachidia": [31.9333, -4.4167]
};

let currentUser = null;
let map = null;
let markers = [];
let currentMapCoiffeurs = [];
let currentChatRdv = null;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initDatabase();
    populateCitySelectors();
    checkAuth();
    setupEventListeners();
    loadCitiesOnHomepage();
});

// Initialiser la base de données
function initDatabase() {
    const databases = ['users', 'coiffeurs', 'rdvs', 'ratings', 'messages'];
    databases.forEach(db => {
        if (!localStorage.getItem(db)) {
            localStorage.setItem(db, JSON.stringify([]));
        }
    });
    initializeSampleCoiffeurs();
}

// Initialiser des coiffeurs exemple dans plusieurs villes
function initializeSampleCoiffeurs() {
    const coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    if (coiffeurs.length === 0) {
        const sampleCoiffeurs = [
            { id: 1, ownerName: "Karim Berrada", salonName: "Karim Coiffure", salonType: "masculin", address: "123 Boulevard Mohammed V", city: "Casablanca", rating: 4.5, totalRatings: 128 },
            { id: 2, ownerName: "Sofia El Mansouri", salonName: "Sofia Beauty", salonType: "feminin", address: "45 Rue de la Liberté", city: "Rabat", rating: 4.8, totalRatings: 245 },
            { id: 3, ownerName: "Youssef Tazi", salonName: "Youssef Style", salonType: "masculin", address: "78 Avenue Hassan II", city: "Marrakech", rating: 4.2, totalRatings: 89 },
            { id: 4, ownerName: "Leila Benjelloun", salonName: "Leila Coiffure", salonType: "feminin", address: "12 Rue des Orangers", city: "Tanger", rating: 4.9, totalRatings: 312 },
            { id: 5, ownerName: "Hamid Amrani", salonName: "Hamid Barbier", salonType: "masculin", address: "34 Rue Mohammed V", city: "Fès", rating: 4.3, totalRatings: 67 },
            { id: 6, ownerName: "Nadia Fassi", salonName: "Nadia Style", salonType: "feminin", address: "89 Avenue des FAR", city: "Agadir", rating: 4.6, totalRatings: 156 },
            { id: 7, ownerName: "Rachid Meknassi", salonName: "Rachid Coiffure", salonType: "masculin", address: "56 Boulevard Allal El Fassi", city: "Meknès", rating: 4.1, totalRatings: 45 },
            { id: 8, ownerName: "Samira Ouahbi", salonName: "Samira Beauty", salonType: "feminin", address: "22 Rue de la Gare", city: "Oujda", rating: 4.4, totalRatings: 78 }
        ];
        localStorage.setItem('coiffeurs', JSON.stringify(sampleCoiffeurs));
    }
}

// Peupler les selecteurs de villes
function populateCitySelectors() {
    const citySelects = document.querySelectorAll('#salonCity, #filterCity');
    citySelects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">Toutes les villes</option>' + 
                moroccanCities.map(city => `<option value="${city}">${city}</option>`).join('');
        }
    });
}

// Charger les villes sur la page d'accueil
function loadCitiesOnHomepage() {
    const citiesGrid = document.getElementById('citiesGrid');
    if (!citiesGrid) return;
    
    const mainCities = moroccanCities.slice(0, 24);
    citiesGrid.innerHTML = mainCities.map(city => `
        <div class="city-card" onclick="searchByCity('${city}')">
            <i class="fas fa-map-marker-alt"></i>
            ${city}
        </div>
    `).join('');
}

function searchByCity(city) {
    window.location.href = `login.html?city=${city}`;
}

// Vérifier l'authentification
function checkAuth() {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    const protectedPages = ['client-dashboard.html', 'coiffeur-dashboard.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !currentUser) {
        window.location.href = 'login.html';
    }
    
    if (currentUser) {
        if (document.getElementById('userNameDisplay')) {
            document.getElementById('userNameDisplay').innerHTML = `<i class="fas fa-user"></i> ${currentUser.fullname}`;
        }
        if (document.getElementById('coiffeurNameDisplay')) {
            document.getElementById('coiffeurNameDisplay').innerHTML = `<i class="fas fa-cut"></i> ${currentUser.fullname}`;
        }
    }
    
    if (currentPage === 'coiffeur-dashboard.html' && currentUser && currentUser.type === 'coiffeur') {
        loadCoiffeurDashboard();
    }
    
    if (currentPage === 'client-dashboard.html' && currentUser && currentUser.type === 'client') {
        loadMyAppointments();
    }
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active-tab'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    if (tabName === 'search') {
        document.getElementById('searchTab').classList.add('active-tab');
        document.querySelector('.tab-btn:first-child').classList.add('active');
    } else {
        document.getElementById('appointmentsTab').classList.add('active-tab');
        document.querySelector('.tab-btn:last-child').classList.add('active');
        loadMyAppointments();
    }
}

function setupEventListeners() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const typeBtns = document.querySelectorAll('.type-btn');
    if (typeBtns.length) {
        typeBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                typeBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const type = this.dataset.type;
                const clientGenderGroup = document.getElementById('clientGenderGroup');
                const coiffeurTypeGroup = document.getElementById('coiffeurTypeGroup');
                
                if (type === 'client') {
                    clientGenderGroup.style.display = 'block';
                    coiffeurTypeGroup.style.display = 'none';
                } else {
                    clientGenderGroup.style.display = 'none';
                    coiffeurTypeGroup.style.display = 'block';
                }
            });
        });
    }
    
    const salonForm = document.getElementById('salonForm');
    if (salonForm) {
        salonForm.addEventListener('submit', handleSalonCreation);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const userType = document.querySelector('.type-btn.active')?.dataset.type || 'client';
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value;
    
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.find(u => u.email === email)) {
        alert('Cet email est déjà utilisé');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        fullname,
        email,
        password,
        phone,
        type: userType,
        createdAt: new Date().toISOString()
    };
    
    if (userType === 'client') {
        newUser.gender = document.getElementById('gender').value;
    } else {
        newUser.coiffeurType = document.getElementById('coiffeurType').value;
        newUser.salonCreated = false;
    }
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    alert('Inscription réussie !');
    
    if (userType === 'client') {
        window.location.href = 'client-dashboard.html';
    } else {
        window.location.href = 'coiffeur-dashboard.html';
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        alert('Email ou mot de passe incorrect');
        return;
    }
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    if (user.type === 'client') {
        window.location.href = 'client-dashboard.html';
    } else {
        window.location.href = 'coiffeur-dashboard.html';
    }
}

function handleSalonCreation(e) {
    e.preventDefault();
    
    const salonData = {
        id: currentUser.id,
        ownerId: currentUser.id,
        ownerName: currentUser.fullname,
        salonName: document.getElementById('salonName').value,
        salonType: document.getElementById('salonType').value,
        address: document.getElementById('salonAddress').value,
        city: document.getElementById('salonCity').value,
        hours: {
            monday: getHoursData('mon'),
            tuesday: getHoursData('tue'),
            wednesday: getHoursData('wed'),
            thursday: getHoursData('thu'),
            friday: getHoursData('fri'),
            saturday: getHoursData('sat'),
            sunday: getHoursData('sun')
        },
        rating: 0,
        totalRatings: 0,
        createdAt: new Date().toISOString()
    };
    
    let coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    const existingIndex = coiffeurs.findIndex(c => c.id === salonData.id);
    
    if (existingIndex >= 0) {
        coiffeurs[existingIndex] = salonData;
    } else {
        coiffeurs.push(salonData);
    }
    
    localStorage.setItem('coiffeurs', JSON.stringify(coiffeurs));
    
    let users = JSON.parse(localStorage.getItem('users'));
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex >= 0) {
        users[userIndex].salonCreated = true;
        users[userIndex].salonName = salonData.salonName;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
        currentUser = users[userIndex];
    }
    
    alert('Salon créé avec succès !');
    location.reload();
}

function getHoursData(prefix) {
    const closed = document.getElementById(`${prefix}Closed`)?.checked;
    if (closed) return null;
    const start = document.getElementById(`${prefix}Start`)?.value;
    const end = document.getElementById(`${prefix}End`)?.value;
    return start && end ? { start, end } : null;
}

function selectCoiffeurType(type) {
    if (document.getElementById('step1')) {
        document.getElementById('step1').classList.remove('active-step');
    }
    if (document.getElementById('step2')) {
        document.getElementById('step2').classList.add('active-step');
    }
    
    const titles = {
        'homme': 'Coiffeurs hommes près de chez vous',
        'femme': 'Coiffeuses femmes près de chez vous'
    };
    const step2Title = document.getElementById('step2Title');
    if (step2Title) step2Title.innerText = titles[type];
    
    loadCoiffeurs(type);
}

function loadCoiffeurs(type) {
    let coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    
    if (type === 'homme') {
        coiffeurs = coiffeurs.filter(c => c.salonType === 'masculin');
    } else if (type === 'femme') {
        coiffeurs = coiffeurs.filter(c => c.salonType === 'feminin');
    }
    
    currentMapCoiffeurs = coiffeurs;
    displayCoiffeursList(coiffeurs);
    initMap(coiffeurs);
}

function displayCoiffeursList(coiffeurs) {
    const container = document.getElementById('coiffeursList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (coiffeurs.length === 0) {
        container.innerHTML = '<p style="color:white;">Aucun coiffeur trouvé dans cette catégorie</p>';
        return;
    }
    
    coiffeurs.forEach(coiffeur => {
        const avgRating = calculateAverageRating(coiffeur.id);
        const card = document.createElement('div');
        card.className = 'coiffeur-card';
        card.innerHTML = `
            <h3>${coiffeur.salonName}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${coiffeur.address}, ${coiffeur.city}</p>
            <div class="rating">
                ${generateStars(avgRating)} (${coiffeur.totalRatings || 0} avis)
            </div>
            <p><i class="fas fa-clock"></i> ${formatHours(coiffeur.hours)}</p>
            <button onclick="selectCoiffeur(${coiffeur.id})" class="btn-primary" style="margin-top: 1rem;">
                <i class="fas fa-calendar-check"></i> Prendre RDV
            </button>
        `;
        container.appendChild(card);
    });
}

function formatHours(hours) {
    if (!hours) return 'Horaires non définis';
    const weekDays = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    const dayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    let formatted = '';
    for (let i = 0; i < dayKeys.length; i++) {
        const h = hours[dayKeys[i]];
        if (h) {
            formatted += `${weekDays[i]}: ${h.start} - ${h.end}\n`;
        }
    }
    return formatted || 'Horaires non définis';
}

function initMap(coiffeurs) {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;
    
    if (map) {
        map.remove();
    }
    
    map = L.map('map').setView([31.7917, -7.0926], 6);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            map.setView([userLat, userLng], 12);
            
            L.marker([userLat, userLng]).addTo(map)
                .bindPopup('Votre position')
                .openPopup();
        });
    }
    
    coiffeurs.forEach(coiffeur => {
        const coords = cityCoordinates[coiffeur.city];
        if (coords) {
            const marker = L.marker(coords).addTo(map);
            marker.bindPopup(`
                <b>${coiffeur.salonName}</b><br>
                ${coiffeur.address}<br>
                ${generateStars(calculateAverageRating(coiffeur.id))}
            `);
            markers.push(marker);
        }
    });
}

function selectCoiffeur(coiffeurId) {
    const coiffeur = JSON.parse(localStorage.getItem('coiffeurs')).find(c => c.id === coiffeurId);
    if (!coiffeur) return;
    
    if (document.getElementById('step2')) {
        document.getElementById('step2').classList.remove('active-step');
    }
    if (document.getElementById('step3')) {
        document.getElementById('step3').classList.add('active-step');
    }
    
    showRdvForm(coiffeur);
}

function showRdvForm(coiffeur) {
    const container = document.getElementById('rdvFormContainer');
    if (!container) return;
    
    container.innerHTML = `
        <div class="rdv-form">
            <h3>${coiffeur.salonName}</h3>
            <div class="form-group">
                <label>📅 Date</label>
                <input type="date" id="rdvDate" min="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>⏰ Heure</label>
                <select id="rdvTime">
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                </select>
            </div>
            <div class="form-group">
                <label>💇 Service</label>
                <select id="rdvService">
                    <option value="Coupe simple - 100 MAD">Coupe simple - 100 MAD</option>
                    <option value="Coupe + Shampooing - 150 MAD">Coupe + Shampooing - 150 MAD</option>
                    <option value="Coloration - 300 MAD">Coloration - 300 MAD</option>
                    <option value="Brushing - 120 MAD">Brushing - 120 MAD</option>
                    <option value="Dégradé - 120 MAD">Dégradé - 120 MAD</option>
                </select>
            </div>
            <button onclick="requestAppointment(${coiffeur.id})" class="btn-primary btn-block">
                Envoyer la demande
            </button>
        </div>
    `;
}

function requestAppointment(coiffeurId) {
    const date = document.getElementById('rdvDate').value;
    const time = document.getElementById('rdvTime').value;
    const service = document.getElementById('rdvService').value;
    
    if (!date) {
        alert('Veuillez choisir une date');
        return;
    }
    
    const coiffeur = JSON.parse(localStorage.getItem('coiffeurs')).find(c => c.id === coiffeurId);
    
    const rdv = {
        id: Date.now(),
        clientId: currentUser.id,
        clientName: currentUser.fullname,
        clientPhone: currentUser.phone,
        coiffeurId: coiffeurId,
        coiffeurName: coiffeur.salonName,
        date: date,
        time: time,
        service: service,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    let rdvs = JSON.parse(localStorage.getItem('rdvs'));
    rdvs.push(rdv);
    localStorage.setItem('rdvs', JSON.stringify(rdvs));
    
    alert(`✅ Demande de rendez-vous envoyée à ${coiffeur.salonName}. Le coiffeur va confirmer votre demande.`);
    backToStep1();
    loadMyAppointments();
}

function loadMyAppointments() {
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const myRdvs = rdvs.filter(r => r.clientId === currentUser?.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const container = document.getElementById('myAppointments');
    if (!container) return;
    
    if (myRdvs.length === 0) {
        container.innerHTML = '<p style="color:white; text-align:center;">Vous n\'avez aucun rendez-vous</p>';
        return;
    }
    
    container.innerHTML = myRdvs.map(rdv => `
        <div class="appointment-card ${rdv.status}">
            <h3>${rdv.coiffeurName}</h3>
            <p><i class="fas fa-calendar"></i> ${rdv.date} à ${rdv.time}</p>
            <p><i class="fas fa-cut"></i> ${rdv.service}</p>
            <p><i class="fas fa-info-circle"></i> Statut: <span class="status-${rdv.status}">${getStatusText(rdv.status)}</span></p>
            ${rdv.status === 'confirmed' ? `
                <button onclick="openChat(${rdv.id})" class="btn-small chat">
                    <i class="fas fa-comments"></i> Chat
                </button>
                <button onclick="rateCoiffeur(${rdv.coiffeurId})" class="btn-small">
                    <i class="fas fa-star"></i> Noter
                </button>
            ` : ''}
            ${rdv.status === 'pending' ? '<p class="form-hint">⏳ En attente de confirmation du coiffeur...</p>' : ''}
            ${rdv.status === 'rejected' ? '<p class="form-hint" style="color:#e74c3c;">❌ Demande refusée</p>' : ''}
            ${rdv.status === 'completed' ? '<p class="form-hint" style="color:#27ae60;">✓ Service effectué</p>' : ''}
        </div>
    `).join('');
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'En attente',
        'confirmed': 'Confirmé',
        'rejected': 'Refusé',
        'completed': 'Terminé'
    };
    return statusMap[status] || status;
}

function openChat(rdvId) {
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const rdv = rdvs.find(r => r.id === rdvId);
    if (!rdv) return;
    
    currentChatRdv = rdv;
    const chatNameSpan = document.getElementById('chatCoiffeurName');
    if (chatNameSpan) chatNameSpan.innerText = rdv.coiffeurName;
    const modal = document.getElementById('chatModal');
    if (modal) modal.style.display = 'block';
    loadChatMessages(rdv.id);
}

function loadChatMessages(rdvId) {
    const messages = JSON.parse(localStorage.getItem('messages'));
    const rdvMessages = messages.filter(m => m.rdvId === rdvId);
    
    const container = document.getElementById('chatMessages');
    if (!container) return;
    
    container.innerHTML = rdvMessages.map(msg => `
        <div class="message ${msg.senderId === currentUser?.id ? 'sent' : 'received'}">
            <div class="message-bubble">${msg.content}</div>
            <div class="message-time">${new Date(msg.timestamp).toLocaleTimeString()}</div>
        </div>
    `).join('');
    
    container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chatMessageInput');
    const message = input?.value.trim();
    if (!message || !currentChatRdv) return;
    
    const newMessage = {
        id: Date.now(),
        rdvId: currentChatRdv.id,
        senderId: currentUser.id,
        senderName: currentUser.fullname,
        receiverId: currentUser.type === 'client' ? currentChatRdv.coiffeurId : currentChatRdv.clientId,
        content: message,
        timestamp: new Date().toISOString()
    };
    
    let messages = JSON.parse(localStorage.getItem('messages'));
    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));
    
    if (input) input.value = '';
    loadChatMessages(currentChatRdv.id);
}

function rateCoiffeur(coiffeurId) {
    const stars = prompt('Notez ce coiffeur de 1 à 5 étoiles :', '5');
    if (stars && stars >= 1 && stars <= 5) {
        const comment = prompt('Laissez un commentaire (optionnel) :', '');
        
        const rating = {
            id: Date.now(),
            coiffeurId: coiffeurId,
            clientId: currentUser.id,
            clientName: currentUser.fullname,
            stars: parseInt(stars),
            comment: comment || '',
            date: new Date().toISOString()
        };
        
        let ratings = JSON.parse(localStorage.getItem('ratings'));
        ratings.push(rating);
        localStorage.setItem('ratings', JSON.stringify(ratings));
        
        updateCoiffeurRating(coiffeurId);
        alert('Merci pour votre avis !');
    }
}

function updateCoiffeurRating(coiffeurId) {
    const ratings = JSON.parse(localStorage.getItem('ratings'));
    const coiffeurRatings = ratings.filter(r => r.coiffeurId === coiffeurId);
    const avgStars = coiffeurRatings.reduce((sum, r) => sum + r.stars, 0) / coiffeurRatings.length;
    
    let coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    const coiffeurIndex = coiffeurs.findIndex(c => c.id === coiffeurId);
    if (coiffeurIndex !== -1) {
        coiffeurs[coiffeurIndex].rating = parseFloat(avgStars.toFixed(1));
        coiffeurs[coiffeurIndex].totalRatings = coiffeurRatings.length;
        localStorage.setItem('coiffeurs', JSON.stringify(coiffeurs));
    }
}

function calculateAverageRating(coiffeurId) {
    const ratings = JSON.parse(localStorage.getItem('ratings'));
    const coiffeurRatings = ratings.filter(r => r.coiffeurId === coiffeurId);
    if (coiffeurRatings.length === 0) return 0;
    return coiffeurRatings.reduce((sum, r) => sum + r.stars, 0) / coiffeurRatings.length;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= Math.round(rating) ? '⭐' : '☆';
    }
    return stars;
}

function backToStep1() {
    if (document.getElementById('step2')) document.getElementById('step2').classList.remove('active-step');
    if (document.getElementById('step3')) document.getElementById('step3').classList.remove('active-step');
    if (document.getElementById('step1')) document.getElementById('step1').classList.add('active-step');
}

function backToStep2() {
    if (document.getElementById('step3')) document.getElementById('step3').classList.remove('active-step');
    if (document.getElementById('step2')) document.getElementById('step2').classList.add('active-step');
}

function loadCoiffeurDashboard() {
    const coiffeur = JSON.parse(localStorage.getItem('coiffeurs')).find(c => c.id === currentUser.id);
    
    const salonCreation = document.getElementById('salonCreation');
    const coiffeurDashboard = document.getElementById('coiffeurDashboard');
    
    if (!coiffeur) {
        if (salonCreation) salonCreation.style.display = 'block';
        if (coiffeurDashboard) coiffeurDashboard.style.display = 'none';
    } else {
        if (salonCreation) salonCreation.style.display = 'none';
        if (coiffeurDashboard) coiffeurDashboard.style.display = 'block';
        
        const avgRating = calculateAverageRating(currentUser.id);
        const ratings = JSON.parse(localStorage.getItem('ratings'));
        const myRatings = ratings.filter(r => r.coiffeurId === currentUser.id);
        
        const avgRatingSpan = document.getElementById('avgRating');
        if (avgRatingSpan) avgRatingSpan.innerHTML = generateStars(avgRating);
        const totalRatingsSpan = document.getElementById('totalRatings');
        if (totalRatingsSpan) totalRatingsSpan.innerHTML = myRatings.length;
        
        const allRdvs = JSON.parse(localStorage.getItem('rdvs'));
        const myRdvs = allRdvs.filter(r => r.coiffeurId === currentUser.id);
        
        const pendingRdvs = myRdvs.filter(r => r.status === 'pending');
        const confirmedRdvs = myRdvs.filter(r => r.status === 'confirmed');
        
        const pendingRdvsSpan = document.getElementById('pendingRdvs');
        if (pendingRdvsSpan) pendingRdvsSpan.innerHTML = pendingRdvs.length;
        const confirmedRdvsSpan = document.getElementById('confirmedRdvs');
        if (confirmedRdvsSpan) confirmedRdvsSpan.innerHTML = confirmedRdvs.length;
        
        displayPendingRdvs(pendingRdvs);
        displayConfirmedRdvs(confirmedRdvs);
        
        const ratingsContainer = document.getElementById('ratingsList');
        if (ratingsContainer) {
            if (myRatings.length === 0) {
                ratingsContainer.innerHTML = '<p>Pas encore d\'avis</p>';
            } else {
                ratingsContainer.innerHTML = myRatings.map(r => `
                    <div class="rating-item">
                        <strong>${r.clientName}</strong>
                        <div class="rating-stars">${generateStars(r.stars)}</div>
                        <p>${r.comment || 'Pas de commentaire'}</p>
                        <small>${new Date(r.date).toLocaleDateString()}</small>
                    </div>
                `).join('');
            }
        }
        
        const allCoiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
        const sortedCoiffeurs = allCoiffeurs.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        const rank = sortedCoiffeurs.findIndex(c => c.id === currentUser.id) + 1;
        
        const rankingInfo = document.getElementById('rankingInfo');
        if (rankingInfo) {
            rankingInfo.innerHTML = `
                <div style="font-size: 3rem;">🏆</div>
                <div style="font-size: 2rem; font-weight: bold;">#${rank}</div>
                <div>sur ${allCoiffeurs.length} coiffeurs</div>
                <div style="margin-top: 1rem;">Note: ${avgRating.toFixed(1)} ⭐</div>
            `;
        }
    }
}

function displayPendingRdvs(rdvs) {
    const container = document.getElementById('pendingRdvsList');
    if (!container) return;
    
    if (rdvs.length === 0) {
        container.innerHTML = '<p>Aucune demande en attente</p>';
        return;
    }
    
    container.innerHTML = rdvs.map(rdv => `
        <div class="rdv-item">
            <div class="rdv-info">
                <strong>${rdv.clientName}</strong><br>
                📅 ${rdv.date} à ${rdv.time}<br>
                💇 ${rdv.service}<br>
                📞 ${rdv.clientPhone || 'Non renseigné'}
            </div>
            <div class="rdv-actions">
                <button onclick="updateRdvStatus(${rdv.id}, 'confirmed')" class="btn-small accept">✓ Accepter</button>
                <button onclick="updateRdvStatus(${rdv.id}, 'rejected')" class="btn-small reject">✗ Refuser</button>
                <button onclick="openChatCoiffeur(${rdv.id})" class="btn-small chat">💬 Chat</button>
            </div>
        </div>
    `).join('');
}

function displayConfirmedRdvs(rdvs) {
    const container = document.getElementById('confirmedRdvsList');
    if (!container) return;
    
    if (rdvs.length === 0) {
        container.innerHTML = '<p>Aucun rendez-vous confirmé</p>';
        return;
    }
    
    container.innerHTML = rdvs.map(rdv => `
        <div class="rdv-item">
            <div class="rdv-info">
                <strong>${rdv.clientName}</strong><br>
                📅 ${rdv.date} à ${rdv.time}<br>
                💇 ${rdv.service}<br>
                📞 ${rdv.clientPhone || 'Non renseigné'}
            </div>
            <div class="rdv-actions">
                <button onclick="updateRdvStatus(${rdv.id}, 'completed')" class="btn-small">✓ Terminer</button>
                <button onclick="openChatCoiffeur(${rdv.id})" class="btn-small chat">💬 Chat</button>
            </div>
        </div>
    `).join('');
}

function updateRdvStatus(rdvId, status) {
    let rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const index = rdvs.findIndex(r => r.id === rdvId);
    if (index !== -1) {
        rdvs[index].status = status;
        localStorage.setItem('rdvs', JSON.stringify(rdvs));
        
        const statusMessages = {
            'confirmed': 'Rendez-vous accepté ! Le client a été notifié.',
            'rejected': 'Rendez-vous refusé.',
            'completed': 'Rendez-vous marqué comme terminé.'
        };
        alert(statusMessages[status]);
        loadCoiffeurDashboard();
        loadMyAppointments();
    }
}

function openChatCoiffeur(rdvId) {
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const rdv = rdvs.find(r => r.id === rdvId);
    if (!rdv) return;
    
    currentChatRdv = rdv;
    const chatClientSpan = document.getElementById('chatClientName');
    if (chatClientSpan) chatClientSpan.innerText = rdv.clientName;
    const modal = document.getElementById('chatModal');
    if (modal) modal.style.display = 'block';
    loadChatMessages(rdv.id);
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Gestion des modals
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('chatModal');
    if (modal) {
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.onclick = () => modal.style.display = 'none';
        }
        window.onclick = (event) => {
            if (event.target === modal) modal.style.display = 'none';
        };
    }
    
    const chatInput = document.getElementById('chatMessageInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
});

// Ajouter à la fin du fichier script.js existant

// ============ ADMIN DASHBOARD FUNCTIONS ============

const ADMIN_CREDENTIALS = {
    email: "admin@coiffeurpro.ma",
    password: "admin123"
};

let currentAdmin = null;

// Vérifier si l'utilisateur est admin
function checkAdminAuth() {
    currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'admin-dashboard.html' && !currentAdmin) {
        window.location.href = 'admin-login.html';
    }
    
    if (currentAdmin && document.getElementById('adminNameDisplay')) {
        document.getElementById('adminNameDisplay').innerHTML = `<i class="fas fa-shield-alt"></i> Admin`;
    }
}

// Login admin
function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        localStorage.setItem('currentAdmin', JSON.stringify({ email, role: 'admin' }));
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Email ou mot de passe incorrect');
    }
}

// Initialisation des données admin
function initAdminData() {
    if (!localStorage.getItem('premiumRequests')) {
        localStorage.setItem('premiumRequests', JSON.stringify([]));
    }
    if (!localStorage.getItem('premiumCoiffeurs')) {
        localStorage.setItem('premiumCoiffeurs', JSON.stringify([]));
    }
    if (!localStorage.getItem('siteStats')) {
        localStorage.setItem('siteStats', JSON.stringify({
            totalViews: 0,
            dailyViews: {},
            registrations: [],
            monthlyRdvs: {}
        }));
    }
}

// Afficher section admin
function showAdminSection(section) {
    document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active-section'));
    document.querySelectorAll('.admin-nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`${section}Section`).classList.add('active-section');
    event.target.classList.add('active');
    
    loadAdminSectionData(section);
}

function loadAdminSectionData(section) {
    switch(section) {
        case 'dashboard':
            loadAdminDashboard();
            break;
        case 'coiffeurs':
            loadAllCoiffeurs();
            break;
        case 'premium':
            loadPremiumManagement();
            break;
        case 'clients':
            loadAllClients();
            break;
        case 'rdvs':
            loadAllRdvs();
            break;
        case 'stats':
            loadDetailedStats();
            break;
    }
}

function loadAdminDashboard() {
    const users = JSON.parse(localStorage.getItem('users'));
    const coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const ratings = JSON.parse(localStorage.getItem('ratings'));
    const premiumCoiffeurs = JSON.parse(localStorage.getItem('premiumCoiffeurs'));
    const stats = JSON.parse(localStorage.getItem('siteStats'));
    
    const clients = users.filter(u => u.type === 'client');
    
    document.getElementById('totalCoiffeurs').innerHTML = coiffeurs.length;
    document.getElementById('totalClients').innerHTML = clients.length;
    document.getElementById('totalRdvs').innerHTML = rdvs.length;
    document.getElementById('premiumCoiffeurs').innerHTML = premiumCoiffeurs.length;
    document.getElementById('totalViews').innerHTML = stats.totalViews || 0;
    
    const avgRating = ratings.length > 0 ? 
        (ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length).toFixed(1) : 0;
    document.getElementById('avgGlobalRating').innerHTML = avgRating;
    
    // Graphiques
    const ctx1 = document.getElementById('registrationsChart')?.getContext('2d');
    if (ctx1) {
        const monthlyRegistrations = getMonthlyRegistrations(users);
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: monthlyRegistrations.map(r => r.month),
                datasets: [{
                    label: 'Nouvelles inscriptions',
                    data: monthlyRegistrations.map(r => r.count),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4
                }]
            }
        });
    }
    
    const ctx2 = document.getElementById('rdvsChart')?.getContext('2d');
    if (ctx2) {
        const monthlyRdvs = getMonthlyRdvs(rdvs);
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: monthlyRdvs.map(r => r.month),
                datasets: [{
                    label: 'Rendez-vous',
                    data: monthlyRdvs.map(r => r.count),
                    backgroundColor: '#4ecdc4'
                }]
            }
        });
    }
    
    // Activités récentes
    const activities = getRecentActivities(rdvs, users);
    const activitiesContainer = document.getElementById('recentActivities');
    if (activitiesContainer) {
        activitiesContainer.innerHTML = activities.map(act => `
            <div class="activity-item">
                <i class="fas ${act.icon}"></i>
                <div>
                    <strong>${act.title}</strong>
                    <p>${act.description}</p>
                    <small>${act.time}</small>
                </div>
            </div>
        `).join('');
    }
}

function loadAllCoiffeurs() {
    let coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    const premiumCoiffeurs = JSON.parse(localStorage.getItem('premiumCoiffeurs'));
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    
    coiffeurs = coiffeurs.map(c => ({
        ...c,
        isPremium: premiumCoiffeurs.some(p => p.id === c.id),
        rdvCount: rdvs.filter(r => r.coiffeurId === c.id).length
    }));
    
    window.allCoiffeurs = coiffeurs;
    renderCoiffeursTable(coiffeurs);
}

function filterCoiffeurs() {
    const searchTerm = document.getElementById('searchCoiffeur')?.value.toLowerCase() || '';
    const premiumFilter = document.getElementById('filterPremium')?.value || 'all';
    
    let filtered = window.allCoiffeurs || [];
    
    if (searchTerm) {
        filtered = filtered.filter(c => 
            c.salonName.toLowerCase().includes(searchTerm) || 
            c.city.toLowerCase().includes(searchTerm)
        );
    }
    
    if (premiumFilter !== 'all') {
        filtered = filtered.filter(c => 
            premiumFilter === 'premium' ? c.isPremium : !c.isPremium
        );
    }
    
    renderCoiffeursTable(filtered);
}

function renderCoiffeursTable(coiffeurs) {
    const tbody = document.getElementById('coiffeursTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = coiffeurs.map(c => `
        <tr>
            <td><strong>${c.salonName}</strong><br><small>${c.ownerName || 'Propriétaire'}</small></td>
            <td>${c.city}</td>
            <td>${c.salonType === 'masculin' ? '👨 Homme' : '👩 Femme'}</td>
            <td>${generateStars(c.rating || 0)} (${c.totalRatings || 0})</td>
            <td>${c.rdvCount || 0}</td>
            <td>
                ${c.isPremium ? 
                    '<span class="premium-badge"><i class="fas fa-crown"></i> Premium</span>' : 
                    '<span class="normal-badge">Standard</span>'}
            </td>
            <td>
                ${!c.isPremium ? 
                    `<button onclick="makePremium(${c.id})" class="btn-small">⭐ Premium</button>` : 
                    `<button onclick="removePremium(${c.id})" class="btn-small reject">Retirer</button>`
                }
                <button onclick="viewCoiffeurDetails(${c.id})" class="btn-small">👁️ Voir</button>
            </td>
        </tr>
    `).join('');
}

function makePremium(coiffeurId) {
    const coiffeur = JSON.parse(localStorage.getItem('coiffeurs')).find(c => c.id === coiffeurId);
    if (!coiffeur) return;
    
    const premiumCoiffeurs = JSON.parse(localStorage.getItem('premiumCoiffeurs'));
    if (!premiumCoiffeurs.find(p => p.id === coiffeurId)) {
        premiumCoiffeurs.push({
            id: coiffeurId,
            name: coiffeur.salonName,
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 30*24*60*60*1000).toISOString()
        });
        localStorage.setItem('premiumCoiffeurs', JSON.stringify(premiumCoiffeurs));
        alert(`${coiffeur.salonName} est maintenant premium !`);
    }
    loadAllCoiffeurs();
}

function removePremium(coiffeurId) {
    let premiumCoiffeurs = JSON.parse(localStorage.getItem('premiumCoiffeurs'));
    premiumCoiffeurs = premiumCoiffeurs.filter(p => p.id !== coiffeurId);
    localStorage.setItem('premiumCoiffeurs', JSON.stringify(premiumCoiffeurs));
    alert('Statut premium retiré');
    loadAllCoiffeurs();
}

function loadPremiumManagement() {
    const requests = JSON.parse(localStorage.getItem('premiumRequests'));
    const premiumCoiffeurs = JSON.parse(localStorage.getItem('premiumCoiffeurs'));
    
    const requestsContainer = document.getElementById('premiumRequestsList');
    if (requestsContainer) {
        requestsContainer.innerHTML = requests.map(req => `
            <div class="premium-request-card">
                <h4>${req.salonName}</h4>
                <p>Pack: ${req.pack}</p>
                <p>Tél: ${req.phone}</p>
                <p>Message: ${req.message}</p>
                <div class="request-actions">
                    <button onclick="approvePremiumRequest(${req.id})" class="btn-small accept">✓ Approuver</button>
                    <button onclick="rejectPremiumRequest(${req.id})" class="btn-small reject">✗ Refuser</button>
                </div>
                <small>Demandé le ${new Date(req.date).toLocaleDateString()}</small>
            </div>
        `).join('');
    }
    
    const currentContainer = document.getElementById('currentPremiumList');
    if (currentContainer) {
        const coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
        const premiumList = premiumCoiffeurs.map(p => {
            const coiffeur = coiffeurs.find(c => c.id === p.id);
            return coiffeur;
        }).filter(c => c);
        
        currentContainer.innerHTML = premiumList.map(c => `
            <div class="premium-coiffeur-card">
                <i class="fas fa-crown"></i>
                <strong>${c.salonName}</strong> - ${c.city}
                <button onclick="removePremium(${c.id})" class="btn-small">Retirer</button>
            </div>
        `).join('');
    }
}

function contactAdminForPremium() {
    const modal = document.getElementById('contactModal');
    if (modal) modal.style.display = 'block';
}

function loadAllClients() {
    const users = JSON.parse(localStorage.getItem('users'));
    const clients = users.filter(u => u.type === 'client');
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    
    const clientsWithStats = clients.map(c => ({
        ...c,
        rdvCount: rdvs.filter(r => r.clientId === c.id).length
    }));
    
    window.allClients = clientsWithStats;
    renderClientsTable(clientsWithStats);
}

function filterClients() {
    const searchTerm = document.getElementById('searchClient')?.value.toLowerCase() || '';
    let filtered = window.allClients || [];
    
    if (searchTerm) {
        filtered = filtered.filter(c => 
            c.fullname.toLowerCase().includes(searchTerm) || 
            c.email.toLowerCase().includes(searchTerm)
        );
    }
    
    renderClientsTable(filtered);
}

function renderClientsTable(clients) {
    const tbody = document.getElementById('clientsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = clients.map(c => `
        <tr>
            <td><strong>${c.fullname}</strong></td>
            <td>${c.email}</td>
            <td>${c.phone}</td>
            <td>${c.gender === 'homme' ? '👨 Homme' : '👩 Femme'}</td>
            <td>${c.rdvCount || 0}</td>
            <td>${new Date(c.createdAt).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

function loadAllRdvs() {
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const users = JSON.parse(localStorage.getItem('users'));
    const coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    
    const rdvsWithDetails = rdvs.map(r => ({
        ...r,
        client: users.find(u => u.id === r.clientId),
        coiffeur: coiffeurs.find(c => c.id === r.coiffeurId)
    }));
    
    window.allRdvs = rdvsWithDetails;
    renderRdvsTable(rdvsWithDetails);
}

function filterRdvs() {
    const date = document.getElementById('filterDate')?.value;
    const status = document.getElementById('filterStatus')?.value;
    
    let filtered = window.allRdvs || [];
    
    if (date) {
        filtered = filtered.filter(r => r.date === date);
    }
    
    if (status !== 'all') {
        filtered = filtered.filter(r => r.status === status);
    }
    
    renderRdvsTable(filtered);
}

function renderRdvsTable(rdvs) {
    const tbody = document.getElementById('rdvsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = rdvs.map(r => `
        <tr>
            <td>${r.client?.fullname || 'N/A'}</td>
            <td>${r.coiffeur?.salonName || 'N/A'}</td>
            <td>${r.date} à ${r.time}</td>
            <td>${r.service}</td>
            <td>
                <span class="status-badge status-${r.status}">
                    ${getStatusText(r.status)}
                </span>
            </td>
            <td>
                <button onclick="updateRdvStatusAdmin(${r.id}, 'confirmed')" class="btn-small accept">✓</button>
                <button onclick="updateRdvStatusAdmin(${r.id}, 'rejected')" class="btn-small reject">✗</button>
            </td>
        </tr>
    `).join('');
}

function updateRdvStatusAdmin(rdvId, status) {
    let rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const index = rdvs.findIndex(r => r.id === rdvId);
    if (index !== -1) {
        rdvs[index].status = status;
        localStorage.setItem('rdvs', JSON.stringify(rdvs));
        loadAllRdvs();
        alert(`Statut du rendez-vous mis à jour: ${status}`);
    }
}

function loadDetailedStats() {
    const period = document.getElementById('statsPeriod')?.value || 'month';
    const rdvs = JSON.parse(localStorage.getItem('rdvs'));
    const ratings = JSON.parse(localStorage.getItem('ratings'));
    const coiffeurs = JSON.parse(localStorage.getItem('coiffeurs'));
    
    // Top coiffeurs
    const coiffeurRatings = {};
    ratings.forEach(r => {
        if (!coiffeurRatings[r.coiffeurId]) {
            coiffeurRatings[r.coiffeurId] = { sum: 0, count: 0 };
        }
        coiffeurRatings[r.coiffeurId].sum += r.stars;
        coiffeurRatings[r.coiffeurId].count++;
    });
    
    const topCoiffeurs = coiffeurs.map(c => ({
        ...c,
        avgRating: coiffeurRatings[c.id] ? (coiffeurRatings[c.id].sum / coiffeurRatings[c.id].count).toFixed(1) : 0,
        ratingCount: coiffeurRatings[c.id]?.count || 0
    })).sort((a, b) => b.avgRating - a.avgRating).slice(0, 10);
    
    const topList = document.getElementById('topCoiffeursList');
    if (topList) {
        topList.innerHTML = topCoiffeurs.map((c, i) => `
            <div class="ranking-item">
                <span class="rank">${i + 1}</span>
                <span class="name">${c.salonName}</span>
                <span class="rating">${generateStars(parseFloat(c.avgRating))}</span>
            </div>
        `).join('');
    }
    
    // Top villes
    const cityCount = {};
    coiffeurs.forEach(c => {
        cityCount[c.city] = (cityCount[c.city] || 0) + 1;
    });
    const topCities = Object.entries(cityCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const citiesList = document.getElementById('topCitiesList');
    if (citiesList) {
        citiesList.innerHTML = topCities.map(([city, count]) => `
            <div class="stat-item">
                <span>${city}</span>
                <span class="count">${count} salons</span>
            </div>
        `).join('');
    }
    
    // Top services
    const serviceCount = {};
    rdvs.forEach(r => {
        const service = r.service.split(' - ')[0];
        serviceCount[service] = (serviceCount[service] || 0) + 1;
    });
    const topServices = Object.entries(serviceCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const servicesList = document.getElementById('topServicesList');
    if (servicesList) {
        servicesList.innerHTML = topServices.map(([service, count]) => `
            <div class="stat-item">
                <span>${service}</span>
                <span class="count">${count} réservations</span>
            </div>
        `).join('');
    }
    
    // Heures de pointe
    const hourCount = {};
    rdvs.forEach(r => {
        const hour = r.time.split(':')[0];
        hourCount[hour] = (hourCount[hour] || 0) + 1;
    });
    const peakHours = Object.entries(hourCount).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const hoursList = document.getElementById('peakHoursList');
    if (hoursList) {
        hoursList.innerHTML = peakHours.map(([hour, count]) => `
            <div class="stat-item">
                <span>${hour}:00</span>
                <span class="count">${count} rendez-vous</span>
            </div>
        `).join('');
    }
}

function saveSettings() {
    const settings = {
        adminEmail: document.getElementById('adminEmail')?.value,
        adminPhone: document.getElementById('adminPhone')?.value,
        commissionRate: document.getElementById('commissionRate')?.value
    };
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    alert('Paramètres enregistrés !');
}

function viewCoiffeurDetails(coiffeurId) {
    const coiffeur = JSON.parse(localStorage.getItem('coiffeurs')).find(c => c.id === coiffeurId);
    const rdvs = JSON.parse(localStorage.getItem('rdvs')).filter(r => r.coiffeurId === coiffeurId);
    const ratings = JSON.parse(localStorage.getItem('ratings')).filter(r => r.coiffeurId === coiffeurId);
    
    alert(`
        Salon: ${coiffeur.salonName}
        Adresse: ${coiffeur.address}, ${coiffeur.city}
        Total RDV: ${rdvs.length}
        Avis: ${ratings.length}
        Note: ${(ratings.reduce((s, r) => s + r.stars, 0) / ratings.length || 0).toFixed(1)} ⭐
    `);
}

// Fonctions utilitaires
function getMonthlyRegistrations(users) {
    const months = {};
    users.forEach(u => {
        const month = new Date(u.createdAt).toLocaleString('fr', { month: 'short' });
        months[month] = (months[month] || 0) + 1;
    });
    return Object.entries(months).map(([month, count]) => ({ month, count }));
}

function getMonthlyRdvs(rdvs) {
    const months = {};
    rdvs.forEach(r => {
        const month = new Date(r.createdAt).toLocaleString('fr', { month: 'short' });
        months[month] = (months[month] || 0) + 1;
    });
    return Object.entries(months).map(([month, count]) => ({ month, count }));
}

function getRecentActivities(rdvs, users) {
    const activities = [];
    
    rdvs.slice(-5).forEach(r => {
        activities.push({
            icon: 'fa-calendar-check',
            title: 'Nouveau rendez-vous',
            description: `Rendez-vous programmé`,
            time: new Date(r.createdAt).toLocaleString()
        });
    });
    
    users.slice(-3).forEach(u => {
        activities.push({
            icon: 'fa-user-plus',
            title: 'Nouvelle inscription',
            description: `${u.fullname} a rejoint la plateforme`,
            time: new Date(u.createdAt).toLocaleString()
        });
    });
    
    return activities.slice(0, 10);
}

// Contact premium
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactPremiumForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const request = {
                id: Date.now(),
                salonName: document.getElementById('contactSalonName').value,
                pack: document.getElementById('contactPack').value,
                phone: document.getElementById('contactPhone').value,
                message: document.getElementById('contactMessage').value,
                date: new Date().toISOString(),
                status: 'pending'
            };
            
            let requests = JSON.parse(localStorage.getItem('premiumRequests'));
            requests.push(request);
            localStorage.setItem('premiumRequests', JSON.stringify(requests));
            
            alert('Demande envoyée ! Un administrateur vous contactera sous 24h.');
            document.getElementById('contactModal').style.display = 'none';
            contactForm.reset();
        });
    }
    
    // Admin check
    if (window.location.pathname.includes('admin-dashboard.html')) {
        initAdminData();
        checkAdminAuth();
        loadAdminDashboard();
    }
});