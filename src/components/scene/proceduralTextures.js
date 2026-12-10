import * as THREE from "three";

/**
 * Generates a bright, subtle white-washed ash wood grain texture for the desk.
 */
export function createWhiteWoodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fbfdff";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i += 1) {
    const y = (i / 160) * 512;
    ctx.fillStyle =
      i % 3 === 0 ? "rgba(205, 238, 255, 0.18)" : "rgba(220, 236, 245, 0.25)";
    ctx.fillRect(0, y, 512, 1 + (i % 3));
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a crisp bright-white Apple-inspired monitor display CanvasTexture.
 */
export function createMonitorTexture({
  isOn = true,
  activeSection = "home",
  projectTitle = "InnovatePERT",
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d");

  if (!isOn) {
    const sleepBg = ctx.createLinearGradient(0, 0, 1024, 576);
    sleepBg.addColorStop(0, "#eaf6ff");
    sleepBg.addColorStop(1, "#dcecf5");
    ctx.fillStyle = sleepBg;
    ctx.fillRect(0, 0, 1024, 576);

    ctx.fillStyle = "#647b8b";
    ctx.font = "600 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Display Sleeping — Click Power Button to Wake", 512, 294);
    const offTex = new THREE.CanvasTexture(canvas);
    offTex.colorSpace = THREE.SRGBColorSpace;
    return offTex;
  }

  // Clean bright white & soft sky-blue studio canvas
  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, "#ffffff");
  bg.addColorStop(1, "#f4faff");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  // Subtle sky blue top-right radial wash
  const skyWash = ctx.createRadialGradient(840, 110, 30, 840, 110, 360);
  skyWash.addColorStop(0, "rgba(205, 238, 255, 0.55)");
  skyWash.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = skyWash;
  ctx.fillRect(0, 0, 1024, 576);

  // Browser / Studio UI window card
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(36, 28, 952, 520);
  ctx.strokeStyle = "#dcecf5";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 28, 952, 520);

  // Top bar
  ctx.fillStyle = "#f4faff";
  ctx.fillRect(36, 28, 952, 46);
  ctx.strokeStyle = "#dcecf5";
  ctx.strokeRect(36, 28, 952, 46);

  ["#cdeeff", "#7dd3fc", "#32bde0"].forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(64 + idx * 20, 51, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#647b8b";
  ctx.font = "600 15px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`thirumalarao.dev / ${activeSection}`, 140, 56);

  // Left hero presentation panel
  ctx.fillStyle = "#32bde0";
  ctx.font = "700 14px sans-serif";
  ctx.fillText("FRONTEND DEVELOPER · REACT.JS", 66, 128);

  ctx.fillStyle = "#172b3a";
  ctx.font = "800 34px sans-serif";
  ctx.fillText("Hi, I'm U Thirumalarao.", 66, 178);

  ctx.fillStyle = "#147da5";
  ctx.font = "600 20px sans-serif";
  ctx.fillText("Frontend Developer | React.js Developer", 66, 214);

  ctx.fillStyle = "#647b8b";
  ctx.font = "500 16px sans-serif";
  ctx.fillText("Creating modern, responsive & user-friendly", 66, 260);
  ctx.fillText("web experiences with React.js.", 66, 284);

  // Clean cyan CTA button inside monitor
  ctx.fillStyle = "#32bde0";
  ctx.fillRect(66, 326, 186, 46);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 15px sans-serif";
  ctx.fillText("Explore My Work", 96, 355);

  ctx.fillStyle = "#eaf6ff";
  ctx.fillRect(268, 326, 196, 46);
  ctx.strokeStyle = "#32bde0";
  ctx.strokeRect(268, 326, 196, 46);
  ctx.fillStyle = "#147da5";
  ctx.fillText("Download Resume", 296, 355);

  // Right clean project preview card
  ctx.fillStyle = "#f4faff";
  ctx.fillRect(520, 102, 434, 410);
  ctx.strokeStyle = "#dcecf5";
  ctx.strokeRect(520, 102, 434, 410);

  ctx.fillStyle = "#147da5";
  ctx.font = "700 13px sans-serif";
  ctx.fillText("ACTIVE WORKSPACE VIEW", 548, 140);

  ctx.fillStyle = "#172b3a";
  ctx.font = "700 24px sans-serif";
  ctx.fillText(projectTitle, 548, 178);

  // Crisp light UI cards inside preview
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(548, 206, 378, 176);
  ctx.strokeStyle = "#dcecf5";
  ctx.strokeRect(548, 206, 378, 176);

  const barHeights = [48, 76, 62, 92, 70, 96, 82];
  barHeights.forEach((h, i) => {
    ctx.fillStyle = i % 2 === 0 ? "#32bde0" : "#cdeeff";
    ctx.fillRect(574 + i * 48, 354 - h * 0.9, 30, h * 0.9);
  });

  // Tech pills
  ["React.js", "JavaScript", "Tailwind CSS"].forEach((label, idx) => {
    ctx.fillStyle = "#eaf6ff";
    ctx.fillRect(548 + idx * 124, 410, 112, 34);
    ctx.strokeStyle = "#cdeeff";
    ctx.strokeRect(548 + idx * 124, 410, 112, 34);
    ctx.fillStyle = "#147da5";
    ctx.font = "600 13px sans-serif";
    ctx.fillText(label, 566 + idx * 124, 432);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates clean sky-blue or white sticky notes.
 */
export function createStickyNoteTexture(label, bgColor = "#cdeeff") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = "rgba(50, 189, 224, 0.18)";
  ctx.fillRect(0, 0, 256, 34);

  ctx.fillStyle = "#172b3a";
  ctx.font = "700 28px sans-serif";
  ctx.textAlign = "center";
  const lines = label.split("\n");
  lines.forEach((line, i) => {
    ctx.fillText(line, 128, 116 + i * 38);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
