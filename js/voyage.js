const apiKey = 'VOTRE_CLÉ_API_ICI'; // Clé API OpenWeatherMap

// Classe représentant un voyage
class Voyage {
    constructor(nom, image1, type, prix, description, image2, image3, animal, children) {
        // Initialisation des propriétés du voyage
        this._nom = nom;
        this._image1 = image1;
        this._type = type;
        this._prix = prix;
        this._description = description;
        this._image2 = image2;
        this._image3 = image3;
        this._animal = animal;
        this._children = children;
    }
}

// Tableau pour stocker les voyages
let voyages = []

// Récupération des données de voyage depuis un fichier JSON
fetch("../json/data.json")
.then(response => response.json())
.then(data => {
    // Création des objets Voyage et ajout au tableau voyages
    for (const v of data) {
        voyages.push(new Voyage(v.nom, v.image1, v.type, v.prix, v.description, v.image2, v.image3, v.animal, v.children));
    }
    // Affichage des informations de réservation si sur la page reservation.html
    if (window.location.pathname.includes('reservation.html')) {
        displayReservationInfo();
    }
    // Remplissage de la page de voyage si l'élément pageVoyage est présent
    if (document.getElementById('pageVoyage')) {
        remplir();
    }
})

// Fonction pour obtenir la météo d'une ville
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fr&appid=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.main) {
        return Math.round(data.main.temp); // Retourner la température en Celsius
    } else {
        console.error("Impossible de récupérer les données météo");
        return null;
    }
}

// Fonction pour obtenir la valeur de l'animal sélectionné
function getAnimalValues() {
    const animalSelect = document.getElementById('animal');
    const selectedAnimal = animalSelect ? animalSelect.value : null;

    return selectedAnimal;
}

// Fonction pour obtenir la valeur de l'option enfants
function getChildrenValues() {
    const childrenSelect = document.getElementById('children-yes');
    const selectedChildren = childrenSelect ? childrenSelect.checked : false;

    return selectedChildren;
}

// Fonction pour obtenir la valeur du prix maximum
function getPriceValues() {
    const priceMaxInput = document.getElementById('price-max');
    const maxPrice = priceMaxInput ? parseInt(priceMaxInput.value) : null;

    return maxPrice;
}

async function loaderFilter() {
    // Afficher le loader
    const loaderContainer = document.querySelector('.loader-container');
    const loader = document.querySelector('.loader');

    loaderContainer.style.display = 'flex'; // On utilise flex pour centrer
    loader.style.display = 'block';

    // Masquer le loader après 0.5 seconde
    setTimeout(() => {
        loader.style.display = 'none';
        loaderContainer.style.display = 'none';
    }, 500);
    await new Promise(resolve => setTimeout(resolve, 500));

    filterVoyages();
}


// Fonction pour filtrer les voyages en fonction des critères sélectionnés
function filterVoyages() {
    const animal = getAnimalValues();
    const children = getChildrenValues();
    const maxPrice = getPriceValues();

    for (const v of voyages) {
        const voyageElement = document.querySelector(`.voyage[data-nom="${v._nom}"]`);
        if (animal === 'dog' || animal === 'cat') {
            if (!v._animal.includes(animal)) {
                voyageElement.style.display = 'none';
                continue;
            }
        }
        if (children) {
            if (v._children === "no") {
                voyageElement.style.display = 'none';
                continue;
            }
        }
        if (maxPrice && v._prix > maxPrice) {
            voyageElement.style.display = 'none';
            continue;
        }
        
        voyageElement.style.display = 'block';
    }
}

// Fonction pour remplir la page de voyage avec les données des voyages
async function remplir() {
    let template = document.querySelector("#template");	

    for (const [i,v] of voyages.entries()) {	
        let clone = document.importNode(template.content, true);
        clone.querySelector('div').classList.add(v._type);
        clone.querySelector('div').classList.add('voyage');
        clone.querySelector('div').setAttribute('data-nom', v._nom);

        let newContent = clone.firstElementChild.innerHTML		
            .replace(/{{nom}}/g, v._nom)				
            .replace(/{{image1}}/g, v._image1)
            .replace(/{{lien}}/g, i);

        clone.firstElementChild.innerHTML = newContent;		

        // Récupérer la météo pour chaque destination
        const temperature = await getWeather(v._nom); // Récupérer la température pour le voyage

        // Ajouter la température dans le DOM
        const tempElement = clone.querySelector('.weather .temp');
        if (temperature !== null) {
            tempElement.textContent = temperature; // Afficher la température en Celsius
        } else {
            tempElement.textContent = "Météo non disponible";
        }

        document.getElementById("pageVoyage").appendChild(clone);  // On ajoute le clone créé
    }
    filterVoyages(); // Appliquer le filtre après avoir rempli les voyages
}

// Fonction pour afficher les informations de réservation
async function displayReservationInfo() {
    // Remplir les dates par défaut avec la date du jour et du lendemain
    DateDuJour();

    // Attendre que les voyages soient chargés
    while (voyages.length === 0) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Récupérer l'ID de la destination depuis l'URL
    const id_destination = new URLSearchParams(window.location.search).get('destination');
    const voyage = voyages[id_destination];
    const params = {
        destination: voyage._nom,
        price: voyage._prix,
        description: voyage._description,
        image1: voyage._image1,
        image2: voyage._image2,
        image3: voyage._image3
    };

    // Mise à jour des éléments de la page avec les informations du voyage
    const destinationElement = document.getElementById('destination');
    const descriptionElement = document.getElementById('description');
    const priceElement = document.getElementById('price');
    const imageElement1 = document.getElementById('voyageimage1');
    const imageElement2 = document.getElementById('voyageimage2');
    const imageElement3 = document.getElementById('voyageimage3');
    const totalPriceElement = document.getElementById('prix_total');
    const nbPersonnesElement = document.getElementById('nbPersonnes');
    const nbEnfantsElement = document.getElementById('nbEnfants');

    let basePrice = params.price;

    if (destinationElement) {
        destinationElement.textContent = params.destination;
    }
    if (priceElement) {
        priceElement.textContent = basePrice + " €";
    }
    if (imageElement1) {
        let currentSrc = imageElement1.src;
        let newSrc = currentSrc.replace(/[^/]+$/, params.image1);
        imageElement1.src = newSrc;
    }

    if (imageElement2) {
        let currentSrc = imageElement2.src;
        let newSrc = currentSrc.replace(/[^/]+$/, params.image2);
        imageElement2.src = newSrc;
    }

    if (imageElement3) {
        let currentSrc = imageElement3.src;
        let newSrc = currentSrc.replace(/[^/]+$/, params.image3);
        imageElement3.src = newSrc;
    }

    if (totalPriceElement) {
        totalPriceElement.textContent = basePrice + " €";
    }

    if (descriptionElement) {
        descriptionElement.innerHTML = params.description;
    }

    // Fonction pour mettre à jour le prix total en fonction des options sélectionnées
    function updateTotalPrice() {
        let total = 0;
        let nbPersonnes = parseInt(nbPersonnesElement.value);
        let nbEnfants = parseInt(nbEnfantsElement.value);
        const dateDepart = new Date(document.getElementById('dateDepart').value);
        const dateArrivee = new Date(document.getElementById('dateArrivee').value);
        let nbJours = Math.max((dateArrivee - dateDepart) / (1000 * 60 * 60 * 24), 0);

        if (isNaN(nbPersonnes) || nbPersonnes < 1) {
            nbPersonnes = 1;
        }
        if (isNaN(nbEnfants) || nbEnfants < 0) {
            nbEnfants = 0;
        }
        if (isNaN(nbJours) || nbJours < 1) {
            nbJours = 1;
        }

        total += (nbPersonnes * basePrice * nbJours) + (nbEnfants * basePrice * 0.4 * nbJours);

        let options = document.querySelectorAll('input[name="option"]:checked');
        options.forEach(function (option) {
            total += parseFloat(option.value) * nbPersonnes * nbJours;
        });

        totalPriceElement.textContent = Math.floor(total) + " €";
    }

    // Fonction pour valider les dates de départ et d'arrivée
    function validateDates() {
        const dateDepart = new Date(document.getElementById('dateDepart').value);
        const dateArrivee = new Date(document.getElementById('dateArrivee').value);
        const dateError = document.getElementById('dateError');
        const validerButton = document.getElementById('valider');

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate());

        if (dateDepart < today || dateArrivee < tomorrow || dateArrivee <= dateDepart ) {
            dateError.style.display = 'block';
            validerButton.disabled = true;
        }
        else {
            dateError.style.display = 'none';
            validerButton.disabled = false;
            updateTotalPrice();
        }
    }

    // Fonction pour valider le nombre d'adultes
    function validateAdults() {
        const nbPersonnes = parseInt(nbPersonnesElement.value);
        const validerButton = document.getElementById('valider');
        if (nbPersonnes < 1) {
            AdultsError.style.display = 'block';
            validerButton.disabled = true;
        } else {
            AdultsError.style.display = 'none';
            validerButton.disabled = false;
            updateTotalPrice();
        }
    }

    // Fonction pour valider le voyage et l'ajouter au panier
    function validerVoyage() {
        const voyage = {
            destination: params.destination,
            image: params.image1,
            basePrice: basePrice,
            totalPrice: parseFloat(totalPriceElement.textContent),
            nbPersonnes: parseInt(nbPersonnesElement.value),
            nbEnfants: parseInt(nbEnfantsElement.value),
            dateDepart: document.getElementById('dateDepart').value,
            dateArrivee: document.getElementById('dateArrivee').value,
            options: Array.from(document.querySelectorAll('input[name="option"]:checked')).map(option => option.value)
        };
        
        if (!sessionStorage.getItem('Panier')) {
            sessionStorage.setItem('Panier', JSON.stringify([]));
        }
        panier = JSON.parse(sessionStorage.getItem('Panier'));

        if (panier.find(v => v.destination === voyage.destination)) {
            alert('Ce voyage est déjà dans votre panier !');
            return;
        }

        panier.push(voyage);
        sessionStorage.setItem('Panier', JSON.stringify(panier));
        
        console.log('Voyage ajouté au panier :', voyage);
        alert('Voyage ajouté au panier !');
    }

    function resetReservation() {
        DateDuJour();
        nbPersonnesElement.value = 2;
        nbEnfantsElement.value = 0;
        document.querySelectorAll('input[name="option"]').forEach(option => option.checked = false);
        updateTotalPrice();
    }

    // Ajout des écouteurs d'événements pour les options et les champs de formulaire
    const optionsInputs = document.querySelectorAll('input[name="option"]');
    optionsInputs.forEach(option => option.addEventListener('change', updateTotalPrice));
    nbPersonnesElement.addEventListener('input', updateTotalPrice);
    nbEnfantsElement.addEventListener('input', updateTotalPrice);
    document.getElementById('nbPersonnes').addEventListener('change', validateAdults);
    document.getElementById('dateDepart').addEventListener('change', validateDates);
    document.getElementById('dateArrivee').addEventListener('change', validateDates);
    document.getElementById('valider').addEventListener('click', validerVoyage);
    document.getElementById('reset').addEventListener('click', resetReservation);

    updateTotalPrice();
}

// Fonction pour afficher la date du jour et la date du lendemain dans les champs de date
function DateDuJour() {
    const inputDate = document.getElementById('dateDepart');
    const dt = new Date();
    const year = dt.getFullYear();
    const month = (dt.getMonth() + 1).toString().padStart(2, '0');
    const day = dt.getDate().toString().padStart(2, '0');
    const today = `${year}-${month}-${day}`;
    inputDate.value = today;
    inputDate.min = today;

    const inputDateReturn = document.getElementById('dateArrivee');
    const dtReturn = new Date();
    dtReturn.setDate(dt.getDate() + 1);
    const yearReturn = dtReturn.getFullYear();
    const monthReturn = (dtReturn.getMonth() + 1).toString().padStart(2, '0');
    const dayReturn = dtReturn.getDate().toString().padStart(2, '0');
    const tomorrow = `${yearReturn}-${monthReturn}-${dayReturn}`;
    inputDateReturn.value = tomorrow;
    inputDateReturn.min = tomorrow;
}