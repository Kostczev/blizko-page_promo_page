let phoneMasks = document.querySelectorAll(".js-mask-phone");
phoneMasks.forEach((elem) => {
    let pm = IMask(elem, {
        mask: [
            {
                mask: "{ 8}-000-000-00-00",
                startsWith: "8",
            },
            {
                mask: "+{7}(000)000-00-00",
                startsWith: '',
            },
        ],
        dispatch: (appended, dynamicMasked) => {
            const number = (dynamicMasked.value + appended).replace(/\D/g, '');
            return dynamicMasked.compiledMasks.find(m => number.indexOf(m.startsWith) === 0);
        }
    });
});