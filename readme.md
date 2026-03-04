# Projet Site Web

## Membres de l'équipe
- **Nom:** DUPAS-BENHAMOU
    - **Prénom:** Evan
- **Nom:** CANDA
    - **Prénom:** Sanjay

## Répartition du travail

### DUPAS-BENHAMOU
- **jQuery:**
    - Affichage du header et du footer sur toutes les pages
- **CSS:**
    - Grid layout responsive et animations pour l'affichage des destinations sur la page d'accueil
    - Grid layout responsive pour l'affichage de plusieurs destinations dans le panier
    - Loader en forme de loupe aux couleurs de notre site
- **JavaScript:**
    - Gestion des filtres et de l'affichage des destinations sur la page d'accueil avec template
    - Loader sur la page d'accueil, affichage pendant le chargement des destinations lors de l'application des filtres
    - Loader sur toutes les pages, affichage pendant le chargement de la page
    - Carousel pour l'affichage des images des destinations sur la page de réservation
    - Gestion des options et du formulaire sur la page de réservation :
        - Vérification de la présence d'au moins un adulte ou validité des dates avec messages d'erreur et désactivation du bouton réserver
        - Adaptation automatique du prix en fonction des options, du nombre de personnes, du nombre d'enfants et de la durée du séjour
        - Bouton de réinitialisation du formulaire 
        - Vérification de la présence du voyage dans le panier avant de l'ajouter avec message d'erreur personnalisé si déjà présent
    - Panier avec SessionStorage, ajout/suppression de destinations, calcul du prix total, affichage personnalisé si le panier est vide et bouton de validation désactivé
    - Désactivation du bouton valider de la page de confirmation si tous les champs ne sont pas remplis   
    - Vidage du panier après validation de la commande sur la page de confirmation
- **HTML/CSS:**
    - Page de contact avec email cliquable personnalisé pré-rempli avec l'objet du mail et le début du message, téléphone cliquable, adresse cliquable ouvrant une nouvelle fenêtre Google Maps, et iframe Google Maps pour l'affichage de la localisation
    - Icone banane de site à coté de l'URL sur le navigateur
    - Carousel pour afficher les images des destinations sur la page de réservation

### CANDA
- **CSS:**
    - Filtre sur la page d'accueil qui reste sticky au header
     quand on descend sur la page
    - Affichage de la météo sur la page d'accueil sur chaque
     destination
    - Apparence d'une destination dans le panier 
    - Header et footer avec les logos et bouton 
    - Page de réservation avec les options et le formulaire 
    - Page de confirmation, avec plusieurs slides 
    de formulaire
    - Page de validation
- **JavaScript:**
    - Gestion de la page confirmation avec bouton pour passer ou revenir à l'étape suivante, actualisation de la barre de progression en haut de la page
    - Adapation du JS avec la nouvelle base de donnée Json,
     création de l'objet voyage 
    - Gestion de l'affichage de la météo sur la page d'accueil
      pour chaque voyage
    - Intégration des infos météo avec l'API OpenWeatherMap
- **JSON:**
    - Base de données des destinations avec toutes les information nécessaire pour visualiser le voyage avec les bonnes données sur le site, et les infos utilent pour le filtre
- **HTML/CSS:**
    - Réalisation du background d'accueil 'Voyager avec la banane'
    - Page de confirmation : bouton + texte + checkbox + barre d'entrée 
    - Page de validation : text + bouton 
    - Page de réservation : checkbox + text + date

## Estimation du pourcentage de travail réalisé par chacun
- **DUPAS-BENHAMOU:** 50%
- **CANDA:** 50%

## Clé d'API OpenWeatherMap
Pour insérer la clé d'API OpenWeatherMap, ajoutez-la dans le fichier de configuration `voyage.js` comme suit :

```javascript
const apiKey = 'VOTRE_CLÉ_API_ICI';
```

## Lien GitHub

- [Lien vers le dépôt GitHub](https://github.com/cpe-lyon/groupe-b-canda-dupas-benhamou.git)