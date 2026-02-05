// DOM Elements
const bootSequence = document.getElementById('boot-sequence');
const mainInterface = document.getElementById('main-interface');
const lengthInput = document.getElementById('length');
const typeSelect = document.getElementById('password-type');
const specialCheck = document.getElementById('include-special-characters');
const specialToggle = document.getElementById('special-char-toggle');
const passwordDisplay = document.getElementById('password');
const copyFeedback = document.getElementById('copy-feedback');

// Boot Sequence Lines
const bootLines = [
    "INITIALIZING_SECURE_KERNEL...",
    "LOADING_MODULES: [CRYPT] [MATH] [UI]",
    "ESTABLISHING_SECURE_CONNECTION...",
    "VERIFYING_INTEGRITY...",
    "ACCESS_GRANTED.",
    "WELCOME_USER. SYSTEM_READY."
];

// Sound Effect Helper (Optional - browser requires interaction usually, keeping visual only for now)

// Boot Animation
async function runBootSequence() {
    for (let line of bootLines) {
        const lineEl = document.createElement('span');
        lineEl.classList.add('boot-line');
        bootSequence.appendChild(lineEl);

        // Typewriter effect for each line
        await typeWriter(lineEl, line, 20);
        await delay(150 + Math.random() * 200);
    }

    await delay(500);
    bootSequence.style.display = 'none';
    mainInterface.classList.remove('hidden');

    // Auto-generate on load (optional, but looks cool)
    // generatePassword(); 
}

function typeWriter(element, text, speed) {
    return new Promise(resolve => {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        type();
    });
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// UI Controls
function adjustLength(change) {
    let val = parseInt(lengthInput.value);
    val += change;
    if (val < 4) val = 4;
    if (val > 64) val = 64;
    lengthInput.value = val;
}

function toggleSpecialValues() {
    specialCheck.checked = !specialCheck.checked;
    updateCheckboxVisual();
}

function updateCheckboxVisual() {
    if (specialCheck.checked) {
        specialToggle.textContent = "[X]";
        specialToggle.style.color = "var(--term-green)";
    } else {
        specialToggle.textContent = "[ ]";
        specialToggle.style.color = "var(--term-dim)";
    }
}

// Password Generation with Scramble Effect
async function generatePassword() {
    const length = parseInt(lengthInput.value);
    const type = typeSelect.value;
    const useSpecial = specialCheck.checked;

    // 1. Generate Real Password
    let realPassword = "";
    if (type === "passphrase") {
        try {
            const wordsModule = await import('./words.js');
            const words = wordsModule.default;
            let passphrase = [];
            const count = Math.min(length, 12);
            for (let i = 0; i < count; i++) passphrase.push(words[Math.floor(Math.random() * words.length)]);
            realPassword = passphrase.join("-").toUpperCase();
        } catch (e) { realPassword = "ERROR_LOADING_DICT"; }
    } else {
        const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // Terminal style often implies Caps
        const nums = "0123456789";
        const special = "!@#$%^&*()_+-=[]{}|;':\"<>,.?/\\";
        let chars = "";

        if (type === "alphanumeric") chars = alpha + alpha.toLowerCase() + nums;
        else if (type === "alphabetic") chars = alpha + alpha.toLowerCase();
        else if (type === "numeric" || type === "pin") chars = nums;
        else chars = alpha + nums; // Default

        if (useSpecial) chars += special;

        for (let i = 0; i < length; i++) {
            realPassword += chars.charAt(Math.floor(Math.random() * chars.length));
        }
    }

    // 2. Scramble Effect
    const duration = 600; // ms
    const steps = 15;
    const intervalTime = duration / steps;
    const randomChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

    let step = 0;

    const scrambleInterval = setInterval(() => {
        let displayStr = "";
        // Generate random string of same length
        for (let i = 0; i < realPassword.length; i++) {
            // As we get closer to end, lock in more characters
            if (i < (step / steps) * realPassword.length) {
                displayStr += realPassword[i];
            } else {
                displayStr += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
            }
        }
        passwordDisplay.textContent = displayStr;
        step++;

        if (step > steps) {
            clearInterval(scrambleInterval);
            passwordDisplay.textContent = realPassword;
            passwordDisplay.style.color = "#fff"; // Flash white on completion
            setTimeout(() => passwordDisplay.style.color = "", 200);
        }
    }, intervalTime);
}

// Copy Function
function copyPassword() {
    const text = passwordDisplay.textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
        copyFeedback.textContent = ">> SUCCESS: COPIED_TO_CLIPBOARD";
        copyFeedback.classList.add("visible");
        setTimeout(() => copyFeedback.classList.remove("visible"), 2000);
    }).catch(() => {
        // Fallback
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        copyFeedback.textContent = ">> SUCCESS: COPIED";
        copyFeedback.classList.add("visible");
        setTimeout(() => copyFeedback.classList.remove("visible"), 2000);
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    runBootSequence();
});