// Share form checks between the app and its tests.
const EMAIL_PATTERN = /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@mail\.edu\.in$/;
const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]{2,39}$/;
const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

export function validateLogin(values) {
  const errors = {};
  const email = values.email.trim().toLowerCase();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Use a valid college email like name@mail.edu.in.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export function validateSignup(values) {
  const errors = validateLogin(values);
  const name = values.name.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Use 3-40 letters only (spaces, . ' - allowed).";
  }

  if (values.password && !errors.password && !PASSWORD_PATTERN.test(values.password)) {
    errors.password = "Password needs at least one letter and one number.";
  }

  if (values.confirm !== values.password) {
    errors.confirm = "Passwords do not match.";
  }

  return errors;
}

export function validatePost(values) {
  const text = values.text.trim();

  if (!text) return { text: "Description is required." };
  if (text.length < 10) {
    return { text: "Description must be at least 10 characters." };
  }

  return {};
}

