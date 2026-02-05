# Cyber-Terminal Password Generator

> _INITIALIZING SECURE KERNEL..._
> _ACCESS GRANTED._

A secure, client-side password generator styled as a retro-futuristic "Cyber-Terminal". This project combines robust password generation logic with a high-end hacker aesthetic, featuring CRT scanlines, boot sequences, and matrix-style text effects.

## 🖥️ Visual Features

- **CRT Simulation**: Scanlines, screen flicker, and a slight vignette to mimic old monitors.
- **Terminal Aesthetics**: Deep black background, "Matrix Green" typography, and neon text glow.
- **Procedural Animations**:
  - **Boot Sequence**: detailed system initialization log on load.
  - **Hacking Effect**: visual character scrambling mechanism when generating passwords.
  - **Blinking Cursor**: authentic command-line interaction indicators.

## 🛡️ Security Architecture

- **Cryptographically Secure**: Replaces standard `Math.random()` with `window.crypto.getRandomValues()` for true entropy.
- **Enhanced Diceware**: Uses a massive local dictionary (`words.js`) with **1,800+ words** including abstract concepts and sci-fi terminology.
- **Special Character Injection**: When "Include Special Characters" is enabled in Passphrase mode, random symbols are injected _between_ words for higher entropy.
- **Zero-Trust & Privacy**: No external API calls. Everything runs locally in your browser.

## 🚀 How to Run

This is a static web application optimized for easy access.

1.  **Download/Clone** this repository.
2.  **Double-click** `index.html` to launch.
    - _Update:_ We have resolved previous CORS issues by embedding the dictionary directly. You **do not** need a local server; it runs perfectly from your hard drive (`file://` protocol).

## 🛠️ Configuration

Once the terminal is online, you can configure:

- **Length**: 4 to 64 characters.
- **Type**:
  - `ALPHANUMERIC_MIX` (Default)
  - `ALPHA_ONLY`
  - `NUMERIC_PIN`
  - `PIN_CODE`
  - `PASSPHRASE_WORDS` (Diceware Mode - Now with "Cyber" words)
- **Special Characters**: Toggle using the `[ ]` / `[X]` switch.
  - In `PASSPHRASE` mode, this injects random symbols between words.

## 📂 Project Structure

- `index.html` - The terminal interface structure.
- `style.css` - All visual effects (CRT, glow, layout).
- `script.js` - Logic for generation, animations, and clipboard handling.
- `words.js` - Expanded dictionary (1,800+ entries) for passphrase generation.

## 📝 License

Proprietary Terminal Software. Use at your own risk.
