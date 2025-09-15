class filterElement {
  constructor(id, f, list, utmFilter) {
    this._id = id;
    this._f = f;
    this._list = list;
    this._utmFilter = utmFilter;
    this._createElements();
    this._addEvents();
    this._utmFilter != "undefined"
      ? this.applyFilter(this._utmFilter)
      : null;
  }
  _createElements() {
    this._createFilterBox();
    this._createFilterList();
  }
  _createFilterBox() {
    this._inputFilter = document.getElementById(this._id);
    this._filterBox = document.createElement("div");
    this._filterBox.classList.add("m-filter");

    this._inputFilter.before(this._filterBox);

    this._filterBox.innerHTML = this._inputFilter.outerHTML;
    this._inputFilter.outerHTML = null;
    this._inputFilter = document.getElementById(this._id);
    this._showAllFilter = this._inputFilter.getAttribute("showAll");

    let divArrow = document.createElement("div");
    divArrow.classList.add("m-filter__arrow");
    this._filterBox.append(divArrow);
  }
  _createFilterList() {
    let ol = document.createElement("ol");
    ol.classList.add("m-filter__list");
    this._listElements = new Array();
    this._listTextElements = new Array();
    this._createFilterLi(ol, this._showAllFilter);
    this._list.forEach((element) => {
      this._createFilterLi(ol, element);
    });
    ol.addEventListener("mousedown", () => {
      this._isClickOnList = true;
      this._filterBox.classList.add("active");
    });
    ol.addEventListener("mouseup", () => {
      this._filterBox.classList.remove("active");
    });
    this._filterBox.append(ol);

    this._inputFilter.placeholder = this._listElements[0].innerHTML;
    this._listElements[0].classList.add('active');
    this._lastActiveElement = this._listElements[0];
  }
  _createFilterLi(ol, value) {
    let li = document.createElement("li");
    li.innerHTML = value;
    li.addEventListener("click", () => {
      this.applyFilter(li.innerHTML);
    });
    this._listElements.push(li);
    this._listTextElements.push(value);
    ol.append(li);
  }
  _addEvents() {
    this._interactionWithInput();
    this._addSearchEvent();
  }

  _interactionWithInput() {
    this._inputFilter.addEventListener("focus", () => {
      this._filterBox.classList.add("active");
      this._isClickOnList = false;
    });
    this._inputFilter.addEventListener("blur", () => {
      this._isClickOnList ? null : this._filterBox.classList.remove("active");
    });
  }
  _addSearchEvent() {
    this._inputFilter.addEventListener("keyup", () => this._searchFilter());
  }
  _searchFilter() {
    let filter = this._inputFilter.value.toUpperCase();
    for (let i = 0; i < this._listElements.length; i++) {
      if (this._listElements[i].innerHTML.toUpperCase().indexOf(filter) > -1) {
        this._listElements[i].style.display = "";
      } else {
        this._listElements[i].style.display = "none";
      }
    }
  }

  applyFilter(activeElement) {
    this._inputFilter.value = null;
    this._inputFilter.placeholder = activeElement;
    this._f(activeElement);
    this._lastActiveElement?.classList.remove("active");

    this._lastActiveElement =
      this._listElements[this._listTextElements.indexOf(activeElement)];
    this._lastActiveElement?.classList.add("active");
  }
  cleareFilter() {
    this._inputFilter.value = "";
    this._lastActiveElement.classList.remove("active");
  }
  getFilterShowAll() {
    return this._showAllFilter;
  }
}