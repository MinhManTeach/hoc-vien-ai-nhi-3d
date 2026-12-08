import * as THREE from 'three';

export function makeSignTexture(
  title: string,
  subtitle: string,
  bgColor = '#ffffff',
  borderColor = '#0284c7',
  textColor = '#0f172a'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rounded storybook signboard with warm cream fill & colored header strip
    ctx.fillStyle = bgColor;
    roundRect(ctx, 10, 10, canvas.width - 20, canvas.height - 20, 44);
    ctx.fill();

    ctx.lineWidth = 18;
    ctx.strokeStyle = borderColor;
    roundRect(ctx, 10, 10, canvas.width - 20, canvas.height - 20, 44);
    ctx.stroke();

    // Top colored ribbon header
    ctx.fillStyle = borderColor;
    roundRect(ctx, 36, 30, canvas.width - 72, 124, 24);
    ctx.fill();

    // Cute corner stars
    ctx.fillStyle = '#fde047';
    ctx.font = '700 34px "Be Vietnam Pro", "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 74, 92);
    ctx.fillText('★', canvas.width - 74, 92);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 50px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(title, canvas.width / 2, 94, canvas.width - 190);

    ctx.fillStyle = textColor;
    ctx.font = '700 35px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(subtitle, canvas.width / 2, 260, canvas.width - 100);
  };

  draw();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts.ready.then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

export function makePlazaTileTexture(
  baseHex = '#f8fafc',
  gridHex = '#e2e8f0'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = gridHex;
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeMeadowGrassTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#74d680';
  ctx.fillRect(0, 0, 512, 512);

  // Soft checkerboard meadow variation + tiny clover dots
  ctx.fillStyle = '#68ca75';
  for (let y = 0; y < 512; y += 128) {
    for (let x = 0; x < 512; x += 128) {
      if (((x + y) / 128) % 2 === 0) {
        ctx.fillRect(x, y, 128, 128);
      }
    }
  }

  const tufts = [
    [48, 64], [180, 96], [310, 52], [430, 110],
    [95, 220], [240, 195], [380, 240], [470, 310],
    [60, 390], [195, 355], [330, 410], [440, 460]
  ];
  for (let i = 0; i < tufts.length; i++) {
    const [tx, ty] = tufts[i];
    ctx.fillStyle = i % 3 === 0 ? '#a7f3d0' : '#4ade80';
    ctx.beginPath();
    ctx.arc(tx, ty, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tx + 10, ty + 4, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeVietnamFlagTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#da251d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Mathematically crisp 5-pointed golden star
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const outerR = 148;
  const innerR = outerR * Math.sin(Math.PI / 10) / Math.sin((7 * Math.PI) / 10);

  ctx.fillStyle = '#ffde00';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeLessonBadgeTexture(
  lessonNumber: number,
  shortTitle: string,
  accentHex: string,
  completed: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 220;
  const ctx = canvas.getContext('2d')!;

  const drawBadge = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = completed ? '#16a34a' : '#ffffff';
    roundRect(ctx, 14, 14, canvas.width - 28, canvas.height - 28, 36);
    ctx.fill();

    ctx.lineWidth = 10;
    ctx.strokeStyle = completed ? '#dcfce7' : accentHex;
    roundRect(ctx, 14, 14, canvas.width - 28, canvas.height - 28, 36);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = completed ? '#ffffff' : accentHex;
    ctx.font = '800 40px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(
      completed ? `✓ BÀI ${lessonNumber} (ĐÃ HỌC)` : `BÀI ${lessonNumber}`,
      canvas.width / 2,
      78
    );

    ctx.fillStyle = completed ? '#f0fdf4' : '#0f172a';
    ctx.font = '700 34px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(shortTitle, canvas.width / 2, 148, canvas.width - 64);
  };

  drawBadge();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts.ready.then(() => {
      drawBadge();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Loads a JPG/PNG illustration on a solid white background and removes only the
 * edge-connected white background via BFS flood-fill, keeping internal whites
 * (like BiBi's white body or flower petals) completely opaque.
 */
export function loadCutoutTexture(url: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const scale = Math.min(size / img.width, size / img.height);
    const dw = Math.round(img.width * scale);
    const dh = Math.round(img.height * scale);
    const ox = Math.round((size - dw) / 2);
    const oy = Math.round((size - dh) / 2);

    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, ox, oy, dw, dh);

    const w = size;
    const h = size;
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;

    const isBgWhite = (idx: number) => {
      const p = idx * 4;
      if (data[p + 3] === 0) return true;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const lum = (r + g + b) / 3;
      return lum > 205 && maxC - minC < 24;
    };

    const pushIfWhite = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isBgWhite(idx)) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) {
      pushIfWhite(x, 0);
      pushIfWhite(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      pushIfWhite(0, y);
      pushIfWhite(w - 1, y);
    }

    while (head < tail) {
      const curr = queue[head++];
      data[curr * 4 + 3] = 0;
      const cx = curr % w;
      const cy = (curr - cx) / w;
      if (cx > 0) pushIfWhite(cx - 1, cy);
      if (cx < w - 1) pushIfWhite(cx + 1, cy);
      if (cy > 0) pushIfWhite(cx, cy - 1);
      if (cy < h - 1) pushIfWhite(cx, cy + 1);
    }

    // Soften 1px fringe around removed background
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (visited[idx]) continue;
        const hasBgNeighbor =
          visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
        if (hasBgNeighbor) {
          const p = idx * 4;
          const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
          if (lum > 210) {
            data[p + 3] = Math.round(data[p + 3] * 0.45);
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    tex.needsUpdate = true;
  };
  img.src = url;

  return tex;
}
