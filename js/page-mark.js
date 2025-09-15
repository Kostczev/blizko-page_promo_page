var page = "&page_com=test";
var links = document.querySelectorAll(".js-page-mark");
links.forEach((link) => {
    if (window.innerWidth < 700) {
        link.href += "&device=mobile";
    }
    link.href += page;
    if (link.dataset.anchor != undefined) {
        link.href += link.dataset.anchor;
    }
});