import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Compass } from 'lucide-react';
import { Language, InteriorArtifact } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { INTERIOR_ARTIFACTS } from '../data/yurtContent';

interface VirtualYurtTourProps {
  language: Language;
}

// Paints a rich 360-degree equirectangular/cylindrical interior painting of a Kyrgyz yurt
function paintYurtPanoramaTexture(): HTMLCanvasElement {
  const W = 2048;
  const H = 800;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Vertical bands:
  // 0..180: Open alpine sky seen through Tündük + upper dome ceiling
  // 180..360: Curved Uuk roof poles + woven boo bands
  // 360..540: Kerege lattice walls + interior wall hangings + chests + doorway at edges
  // 540..800: Shyrdak & Ala-kiyiz felt carpet floor + Dastorkon

  // 1. Upper dome felt & Tündük zenith sky
  const domeGrad = ctx.createLinearGradient(0, 0, 0, 380);
  domeGrad.addColorStop(0, '#1B4B75'); // Alpine sky zenith
  domeGrad.addColorStop(0.22, '#5F8EB3');
  domeGrad.addColorStop(0.28, '#3B281B'); // Tunduk rim shadow
  domeGrad.addColorStop(0.38, '#D7C1A1'); // Warm inner felt under sunlight
  domeGrad.addColorStop(1, '#B39874');
  ctx.fillStyle = domeGrad;
  ctx.fillRect(0, 0, W, 380);

  // Tündük crossed chambarak wooden arcs at zenith
  ctx.strokeStyle = '#6E4426';
  ctx.lineWidth = 10;
  for (let i = 0; i < 6; i++) {
    const x = (i / 6) * W;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 140, 210);
    ctx.stroke();
  }
  // Tündük ring horizon band
  ctx.fillStyle = '#5E381E';
  ctx.fillRect(0, 195, W, 18);

  // Curved Kyrgyz Uuk roof poles radiating across 360°
  const uukCount = 48;
  for (let i = 0; i < uukCount; i++) {
    const x = (i / uukCount) * W;
    ctx.strokeStyle = '#7F4F2B';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x, 212);
    ctx.quadraticCurveTo(x + 6, 315, x, 375);
    ctx.stroke();

    ctx.strokeStyle = '#B88456';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x - 2, 212);
    ctx.lineTo(x - 2, 375);
    ctx.stroke();
  }

  // Decorative woven Tekirich / Boo strip around the eaves (y = 355..385)
  ctx.fillStyle = '#963E32';
  ctx.fillRect(0, 358, W, 28);
  ctx.fillStyle = '#E9D8B8';
  for (let x = 0; x < W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x + 10, 372);
    ctx.lineTo(x + 24, 362);
    ctx.lineTo(x + 38, 372);
    ctx.lineTo(x + 24, 382);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Wall band (Kerege lattice against warm felt)
  const wallGrad = ctx.createLinearGradient(0, 386, 0, 560);
  wallGrad.addColorStop(0, '#C8B496');
  wallGrad.addColorStop(1, '#A69072');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 386, W, 174);

  // Kerege diamond willow grid across full 360°
  ctx.strokeStyle = '#7A4D2A';
  ctx.lineWidth = 4;
  for (let x = -180; x < W + 180; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 386);
    ctx.lineTo(x + 120, 560);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 120, 386);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }

  // Center of canvas (x = W/2 = 1024) corresponds to yaw = 0° (TÖR — Place of Honor!)
  const torX = W / 2;

  // Tush Kiyiz embroidered wall tapestry at Tör (yaw ~ -16° to +16°)
  const tkX = torX - 180;
  ctx.fillStyle = '#172D27';
  ctx.fillRect(tkX, 396, 260, 128);
  ctx.strokeStyle = '#963E32';
  ctx.lineWidth = 10;
  ctx.strokeRect(tkX + 8, 404, 244, 112);
  ctx.strokeStyle = '#E9D8B8';
  ctx.lineWidth = 3;
  for (let cx = tkX + 45; cx < tkX + 230; cx += 58) {
    ctx.beginPath();
    ctx.arc(cx, 460, 18, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sandyk wooden chests + stacked Jük quilts at Tör (yaw ~ 10°)
  ctx.fillStyle = '#5B341B';
  ctx.fillRect(torX - 65, 502, 165, 58);
  ctx.strokeStyle = '#E9D8B8';
  ctx.lineWidth = 2;
  ctx.strokeRect(torX - 58, 508, 151, 46);
  // Folded quilts (Jük)
  const quiltColors = ['#963E32', '#172D27', '#D6B178', '#7B2F25'];
  quiltColors.forEach((col, idx) => {
    ctx.fillStyle = col;
    ctx.fillRect(torX - 55, 490 - idx * 13, 145, 11);
  });

  // Er Jak (Men's Side at yaw ~ -115° => x ~ 1024 - (115/360)*2048 = 370)
  const erX = 370;
  ctx.fillStyle = '#8F5A2E';
  ctx.beginPath();
  ctx.ellipse(erX, 465, 16, 28, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(erX - 5, 412, 8, 48); // Komuz neck!
  // Saddle resting below
  ctx.fillStyle = '#4A2B16';
  ctx.fillRect(erX - 55, 520, 75, 36);

  // Epchi Jak (Women's Side at yaw ~ +112° => x ~ 1024 + (112/360)*2048 = 1661)
  const epchiX = 1661;
  // Chygdan woven reed screen
  ctx.fillStyle = '#D9C096';
  ctx.fillRect(epchiX - 95, 405, 190, 145);
  ctx.strokeStyle = '#963E32';
  ctx.lineWidth = 3;
  for (let rx = epchiX - 80; rx < epchiX + 90; rx += 22) {
    ctx.beginPath();
    ctx.moveTo(rx, 412);
    ctx.lineTo(rx + 10, 475);
    ctx.lineTo(rx, 540);
    ctx.stroke();
  }
  // Leather Sabaa churn
  ctx.fillStyle = '#4A2A15';
  ctx.beginPath();
  ctx.ellipse(epchiX - 35, 536, 22, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bosogo Carved Doorway at ±180° (split cleanly at x=0 and x=W)
  const drawDoorHalf = (dx: number, dw: number) => {
    ctx.fillStyle = '#739AB8'; // Open doorway glimpse of alpine sky
    ctx.fillRect(dx, 404, dw, 110);
    ctx.fillStyle = '#4D6B44'; // Distant pasture
    ctx.fillRect(dx, 514, dw, 46);
    ctx.strokeStyle = '#5B341B';
    ctx.lineWidth = 14;
    ctx.strokeRect(dx, 400, dw, 160);
  };
  drawDoorHalf(0, 70);
  drawDoorHalf(W - 70, 70);

  // 3. Floor Carpets (Shyrdak & Ala-kiyiz)
  const floorGrad = ctx.createLinearGradient(0, 560, 0, H);
  floorGrad.addColorStop(0, '#783228');
  floorGrad.addColorStop(0.45, '#963E32');
  floorGrad.addColorStop(1, '#58211A');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 560, W, H - 560);

  // Shyrdak repeating Kochkor Muyuz mosaic across floor
  ctx.strokeStyle = '#E9D8B8';
  ctx.lineWidth = 4;
  for (let x = 0; x < W; x += 128) {
    ctx.strokeRect(x + 12, 578, 104, 190);
    ctx.fillStyle = '#172D27';
    ctx.beginPath();
    ctx.arc(x + 64, 650, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Ala-kiyiz soft natural felt carpet on left perimeter (yaw ~ -68° => x ~ 637)
  ctx.fillStyle = '#DFD0B5';
  ctx.beginPath();
  ctx.ellipse(637, 655, 110, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#986B45';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Dastorkon ceremonial cloth & boorsok spread (yaw ~ +48° => x ~ 1297)
  const dastX = 1297;
  ctx.fillStyle = '#F6F0E5';
  ctx.fillRect(dastX - 115, 610, 230, 110);
  ctx.strokeStyle = '#963E32';
  ctx.lineWidth = 4;
  ctx.strokeRect(dastX - 108, 616, 216, 98);
  // Bowls of golden boorsok & tea pialas
  ctx.fillStyle = '#C98A3A';
  ctx.beginPath();
  ctx.arc(dastX, 665, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#172D27';
  [-65, 65].forEach((ox) => {
    ctx.beginPath();
    ctx.arc(dastX + ox, 665, 12, 0, Math.PI * 2);
    ctx.fill();
  });

  return canvas;
}

export const VirtualYurtTour: React.FC<VirtualYurtTourProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panoramaRef = useRef<HTMLCanvasElement | null>(null);

  const [yaw, setYaw] = useState(0); // -180..180 deg, 0 = Tör
  const [pitch, setPitch] = useState(-4); // -25..42 deg
  const [fov, setFov] = useState(72); // 48..92 deg
  const [selectedArtifact, setSelectedArtifact] = useState<InteriorArtifact>(
    INTERIOR_ARTIFACTS[0]
  );

  const dragState = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  // Paint panorama source once
  useEffect(() => {
    panoramaRef.current = paintYurtPanoramaTexture();
  }, []);

  // Render panoramic slice onto visible viewport canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const pano = panoramaRef.current;
    if (!canvas || !pano) return;

    const container = viewportRef.current;
    const width = container?.clientWidth || 960;
    const height = container?.clientHeight || 520;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pw = pano.width;
    const ph = pano.height;

    // Horizontal span in source pixels corresponding to fov
    const srcW = (fov / 360) * pw;
    const vFov = fov * (height / width) * 0.85;
    const srcH = Math.min(ph, (vFov / 120) * ph);

    // Center X in panorama (yaw=0 maps to pw/2)
    const normYaw = (((yaw + 180) % 360) + 360) % 360;
    const centerX = (normYaw / 360) * pw;
    const startX = centerX - srcW / 2;

    // Center Y based on pitch (-30..45)
    const pitchNorm = (45 - pitch) / 90; // 0 at top (+45°), 1 at bottom (-45°)
    const maxStartY = Math.max(0, ph - srcH);
    const startY = Math.max(0, Math.min(maxStartY, pitchNorm * maxStartY));

    ctx.clearRect(0, 0, width, height);

    // Draw wrapped horizontal slices so 360° seam wraps seamlessly
    const drawSlice = (sx: number, sw: number, dx: number, dw: number) => {
      ctx.drawImage(pano, sx, startY, sw, srcH, dx, 0, dw, height);
    };

    if (startX < 0) {
      const leftOver = -startX;
      const dxMid = (leftOver / srcW) * width;
      drawSlice(pw - leftOver, leftOver, 0, dxMid);
      drawSlice(0, srcW - leftOver, dxMid, width - dxMid);
    } else if (startX + srcW > pw) {
      const firstPart = pw - startX;
      const dxMid = (firstPart / srcW) * width;
      drawSlice(startX, firstPart, 0, dxMid);
      drawSlice(0, srcW - firstPart, dxMid, width - dxMid);
    } else {
      drawSlice(startX, srcW, 0, width);
    }

    // Subtle warm interior vignette
    const vig = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.25,
      width / 2,
      height / 2,
      width * 0.72
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(23,20,16,0.32)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
  }, [yaw, pitch, fov]);

  // Handle resize
  useEffect(() => {
    const onResize = () => setYaw((y) => y + 0.0001);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragState.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.lastX;
    const dy = e.clientY - dragState.current.lastY;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;

    setYaw((prev) => {
      let next = prev - dx * 0.28;
      if (next > 180) next -= 360;
      if (next < -180) next += 360;
      return next;
    });
    setPitch((prev) => Math.max(-28, Math.min(44, prev + dy * 0.22)));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    dragState.current.active = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const projectHotspot = (artifact: InteriorArtifact) => {
    let deltaYaw = artifact.yaw - yaw;
    if (deltaYaw > 180) deltaYaw -= 360;
    if (deltaYaw < -180) deltaYaw += 360;

    if (Math.abs(deltaYaw) > fov * 0.56) return null;

    const xPct = 50 + (deltaYaw / fov) * 100;
    const vSpan = 48 * (fov / 72);
    const deltaPitch = artifact.pitch - pitch;
    const yPct = 50 - (deltaPitch / vSpan) * 50;

    if (yPct < 6 || yPct > 94) return null;
    return { xPct, yPct };
  };

  const focusArtifact = (artifact: InteriorArtifact) => {
    setSelectedArtifact(artifact);
    setYaw(artifact.yaw);
    setPitch(Math.max(-22, Math.min(38, artifact.pitch)));
  };

  return (
    <section id="tour" className="py-20 sm:py-28 bg-[#17243B] text-[#F6F0E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E9D8B8] mb-2">
            {t.tour.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F6F0E5] mb-4">
            {t.tour.title}
          </h2>
          <p className="text-base text-[#F6F0E5]/80 leading-relaxed">{t.tour.subtitle}</p>
        </div>

        {/* 360° Interactive Panoramic Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative h-[440px] sm:h-[520px] rounded-xl overflow-hidden border border-[#E9D8B8]/25 cursor-grab active:cursor-grabbing select-none touch-none bg-[#172D27]"
        >
          <canvas ref={canvasRef} className="w-full h-full block" />

          {/* Top Bar: Hint & Tör Compass */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <div className="px-3 py-1.5 rounded-md bg-[#17243B]/85 text-[#E9D8B8] text-xs font-medium">
              {t.tour.dragHint}
            </div>
            <div className="px-3 py-1.5 rounded-md bg-[#17243B]/85 text-[#E9D8B8] text-xs font-mono tabular-nums flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#963E32]" />
              <span>
                {t.tour.compassNorth} · {Math.round(yaw)}°
              </span>
            </div>
          </div>

          {/* Projected Interactive Object Hotspots */}
          {INTERIOR_ARTIFACTS.map((art) => {
            const pos = projectHotspot(art);
            if (!pos) return null;
            const active = selectedArtifact.id === art.id;
            return (
              <button
                key={art.id}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  focusArtifact(art);
                }}
                style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3 py-1.5 rounded-md text-xs font-semibold border transition-transform hover:scale-105 whitespace-nowrap shadow-md min-h-[34px] ${
                  active
                    ? 'bg-[#963E32] text-[#F6F0E5] border-[#E9D8B8]'
                    : 'bg-[#17243B]/90 text-[#E9D8B8] border-[#E9D8B8]/40 hover:bg-[#172D27]'
                }`}
              >
                {art.kyrgyzName}
              </button>
            );
          })}

          {/* Bottom Camera Controls */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute bottom-4 right-4 z-10 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setFov((f) => Math.max(46, f - 10))}
              aria-label={t.tour.zoomIn}
              className="p-2.5 rounded-md bg-[#17243B]/90 border border-[#E9D8B8]/25 text-[#E9D8B8] hover:bg-[#172D27] min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFov((f) => Math.min(94, f + 10))}
              aria-label={t.tour.zoomOut}
              className="p-2.5 rounded-md bg-[#17243B]/90 border border-[#E9D8B8]/25 text-[#E9D8B8] hover:bg-[#172D27] min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYaw(0);
                setPitch(-4);
                setFov(72);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#17243B]/90 border border-[#E9D8B8]/25 text-[#E9D8B8] hover:bg-[#172D27] text-xs font-medium min-h-[40px] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.tour.resetView}</span>
            </button>
          </div>
        </div>

        {/* Artifact Selector Tabs & Detailed Curatorial Object Record */}
        <div className="mt-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {INTERIOR_ARTIFACTS.map((art) => {
              const active = art.id === selectedArtifact.id;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => focusArtifact(art)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#E9D8B8] text-[#172D27] border-[#E9D8B8]'
                      : 'bg-[#172D27]/60 text-[#F6F0E5]/85 border-[#E9D8B8]/20 hover:border-[#E9D8B8]/60'
                  }`}
                >
                  {art.kyrgyzName}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#E9D8B8]/20 bg-[#172D27]/65 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <div className="text-xs uppercase tracking-widest text-[#E9D8B8]/70 mb-1">
                  {t.tour.zoneLabel} · {selectedArtifact.zone[language]}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E9D8B8]">
                  {selectedArtifact.kyrgyzName}
                </h3>
                <p className="text-sm text-[#F6F0E5]/75 mt-1">
                  {selectedArtifact.englishName}
                </p>
              </div>

              <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-[#E9D8B8]/15 pt-5 lg:pt-0 lg:pl-8">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#E9D8B8]/75">
                    {t.tour.materialLabel}
                  </dt>
                  <dd className="text-sm text-[#F6F0E5]/90 mt-1.5 leading-relaxed">
                    {selectedArtifact.material[language]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#E9D8B8]/75">
                    {t.tour.functionLabel}
                  </dt>
                  <dd className="text-sm text-[#F6F0E5]/90 mt-1.5 leading-relaxed">
                    {selectedArtifact.functionText[language]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#E9D8B8]">
                    {t.tour.significanceLabel}
                  </dt>
                  <dd className="text-sm text-[#F6F0E5]/90 mt-1.5 leading-relaxed">
                    {selectedArtifact.culturalSignificance[language]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
