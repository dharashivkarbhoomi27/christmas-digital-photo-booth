# Christmas Magic – Digital Photo Booth

A festive, browser-based **Christmas Digital Photo Booth** built with HTML5, CSS3, Vanilla JavaScript, the Web Camera API (`getUserMedia`), HTML5 Canvas, and `localStorage`.

## Features

- **Welcome Home**: Festive hero stage with animated snowfall, twinkling Christmas lights, signature template previews, and quick-launch modes.
- **Camera Studio**:
  - Live webcam preview via `navigator.mediaDevices.getUserMedia`
  - Multi-camera switching (`enumerateDevices`) and selfie mirror toggle
  - 3-second countdown with shutter flash & audio chime
  - Graceful camera permission instructions, error handling, and image upload fallback
- **Photo Strip Generator**:
  - Capture **3 or 4** sequential booth photos with automatic countdowns or per-slot retakes
  - Generates a vertical high-resolution photo strip with customizable greeting text (e.g. `"Merry Christmas 2026"`)
- **Interactive Canvas Photo Editor**:
  - **5 Signature Templates**: Classic Christmas Red, Winter Wonderland, Santa's Workshop, Golden Christmas, Minimal Snowfall
  - **6 Decorative Frame Overlays**: No Frame, Holly & Gold, Pine Garland, Frost Crystal, Candy Cane, Starlight Gold
  - **12 Vector Stickers + Custom Text**: Santa hats, reindeer antlers, Rudolph nose, snowflakes, Christmas tree, jingle bells, candy cane, gift box, holly berries, Merry Christmas banner, and custom greeting text
  - **Direct Manipulation**: Drag, resize, and rotate stickers directly on the canvas (mouse & touch) or via the prop inspector; Undo & Reset Edits supported
  - **6 Real Canvas Filters**: Original, Warm Christmas, Vintage, Snow Effect, Black & White, Festive Glow (baked directly into exported PNGs)
- **Export, Share & Local Gallery**:
  - Export crisp PNG files without editor handles
  - Share via Web Share API where supported
  - Save, preview in lightbox, download, and delete creations in `localStorage`
  - Royalty-free synthesized holiday music box track with mute/unmute toggle

## Project Structure

```text
ChristmasPhotoBooth/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── frames/
    ├── stickers/
    ├── backgrounds/
    └── music/
```

## Running Locally

Because browsers require `http://localhost` or `https://` for live `getUserMedia` webcam permissions and clean asset loading, serve the folder using any local static server:

### Option 1: Python (built-in)
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in Chrome, Edge, Firefox, or Safari.

### Option 2: Node.js (`npx serve`)
```bash
npx serve -l 8080
```
Then open `http://localhost:8080`.

### Option 3: VS Code Live Server
Open the folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.
