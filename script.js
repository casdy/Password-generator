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
    "ACCESS_GRANTED...",
    "WELCOME_USER. SYSTEM_READY."
];

// Boot Animation
async function runBootSequence() {
    for (let line of bootLines) {
        const lineEl = document.createElement('span');
        lineEl.classList.add('boot-line');
        bootSequence.appendChild(lineEl);
        
        await typeWriter(lineEl, line, 15); 
        await delay(100 + Math.random() * 200); 
    }

    await delay(300);
    bootSequence.style.display = 'none';
    mainInterface.classList.remove('hidden');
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

// --- SECURE CRYPTO LOGIC ---

function getSecureRandomInt(max) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
}

// Password Generation
async function generatePassword() {
    const length = parseInt(lengthInput.value);
    const type = typeSelect.value;
    const useSpecial = specialCheck.checked;
    
    let realPassword = "";

    try {
        if (type === "passphrase") {
            // Check for the global WORD_LIST variable loaded from words.js
            if (typeof window.WORD_LIST === 'undefined' || !Array.isArray(window.WORD_LIST)) {
                throw new Error("DATABASE_NOT_FOUND");
            }
            
            const wordList = window.WORD_LIST;
            let passphrase = [];
            // Cap words at 12 max for sanity
            const wordCount = Math.min(length, 12); 
            
            for (let i = 0; i < wordCount; i++) {
                const idx = getSecureRandomInt(wordList.length);
                passphrase.push(wordList[idx]);
            }
            
            // Add a secure random number for entropy
            const secureNum = getSecureRandomInt(999);
            passphrase.push(secureNum);
            
            // If special chars are requested, use them as separators or append them
            // To satisfy "include special chars when included", we will use random special separators
            // instead of just hyphens for higher entropy and aesthetic.
            
            const specialChars = "!@#$%^&*()_+-=[]{}|;':\"<>,.?/\\";
            
            if (useSpecial) {
                // Interleave words with random special characters
                realPassword = "";
                for(let i=0; i<passphrase.length; i++) {
                    realPassword += passphrase[i];
                    if(i < passphrase.length - 1) {
                        const sepIdx = getSecureRandomInt(specialChars.length);
                        realPassword += specialChars.charAt(sepIdx);
                    }
                }
            } else {
                realPassword = passphrase.join("-"); 
            } 
            
        } else {
            const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const nums = "0123456789";
            const special = "!@#$%^&*()_+-=[]{}|;':\"<>,.?/\\";
            let chars = "";
            
            if (type === "alphanumeric") chars = alpha + alpha.toLowerCase() + nums;
            else if (type === "alphabetic") chars = alpha + alpha.toLowerCase();
            else if (type === "numeric" || type === "pin") chars = nums;
            else chars = alpha + nums;

            if (useSpecial) chars += special;

            // Generate characters
            for (let i = 0; i < length; i++) {
                const idx = getSecureRandomInt(chars.length);
                realPassword += chars.charAt(idx);
            }
        }
    } catch (e) {
        console.error(e);
        realPassword = "ERROR_DATABASE_OFFLINE";
        // Attempt to show what went wrong
        if(e.message) console.log(e.message);
    }

    // Hash/Scramble Animation
    const duration = 600;
    const steps = 15;
    const intervalTime = duration / steps;
    const randomChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    
    let step = 0;
    
    // Clear any existing interval to prevent overlap
    if (window.scrambleInterval) clearInterval(window.scrambleInterval);

    window.scrambleInterval = setInterval(() => {
        let displayStr = "";
        
        // Safety check for empty password
        if(realPassword.startsWith("ERROR")) {
             passwordDisplay.textContent = realPassword;
             passwordDisplay.style.color = "var(--term-amber)";
             clearInterval(window.scrambleInterval);
             return;
        }

        for(let i=0; i<realPassword.length; i++) {
            if (i < (step / steps) * realPassword.length) {
                displayStr += realPassword[i];
            } else {
                displayStr += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
            }
        }
        passwordDisplay.textContent = displayStr;
        step++;

        if (step > steps) {
            clearInterval(window.scrambleInterval);
            passwordDisplay.textContent = realPassword;
            passwordDisplay.style.color = "#fff"; 
            setTimeout(() => passwordDisplay.style.color = "", 200);
        }
    }, intervalTime);
}

// Copy Function
function copyPassword() {
    const text = passwordDisplay.textContent;
    if (!text || text.includes("ERROR")) return;
    
    navigator.clipboard.writeText(text).then(() => {
        copyFeedback.textContent = ">> SUCCESS: COPIED";
        copyFeedback.classList.add("visible");
        setTimeout(() => copyFeedback.classList.remove("visible"), 2000);
    }).catch(() => {
        // Fallback for older browsers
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