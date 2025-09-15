let buttonBoxToggelSwapBlock = document.querySelectorAll(".js-toggel");
let buttonsToggelSwapBlock = document.querySelectorAll(".js-toggel-button");
buttonBoxToggelSwapBlock.forEach((buttonBox) => {
    buttonBox.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            toggelSwapBlock(button, buttonBox);
        });
    });
});
buttonsToggelSwapBlock.forEach((button) => {
    button.addEventListener("click", () => {
        let openingBlocks = document.querySelectorAll(
            button.dataset.openingBlock
        );
        if (button.classList.contains("active")) {
            button.classList.remove("active");
            openingBlocks.forEach((openingBlock) => {
                openingBlock.classList.remove("active");
            });
            button.dataset.textToOpen != undefined
                ? (button.innerHTML = button.dataset.textToOpen)
                : null;
        } else {
            button.classList.add("active");
            openingBlocks.forEach((openingBlock) => {
                openingBlock.classList.add("active");
            });
            button.dataset.textToOpen != undefined
                ? (button.innerHTML = button.dataset.textToClose)
                : null;
        }
    });
});

function toggelSwapBlock(button, buttonBox) {
    let oldButtonActive = buttonBox.querySelector(".js-active");
    if (button != oldButtonActive) {
        oldButtonActive?.classList.remove("js-active", "active");
        button.classList.add("js-active", "active");

        oldButtonActive
            ? document
                .querySelector(oldButtonActive.dataset.openingBlock)
                ?.classList.remove("active")
            : null;
        document
            .querySelector(button.dataset.openingBlock)
            ?.classList.add("active");
    } else if (button.dataset.concealable) {
        button.classList.remove("js-active", "active");
        document
            .querySelector(button.dataset.openingBlock)
            .classList.remove("active");
    }
}