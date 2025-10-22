const form = document.getElementById("form");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const submitBtn = document.getElementById("submitBtn");
const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Прев’ю фото
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview" />`;
    };
    reader.readAsDataURL(file);
  } else {
    preview.innerHTML = "";
  }
});

// Регулярки
const nameRegex = /^[A-ZА-ЯЁЇІЄҐ][a-zа-яёіїєґ]*$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = {
  length: /.{8,}/,
  uppercase: /[A-ZА-ЯЁЇІЄҐ]/,
  lowercase: /[a-zа-яёіїєґ]/,
  digit: /[0-9]/,
  special: /[!@#$%^&*]/,
};

// Валідація
function validateFirstName() {
  const value = firstName.value.trim();
  if (!value) {
    firstNameError.textContent = "Поле обов'язкове";
    firstName.classList.add("invalid");
    firstName.classList.remove("valid");
    return false;
  }
  if (!nameRegex.test(value)) {
    firstNameError.textContent = "Починається з великої літери, лише букви";
    firstName.classList.add("invalid");
    firstName.classList.remove("valid");
    return false;
  }
  firstNameError.textContent = "";
  firstName.classList.add("valid");
  firstName.classList.remove("invalid");
  return true;
}

function validateLastName() {
  const value = lastName.value.trim();
  if (!value) {
    lastNameError.textContent = "Поле обов'язкове";
    lastName.classList.add("invalid");
    lastName.classList.remove("valid");
    return false;
  }
  if (!nameRegex.test(value)) {
    lastNameError.textContent = "Починається з великої літери, лише букви";
    lastName.classList.add("invalid");
    lastName.classList.remove("valid");
    return false;
  }
  lastNameError.textContent = "";
  lastName.classList.add("valid");
  lastName.classList.remove("invalid");
  return true;
}

function validateEmail() {
  const value = email.value.trim();
  if (!value) {
    emailError.textContent = "Поле обов'язкове";
    email.classList.add("invalid");
    email.classList.remove("valid");
    return false;
  }
  if (!emailRegex.test(value)) {
    emailError.textContent = "Невірний формат e-mail";
    email.classList.add("invalid");
    email.classList.remove("valid");
    return false;
  }
  emailError.textContent = "";
  email.classList.add("valid");
  email.classList.remove("invalid");
  return true;
}

function validatePassword() {
  const value = password.value;
  let messages = [];
  if (!passwordRegex.length.test(value)) messages.push("мінімум 8 символів");
  if (!passwordRegex.uppercase.test(value)) messages.push("хоча б одна велика літера");
  if (!passwordRegex.lowercase.test(value)) messages.push("хоча б одна маленька літера");
  if (!passwordRegex.digit.test(value)) messages.push("хоча б одна цифра");
  if (!passwordRegex.special.test(value)) messages.push("хоча б один спецсимвол (!@#$%^&*)");

  if (messages.length) {
    passwordError.textContent = messages.join(", ");
    password.classList.add("invalid");
    password.classList.remove("valid");
    return false;
  } else {
    passwordError.textContent = "";
    password.classList.add("valid");
    password.classList.remove("invalid");
    return true;
  }
}

// Жива валідація
[firstName, lastName, email, password].forEach(input => {
  input.addEventListener("input", () => {
    validateFirstName();
    validateLastName();
    validateEmail();
    validatePassword();
    checkFormValidity();
  });
});

// Показ/приховання пароля
showPassword.addEventListener("change", () => {
  password.type = showPassword.checked ? "text" : "password";
});

// Перевірка чи всі поля валідні
function checkFormValidity() {
  submitBtn.disabled = !(validateFirstName() && validateLastName() && validateEmail() && validatePassword());
}

// Сабміт форми
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validateFirstName() && validateLastName() && validateEmail() && validatePassword()) {
    console.log({
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      password: password.value,
    });
    alert("Дані успішно надіслані!");
    form.reset();
    preview.innerHTML = "";
    [firstName, lastName, email, password].forEach(inp => inp.classList.remove("valid"));
    submitBtn.disabled = true;
  }
});
