document.onreadystatechange = function () {
    var loader = document.querySelector(".loader");
    var loaderContainer = document.querySelector(".loader-container");
    if (loader && loaderContainer) {
        if (document.readyState === "complete") {
            loader.style.display = "none";
        } else {
            loader.style.display = "block";
        }
    }
};

window.addEventListener("load", function() {
    var loader = document.querySelector(".loader");
    var loaderContainer = document.querySelector(".loader-container");
    if (loader && loaderContainer) {
        loader.style.display = "none";
        loaderContainer.style.display = "none";
    }
});