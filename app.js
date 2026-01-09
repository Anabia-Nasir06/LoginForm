function validateForm(event) {
  event.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  // Email validation
  if (email === "") {
    alert("Email must not be empty");
    return;
  }

  // Password rules
  let hasLetter = /[a-zA-Z]/.test(password);
  let hasSymbol = /[^a-zA-Z0-9]/.test(password);

  if (password.length < 8 || !hasLetter || !hasSymbol) {
    alert("Password must be at least 8 characters long and contain at least 1 letter and 1 symbol");
    return;
  }

  alert("Login successful!");
}