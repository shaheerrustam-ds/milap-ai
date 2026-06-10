let faceApiLoaded = false;
let faceapi = null;

export async function loadFaceApi() {
  if (faceApiLoaded) return true;
  try {
    faceapi = await import('face-api.js');
    const MODEL_URL = '/models';
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
    ]);
    faceApiLoaded = true;
    console.log('[Milap AI] face-api.js models loaded successfully');
    return true;
  } catch (err) {
    console.warn('[Milap AI] face-api.js models not available, using demo mode:', err.message);
    faceApiLoaded = false;
    return false;
  }
}

export async function detectFace(imageElement) {
  if (faceApiLoaded && faceapi) {
    try {
      const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 416, scoreThreshold: 0.5 });
      const detection = await faceapi
        .detectSingleFace(imageElement, options)
        .withFaceLandmarks()
        .withFaceDescriptor();
      if (!detection) return null;
      return {
        box: detection.detection.box,
        landmarks: detection.landmarks.positions,
        descriptor: detection.descriptor,
      };
    } catch (err) {
      console.warn('[Milap AI] Real face detection failed, using demo mode:', err);
    }
  }
  return simulateFaceDetection(imageElement);
}

function simulateFaceDetection(imageElement) {
  const w = imageElement.naturalWidth || imageElement.width || 300;
  const h = imageElement.naturalHeight || imageElement.height || 300;
  const boxW = w * 0.45;
  const boxH = h * 0.55;
  const boxX = (w - boxW) / 2;
  const boxY = h * 0.08;
  const landmarks = generateSimulatedLandmarks(boxX, boxY, boxW, boxH);
  const seed = Math.floor(w * 31 + h * 17 + 42);
  const descriptor = generateSeededDescriptor(seed);
  return { box: { x: boxX, y: boxY, width: boxW, height: boxH }, landmarks, descriptor, isSimulated: true };
}

function generateSimulatedLandmarks(bx, by, bw, bh) {
  const pts = [];
  for (let i = 0; i < 17; i++) {
    pts.push({ x: bx + (bw * i) / 16, y: by + bh * (0.85 + 0.08 * Math.sin((i / 16) * Math.PI)) });
  }
  for (let i = 0; i < 5; i++) pts.push({ x: bx + bw * (0.15 + i * 0.07), y: by + bh * 0.28 });
  for (let i = 0; i < 5; i++) pts.push({ x: bx + bw * (0.55 + i * 0.07), y: by + bh * 0.28 });
  for (let i = 0; i < 4; i++) pts.push({ x: bx + bw * 0.5, y: by + bh * (0.35 + i * 0.07) });
  for (let i = 0; i < 5; i++) pts.push({ x: bx + bw * (0.36 + i * 0.07), y: by + bh * 0.6 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push({ x: bx + bw * 0.3 + Math.cos(a) * bw * 0.08, y: by + bh * 0.38 + Math.sin(a) * bh * 0.05 });
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push({ x: bx + bw * 0.7 + Math.cos(a) * bw * 0.08, y: by + bh * 0.38 + Math.sin(a) * bh * 0.05 });
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    pts.push({ x: bx + bw * 0.5 + Math.cos(a) * bw * 0.15, y: by + bh * 0.72 + Math.sin(a) * bh * 0.07 });
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    pts.push({ x: bx + bw * 0.5 + Math.cos(a) * bw * 0.1, y: by + bh * 0.72 + Math.sin(a) * bh * 0.05 });
  }
  while (pts.length < 68) pts.push({ x: bx + bw * 0.5, y: by + bh * 0.5 });
  return pts.slice(0, 68);
}

function generateSeededDescriptor(seed) {
  let s = seed;
  const rand = () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const d = new Float32Array(128);
  let norm = 0;
  for (let i = 0; i < 128; i++) {
    d[i] = rand() * 2 - 1;
    norm += d[i] * d[i];
  }
  norm = Math.sqrt(norm);
  for (let i = 0; i < 128; i++) d[i] /= norm;
  return d;
}

export function drawFaceDetection(canvas, imageElement, detection, progress = 1) {
  if (!canvas || !imageElement || !detection) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const displayW = imageElement.clientWidth || imageElement.width || 300;
  const displayH = imageElement.clientHeight || imageElement.height || 300;
  const naturalW = imageElement.naturalWidth || imageElement.width || displayW;
  const naturalH = imageElement.naturalHeight || imageElement.height || displayH;

  canvas.width = displayW * dpr;
  canvas.height = displayH * dpr;
  canvas.style.width = displayW + 'px';
  canvas.style.height = displayH + 'px';
  ctx.scale(dpr, dpr);

  const scaleX = displayW / naturalW;
  const scaleY = displayH / naturalH;
  ctx.clearRect(0, 0, displayW, displayH);

  const { box, landmarks } = detection;
  if (!box) return;

  const bx = box.x * scaleX;
  const by = box.y * scaleY;
  const bw = box.width * scaleX;
  const bh = box.height * scaleY;
  const cornerLen = Math.min(bw, bh) * 0.18;

  ctx.strokeStyle = '#00ff88';
  ctx.lineWidth = 2.5;
  ctx.shadowBlur = 8;
  ctx.shadowColor = '#00ff88';
  ctx.lineCap = 'round';

  const corners = [
    [bx, by, 1, 1],
    [bx + bw, by, -1, 1],
    [bx, by + bh, 1, -1],
    [bx + bw, by + bh, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * cornerLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * cornerLen, cy);
    ctx.stroke();
  });

  if (landmarks && progress > 0.4) {
    ctx.shadowBlur = 3;
    landmarks.forEach((pt, idx) => {
      if (!pt) return;
      if (idx / 68 > (progress - 0.4) * (1 / 0.6)) return;
      const px = (pt._x !== undefined ? pt._x : pt.x) * scaleX;
      const py = (pt._y !== undefined ? pt._y : pt.y) * scaleY;
      ctx.beginPath();
      ctx.arc(px, py, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = idx < 17 ? '#F59E0B' : '#60A5FA';
      ctx.shadowColor = idx < 17 ? '#F59E0B' : '#60A5FA';
      ctx.fill();
    });
  }

  if (progress > 0.85) {
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(0,255,136,0.9)';
    ctx.font = 'bold 11px "Courier New",monospace';
    ctx.fillText('FACE DETECTED', bx, Math.max(by - 8, 12));
  }
}

export function descriptorToFaceId(descriptor) {
  if (!descriptor) return 'unknown';
  const hex = Array.from(descriptor.slice(0, 8))
    .map(v => Math.abs(Math.floor(v * 255)).toString(16).padStart(2, '0'))
    .join('');
  return hex.slice(0, 4) + '…' + hex.slice(-4);
}
