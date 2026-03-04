// Fonction pour charger le contenu de l'en-tête et du pied de page
function loadHeaderFooter() {
    // Charger le contenu de 'header.html' dans l'élément avec l'ID 'header'
    $('#header').load('header.html');
    // Charger le contenu de 'footer.html' dans l'élément avec l'ID 'footer'
    $('#footer').load('footer.html');
}