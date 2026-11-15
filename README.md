# CSS Border Corner Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-border-corner-animation-2/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 21.37-second video titled **CSS Border Corner Animation**.

## What the video shows

A dark navy showcase page with a glowing blue title and vertically stacked bordered cards. Each card has a live animation preview and a CSS code panel.

Five effects appear in the recording:

1. **Growing Corner Border** — cyan L-shaped corner lines grow outward on hover.
2. **Rotating Gradient Border** — a conic-gradient border rotates infinitely around a dark box.
3. **Pulsing Corner Lines** — orange corner brackets pulse in size and opacity.
4. **Diagonal Corner Accent** — green diagonal strokes animate at opposite corners.
5. **Neon Corner Glow** — pink-white glowing corner brackets pulse with drop shadows.

## CSS transcriptions from visible code panels

### 1. Growing Corner Border

```css
.box::before,
.box::after {
  content: "";
  position: absolute;
  width: 28px;
  height: 28px;
  border: 3px solid #38bdf8;
  transition: .45s ease;
}
.box::before {
  top: 14px;
  left: 14px;
  border-right: none;
  border-bottom: none;
}
.box::after {
  bottom: 14px;
  right: 14px;
  border-left: none;
  border-top: none;
}
.box:hover::before,
.box:hover::after {
  width: 188px;
  height: 108px;
}
```

### 2. Rotating Gradient Border

```css
.box::before {
  content: "";
  position: absolute;
  inset: -3px;
  background: conic-gradient(
    #22d3ee, #8b5cf6, #22d3ee
  );
  animation: spin 3s linear infinite;
}
.box::after {
  content: "";
  position: absolute;
  inset: 4px;
  background: #111827;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### 3. Pulsing Corner Lines

```css
.box::before,
.box::after {
  content: "";
  position: absolute;
  width: 36px;
  height: 36px;
  border: 3px solid #f59e0b;
  animation: pulse 1.8s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.35);
    opacity: .4;
  }
}
```

### 4. Diagonal Corner Accent

```css
.box::before,
.box::after {
  content: "";
  position: absolute;
  width: 70px;
  height: 3px;
  background: #22c55e;
  animation: diag 2s ease-in-out infinite;
}
.box::before {
  top: 20px;
  left: -18px;
  transform: rotate(45deg);
}
.box::after {
  bottom: 20px;
  right: -18px;
  transform: rotate(45deg);
}
```

### 5. Neon Corner Glow

```css
.box::before,
.box::after {
  content: "";
  position: absolute;
  width: 44px;
  height: 44px;
  border: 3px solid #ec4899;
  filter: drop-shadow(0 0 10px #ec4899)
          drop-shadow(0 0 18px #ec4899);
  animation: neon 1.6s linear infinite alternate;
}
```

## Features implemented

- All five corner-border animations.
- Hover-to-grow corner brackets.
- Infinite rotating conic-gradient border.
- Pulsing orange corner lines.
- Animated green diagonal accents.
- Neon glow with layered drop shadows.
- Code panels with one-click copy.
- Replay animations control.
- Responsive layout.
- Reduced-motion accessibility.
- No external libraries or build step.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
css-border-corner-animation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The five animation names, UI text and most displayed CSS declarations are readable in the recording and have been transcribed. Some animation details (notably the diagonal and neon keyframes) are partially below/above the visible crop; the completed versions here are functional reconstructions based on the preview, not the creator's full original source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
