//Добавить раскрываемость картинкам макапов для пк устройств
//Планшет от 1023px
// window.innerWidth > 1023
if (true) {
    let openingImgs = document.querySelectorAll(".js-opening-img");
    openingImgs.forEach((openingImg) => {
        openingImg.querySelectorAll("img").forEach((openingImg) => {
            let link = document.createElement("a");
            link.href = openingImg.src;
            openingImg.after(link);
            link.append(openingImg);
        });
    });
    baguetteBox.run(".js-opening-img");
}