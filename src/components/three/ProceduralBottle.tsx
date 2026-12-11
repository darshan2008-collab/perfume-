"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { Fragrance } from "@/data/fragrances";

interface ProceduralBottleProps {
  fragrance: Fragrance;
  scale?: number;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + " ";
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currY);
    currY += lineHeight;
  }
  return currY;
}

/**
 * Draws a gold heraldic crest (crown + central shield + flanking lions)
 * matching the Fogg Scent Impressio bottle emblem.
 */
function drawGoldCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  const goldGrad = ctx.createLinearGradient(-32, -32, 32, 32);
  goldGrad.addColorStop(0, "#fce38a");
  goldGrad.addColorStop(0.5, "#d4a238");
  goldGrad.addColorStop(1, "#f7d46c");
  ctx.fillStyle = goldGrad;
  ctx.strokeStyle = goldGrad;

  // Crown on top
  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.lineTo(-10, -28);
  ctx.lineTo(-4, -22);
  ctx.lineTo(0, -31);
  ctx.lineTo(4, -22);
  ctx.lineTo(10, -28);
  ctx.lineTo(14, -18);
  ctx.closePath();
  ctx.fill();

  // Central Shield
  ctx.beginPath();
  ctx.roundRect(-11, -14, 22, 26, 6);
  ctx.fill();
  ctx.fillStyle = "#061138";
  ctx.font = "italic 900 16px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("F", 0, 5);

  // Flanking heraldic lions / scrolls
  ctx.fillStyle = goldGrad;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 13, -10);
    ctx.bezierCurveTo(dir * 28, -22, dir * 32, -4, dir * 24, 12);
    ctx.bezierCurveTo(dir * 20, 20, dir * 10, 18, dir * 12, 8);
    ctx.closePath();
    ctx.fill();
  }

  // Bottom scroll ribbon
  ctx.beginPath();
  ctx.moveTo(-22, 16);
  ctx.quadraticCurveTo(0, 24, 22, 16);
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the champagne-gold laurel wreath + 'D' emblem matching Denver Hamilton.
 */
function drawDenverLaurelCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  const gold = "#e8cf86";
  ctx.fillStyle = gold;
  ctx.strokeStyle = gold;

  // Bold serif 'D' inside wreath
  ctx.font = "700 84px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("D", 0, 4);

  // Left & Right curved laurel branches with leaves
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 12, 56);
    ctx.quadraticCurveTo(dir * 78, 36, dir * 56, -48);
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 9 pairs of leaves along the arc
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const angle = -Math.PI * 0.35 + t * Math.PI * 0.72;
      const bx = dir * (22 + Math.cos(angle) * 44);
      const by = 46 - t * 92;

      // Outer leaf
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(dir * (0.45 - t * 0.6));
      ctx.beginPath();
      ctx.ellipse(dir * 7, 0, 9, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Inner leaf
      ctx.save();
      ctx.translate(bx - dir * 5, by - 4);
      ctx.rotate(dir * (-0.35 - t * 0.5));
      ctx.beginPath();
      ctx.ellipse(-dir * 5, 0, 8, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Small crossed bow at bottom of wreath
  ctx.beginPath();
  ctx.ellipse(-8, 60, 7, 3, -0.3, 0, Math.PI * 2);
  ctx.ellipse(8, 60, 7, 3, 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Generates a standalone 512x768 front silk-screen texture for rectangular glass bottles (Denver).
 */
function createDenverFrontTexture(size: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  const cx = canvas.width / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = "center";

  const gold = "#e8cf86";

  // 1. Gold Laurel Wreath + D
  drawDenverLaurelCrest(ctx, cx, 215);

  // 2. Wide geometric "DENVER"
  ctx.fillStyle = gold;
  ctx.font = "700 50px sans-serif";
  ctx.fillText("DENVER", cx, 338);

  // 3. Classic serif "HAMILTON"
  ctx.font = "500 38px Georgia, serif";
  ctx.fillText("HAMILTON", cx, 610);

  // 4. Thin horizontal gold rule
  ctx.fillRect(cx - 115, 626, 230, 1.5);

  // 5. Italic "Eau De Parfum · Natural Spray"
  ctx.font = "italic 400 20px Georgia, serif";
  ctx.fillText("Eau De Parfum · Natural Spray", cx, 658);

  // 6. Italic volume line
  ctx.font = "italic 400 18px Georgia, serif";
  ctx.fillText(`${size}  e  3.4 Fl.Oz.`, cx, 690);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Exact 512x768 front silk-screen print for ENGAGE L'AMANTE Sunkissed:
 * - Tall condensed white "ENGAGE"
 * - Clean spaced "L'AMANTE"
 * - Delicate italic "Sunkissed"
 * - Bottom diamond fleur-de-lis crest with "CHAMPS  D'ESSENCE"
 */
function createEngageFrontTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  ctx.clearRect(0, 0, 512, 768);

  ctx.textAlign = "center";

  // 1. Tall bold white "ENGAGE"
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.font = "900 76px sans-serif";
  ctx.fillText("ENGAGE", cx, 325);

  // 2. Spaced "L'AMANTE"
  ctx.font = "400 38px sans-serif";
  ctx.fillText("L'AMANTE", cx, 382);

  // 3. Delicate cursive/italic "Sunkissed"
  ctx.font = "italic 400 44px Georgia, serif";
  ctx.fillText("Sunkissed", cx, 442);

  // 4. Bottom diamond crest + CHAMPS D'ESSENCE
  ctx.save();
  ctx.translate(cx, 668);
  ctx.strokeStyle = "rgba(45, 45, 52, 0.72)";
  ctx.fillStyle = "rgba(45, 45, 52, 0.78)";
  ctx.lineWidth = 2;

  // Diamond outline
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(28, 0);
  ctx.lineTo(0, 28);
  ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.stroke();

  // Fleur-de-lis symbol inside diamond
  ctx.font = "700 22px Georgia, serif";
  ctx.fillText("⚜", 0, 8);

  // Flanking lines & CHAMPS / D'ESSENCE
  ctx.beginPath();
  ctx.moveTo(-98, -2);
  ctx.lineTo(-34, -2);
  ctx.moveTo(34, -2);
  ctx.lineTo(98, -2);
  ctx.stroke();

  ctx.font = "700 10px sans-serif";
  ctx.fillText("CHAMPS", -66, 12);
  ctx.fillText("D'ESSENCE", 66, 12);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createEngageBackTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  ctx.clearRect(0, 0, 512, 768);

  ctx.fillStyle = "rgba(56, 20, 48, 0.80)";
  ctx.beginPath();
  ctx.roundRect(cx - 170, 130, 340, 520, 14);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 20px sans-serif";
  ctx.fillText("ENGAGE L'AMANTE", cx, 175);

  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillRect(cx - 130, 190, 260, 1.5);

  ctx.textAlign = "left";
  const lx = cx - 145;
  const maxW = 290;
  let y = 225;

  ctx.fillStyle = "#f9a8d4";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("INGREDIENTS:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.ingredients, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#f9a8d4";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("DIRECTIONS:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.directions, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#fca5a5";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("CAUTION:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.caution, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#f9a8d4";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("MARKETED BY:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 13px sans-serif";
  drawWrappedText(ctx, fragrance.backLabel.marketedBy, lx, y, maxW, 17);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 15px sans-serif";
  ctx.fillText(`NET VOL: ${fragrance.size.toUpperCase()}  ·  MRP ₹${fragrance.price}.00`, cx, 555);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cx - 80, 572, 160, 62);
  ctx.fillStyle = "#111111";
  for (let i = -68; i <= 68; i += 6) {
    const w = Math.abs(i) % 12 === 0 ? 3.5 : 1.5;
    ctx.fillRect(cx + i, 578, w, 42);
  }
  ctx.font = "700 11px monospace";
  ctx.fillText("8 901234 068904", cx, 630);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draws the black Park Avenue winged eagle emblem.
 */
function drawParkAvenueEagle(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#111215";

  // Center head & body
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(6, -2);
  ctx.lineTo(0, 14);
  ctx.lineTo(-6, -2);
  ctx.closePath();
  ctx.fill();

  // Spread wings (5 feather blades each side)
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      const y = -8 + i * 4.5;
      const len = 46 - i * 5;
      ctx.moveTo(dir * 5, y);
      ctx.lineTo(dir * len, y - 5);
      ctx.lineTo(dir * (len - 4), y - 1);
      ctx.lineTo(dir * 5, y + 3);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function createParkAvenueFrontTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  ctx.clearRect(0, 0, 512, 512);

  // 1. Black Eagle Emblem at top center
  drawParkAvenueEagle(ctx, cx, 90);

  // 2. Vertical "PARK AVENUE" reading bottom-to-top
  ctx.save();
  ctx.translate(cx + 8, 240);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.fillStyle = "#111215";
  ctx.font = "700 23px sans-serif";
  ctx.fillText("P A R K   A V E N U E", 0, 0);
  ctx.restore();

  // 3. Horizontal "VOYAGE" / "OBSESSION" / "EAU DE PARFUM"
  ctx.textAlign = "center";
  ctx.fillStyle = "#111215";
  ctx.font = "900 44px sans-serif";
  ctx.fillText("VOYAGE", cx, 405);

  ctx.font = "800 22px sans-serif";
  ctx.fillText("O B S E S S I O N", cx, 436);

  ctx.font = "700 13px sans-serif";
  ctx.fillText("E A U   D E   P A R F U M", cx, 464);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createParkAvenueBackTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  ctx.clearRect(0, 0, 512, 512);

  ctx.fillStyle = "rgba(24, 26, 30, 0.88)";
  ctx.beginPath();
  ctx.roundRect(cx - 165, 58, 330, 396, 14);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 18px sans-serif";
  ctx.fillText("PARK AVENUE VOYAGE", cx, 94);

  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillRect(cx - 125, 108, 250, 1.5);

  ctx.textAlign = "left";
  const lx = cx - 142;
  const maxW = 284;
  let y = 136;

  ctx.fillStyle = "#e5c158";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("INGREDIENTS:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.ingredients, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#e5c158";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("DIRECTIONS:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.directions, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#fca5a5";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("CAUTION:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.caution, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#e5c158";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("MARKETED BY:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  drawWrappedText(ctx, fragrance.backLabel.marketedBy, lx, y, maxW, 15);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 13px sans-serif";
  ctx.fillText(`NET VOL: ${fragrance.size.toUpperCase()}  ·  MRP ₹${fragrance.price}.00`, cx, 382);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cx - 72, 396, 144, 46);
  ctx.fillStyle = "#111111";
  for (let i = -60; i <= 60; i += 5) {
    const w = Math.abs(i) % 10 === 0 ? 3 : 1.5;
    ctx.fillRect(cx + i, 401, w, 30);
  }
  ctx.font = "700 10px monospace";
  ctx.fillText("8 901234 058908", cx, 439);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createDenverBackTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  const cx = canvas.width / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(8, 28, 16, 0.78)";
  ctx.beginPath();
  ctx.roundRect(cx - 170, 130, 340, 520, 14);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#e8cf86";
  ctx.font = "800 20px sans-serif";
  ctx.fillText("DENVER HAMILTON", cx, 175);

  ctx.fillStyle = "rgba(232,207,134,0.45)";
  ctx.fillRect(cx - 130, 190, 260, 1.5);

  ctx.textAlign = "left";
  const lx = cx - 145;
  const maxW = 290;
  let y = 225;

  ctx.fillStyle = "#e8cf86";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("INGREDIENTS:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.ingredients, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#e8cf86";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("DIRECTIONS:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.directions, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#fca5a5";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("CAUTION:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "500 13px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.caution, lx, y, maxW, 17);
  y += 12;

  ctx.fillStyle = "#e8cf86";
  ctx.font = "800 13px sans-serif";
  ctx.fillText("MARKETED BY:", lx, y);
  y += 18;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "500 13px sans-serif";
  drawWrappedText(ctx, fragrance.backLabel.marketedBy, lx, y, maxW, 17);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 15px sans-serif";
  ctx.fillText(`NET VOL: ${fragrance.size.toUpperCase()}  ·  MRP ₹${fragrance.price}.00`, cx, 555);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cx - 80, 572, 160, 62);
  ctx.fillStyle = "#111111";
  for (let i = -68; i <= 68; i += 6) {
    const w = Math.abs(i) % 12 === 0 ? 3.5 : 1.5;
    ctx.fillRect(cx + i, 578, w, 42);
  }
  ctx.font = "700 11px monospace";
  ctx.fillText("8 901234 028901", cx, 630);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Exact 512x512 front silk-screen print for WILD STONE EDGE:
 * - Left-aligned bold wide "WILD" / "STONE"
 * - Spaced "E A U   D E   P A R F U M"
 * - Vertical bottom-to-top "E D G E" on bottom-left
 */
function createWildStoneFrontTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 512);

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";

  // "WILD" & "STONE" left-aligned
  ctx.font = "900 54px sans-serif";
  ctx.fillText("WILD", 82, 185);
  ctx.fillText("STONE", 82, 240);

  // Spaced "E A U  D E  P A R F U M"
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "600 13.5px sans-serif";
  ctx.fillText("E A U   D E   P A R F U M", 85, 272);

  // Vertical "E D G E" reading bottom-to-top on bottom-left
  ctx.save();
  ctx.translate(115, 438);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 28px sans-serif";
  ctx.fillText("E  D  G  E", 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createWildStoneBackTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  ctx.clearRect(0, 0, 512, 512);

  ctx.fillStyle = "rgba(4, 34, 40, 0.78)";
  ctx.beginPath();
  ctx.roundRect(cx - 165, 58, 330, 396, 14);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 18px sans-serif";
  ctx.fillText("WILD STONE EDGE", cx, 94);

  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillRect(cx - 125, 108, 250, 1.5);

  ctx.textAlign = "left";
  const lx = cx - 142;
  const maxW = 284;
  let y = 136;

  ctx.fillStyle = "#67e8f9";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("INGREDIENTS:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.ingredients, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#67e8f9";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("DIRECTIONS:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.directions, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#fca5a5";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("CAUTION:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  y = drawWrappedText(ctx, fragrance.backLabel.caution, lx, y, maxW, 15);
  y += 10;

  ctx.fillStyle = "#67e8f9";
  ctx.font = "800 12px sans-serif";
  ctx.fillText("MARKETED BY:", lx, y);
  y += 16;
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "500 11.5px sans-serif";
  drawWrappedText(ctx, fragrance.backLabel.marketedBy, lx, y, maxW, 15);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 13px sans-serif";
  ctx.fillText(`NET VOL: ${fragrance.size.toUpperCase()}  ·  MRP ₹${fragrance.price}.00`, cx, 382);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cx - 72, 396, 144, 46);
  ctx.fillStyle = "#111111";
  for (let i = -60; i <= 60; i += 5) {
    const w = Math.abs(i) % 10 === 0 ? 3 : 1.5;
    ctx.fillRect(cx + i, 401, w, 30);
  }
  ctx.font = "700 10px monospace";
  ctx.fillText("8 901234 048905", cx, 439);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates the exact 1024x1024 wrap texture for KS SPARK (150ml):
 * - Top black -> bottom fiery crimson-red vertical gradient
 * - Angled red "KamaSutra" script at top
 * - Giant brushstroke red "KS" emblem in center
 * - White "SPARK", "DEODORANT SPRAY", "MEN", "150ml/100 g" at bottom
 * - Back regulatory sticker (Raymond Consumer Care) at u=0/1
 */
function createKsSparkTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;

  // Vertical black -> fiery red-orange gradient
  const vGrad = ctx.createLinearGradient(0, 0, 0, H);
  vGrad.addColorStop(0, "#08080a");
  vGrad.addColorStop(0.55, "#0d090a");
  vGrad.addColorStop(0.75, "#7a0c0e");
  vGrad.addColorStop(0.92, "#d12317");
  vGrad.addColorStop(1, "#e3361e");
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle horizontal brushed-steel micro-lines
  ctx.fillStyle = "rgba(255,255,255,0.025)";
  for (let y = 0; y < H; y += 3) {
    ctx.fillRect(0, y, W, 1);
  }

  // ==========================
  // FRONT: KamaSutra + Giant Brushstroke KS + SPARK
  // ==========================
  ctx.save();
  ctx.textAlign = "center";

  // 1. Angled "KamaSutra" calligraphy at top
  ctx.save();
  ctx.translate(cx - 8, 165);
  ctx.rotate(-0.28);
  ctx.font = "italic 700 44px Georgia, serif";
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.strokeText("KamaSutra", 0, 0);
  ctx.fillStyle = "#d91616";
  ctx.fillText("KamaSutra", 0, 0);
  ctx.restore();

  // 2. Giant Brushstroke "KS" in vibrant crimson red
  ctx.save();
  ctx.fillStyle = "#e61919";
  ctx.strokeStyle = "#e61919";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Brush 'K'
  ctx.beginPath();
  // Vertical slash of K
  ctx.moveTo(cx - 48, 250);
  ctx.lineTo(cx - 22, 240);
  ctx.lineTo(cx - 108, 635);
  ctx.lineTo(cx - 134, 625);
  ctx.closePath();
  ctx.fill();

  // Upper-right arm of K
  ctx.beginPath();
  ctx.moveTo(cx - 72, 430);
  ctx.lineTo(cx + 58, 215);
  ctx.lineTo(cx + 76, 228);
  ctx.lineTo(cx - 48, 445);
  ctx.closePath();
  ctx.fill();

  // Lower-right leg of K
  ctx.beginPath();
  ctx.moveTo(cx - 65, 415);
  ctx.lineTo(cx - 42, 405);
  ctx.lineTo(cx + 38, 610);
  ctx.lineTo(cx + 12, 622);
  ctx.closePath();
  ctx.fill();

  // Brush 'S' sweeping dynamically
  ctx.beginPath();
  ctx.lineWidth = 26;
  ctx.moveTo(cx + 122, 312);
  ctx.bezierCurveTo(cx + 55, 275, cx - 8, 345, cx + 45, 425);
  ctx.bezierCurveTo(cx + 105, 515, cx + 128, 565, cx - 55, 655);
  ctx.stroke();
  ctx.restore();

  // 3. "SPARK" in clean white
  ctx.fillStyle = "#ffffff";
  ctx.font = "500 54px sans-serif";
  ctx.fillText("SPARK", cx, 780);

  // 4. "DEODORANT SPRAY" & "MEN"
  ctx.font = "700 18px sans-serif";
  ctx.fillText("DEODORANT SPRAY", cx, 825);
  ctx.font = "700 17px sans-serif";
  ctx.fillText("MEN", cx, 855);

  // 5. "150ml/100 g" at very bottom
  ctx.font = "600 16px sans-serif";
  ctx.fillText("150ml/100 g", cx, 940);
  ctx.restore();

  // ==========================
  // BACK REGULATORY STICKER (u = 0 / 1 -> -Z)
  // ==========================
  const drawBackSticker = (bx: number) => {
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.roundRect(bx - 125, 225, 250, 520, 12);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 16px sans-serif";
    ctx.fillText("KS SPARK · KAMASUTRA", bx, 260);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillRect(bx - 95, 272, 190, 1);

    ctx.textAlign = "left";
    const leftX = bx - 108;
    const maxW = 216;
    let y = 296;

    ctx.fillStyle = "#f87171";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("INGREDIENTS:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.ingredients, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#f87171";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("DIRECTIONS:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.directions, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#fca5a5";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("CAUTION:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.caution, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#f87171";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("MARKETED BY:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "500 10.5px sans-serif";
    drawWrappedText(ctx, fragrance.backLabel.marketedBy, leftX, y, maxW, 13.5);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 13px sans-serif";
    ctx.fillText(`NET VOL: 150 ML / 100 G  ·  MRP ₹${fragrance.price}.00`, bx, 646);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(bx - 64, 662, 128, 56);
    ctx.fillStyle = "#111111";
    for (let i = -54; i <= 54; i += 5) {
      const w = Math.abs(i) % 10 === 0 ? 3 : 1.5;
      ctx.fillRect(bx + i, 668, w, 38);
    }
    ctx.font = "700 9px monospace";
    ctx.fillText("8 901234 038902", bx, 715);
    ctx.restore();
  };

  drawBackSticker(0);
  drawBackSticker(W);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createCleanBottleTexture(
  fragrance: Fragrance,
  isOpaqueBody: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;

  if (fragrance.id === "fogg-impressio") {
    // Deep midnight-cobalt blue glossy lacquer matching the reference photo
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, "#030924");
    grad.addColorStop(0.22, "#071547");
    grad.addColorStop(0.36, "#133ba3"); // Cobalt edge sheen
    grad.addColorStop(0.5, "#06133d");  // Deep center
    grad.addColorStop(0.64, "#133ba3"); // Cobalt edge sheen
    grad.addColorStop(0.78, "#071547");
    grad.addColorStop(1, "#030924");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else if (isOpaqueBody) {
    // KS Spark — Sleek Matte Black Steel
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, "#0b090a");
    grad.addColorStop(0.3, "#171415");
    grad.addColorStop(0.5, "#241f21");
    grad.addColorStop(0.7, "#171415");
    grad.addColorStop(1, "#0b090a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255,255,255,0.03)";
    for (let y = 0; y < H; y += 3) {
      ctx.fillRect(0, y, W, 1);
    }
  } else {
    ctx.clearRect(0, 0, W, H);
  }

  ctx.textAlign = "center";

  // ==========================
  // FRONT LOGO & EXACT PLACEMENT (u = 0.5 -> cx = 512)
  // ==========================
  if (fragrance.id === "fogg-impressio") {
    // 1. Gold Heraldic Crest
    drawGoldCrest(ctx, cx, 300);

    // Metallic Gold gradient for FOGG / SCENT / IMPRESSIO
    const goldText = ctx.createLinearGradient(cx - 120, 340, cx + 120, 560);
    goldText.addColorStop(0, "#e5b84b");
    goldText.addColorStop(0.5, "#fae08c");
    goldText.addColorStop(1, "#c7942a");

    // 2. Classic Serif "FOGG"
    ctx.fillStyle = goldText;
    ctx.font = "700 72px Georgia, serif";
    ctx.fillText("FOGG", cx, 425);

    // 3. Thin Gold Divider Line
    ctx.fillStyle = goldText;
    ctx.fillRect(cx - 110, 444, 220, 2.5);

    // 4. Widely Spaced "S  C  E  N  T"
    ctx.font = "600 24px sans-serif";
    ctx.fillText("S   C   E   N   T", cx, 488);

    // 5. Bold "IMPRESSIO"
    ctx.font = "800 34px sans-serif";
    ctx.fillText("IMPRESSIO", cx, 575);

    // 6. Molded / Embossed Tone-on-Tone "FOGG" at bottom of bottle
    ctx.save();
    ctx.font = "900 112px Georgia, serif";
    // Top highlight bevel
    ctx.fillStyle = "rgba(75, 130, 255, 0.42)";
    ctx.fillText("FOGG", cx - 2, 706);
    // Dark shadow bevel
    ctx.fillStyle = "rgba(2, 6, 23, 0.72)";
    ctx.fillText("FOGG", cx + 2, 710);
    // Body tone fill
    ctx.fillStyle = "#0a1e63";
    ctx.fillText("FOGG", cx, 708);
    ctx.restore();
  } else if (fragrance.id === "denver-hamilton") {
    ctx.beginPath();
    ctx.arc(cx, 310, 28, 0, Math.PI * 2);
    ctx.strokeStyle = "#f2cf66";
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = "#f2cf66";
    ctx.font = "900 32px Georgia, serif";
    ctx.fillText("D", cx, 321);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 50px sans-serif";
    ctx.fillText("DENVER", cx, 398);

    ctx.fillStyle = "#f2cf66";
    ctx.fillRect(cx - 70, 418, 140, 2.5);

    ctx.fillStyle = "#f7df8d";
    ctx.font = "700 34px sans-serif";
    ctx.fillText("HAMILTON", cx, 466);

    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("EAU DE PARFUM  ·  FOR MEN", cx, 515);
  } else if (fragrance.id === "ks-spark") {
    ctx.fillStyle = "#c81422";
    ctx.beginPath();
    ctx.moveTo(cx - 280, 250);
    ctx.lineTo(cx + 280, 325);
    ctx.lineTo(cx + 280, 455);
    ctx.lineTo(cx - 280, 380);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 104px sans-serif";
    ctx.fillText("KS", cx, 378);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 54px sans-serif";
    ctx.fillText("SPARK", cx, 495);

    ctx.fillStyle = "#fca5a5";
    ctx.font = "700 16px sans-serif";
    ctx.fillText("POWER DEODORANT SPRAY", cx, 545);
  } else if (fragrance.id === "wild-stone-edge") {
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 36px sans-serif";
    ctx.fillText("WILD STONE", cx, 355);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(cx - 65, 375, 130, 2);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 60px sans-serif";
    ctx.fillText("EDGE", cx, 445);

    ctx.fillStyle = "rgba(224,242,254,0.88)";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("EAU DE PARFUM  ·  FOR MEN", cx, 495);
  } else if (fragrance.id === "park-avenue-voyage") {
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 30px sans-serif";
    ctx.fillText("PARK AVENUE", cx, 355);

    ctx.fillStyle = "#e5c158";
    ctx.fillRect(cx - 65, 375, 130, 2.5);

    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 700 56px Georgia, serif";
    ctx.fillText("Voyage", cx, 448);

    ctx.fillStyle = "rgba(226,232,240,0.84)";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("SIGNATURE PERFUME", cx, 498);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 34px sans-serif";
    ctx.fillText("ENGAGE", cx, 355);

    ctx.fillStyle = "#fde68a";
    ctx.font = "italic 700 56px Georgia, serif";
    ctx.fillText("L'Amante", cx, 435);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("EAU DE PARFUM", cx, 488);
  }

  // ==========================
  // BACK REGULATORY STICKER (u = 0 / 1 -> -Z)
  // ==========================
  const drawBackSticker = (bx: number) => {
    ctx.save();
    ctx.fillStyle = isOpaqueBody
      ? "rgba(0, 0, 0, 0.35)"
      : "rgba(18, 14, 15, 0.72)";
    ctx.beginPath();
    ctx.roundRect(bx - 125, 225, 250, 520, 12);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 16px sans-serif";
    ctx.fillText(`${fragrance.brand} ${fragrance.name.toUpperCase()}`, bx, 260);

    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.fillRect(bx - 95, 272, 190, 1);

    ctx.textAlign = "left";
    const leftX = bx - 108;
    const maxW = 216;
    let y = 296;

    ctx.fillStyle = "#f2cf66";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("INGREDIENTS:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.ingredients, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#f2cf66";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("DIRECTIONS:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.directions, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#fca5a5";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("CAUTION:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.caution, leftX, y, maxW, 13.5);
    y += 8;

    ctx.fillStyle = "#f2cf66";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("MARKETED BY:", leftX, y);
    y += 15;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "500 10.5px sans-serif";
    y = drawWrappedText(ctx, fragrance.backLabel.marketedBy, leftX, y, maxW, 13.5);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 13px sans-serif";
    ctx.fillText(
      `NET VOL: ${fragrance.size.toUpperCase()}  ·  MRP ₹${fragrance.price}.00`,
      bx,
      646
    );

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(bx - 64, 662, 128, 56);
    ctx.fillStyle = "#111111";
    for (let i = -54; i <= 54; i += 5) {
      const w = Math.abs(i) % 10 === 0 ? 3 : 1.5;
      ctx.fillRect(bx + i, 668, w, 38);
    }
    ctx.font = "700 9px monospace";
    ctx.fillText(`8 901234 ${fragrance.number}890`, bx, 715);

    ctx.restore();
  };

  drawBackSticker(0);
  drawBackSticker(W);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function getMlProportions(size: string): [number, number] {
  const ml = parseInt(size, 10) || 100;
  if (ml >= 150) return [1.22, 0.94];
  if (ml >= 120) return [1.1, 1.02];
  return [0.96, 1.0];
}

function createFoggImpressioLathe(hScale: number, wScale: number): THREE.LatheGeometry {
  // Exact profile from user's uploaded Fogg Impressio photo:
  // Heavy flared bottom base -> straight wall -> smooth rounded dome shoulder -> neck
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.74 * hScale),
    new THREE.Vector2(0.45 * wScale, -0.74 * hScale),
    new THREE.Vector2(0.47 * wScale, -0.68 * hScale),
    new THREE.Vector2(0.43 * wScale, -0.63 * hScale),
    new THREE.Vector2(0.43 * wScale, 0.24 * hScale),
    new THREE.Vector2(0.40 * wScale, 0.42 * hScale),
    new THREE.Vector2(0.32 * wScale, 0.56 * hScale),
    new THREE.Vector2(0.22 * wScale, 0.65 * hScale),
    new THREE.Vector2(0.19 * wScale, 0.70 * hScale),
  ];
  return new THREE.LatheGeometry(pts, 56, -Math.PI, Math.PI * 2);
}

function createBodyLathe(
  variant: Fragrance["silhouette"],
  hScale: number,
  wScale: number,
  inset = 1.0
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const w = wScale * inset;
  const h = hScale * inset;

  if (variant === "round") {
    pts.push(new THREE.Vector2(0.0, -0.66 * h));
    pts.push(new THREE.Vector2(0.32 * w, -0.66 * h));
    pts.push(new THREE.Vector2(0.43 * w, -0.58 * h));
    pts.push(new THREE.Vector2(0.46 * w, -0.25 * h));
    pts.push(new THREE.Vector2(0.45 * w, 0.28 * h));
    pts.push(new THREE.Vector2(0.37 * w, 0.52 * h));
    pts.push(new THREE.Vector2(0.20 * w, 0.64 * h));
    pts.push(new THREE.Vector2(0.18 * w, 0.70 * h));
  } else if (variant === "tall") {
    pts.push(new THREE.Vector2(0.0, -0.72 * h));
    pts.push(new THREE.Vector2(0.32 * w, -0.72 * h));
    pts.push(new THREE.Vector2(0.36 * w, -0.67 * h));
    pts.push(new THREE.Vector2(0.36 * w, 0.48 * h));
    pts.push(new THREE.Vector2(0.31 * w, 0.61 * h));
    pts.push(new THREE.Vector2(0.19 * w, 0.70 * h));
    pts.push(new THREE.Vector2(0.17 * w, 0.75 * h));
  } else {
    pts.push(new THREE.Vector2(0.0, -0.70 * h));
    pts.push(new THREE.Vector2(0.37 * w, -0.70 * h));
    pts.push(new THREE.Vector2(0.41 * w, -0.64 * h));
    pts.push(new THREE.Vector2(0.41 * w, 0.44 * h));
    pts.push(new THREE.Vector2(0.35 * w, 0.58 * h));
    pts.push(new THREE.Vector2(0.20 * w, 0.67 * h));
    pts.push(new THREE.Vector2(0.18 * w, 0.73 * h));
  }

  return new THREE.LatheGeometry(pts, 52, -Math.PI, Math.PI * 2);
}

function createCapMaterialProps(style: Fragrance["capStyle"]) {
  switch (style) {
    case "white":
      return { color: "#f8fafc", roughness: 0.18, metalness: 0.12 };
    case "gold":
      return { color: "#e8c054", roughness: 0.14, metalness: 0.94 };
    case "rosegold":
      return { color: "#e6b09c", roughness: 0.16, metalness: 0.92 };
    case "silver":
      return { color: "#d4dae0", roughness: 0.16, metalness: 0.94 };
    case "obsidian":
      return { color: "#141112", roughness: 0.22, metalness: 0.28 };
    case "brass":
    default:
      return { color: "#c99a49", roughness: 0.2, metalness: 0.9 };
  }
}

export const ProceduralBottle: React.FC<ProceduralBottleProps> = ({
  fragrance,
  scale = 1,
}) => {
  const isFogg = fragrance.id === "fogg-impressio";
  const isDenver = fragrance.id === "denver-hamilton";
  const isKs = fragrance.id === "ks-spark";
  const isWildStone = fragrance.id === "wild-stone-edge";
  const isParkAve = fragrance.id === "park-avenue-voyage";
  const isEngage = fragrance.id === "engage-lamante";
  const isOpaqueBody = isFogg || isKs;

  const [hScale, wScale] = useMemo(
    () => getMlProportions(fragrance.size),
    [fragrance.size]
  );

  const outerGeom = useMemo(
    () =>
      isFogg
        ? createFoggImpressioLathe(hScale, wScale)
        : createBodyLathe(fragrance.silhouette, hScale, wScale, 1.0),
    [isFogg, fragrance.silhouette, hScale, wScale]
  );

  const liquidGeom = useMemo(
    () => createBodyLathe(fragrance.silhouette, hScale, wScale, 0.85),
    [fragrance.silhouette, hScale, wScale]
  );

  const labelShellGeom = useMemo(
    () => createBodyLathe(fragrance.silhouette, hScale, wScale, 1.005),
    [fragrance.silhouette, hScale, wScale]
  );

  const wrapTex = useMemo(
    () => createCleanBottleTexture(fragrance, isOpaqueBody),
    [fragrance, isOpaqueBody]
  );

  const denverFrontTex = useMemo(
    () => (isDenver ? createDenverFrontTexture(fragrance.size) : null),
    [isDenver, fragrance.size]
  );

  const denverBackTex = useMemo(
    () => (isDenver ? createDenverBackTexture(fragrance) : null),
    [isDenver, fragrance]
  );

  const ksTex = useMemo(
    () => (isKs ? createKsSparkTexture(fragrance) : null),
    [isKs, fragrance]
  );

  const wsFrontTex = useMemo(
    () => (isWildStone ? createWildStoneFrontTexture() : null),
    [isWildStone]
  );

  const wsBackTex = useMemo(
    () => (isWildStone ? createWildStoneBackTexture(fragrance) : null),
    [isWildStone, fragrance]
  );

  const paFrontTex = useMemo(
    () => (isParkAve ? createParkAvenueFrontTexture() : null),
    [isParkAve]
  );

  const paBackTex = useMemo(
    () => (isParkAve ? createParkAvenueBackTexture(fragrance) : null),
    [isParkAve, fragrance]
  );

  const engageFrontTex = useMemo(
    () => (isEngage ? createEngageFrontTexture() : null),
    [isEngage]
  );

  const engageBackTex = useMemo(
    () => (isEngage ? createEngageBackTexture(fragrance) : null),
    [isEngage, fragrance]
  );

  const capProps = useMemo(
    () => createCapMaterialProps(fragrance.capStyle),
    [fragrance.capStyle]
  );

  const isTall = fragrance.silhouette === "tall";
  const shoulderY = (isTall ? 0.75 : 0.72) * hScale;
  const capY = shoulderY + 0.19;
  const bottomY = (isTall ? -0.71 : -0.69) * hScale;
  const rimRadius = (isTall ? 0.35 : 0.40) * wScale;

  // Dedicated 1:1 faithful 3D structure for ENGAGE L'AMANTE (clear rectangular glass + lilac-pink liquid + octagonal chrome T-cap)
  if (isEngage && engageFrontTex && engageBackTex) {
    const bw = 0.90;
    const bh = 1.32;
    const bd = 0.44;
    const stemY = -0.14 + bh / 2 + 0.12;
    const capTopY = stemY + 0.17;

    return (
      <group scale={scale}>
        {/* Crystal-Clear Thick Rectangular Glass Outer Body */}
        <RoundedBox args={[bw, bh, bd]} radius={0.08} smoothness={5} position={[0, -0.14, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#f3eaf6"
            opacity={0.28}
            transparent
            depthWrite={false}
            roughness={0.06}
            metalness={0.08}
            reflectivity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </RoundedBox>

        {/* Inner Soft Lilac-Pink Liquid (leaves thick clear glass base at bottom!) */}
        <RoundedBox args={[bw * 0.80, bh * 0.72, bd * 0.74]} radius={0.06} smoothness={4} position={[0, -0.06, 0]}>
          <meshPhysicalMaterial
            color="#c972b3"
            roughness={0.14}
            metalness={0.08}
            clearcoat={0.75}
          />
        </RoundedBox>

        {/* Visible Thin Vertical Dip Tube inside Liquid */}
        <mesh position={[0.02, -0.04, 0]} rotation={[0, 0, 0.06]}>
          <cylinderGeometry args={[0.012, 0.012, bh * 0.84, 12]} />
          <meshStandardMaterial color="#f8e8f5" transparent opacity={0.6} roughness={0.2} />
        </mesh>

        {/* Front ENGAGE L'AMANTE Sunkissed + CHAMPS D'ESSENCE Print */}
        <mesh position={[0, -0.14, bd / 2 + 0.016]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.96]} />
          <meshStandardMaterial
            map={engageFrontTex}
            transparent
            alphaTest={0.05}
            roughness={0.25}
            metalness={0.12}
          />
        </mesh>

        {/* Back Regulatory Sticker */}
        <mesh position={[0, -0.14, -bd / 2 - 0.016]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.96]} />
          <meshStandardMaterial
            map={engageBackTex}
            transparent
            alphaTest={0.05}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Chrome Cylindrical Neck Stem */}
        <mesh position={[0, stemY, 0]} castShadow>
          <cylinderGeometry args={[0.145, 0.145, 0.24, 36]} />
          <meshStandardMaterial color="#dfe4ea" metalness={0.96} roughness={0.1} />
        </mesh>

        {/* Wide Octagonal Faceted Chrome T-Cap */}
        <mesh position={[0, capTopY, 0]} rotation={[0, Math.PI / 8, 0]} castShadow>
          <cylinderGeometry args={[0.37, 0.37, 0.16, 8]} />
          <meshStandardMaterial color="#e8ecf1" metalness={0.96} roughness={0.12} />
        </mesh>
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for PARK AVENUE VOYAGE (frosted pearl-white flask + ribbed black cap)
  if (isParkAve && paFrontTex && paBackTex) {
    const bw = 1.08;
    const bh = 1.06;
    const bd = 0.44;
    const capY = -0.14 + bh / 2 + 0.21;

    return (
      <group scale={scale}>
        {/* Subtle Cool Silver-Slate Rim Shell so white bottle silhouette pops against cream background */}
        <RoundedBox args={[bw + 0.025, bh + 0.025, bd + 0.025]} radius={0.165} smoothness={6} position={[0, -0.14, 0]}>
          <meshStandardMaterial
            color="#8f9aa8"
            roughness={0.45}
            metalness={0.25}
            side={THREE.BackSide}
          />
        </RoundedBox>

        {/* Frosted Pearl-White Rounded Flask Body */}
        <RoundedBox args={[bw, bh, bd]} radius={0.16} smoothness={6} position={[0, -0.14, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#e7ebf2"
            metalness={0.14}
            roughness={0.34}
            clearcoat={0.5}
            clearcoatRoughness={0.22}
            reflectivity={0.75}
          />
        </RoundedBox>

        {/* Front Eagle + Vertical PARK AVENUE + VOYAGE OBSESSION Print */}
        <mesh position={[0, -0.14, bd / 2 + 0.016]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={paFrontTex}
            transparent
            alphaTest={0.05}
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>

        {/* Back Regulatory Sticker */}
        <mesh position={[0, -0.14, -bd / 2 - 0.016]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={paBackTex}
            transparent
            alphaTest={0.05}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Tapered Matte-Black Rectangular Cap */}
        <RoundedBox args={[0.48, 0.42, 0.34]} radius={0.04} smoothness={4} position={[0, capY, 0]} castShadow>
          <meshPhysicalMaterial
            color="#18191c"
            metalness={0.18}
            roughness={0.42}
            clearcoat={0.25}
          />
        </RoundedBox>

        {/* 5 Horizontal Embossed Grip Ribs on Front & Back of Cap */}
        {[-0.12, -0.06, 0, 0.06, 0.12].map((ry, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[0, capY + ry, 0.172]}>
              <boxGeometry args={[0.34, 0.022, 0.015]} />
              <meshStandardMaterial color="#27292e" roughness={0.35} metalness={0.2} />
            </mesh>
            <mesh position={[0, capY + ry, -0.172]}>
              <boxGeometry args={[0.34, 0.022, 0.015]} />
              <meshStandardMaterial color="#27292e" roughness={0.35} metalness={0.2} />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for WILD STONE EDGE (compact rounded-corner cyan-teal glass + wide satin black cap)
  if (isWildStone && wsFrontTex && wsBackTex) {
    const bw = 1.06;
    const bh = 0.96;
    const bd = 0.48;

    return (
      <group scale={scale}>
        {/* Thick Rounded-Corner Electric Cyan-Teal Glass Body */}
        <RoundedBox args={[bw, bh, bd]} radius={0.14} smoothness={6} position={[0, -0.14, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#19e2ea"
            opacity={0.36}
            transparent
            depthWrite={false}
            roughness={0.08}
            metalness={0.1}
            reflectivity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </RoundedBox>

        {/* Inner Electric Turquoise Liquid (leaves thick curved glass bottom!) */}
        <RoundedBox args={[bw * 0.84, bh * 0.78, bd * 0.78]} radius={0.09} smoothness={4} position={[0, -0.10, 0]}>
          <meshStandardMaterial
            color="#00b4c0"
            roughness={0.12}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Front Left-Aligned WILD STONE + Vertical EDGE Print */}
        <mesh position={[0, -0.14, bd / 2 + 0.016]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={wsFrontTex}
            transparent
            alphaTest={0.05}
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>

        {/* Back Regulatory Sticker */}
        <mesh position={[0, -0.14, -bd / 2 - 0.016]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={wsBackTex}
            transparent
            alphaTest={0.05}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Wide Satin-Matte Black Cylindrical Cap sitting flush on shoulder */}
        <mesh position={[0, -0.14 + bh / 2 + 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.255, 0.255, 0.44, 48]} />
          <meshPhysicalMaterial
            color="#151619"
            metalness={0.22}
            roughness={0.28}
            clearcoat={0.35}
            clearcoatRoughness={0.25}
          />
        </mesh>
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for WILD STONE EDGE (compact rounded-corner cyan-teal glass + wide satin black cap)
  if (isWildStone && wsFrontTex && wsBackTex) {
    const bw = 1.06;
    const bh = 0.96;
    const bd = 0.48;

    return (
      <group scale={scale}>
        {/* Thick Rounded-Corner Electric Cyan-Teal Glass Body */}
        <RoundedBox args={[bw, bh, bd]} radius={0.14} smoothness={6} position={[0, -0.14, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#19e2ea"
            opacity={0.36}
            transparent
            depthWrite={false}
            roughness={0.08}
            metalness={0.1}
            reflectivity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </RoundedBox>

        {/* Inner Electric Turquoise Liquid (leaves thick curved glass bottom!) */}
        <RoundedBox args={[bw * 0.84, bh * 0.78, bd * 0.78]} radius={0.09} smoothness={4} position={[0, -0.10, 0]}>
          <meshStandardMaterial
            color="#00b4c0"
            roughness={0.12}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Front Left-Aligned WILD STONE + Vertical EDGE Print */}
        <mesh position={[0, -0.14, bd / 2 + 0.016]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={wsFrontTex}
            transparent
            alphaTest={0.05}
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>

        {/* Back Regulatory Sticker */}
        <mesh position={[0, -0.14, -bd / 2 - 0.016]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.94]} />
          <meshStandardMaterial
            map={wsBackTex}
            transparent
            alphaTest={0.05}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Wide Satin-Matte Black Cylindrical Cap sitting flush on shoulder */}
        <mesh position={[0, -0.14 + bh / 2 + 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.255, 0.255, 0.44, 48]} />
          <meshPhysicalMaterial
            color="#151619"
            metalness={0.22}
            roughness={0.28}
            clearcoat={0.35}
            clearcoatRoughness={0.25}
          />
        </mesh>
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for KS SPARK (150ml tall steel aerosol can with flush V-notch black cap)
  if (isKs && ksTex) {
    const r = 0.34;
    const bodyH = 1.38;
    const capH = 0.44;
    const bodyY = -0.18;
    const capY = bodyY + bodyH / 2 + capH / 2 + 0.008;

    return (
      <group scale={scale}>
        {/* Tall Straight Steel Aerosol Body (rotated PI so u=0.5 front logo faces +Z) */}
        <mesh position={[0, bodyY, 0]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[r, r, bodyH, 52]} />
          <meshPhysicalMaterial
            map={ksTex}
            metalness={0.58}
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            reflectivity={0.94}
          />
        </mesh>

        {/* Clean Solid Steel Base Disc (prevents texture bleed on bottom face) */}
        <mesh position={[0, bodyY - bodyH / 2 - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r * 0.96, 48]} />
          <meshStandardMaterial color="#8f141b" metalness={0.75} roughness={0.25} />
        </mesh>

        {/* Rolled Steel Bottom Crimp Ring */}
        <mesh position={[0, bodyY - bodyH / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r * 0.96, 0.016, 14, 48]} />
          <meshStandardMaterial color="#b91c1c" metalness={0.8} roughness={0.22} />
        </mesh>

        {/* Flush Glossy Black Actuator Cap (same diameter as can!) */}
        <mesh position={[0, capY, 0]} castShadow>
          <cylinderGeometry args={[r * 0.995, r, capH, 52]} />
          <meshPhysicalMaterial
            color="#0b0b0d"
            metalness={0.28}
            roughness={0.14}
            clearcoat={0.95}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Signature Top Rim & V-Notch Spray Recess */}
        <mesh position={[0, capY + capH / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r * 0.95, 0.014, 12, 48]} />
          <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.2} />
        </mesh>
        <mesh position={[0, capY + capH / 2 - 0.04, r * 0.62]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[r * 0.65, 0.14, 0.14]} />
          <meshStandardMaterial color="#16161a" metalness={0.4} roughness={0.3} />
        </mesh>
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for DENVER HAMILTON (from user's reference photo)
  if (isDenver && denverFrontTex && denverBackTex) {
    const bw = 0.96 * wScale;
    const bh = 1.38 * hScale;
    const bd = 0.46 * wScale;

    return (
      <group scale={scale}>
        {/* Thick Emerald Green Rectangular Glass Outer Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[bw, bh, bd]} />
          <meshPhysicalMaterial
            color="#0f7d2c"
            opacity={0.40}
            transparent
            depthWrite={false}
            roughness={0.08}
            metalness={0.12}
            reflectivity={0.95}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Inner Deep Emerald Fragrance Liquid (leaves thick clear-green glass base at bottom!) */}
        <mesh position={[0, 0.055 * hScale, 0]}>
          <boxGeometry args={[bw * 0.86, bh * 0.82, bd * 0.8]} />
          <meshStandardMaterial
            color="#084718"
            roughness={0.14}
            metalness={0.08}
          />
        </mesh>

        {/* Front Gold Laurel Crest + DENVER + HAMILTON Print */}
        <mesh position={[0, 0, bd / 2 + 0.016]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.96]} />
          <meshStandardMaterial
            map={denverFrontTex}
            transparent
            alphaTest={0.05}
            roughness={0.28}
            metalness={0.35}
          />
        </mesh>

        {/* Back Regulatory Sticker */}
        <mesh position={[0, 0, -bd / 2 - 0.016]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[bw * 0.94, bh * 0.96]} />
          <meshStandardMaterial
            map={denverBackTex}
            transparent
            alphaTest={0.05}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Short Gold Neck Collar */}
        <mesh position={[0, bh / 2 + 0.045, 0]} castShadow>
          <cylinderGeometry args={[0.165, 0.18, 0.09, 36]} />
          <meshStandardMaterial
            color="#ebb93d"
            metalness={0.94}
            roughness={0.15}
          />
        </mesh>

        {/* Sleek Black Cylindrical Cap */}
        <mesh position={[0, bh / 2 + 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.215, 0.215, 0.34, 40]} />
          <meshPhysicalMaterial
            color="#0b0b0d"
            metalness={0.22}
            roughness={0.16}
            clearcoat={0.9}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </group>
    );
  }

  // Dedicated 1:1 faithful 3D structure for FOGG SCENT IMPRESSIO (from user's reference photo)
  if (isFogg) {
    return (
      <group scale={scale}>
        {/* Sleek flat-front cobalt-blue flask body */}
        <mesh
          geometry={outerGeom}
          scale={[1.06, 1, 0.78]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            map={wrapTex}
            metalness={0.35}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.06}
            reflectivity={0.96}
          />
        </mesh>

        {/* Bottom Gold Collar Ring */}
        <mesh
          position={[0, 0.70 * hScale, 0]}
          scale={[1.02, 1, 0.85]}
          castShadow
        >
          <cylinderGeometry args={[0.20, 0.21, 0.09, 40]} />
          <meshStandardMaterial
            color="#ebb93d"
            metalness={0.94}
            roughness={0.15}
          />
        </mesh>

        {/* Middle Glossy Black Cap Cylinder */}
        <mesh
          position={[0, 0.89 * hScale, 0]}
          scale={[1.02, 1, 0.85]}
          castShadow
        >
          <cylinderGeometry args={[0.245, 0.25, 0.31, 40]} />
          <meshPhysicalMaterial
            color="#0b0b0d"
            metalness={0.25}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Top Stepped Gold Crown */}
        <mesh
          position={[0, 1.07 * hScale, 0]}
          scale={[1.02, 1, 0.85]}
          castShadow
        >
          <cylinderGeometry args={[0.19, 0.195, 0.08, 40]} />
          <meshStandardMaterial
            color="#f0c44d"
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group scale={scale}>
      {isOpaqueBody ? (
        <mesh geometry={outerGeom} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={wrapTex}
            metalness={0.62}
            roughness={0.24}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
            reflectivity={0.95}
          />
        </mesh>
      ) : (
        <>
          <mesh geometry={outerGeom} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={fragrance.glassTint}
              transmission={0.86}
              opacity={1}
              transparent
              roughness={0.06}
              ior={1.52}
              thickness={0.68}
              reflectivity={0.94}
              clearcoat={1}
              clearcoatRoughness={0.04}
              attenuationColor={fragrance.glassTint}
              attenuationDistance={2.2}
            />
          </mesh>

          <mesh geometry={liquidGeom} position={[0, -0.04, 0]}>
            <meshStandardMaterial
              color={fragrance.liquidColor}
              roughness={0.15}
              metalness={0.05}
            />
          </mesh>

          <mesh geometry={labelShellGeom}>
            <meshStandardMaterial
              map={wrapTex}
              transparent
              alphaTest={0.05}
              roughness={0.3}
              metalness={0.18}
            />
          </mesh>
        </>
      )}

      <mesh position={[0, bottomY, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[rimRadius * 0.92, 0.018, 16, 48]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.14} />
      </mesh>

      <mesh position={[0, shoulderY, 0]} castShadow>
        <cylinderGeometry args={[0.175 * wScale, 0.19 * wScale, 0.09, 36]} />
        <meshStandardMaterial
          color={fragrance.capStyle === "gold" ? "#e8c054" : "#d9dfe6"}
          metalness={0.94}
          roughness={0.15}
        />
      </mesh>

      <mesh position={[0, capY, 0]} castShadow>
        <cylinderGeometry args={[0.23 * wScale, 0.25 * wScale, 0.35, 40]} />
        <meshPhysicalMaterial
          {...capProps}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh position={[0, capY + 0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.215 * wScale, 0.013, 12, 40]} />
        <meshStandardMaterial
          color={fragrance.capStyle === "obsidian" ? "#d91424" : "#f1f5f9"}
          metalness={0.88}
          roughness={0.16}
        />
      </mesh>

      <mesh position={[0, capY + 0.04, 0.235 * wScale]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.03, 20]} />
        <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
};
