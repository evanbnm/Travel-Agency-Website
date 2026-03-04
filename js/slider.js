// Sélectionne tous les boutons ayant l'attribut data-carousel-button
const buttons = document.querySelectorAll("[data-carousel-button]")

buttons.forEach(button => {
  // Ajoute un écouteur d'événement "click" à chaque bouton
  button.addEventListener("click", () => {
    // Détermine l'offset en fonction du bouton cliqué (next ou prev)
    const offset = button.dataset.carouselButton === "next" ? 1 : -1
    
    // Sélectionne l'élément contenant les slides
    const slides = button
      .closest("[data-carousel]")
      .querySelector("[data-slides]")

    // Sélectionne la slide actuellement active
    const activeSlide = slides.querySelector("[data-active]")
    
    // Calcule le nouvel index de la slide active
    let newIndex = [...slides.children].indexOf(activeSlide) + offset
    if (newIndex < 0) newIndex = slides.children.length - 1
    if (newIndex >= slides.children.length) newIndex = 0

    // Active la nouvelle slide et désactive l'ancienne
    slides.children[newIndex].dataset.active = true
    delete activeSlide.dataset.active
  })
})