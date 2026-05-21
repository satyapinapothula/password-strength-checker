function checkStrength() {

    let password = document.getElementById("password").value;

    let result = document.getElementById("result");

    let strengthBar = document.getElementById("strength-bar");

    let strength = 0;

    // Conditions
    let hasUpper = /[A-Z]/.test(password);

    let hasLower = /[a-z]/.test(password);

    let hasNumber = /[0-9]/.test(password);

    let hasSpecial = /[!@#$%^&*]/.test(password);

    let hasLength = password.length >= 8;

    // Update Checklist
    document.getElementById("uppercase").innerHTML =
        hasUpper ? "✔ Uppercase letter" : "❌ Uppercase letter";

    document.getElementById("lowercase").innerHTML =
        hasLower ? "✔ Lowercase letter" : "❌ Lowercase letter";

    document.getElementById("number").innerHTML =
        hasNumber ? "✔ Number" : "❌ Number";

    document.getElementById("special").innerHTML =
        hasSpecial ? "✔ Special character" : "❌ Special character";

    document.getElementById("length").innerHTML =
        hasLength ? "✔ Minimum 8 characters" : "❌ Minimum 8 characters";

    // Calculate Strength
    if (hasUpper) strength++;

    if (hasLower) strength++;

    if (hasNumber) strength++;

    if (hasSpecial) strength++;

    if (hasLength) strength++;

    // Result
    if (strength <= 2) {

        result.innerHTML = "Weak 🔴";

        strengthBar.style.width = "33%";

        strengthBar.style.background = "red";
    }

    else if (strength <= 4) {

        result.innerHTML = "Medium 🟡";

        strengthBar.style.width = "66%";

        strengthBar.style.background = "orange";
    }

    else {

        result.innerHTML = "Strong 🟢";

        strengthBar.style.width = "100%";

        strengthBar.style.background = "lime";
    }
}

/* Show / Hide Password */
function togglePassword() {

    let passwordField = document.getElementById("password");

    if (passwordField.type === "password") {

        passwordField.type = "text";
    }

    else {

        passwordField.type = "password";
    }
}

/* Password Generator */
function generatePassword() {

    let chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < 12; i++) {

        let randomIndex = Math.floor(Math.random() * chars.length);

        password += chars[randomIndex];
    }

    document.getElementById("password").value = password;

    checkStrength();
}

/* Dark / Light Mode */
function toggleTheme() {

    document.body.classList.toggle("light-mode");
}