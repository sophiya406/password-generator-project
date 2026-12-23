
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strength = document.getElementById("strength");
const strengthFill = document.getElementById("strengthFill");
const message = document.getElementById("message");

const characterSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}?"
};

// Update password length
lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

// Generate a secure random integer
function randomIndex(max) {
    const array = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    let value;

    do {
        crypto.getRandomValues(array);
        value = array[0];
    } while (value >= limit);

    return value % max;
}

// Generate password
function generatePassword() {

    let availableCharacters = "";
    let selectedSets = [];

    if (uppercase.checked) {
        availableCharacters += characterSets.uppercase;
        selectedSets.push(characterSets.uppercase);
    }

    if (lowercase.checked) {
        availableCharacters += characterSets.lowercase;
        selectedSets.push(characterSets.lowercase);
    }

    if (numbers.checked) {
        availableCharacters += characterSets.numbers;
        selectedSets.push(characterSets.numbers);
    }

    if (symbols.checked) {
        availableCharacters += characterSets.symbols;
        selectedSets.push(characterSets.symbols);
    }

    if (selectedSets.length === 0) {
        message.textContent = "Please select at least one option!";
        passwordInput.value = "";
        return;
    }

    const length = Number(lengthInput.value);

    if (length < selectedSets.length) {
        message.textContent =
            "Increase length to include all selected character types.";
        passwordInput.value = "";
        return;
    }

    let passwordCharacters = [];

    // Add at least one character from each selected set
    selectedSets.forEach(set => {
        passwordCharacters.push(set[randomIndex(set.length)]);
    });

    // Fill remaining password length
    while (passwordCharacters.length < length) {
        const index = randomIndex(availableCharacters.length);
        passwordCharacters.push(availableCharacters[index]);
    }

    // Securely shuffle the characters
    for (let i = passwordCharacters.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);

        [passwordCharacters[i], passwordCharacters[j]] =
            [passwordCharacters[j], passwordCharacters[i]];
    }

    const password = passwordCharacters.join("");

    passwordInput.value = password;
    message.textContent = "Password generated successfully!";

    checkStrength(password);
}

// Check password strength
function checkStrength(password) {

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        strength.textContent = "Weak";
        strengthFill.style.width = "33%";
        strengthFill.style.background = "#e74c3c";
    }
    else if (score <= 4) {
        strength.textContent = "Medium";
        strengthFill.style.width = "66%";
        strengthFill.style.background = "#f39c12";
    }
    else {
        strength.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "#27ae60";
    }
}

// Copy password
copyBtn.addEventListener("click", async () => {

    if (!passwordInput.value) {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        message.textContent = "Password copied successfully!";
    } catch (error) {
        message.textContent = "Unable to copy. Please copy manually.";
    }
});

// Generate button
generateBtn.addEventListener("click", generatePassword);
