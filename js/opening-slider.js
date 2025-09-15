document.addEventListener("DOMContentLoaded", () => {
    // с ходу
    document.querySelectorAll(".js-itc-slider-on").forEach((el) => {
        ItcSlider.getOrCreateInstance(el);
    });
    // на интересующей нас ширине
    document.querySelectorAll(".js-itc-slider-on-set-width").forEach((el) => {
        if (el.dataset.widthSliderOn >= window.innerWidth) {
            ItcSlider.getOrCreateInstance(el);
            el.querySelectorAll(".itc-slider-btn").forEach((button) => {
                button.style.display = "block";
            });
        } else {
            el.querySelectorAll(".itc-slider-btn").forEach((button) => {
                button.style.display = "none";
            });
        }
    });
});