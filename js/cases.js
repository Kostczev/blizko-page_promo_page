let casesItems = [];
let casesSegmentFilters = document.querySelectorAll(".js-cases-segment");
let casesAllCity;
let casesOpenItems = casesItems;
let casesCurrentCityFiler;
casesCreateItems();
casesCreateFilters();
function casesCreateFilters() {
    let filterCityList = [];
    casesItems.forEach(function (e) {
        if (filterCityList.indexOf(e.dataset.city) == -1) {
            filterCityList.push(e.dataset.city);
        }
    });

    filtersCity = new filterElement(
        "inputFilterCity",
        casesSortCity,
        filterCityList,
        "undefined"
    );
    casesAllCity = filtersCity.getFilterShowAll();
}
function casesCreateItem(item) {
    let sliderImgs = document.createElement("div");
    sliderImgs.classList.add(
        "cases__slider-items",
        "itc-slider-items",
        "js-opening-img"
    );

    for (let i = 0; i < item.img1920w.length; i++) {
        let sliderImgBox = document.createElement("div");
        sliderImgBox.classList.add("cases__img-box", "itc-slider-item");
        let sliderImg = document.createElement("img");
        sliderImg.classList.add("cases__img");
        sliderImg.loading = "lazy";
        sliderImg.alt = "Скрин с сайта клиента";
        sliderImg.src = item.img1920w[i];
        sliderImg.srcset = `${item.img1023w[i]} 1023w, ${item.img1920w[i]} 1920w`;
        sliderImgBox.append(sliderImg);
        sliderImgs.append(sliderImgBox);
    }

    let divItem = document.createElement("div");
    divItem.classList.add(
        "cases__item",
        "fill-colors__neutral-100",
        "js-cases-item"
    );
    divItem.dataset.city = item.city;
    divItem.dataset.segment = item.segment;

    let textBox = document.createElement("div");
    textBox.classList.add("cases__text-box");
    let companyName = document.createElement("h2");
    companyName.classList.add("cases__compani-name", "text-h2");
    companyName.innerText = item.company;
    let companyLocation = document.createElement("div");
    companyLocation.classList.add("cases__location", "text-lg");
    companyLocation.innerText = item.city;
    textBox.append(companyName);
    textBox.append(companyLocation);
    divItem.append(textBox);

    let caseSlider = document.createElement("div");
    caseSlider.classList.add("cases__slider", "itc-slider");
    let caseSliderWrapper = document.createElement("div");
    caseSliderWrapper.classList.add("itc-slider-wrapper");
    caseSliderWrapper.append(sliderImgs);
    caseSlider.append(caseSliderWrapper);
    if (item.img1920w.length > 1) {
        caseSlider.classList.add("js-itc-slider-on");
        let caseSliderButtons = document.createElement("div");
        caseSliderButtons.classList.add("cases__buttons");
        let caseSliderButtonLeft = document.createElement("button");
        caseSliderButtonLeft.classList.add(
            "itc-slider-btn",
            "itc-slider-btn-prev",
            "button-arrow",
            "m-left",
            "m-sm",
            "m-fill",
            "m-red"
        );
        let caseSliderButtonRight = document.createElement("button");
        caseSliderButtonRight.classList.add(
            "itc-slider-btn",
            "itc-slider-btn-next",
            "button-arrow",
            "m-rigth",
            "m-sm",
            "m-fill",
            "m-red"
        );
        caseSliderButtons.append(caseSliderButtonLeft);
        caseSliderButtons.append(caseSliderButtonRight);
        caseSlider.append(caseSliderButtons);
    }
    divItem.append(caseSlider);

    let linkBox = document.createElement("div");
    linkBox.classList.add("cases__link-box");
    let link = document.createElement("a");
    link.classList.add(
        "cases__link",
        "button__sm_outline",
        "button-outline_red"
    );
    link.href = item.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerText = "Перейти на сайт";
    linkBox.append(link);
    divItem.append(linkBox);
    casesItems.push(divItem);
    return divItem;
}
function casesCreateItems() {
    let casesBuildingMaterial = document.querySelector(
        ".js-cases-building-material .m-sect__container"
    );
    let casesWindow = document.querySelector(
        ".js-cases-window .m-sect__container"
    );
    let casesBusiness = document.querySelector(
        ".js-cases-business .m-sect__container"
    );
    let casesMetal = document.querySelector(
        ".js-cases-metal .m-sect__container"
    );
    let casesSofa = document.querySelector(".js-cases-sofa .m-sect__container");
    let casesAuto = document.querySelector(".js-cases-auto .m-sect__container");
    let casesMedicine = document.querySelector(
        ".js-cases-medicine .m-sect__container"
    );
    let casesServices = document.querySelector(
        ".js-cases-services .m-sect__container"
    );

    cases.forEach((item) => {
        switch (item.segment) {
            case 0:
                casesBuildingMaterial.append(casesCreateItem(item));
                break;
            case 1:
                casesWindow.append(casesCreateItem(item));
                break;
            case 2:
                casesBusiness.append(casesCreateItem(item));
                break;
            case 3:
                casesMetal.append(casesCreateItem(item));
                break;
            case 4:
                casesSofa.append(casesCreateItem(item));
                break;
            case 5:
                casesAuto.append(casesCreateItem(item));
                break;
            case 6:
                casesMedicine.append(casesCreateItem(item));
                break;
            case 7:
                casesServices.append(casesCreateItem(item));
                break;
        }
    });
}
function casesClosesOpenIteps() {
    casesOpenItems.forEach((casesOpenItem) => {
        casesOpenItem.classList.add("display_none");
    });
    casesSegmentFilters.forEach((casesSegmentFilter) => {
        casesSegmentFilter.classList.add("display_none");
    });
}

function casesSort() {
    casesOpenItems = new Array();
    if (casesAllCity == casesCurrentCityFiler) {
        casesItems.forEach((item) => {
            item.classList.remove("display_none");
            casesOpenItems.push(item);
        });
        casesSegmentFilters.forEach((casesGroupFilter) => {
            casesGroupFilter.classList.remove("display_none");
        });
    } else {
        casesItems.forEach((item) => {
            if (casesCurrentCityFiler == item.dataset.city) {
                item.classList.remove("display_none");
                casesOpenItems.push(item);

                //
                casesSegmentFilters.forEach((element) => {
                    if (item.dataset.segment == element.dataset.segment) {
                        element.classList.remove("display_none");
                    }
                });
            }
        });
    }
}
function casesCheckOpenGroup() {
    if (
        document.querySelector(".js-active.js-cases-segment.display_none") != null
    ) {
        document.querySelector(".js-cases-segment:not(.display_none)").click();
    }
}
function casesSortCity(filter) {
    casesCurrentCityFiler = filter;
    casesClosesOpenIteps();
    casesSort();
    casesCheckOpenGroup();
}
