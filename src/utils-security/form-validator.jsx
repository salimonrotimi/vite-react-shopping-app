import { validateInput } from "./input-security";

// FORM VALIDATION FOR SIGNUP:
const validateFormRegister = (formInputField) => {
  const newErrors = {};

  if (!validateInput.username(formInputField.username)) {
    newErrors.username =
      "Invalid. Username is required and must be 3-40 characters long.";
  }

  if (!validateInput.email(formInputField.email)) {
    newErrors.email = "Invalid email format.";
  }

  if (!validateInput.password(formInputField.password) || !validateInput.confirm_password(formInputField.confirm_password)) {
    newErrors.password =
      "Invalid. Password and confirm-password must be at least 8 characters, and must contain an uppercase, lowercase, number and a special character.";
  }

  if (formInputField.password !== formInputField.confirm_password) {
    newErrors.matchPassword =
      "Match error! Password and confirm-password do not match.";
  }
  
  return newErrors;
};

// FORM VALIDATION FOR LOGIN:
const validateFormLogin = (formInputField) => {
  const newErrors = {};

  if (!validateInput.email(formInputField.email)) {
    newErrors.email = "Invalid email format.";
  }

  if (!validateInput.password(formInputField.password)) {
    newErrors.password =
      "Invalid. Password must be at least 8 characters and contains a number and a special character.";
  }

  return newErrors;
};

// FORM VALIDATION FOR CHANGE PASSWORD:
const validateFormPassword = (formInputField) => {
  const newErrors = {};

  if (!validateInput.email(formInputField.email)) {
    newErrors.email = "Invalid email format.";
  }

  if (!validateInput.password(formInputField.password) || !validateInput.confirm_password(formInputField.confirm_password)) {
    newErrors.password =
      "Invalid. Password and confirm-password must be at least 8 characters, must contain a number and a special character.";
  }

  return newErrors;
};

export { validateFormRegister, validateFormLogin, validateFormPassword };
