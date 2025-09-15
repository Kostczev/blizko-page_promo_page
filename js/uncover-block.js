const uncoverBlocks = document.querySelectorAll(".js-uncover-block");
const buttonTexts = [];
for (let i = 0; i < uncoverBlocks.length; i++) {
    buttonTexts.push(uncoverBlocks[i].innerHTML);
    uncoverBlocks[i].addEventListener("click", function (e) {
        let hiddenBlock = document.querySelectorAll(
            uncoverBlocks[i].getAttribute("data-open-block")
        );
        if (hiddenBlock[0].classList.contains("m-mh_0")) {
            hiddenBlock.forEach((element) => {
                element.classList.remove("m-mh_0");
                element.classList.add("m-mh_1000vh");
            });
            uncoverBlocks[i].innerHTML = "Свернуть";
        } else {
            uncoverBlocks[i].innerHTML = buttonTexts[i];
            hiddenBlock.forEach((element) => {
                element.classList.add("m-mh_0");
                element.classList.remove("m-mh_1000vh");
            });
        }
    });
}