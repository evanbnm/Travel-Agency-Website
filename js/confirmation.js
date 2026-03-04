// Variables globales pour gérer les fieldsets et les animations
var current_fs, next_fs, previous_fs; // fieldsets
var left, opacity, scale; // propriétés des fieldsets pour l'animation
var animating; // drapeau pour empêcher les clics multiples rapides

// Gestionnaire de clic pour le bouton "next"
$(".next").click(function () {
  if (animating) return false; // Empêche les clics multiples rapides
  animating = true;

  current_fs = $(this).parent(); // Fieldset actuel
  next_fs = $(this).parent().next(); // Fieldset suivant

  // Active l'étape suivante dans la barre de progression
  $("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");

  // Affiche le fieldset suivant
  next_fs.show();
  // Cache le fieldset actuel avec une animation
  current_fs.animate({ opacity: 0 }, {
    step: function (now, mx) {
      // Réduit l'opacité de current_fs à 0
      // 1. Réduit l'échelle de current_fs à 80%
      scale = 1 - (1 - now) * 0.2;
      // 2. Déplace next_fs de la droite (50%)
      left = (now * 50) + "%";
      // 3. Augmente l'opacité de next_fs à 1
      opacity = 1 - now;
      current_fs.css({
        'transform': 'scale(' + scale + ')',
        'position': 'absolute'
      });
      next_fs.css({ 'left': left, 'opacity': opacity });
    },
    duration: 800, // Durée de l'animation
    complete: function () {
      current_fs.hide(); // Cache le fieldset actuel
      animating = false; // Réinitialise le drapeau d'animation
    },
    easing: 'easeInOutBack' // Fonction d'animation personnalisée
  });
});

// Gestionnaire de clic pour le bouton "previous"
$(".previous").click(function () {
  if (animating) return false; // Empêche les clics multiples rapides
  animating = true;

  current_fs = $(this).parent(); // Fieldset actuel
  previous_fs = $(this).parent().prev(); // Fieldset précédent

  // Désactive l'étape actuelle dans la barre de progression
  $("#progressbar li").eq($("fieldset").index(current_fs)).removeClass("active");

  // Affiche le fieldset précédent
  previous_fs.show();
  // Cache le fieldset actuel avec une animation
  current_fs.animate({ opacity: 0 }, {
    step: function (now, mx) {
      // Réduit l'opacité de current_fs à 0
      // 1. Augmente l'échelle de previous_fs de 80% à 100%
      scale = 0.8 + (1 - now) * 0.2;
      // 2. Déplace current_fs vers la droite (50%)
      left = ((1 - now) * 50) + "%";
      // 3. Augmente l'opacité de previous_fs à 1
      opacity = 1 - now;
      current_fs.css({ 'left': left });
      previous_fs.css({ 'transform': 'scale(' + scale + ')', 'opacity': opacity });
    },
    duration: 800, // Durée de l'animation
    complete: function () {
      current_fs.hide(); // Cache le fieldset actuel
      animating = false; // Réinitialise le drapeau d'animation
    },
    easing: 'easeInOutBack' // Fonction d'animation personnalisée
  });
});

// Vider le panier lorsque la commande est confirmée
function viderPanier() {
  sessionStorage.removeItem('Panier');
}

// désactiver le bouton de validation si le champ est vide
function checkInput() {
  let inputs = document.querySelectorAll('input');
  let submitButtons = document.getElementsByClassName('submit');

  if (submitButtons.length === 0) return; // Vérifiez si des éléments 'submit' existent

  for (let input of inputs) {
    input.addEventListener('input', () => {
      let allFilled = true;
      for (let i of inputs) {
        if (i.value === '') {
          allFilled = false;
          break;
        }
      }
      for (let submit of submitButtons) {
        if (allFilled) {
          submit.style.cursor = 'pointer';
          submit.style.backgroundColor = '#f1c40f';
          submit.setAttribute('href', 'validation.html');
        } else {
          submit.style.cursor = 'not-allowed';
          submit.style.backgroundColor = 'grey';
          submit.removeAttribute('href');
        }
      }
    });
  }

  let allFilled = true;
  for (let input of inputs) {
    if (input.value === '') {
      allFilled = false;
      break;
    }
  }
  for (let submit of submitButtons) {
    if (allFilled) {
      submit.style.cursor = 'pointer';
      submit.style.backgroundColor = '#f1c40f';
      submit.setAttribute('href', 'validation.html');
    } else {
      submit.style.cursor = 'not-allowed';
      submit.style.backgroundColor = 'grey';
      submit.removeAttribute('href');
    }
  }
}
