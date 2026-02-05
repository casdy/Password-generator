# Cyber-Terminal Password Generator

> *INITIALIZING SECURE KERNEL...*
> *ACCESS GRANTED.*

A secure, client-side password generator styled as a retro-futuristic "Cyber-Terminal". This project combines robust password generation logic with a high-end hacker aesthetic, featuring CRT scanlines, boot sequences, and matrix-style text effects.

## 🖥️ Visual Features
- **CRT Simulation**: Scanlines, screen flicker, and a slight vignette to mimic old monitors.
- **Terminal Aesthetics**: Deep black background, "Matrix Green" typography, and neon text glow.
- **Procedural Animations**:
  - **Boot Sequence**: detailed system initialization log on load.
  - **Hacking Effect**: visual character scrambling mechanism when generating passwords.
  - **Blinking Cursor**: authentic command-line interaction indicators.

## �️ Security Architecture
- **Cryptographically Secure**: Replaces standard `Math.random()` with `window.crypto.getRandomValues()` for true entropy.
- **Diceware Implementation**: Uses a local JSON wordlist (`words.json`) to generate secure passphrases offline.
- **Zero-Trust**: No external API calls are made for generation. Everything runs locally in your browser.

## �🚀 How to Run
This is a static web application with no server dependencies.

1.  **Download/Clone** this repository.
2.  **Navigate** to the folder.
3.  **Double-click** `index.html` to launch the terminal in your default browser.
    *   *Note:* Some browsers block `fetch('words.json')` when opening HTML files directly from disk due to CORS rules.
    *   **Recommended:** Run a simple local server (e.g., `python -m http.server`) or use extensions like "Live Server" in VS Code to ensure the database loads correctly.

## 🛠️ Configuration
Once the terminal is online, you can configure:
- **Length**: 4 to 64 characters.
- **Type**:
  - `ALPHANUMERIC_MIX` (Default)
  - `ALPHA_ONLY`
  - `NUMERIC_PIN`
  - `PIN_CODE`
  - `PASSPHRASE_WORDS`
- **Special Characters**: Toggle using the `[ ]` / `[X]` switch.

## 📂 Project Structure
- `index.html` - The terminal interface structure.
- `style.css` - All visual effects (CRT, glow, layout).
- `script.js` - Logic for generation, animations, and clipboard handling.
- `words.js` - Dictionary for passphrase generation.

## 📝 License
Proprietary Terminal Software. Use at your own risk.
