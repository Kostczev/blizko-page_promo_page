// отправка, вынесена отдельно ради 2 видов отправки (пока они есть) - гугл и яндекс
async function sendData(url, data, isFormData = false) {
  const options = {
    method: 'POST',
    body: isFormData ? data : JSON.stringify(data)
  };
  if (!isFormData) {
    options.headers = { 'Content-Type': 'application/json' };
  }
  return fetch(url, options);
}
// временный словарь для отработки гугла при обновленном дата атрибуте
const keysTypeForm = {
  commercialApplicationsFromThePortal: 'staray-abrakadabra',
}
class formProcessing {
  constructor(f = {}) {
    //колво разрешенных отправок
    (this.submitAttemptNumberLimit = 2),
      //время на эти попытки
      (this.submitTimeMinuteLimit = 30),
      //форма
      (this.form = f),
      //обязательные поля (перепроверяем)
      (this.requiredFields = f.querySelectorAll(".js-required-field")),
      (this.fieldPhone = f.querySelector(".js-mask-phone")),
      //сносимые поля
      (this.clearFields = f.querySelectorAll(".js-form-input-clear")),
      //поле под якорь
      (this.fieldAnchor = f.querySelector(".js-form-input-position")),
      (this.fieldURL = f.querySelector(".js-form-url")),
      (this.fieldDevice = f.querySelector(".js-form-device")),
      (this.fieldTime = f.querySelector(".js-time")),
      (this.fieldGhost = f.querySelector(".js-form-ghost-input")),
      (this.button = f.querySelector(".button__submit")),
      (this.submitMessageBox = f.querySelector(".js-submit-message-box")),
      (this.isValidation = true),
      this.differenceTime,
      (this.buttonText = this.button.innerHTML),
      this.timeounInitialStarte,
      this.device,
      this._checkDevice(),
      this._setDevice(),
      this._setThisURL(),
      this._anchorsInitialization(),
      this._initInputValidation(),
      this._changeButtonType();
    this._initSubmit();
  }

  _changeButtonType() {
    this.button.type = "submit";
  }
  _initSubmit() {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      //удаляем все, что было связано с предыдущими ошибками
      this._initialState();
      clearTimeout(this.timeounInitialStarte);
      this._submitFormValidation();
      if (this.isValidation && this._botSpamTest()) {
        this._spamTest() ? this._formSubmission() : this._tryAgainLater();
      }
    });
  }
  _formSubmission() {
    this._setThisTime();
    this.button.setAttribute("disabled", "");
    this.button.innerHTML = "";
    this.button.classList.add("load");

    const formData = new FormData(this.form);
    const jsonData = this._setFormDataToJson(formData);

    let googleSubmitUrl;
    if (this.form.dataset.typeform) {
      jsonData.type = this.form.dataset.typeform;
      if (keysTypeForm[jsonData.type]) {
        googleSubmitUrl = `https://script.google.com/macros/s/${keysTypeForm[jsonData.type]}/exec`;
      }
    } else {
      googleSubmitUrl = this.form.dataset.submiturl;
      switch (googleSubmitUrl) {
        case 'https://script.google.com/macros/s/eshe-odna-abrakadabra/exec':
          jsonData.type = 'commercialApplicationsFromThePortal';
          break;
      }
    }

    Promise.all([
      googleSubmitUrl
        ? sendData(googleSubmitUrl, formData, true) // Старый endpoint (FormData)
        : Promise.resolve({ status: 'skipped' }),
      jsonData.type
        ? sendData("https://functions.yandexcloud.net/kluch-yandexa", jsonData) // Новый endpoint (JSON)
        : Promise.resolve({ status: 'skipped' }) // Заглушка для пропущенной отправки
    ])
      .then(([oldResponse, newResponse]) => {
        this._handleSuccess();
      })
      .catch(error => {
        console.error("Error!", error.message);
        // на сколько помню, с нормальным ерором все ломалось, по этому была сделана затычка с той же логикой что и при отправке
        this._handleSuccess();
      });
    //.catch((error) => this._erroneousSending(error));
  }

  // Обработчик успешной отправки
  _handleSuccess() {
    this.clearFields.forEach(element => element.value = "");
    this.button.classList.remove("load");
    this.button.innerHTML = this.button.dataset.textSubmit;
    let message = document.createElement("div");
    message.classList.add("form-box__submit-message", "text-sm", "js-message");
    message.innerHTML = this.form.dataset.message;
    this.button.removeAttribute("disabled");
    this._submitMessage(message);
    this._setTimeoutInitialState();
  }

  _setFormDataToJson(formData) {
    const object = {};
    formData.forEach((value, key) => {
      switch (key) {
        case 'Контекст':
          object['context'] = value
          break;
        case 'Имя':
          object['name'] = value
          break;
        case 'E-mail или Телефон ':
          object['phone'] = value
          break;
        case 'Заявка':
          object['anchor'] = value
          break;
        case 'Id компании':
          object['companyID'] = value
          break;
        case 'Удобное время для звонка':
          object['communication'] = value
          break;
        case 'URL':
          object['url'] = value
          break;
        case 'Ссылка':
          object['companyLink'] = value
          break;
        case 'Отзыв':
          object['review'] = value
          break;
      }
    });
    return object;
  }

  _successfulSending() {
    this.clearFields.forEach((element) => {
      element.value = "";
    });
    this.button.classList.remove("load");
    this.button.innerHTML = this.button.dataset.textSubmit;
    message.innerHTML = this.form.dataset.message;
    this.button.removeAttribute("disabled");
    this._submitMessage(message);
    this._setTimeoutInitialState();
  }
  _erroneousSending(error) {
    console.error("Error!", error.message);
    this._errorTryAgainLater();
    this.button.classList.remove("load");
    this.button.innerHTML = "Ошибка";
    this.button.removeAttribute("disabled");
    this._setTimeoutInitialState();
  }
  _errorTryAgainLater() {
    let message = document.createElement("div");
    message.classList.add(
      "form-box__submit-message",
      "text-sm",
      "text__brand-red",
      "js-message"
    );
    message.innerHTML = `Что-то пошло не так. Попробуйте еще раз.`;
    this._submitMessage(message);
  }
  _createErrorMessage(text) {
    let message = document.createElement("div");
    message.classList.add(
      "input-user-box_error-message",
      "text-sm",
      "text__brand-red",
      "js-message"
    );
    message.innerHTML = text;
    return message;
  }
  _botSpamTest() {
    if (this.fieldGhost.value === "") {
      return true;
    } else {
      return false;
    }
  }
  // проверка на частоту отправок пользователем форм
  _spamTest() {
    let submitTimeMilisecondLimit = 1000 * 60 * this.submitTimeMinuteLimit;
    //Время отправки в определенном лемите
    let submitStartTime = localStorage.getItem("submitStartTime");
    //Номер попытки (отправка в заданный период)
    let submitAttemptNumber = localStorage.getItem("submitAttemptNumber");

    let timeNowMs = new Date().getTime();
    this.differenceTime = timeNowMs - submitStartTime;

    if (
      submitStartTime == null ||
      this.differenceTime > submitTimeMilisecondLimit
    ) {
      localStorage.setItem("submitStartTime", timeNowMs);
      localStorage.setItem("submitAttemptNumber", 1);
      return true;
    } else if (submitAttemptNumber < this.submitAttemptNumberLimit) {
      localStorage.setItem("submitAttemptNumber", ++submitAttemptNumber);
      return true;
    } else {
      return false;
    }
  }
  // Занесение якоря с которого перешел пользователь в форму
  _anchorsInitialization() {
    if (this.fieldAnchor) {
      document
        .querySelectorAll(".js-form-position-anchor")
        .forEach((element) => {
          element.addEventListener("click", () => {
            let anchor = element.getAttribute("data-position-anchor");
            this.fieldAnchor.value = anchor + this.device;
          });
        });
    }
  }
  _tryAgainLater() {
    let message = document.createElement("div");
    message.classList.add(
      "form-box__submit-message",
      "text-sm",
      "text__brand-red",
      "js-message"
    );
    message.innerHTML = `Лимит отправок исчерпан, повторите попытку через ${this.submitTimeMinuteLimit - Math.floor(this.differenceTime / 1000 / 60)
      } мин.`;
    this._submitMessage(message);
  }
  _submitMessage(message) {
    if (this.submitMessageBox) {
      this.submitMessageBox.append(message);
    } else {
      this.button.after(message);
    }
  }
  _initInputValidation() {
    //Проходимся по всем обязательным полям
    //навешиваем обработку события фокусировки
    //проверяем есть ли на них ошибка
    //если есть убираем с поля и под ним
    this.clearFields.forEach((field) => {
      field.addEventListener("focusin", () => {
        this._removeErrorMessage(field);
      });
      field.addEventListener("input", () => {
        this._removeErrorMessage(field);
      });
    });

    //Проверяем, правильно ли (целиком) введен номер
    this.fieldPhone?.addEventListener("focusout", () => {
      this._phoneValidation();
    });
  }
  _phoneValidation() {
    this._removeErrorMessage(this.fieldPhone);
    let value = this.fieldPhone.value.length;
    if (value < 16 && value != 0) {
      this.fieldPhone.classList.add("form-box__input_error");
      this.fieldPhone.after(this._createErrorMessage("Некорректный номер"));
    }
  }
  _removeErrorMessage(field) {
    if (field.classList.contains("form-box__input_error")) {
      field.classList.remove("form-box__input_error");
      let errorMessage = field.nextSibling;
      errorMessage.classList.contains("js-message")
        ? errorMessage.remove()
        : null;
    }
  }
  _submitFormValidation() {
    this.isValidation = true;
    this.requiredFields.forEach((field) => {
      if (!field.value) {
        this.isValidation = false;
        field.classList.add("form-box__input_error");
        field.after(this._createErrorMessage("Заполните поле"));
      } else if (
        field.classList.contains("js-mask-phone") &&
        field.value.length < 16
      ) {
        this.isValidation = false;
        field.classList.add("form-box__input_error");
        field.after(this._createErrorMessage("Некорректный номер"));
      }
    });
    return this.isValidation;
  }
  _initialState() {
    this.button.innerHTML = this.buttonText;
    this.form.querySelectorAll(".js-message").forEach((element) => {
      element.remove();
    });
    this.form.querySelectorAll(".form-box__input_error").forEach((element) => {
      element.classList.remove("form-box__input_error");
    });
  }
  _setThisURL() {
    this.fieldURL != null ? (this.fieldURL.value = window.location.href) : null;
  }
  _setDevice() {
    this.fieldDevice != null ? (this.fieldDevice = this.device) : null;
  }
  _setThisTime() {
    let thisTime = new Date(new Date().getTime() + 5 * 3600 * 1000)
      .toUTCString()
      .replace(/ GMT$/, "");
    this.fieldTime.value = thisTime;
  }
  _checkDevice() {
    window.innerWidth < 700 ? (this.device = " Моб ") : (this.device = " ПК ");
  }
  _setTimeoutInitialState() {
    this.timeounInitialStarte = setTimeout(() => {
      this._initialState();
    }, 10000);
  }
}

document.querySelectorAll("form").forEach((docForm) => {
  if (docForm.hasAttribute("data-submitURL") || docForm.hasAttribute("data-typeForm")) {
    new formProcessing(docForm);
  }
});