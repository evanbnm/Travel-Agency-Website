// Attendre que le DOM soit complètement chargé avant d'exécuter le script
document.addEventListener("DOMContentLoaded", () => {
  // Récupérer l'élément input pour le prix maximum
  const priceMaxInput = document.getElementById("price-max");

  // Fonction pour appliquer les filtres
  const applyFilters = () => {
    // Convertir la valeur de l'input en un entier
    const maxPrice = parseInt(priceMaxInput.value);
    // Retourner la valeur maximale du prix
    return maxPrice;
  };

  // Mettre à jour l'affichage de la fourchette de prix lorsque l'utilisateur modifie la valeur de l'input
  priceMaxInput.addEventListener("input", () => {
    // Afficher la valeur actuelle de l'input dans l'élément avec l'ID "max-value"
    document.getElementById("max-value").textContent = priceMaxInput.value;
  });
});