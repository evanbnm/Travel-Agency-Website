// Description: Script pour la page panier.html

// Fonction pour récupérer le panier depuis sessionStorage
function getPanierFromSessionStorage() {
    const panier = sessionStorage.getItem('Panier');
    if (panier) {
        return JSON.parse(panier);
    }
    return [];
}

// Fonction pour remplir le panier avec les éléments récupérés
function remplir() {
    let template = document.querySelector("#template");	
    
    // Vérifier si le panier est vide
    if (panier.length === 0) { 
        return;
    }

    // Parcourir chaque élément du panier et les ajouter au DOM
    for (const voyage of panier) {					
        let clone = document.importNode(template.content, true);    

        console.log(voyage);

        // Remplacer les placeholders dans le template par les données du voyage
        newContent = clone.firstElementChild.innerHTML		
            .replace(/{{nom}}/g, voyage.destination)				
            .replace(/{{image1}}/g, voyage.image)
            .replace(/{{total_price}}/g, voyage.totalPrice)

        clone.firstElementChild.innerHTML = newContent;		

        // Ajouter le clone créé au DOM
        document.getElementById("totalPanier").appendChild(clone);  
    }
}

// Fonction pour retirer un voyage du panier
function removeVoyageFromPanier(nom) {
    // Récupérer le panier depuis sessionStorage
    let panier = getPanierFromSessionStorage();
    
    // Filtrer le panier pour retirer l'élément correspondant
    panier = panier.filter(voyage => voyage.destination !== nom);

    // Mettre à jour le sessionStorage avec le panier modifié
    sessionStorage.setItem('Panier', JSON.stringify(panier));

    // Rafraîchir la page pour refléter les changements
    window.location.reload();
}

// Fonction pour calculer le prix total du panier
function totalPrice() {
    let total = 0;
    for (const voyage of panier) {
        total += voyage.totalPrice;
    }
    // Si le panier est vide, retourner un message approprié
    if (total === 0) {
        return "Votre panier est vide… et si vous le remplissiez de belles découvertes ?";
    }
    // Retourner le prix total du panier
    return "Prix du panier : " + total + " €";
}

// Initialiser le panier en récupérant les données depuis sessionStorage
panier = getPanierFromSessionStorage();

console.log(panier);

// Remplir le panier avec les éléments récupérés
remplir();

// Ajouter un écouteur d'événement pour le chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    const validerVoyageLink = document.getElementById('validerVoyage');
    const finVoyage = document.getElementById('finValidation');

    // Vérifier si le panier est vide
    const condition = panier.length === 0; 

    // Si le panier est vide, désactiver le lien de validation et ajuster le style
    if (condition) {
        validerVoyageLink.classList.add('disabled');
        validerVoyageLink.removeAttribute('href');
        finVoyage.style.marginTop = '56vh';
    } else {
        // Sinon, activer le lien de validation et ajuster le style
        validerVoyageLink.classList.remove('disabled');
        validerVoyageLink.setAttribute('href', 'confirmation.html');
        finVoyage.style.marginTop = '0';
    }
});

// Afficher le prix total du panier dans l'élément avec l'ID "prixPanier"
document.getElementById("prixPanier").innerHTML = totalPrice();