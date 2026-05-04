# Google Meet Mute Shortcut

Control Google Meet mute/unmute globally with a custom hotkey. Works across multiple meetings simultaneously.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/libibdbacjghlaggmdcgajpbdnbmnmgp?label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/google-meet-mute-shortcut/libibdbacjghlaggmdcgajpbdnbmnmgp)

**Version:** 1.0.1 | **Author:** Thibaut Le Faucheur

---

## Features

- **Global hotkey** — toggle mute even when the Meet tab is hidden or minimized
- **Multi-meeting support** — controls all active Google Meet tabs simultaneously
- **Customizable shortcut** — set any key combination you want
- **Lightweight** — ~8 KB, no external dependencies, no tracking

## Installation

### Chrome Web Store (recommended)

Install directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/google-meet-mute-shortcut/libibdbacjghlaggmdcgajpbdnbmnmgp).

### From source

1. Clone this repository
2. Open `chrome://extensions/` in Chrome/Brave/Edge
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select this folder

## Usage

| Platform | Default shortcut |
|----------|-----------------|
| Windows / Linux | `Ctrl + Shift + M` |
| Mac | `Cmd + Shift + M` |

### Changing the shortcut

1. Right-click the extension icon → **Options**
2. Click **Configure Hotkeys**
3. Find "Google Meet Mute Shortcut" and set your preferred combination

## How it works

1. Press the hotkey from anywhere (no need to switch to the Meet tab)
2. The background service worker finds all open `meet.google.com` tabs
3. It sends a message to each tab's content script
4. The content script clicks the mute button using multiple selector strategies for reliability
5. Tabs without an active meeting are silently skipped

## Permissions

| Permission | Why |
|------------|-----|
| `tabs` | Query and message Meet tabs |
| `https://meet.google.com/*` | Inject the content script into Meet pages |

No data is collected. No network requests are made outside of Google Meet.

## Browser compatibility

- Chrome (Manifest V3)
- Brave
- Edge (Chromium-based)

## License

MIT — see [LICENSE](LICENSE).
