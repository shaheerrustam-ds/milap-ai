# 🤝 Milap AI — Bringing Families Together

**AI-powered missing persons reunification platform for Pakistan**

A complete client-side React prototype using face detection, age progression simulation, cosine similarity matching, and a WhatsApp bot mock. Zero backend required.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Download face-api.js models for real face detection
node scripts/download-models.js

# 3. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
milap-ai/
├── public/
│   ├── models/          ← face-api.js model weights (download separately)
│   ├── ages/            ← Age-progression placeholder SVGs
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── StepIndicator.jsx
│   │   ├── Toast.jsx
│   │   ├── UploadStep.jsx        ← Drag & drop upload with validation
│   │   ├── FaceDetectionStep.jsx ← Face analysis + scan animation
│   │   ├── AgeProgressionStep.jsx← AI age simulation with crossfade slider
│   │   ├── SearchStep.jsx        ← Cosine similarity search
│   │   ├── MatchDetail.jsx       ← Match details + confetti verification
│   │   └── WhatsAppModal.jsx     ← Scripted Urdu bot demo
│   ├── data/
│   │   ├── foundPersons.js  ← 40 hardcoded records with 128-d descriptors
│   │   └── ageData.js
│   ├── utils/
│   │   ├── faceUtils.js     ← face-api.js integration + demo fallback
│   │   └── similarity.js    ← Cosine similarity functions
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── scripts/
│   └── download-models.js   ← Downloads face-api.js model weights
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🧠 Face Detection Modes

### With Models (Real Detection)
Run `node scripts/download-models.js` to download ~6MB of model weights into `/public/models`. The app then uses TensorFlow.js + TinyFaceDetector for real detection.

### Without Models (Demo Mode)
The app automatically falls back to **demo mode**: deterministic simulated bounding boxes and 128-d descriptors. All features (scan animation, Face ID, search, confetti) work identically.

---

## 🎯 User Flow

| Step | Feature |
|------|---------|
| 1 | **Upload Photo** — Drag & drop, file validation, preview |
| 2 | **Face Analysis** — Scan line animation, landmark mapping, Face ID generation |
| 3 | **Age Progression** — CSS-filter simulation with crossfade slider |
| 4 | **Search Matches** — Cosine similarity against 40 found persons |
| 5 | **Verify Reunion** — Confetti explosion + status update |
| + | **WhatsApp Bot** — Scripted Urdu chatbot demo |

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#1E3A8A` (Deep Navy) |
| Accent | `#F59E0B` (Gold) |
| Background | `#F8FAFF` (Off-white) |
| Heading font | Poppins |
| Body font | Inter |
| Urdu font | Noto Nastaliq Urdu |

---

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | UI framework |
| `vite` | Build tool |
| `tailwindcss` | Styling |
| `framer-motion` | Animations |
| `face-api.js` | Face detection (with TF.js) |
| `react-confetti` | Reunion celebration |

---

## 📝 Notes

- **Privacy**: All processing is 100% client-side. No images or data leave the browser.
- **Offline**: Works fully offline after initial load (models are cached locally).
- **Age progression**: Uses CSS filter simulation (contrast/brightness/sepia). In production, this would be replaced by a GAN-based model.
- **Face database**: All 40 found persons and their descriptors are hardcoded for demo purposes.

---

© 2026 Milap AI — Built with ❤️ for Pakistan

## ?? Live Demo
[https://milap-ai.vercel.app](https://milap-ai.vercel.app)
