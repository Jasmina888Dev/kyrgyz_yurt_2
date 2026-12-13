import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, Eye, EyeOff, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { Language, YurtPartId } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { YURT_COMPONENTS } from '../data/yurtContent';
import { buildKyrgyzYurtScene, YurtAssemblyRefs } from '../three/yurtProcedural';
import { OrnamentDivider } from './KyrgyzOrnaments';

interface YurtExplorer3DProps {
  language: Language;
  selectedPart: YurtPartId;
  onSelectPart: (partId: YurtPartId) => void;
}

const DEFAULT_CAM_POS = new THREE.Vector3(6.2, 4.1, 7.2);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.85, 0);

// Reusable temp vectors for zero-GC animation loop
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();

export const YurtExplorer3D: React.FC<YurtExplorer3DProps> = ({
  language,
  selectedPart,
  onSelectPart,
}) => {
  const t = UI_TRANSLATIONS[language];
  const containerRef = useRef<HTMLDivElement>(null);

  const [exploded, setExploded] = useState(false);
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [hideFelt, setHideFelt] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isLoading3D, setIsLoading3D] = useState(true);

  // Refs synced to Three.js render loop without tearing down canvas
  const explodeTargetRef = useRef(0);
  const hideFeltRef = useRef(false);
  const selectedPartRef = useRef<YurtPartId>(selectedPart);
  const onSelectPartRef = useRef(onSelectPart);
  const resetCamFlagRef = useRef(false);
  const requestRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    onSelectPartRef.current = onSelectPart;
  }, [onSelectPart]);

  useEffect(() => {
    const next = exploded ? Math.max(explodeFactor, 0.85) : 0;
    if (exploded && explodeFactor === 0) setExplodeFactor(0.85);
    if (!exploded && explodeFactor !== 0) setExplodeFactor(0);
    explodeTargetRef.current = next;
    requestRenderRef.current();
  }, [exploded]);

  useEffect(() => {
    explodeTargetRef.current = explodeFactor;
    requestRenderRef.current();
  }, [explodeFactor]);

  useEffect(() => {
    hideFeltRef.current = hideFelt;
    requestRenderRef.current();
  }, [hideFelt]);

  useEffect(() => {
    selectedPartRef.current = selectedPart;
    requestRenderRef.current();
  }, [selectedPart]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect software WebGL per threejs/SKILL.md
    let isSoftwareGl = false;
    let hasWebGL = true;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        hasWebGL = false;
      } else {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL) {
      setWebglFailed(true);
      setIsLoading3D(false);
      return;
    }

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 560;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const horizonColor = new THREE.Color(0xdccbb0);
    scene.background = horizonColor;
    scene.fog = new THREE.FogExp2(0xdccbb0, 0.022);

    // Studio environment via PMREMGenerator + RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.copy(DEFAULT_CAM_POS);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.6;
    controls.maxDistance = 15.5;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.12;

    // 3-Point Warm Golden Hour Lighting + Hearth Light
    const hemiLight = new THREE.HemisphereLight(0xf6f0e5, 0x3b4a3c, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe1b8, 2.2);
    sunLight.position.set(8, 11, 7);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 30;
    const d = 6;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xa3b9d1, 0.75);
    rimLight.position.set(-7, 5, -8);
    scene.add(rimLight);

    const hearthLight = new THREE.PointLight(0xff8c3b, 2.0, 6.5, 1.8);
    hearthLight.position.set(0, 0.7, 0);
    scene.add(hearthLight);

    // Alpine Jailoo Meadow & Contact Shadow Grounding
    const meadowGeo = new THREE.CircleGeometry(32, 64);
    meadowGeo.rotateX(-Math.PI / 2);
    const meadowMat = new THREE.MeshStandardMaterial({
      color: 0x4f5f46,
      roughness: 0.96,
      metalness: 0.0,
    });
    const meadowMesh = new THREE.Mesh(meadowGeo, meadowMat);
    meadowMesh.receiveShadow = true;
    scene.add(meadowMesh);

    // Distant Tien Shan mountain silhouettes ring
    const ridgeGroup = new THREE.Group();
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0x5c6970,
      roughness: 0.95,
      metalness: 0.0,
    });
    const peakGeo = new THREE.ConeGeometry(4.2, 5.2, 5);
    const peakCount = 16;
    const peaks = new THREE.InstancedMesh(peakGeo, peakMat, peakCount);
    const peakDummy = new THREE.Object3D();
    for (let i = 0; i < peakCount; i++) {
      const ang = (i / peakCount) * Math.PI * 2;
      const dist = 23 + (i % 3) * 2.4;
      peakDummy.position.set(Math.cos(ang) * dist, 1.8, Math.sin(ang) * dist);
      peakDummy.rotation.set(0, ang * 1.7, 0);
      peakDummy.scale.set(1.2 + (i % 3) * 0.45, 0.9 + (i % 4) * 0.35, 1.1);
      peakDummy.updateMatrix();
      peaks.setMatrixAt(i, peakDummy.matrix);
    }
    peaks.instanceMatrix.needsUpdate = true;
    peaks.computeBoundingSphere();
    ridgeGroup.add(peaks);
    scene.add(ridgeGroup);

    // Build Authentic Kyrgyz Yurt
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const yurt: YurtAssemblyRefs = buildKyrgyzYurtScene(maxAnisotropy);
    scene.add(yurt.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster for component hover & click
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let hoveredPart: YurtPartId | null = null;
    let pointerDownPos = { x: 0, y: 0 };
    let lastMoveTime = 0;

    // Animation state
    let explodeCurrent = 0;
    let feltVisibilityCurrent = 1;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTickTime = performance.now();
    let isDisposed = false;

    const applyVisualHighlight = () => {
      const activeId = selectedPartRef.current;
      (Object.keys(yurt.parts) as YurtPartId[]).forEach((pid) => {
        const isSelected = pid === activeId;
        const isHovered = pid === hoveredPart && !isSelected;
        yurt.parts[pid].traverse((obj) => {
          const m = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (m && 'emissive' in m) {
            if (isSelected) {
              m.emissive.setHex(0x963e32);
              m.emissiveIntensity = 0.28;
            } else if (isHovered) {
              m.emissive.setHex(0x986b45);
              m.emissiveIntensity = 0.2;
            } else {
              m.emissive.setHex(0x000000);
              m.emissiveIntensity = 0;
            }
          }
        });
      });
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (isDisposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, Math.max(0.001, (now - lastTickTime) / 1000));
        lastTickTime = now;

        // Smooth exponential damping for Exploded View
        const expGoal = explodeTargetRef.current;
        explodeCurrent = THREE.MathUtils.damp(explodeCurrent, expGoal, 5.5, delta);
        const expMoving = Math.abs(explodeCurrent - expGoal) > 0.002;
        if (!expMoving) explodeCurrent = expGoal;

        // Apply authentic architectural separation offsets
        yurt.parts.kerege.position.y = 0.04 * explodeCurrent;
        yurt.parts.bosogo.position.z = 1.35 * explodeCurrent;
        yurt.parts.uuk.position.y = 1.45 * explodeCurrent;
        yurt.parts.tunduk.position.y = 2.85 * explodeCurrent;
        yurt.parts.tunduk_jabuu.position.y = 3.75 * explodeCurrent;

        // Tuurduk halves open laterally along X
        const feltKids = yurt.parts.tuurduk.children;
        if (feltKids.length >= 3) {
          feltKids[0].position.x = 1.35 * explodeCurrent;
          feltKids[1].position.x = -1.35 * explodeCurrent;
          feltKids[2].position.z = -1.15 * explodeCurrent;
          feltKids[2].position.y = 1.51 + 0.35 * explodeCurrent;
        }

        // Uzuk roof halves rise and separate slightly
        const uzukKids = yurt.parts.uzuk.children;
        if (uzukKids.length >= 2) {
          uzukKids[0].position.set(-0.65 * explodeCurrent, 2.25 * explodeCurrent, 0);
          uzukKids[1].position.set(0.65 * explodeCurrent, 2.25 * explodeCurrent, 0);
          for (let i = 2; i < uzukKids.length; i++) {
            uzukKids[i].position.y = 2.25 * explodeCurrent;
          }
        }

        // Smooth felt cutaway transition
        const feltGoal = hideFeltRef.current ? 0 : 1;
        feltVisibilityCurrent = THREE.MathUtils.damp(feltVisibilityCurrent, feltGoal, 7.0, delta);
        const feltMoving = Math.abs(feltVisibilityCurrent - feltGoal) > 0.01;
        if (!feltMoving) feltVisibilityCurrent = feltGoal;

        const feltPartIds: YurtPartId[] = ['tuurduk', 'uzuk', 'tunduk_jabuu'];
        feltPartIds.forEach((pid) => {
          yurt.parts[pid].visible = feltVisibilityCurrent > 0.04;
          yurt.parts[pid].traverse((obj) => {
            const m = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
            if (m && 'opacity' in m) {
              m.transparent = feltVisibilityCurrent < 0.99;
              m.opacity = feltVisibilityCurrent;
            }
          });
        });

        // Smooth camera reset if requested
        let camMoving = false;
        if (resetCamFlagRef.current) {
          _camGoal.copy(DEFAULT_CAM_POS);
          _targetGoal.copy(DEFAULT_TARGET);
          camera.position.lerp(_camGoal, 1 - Math.exp(-6 * delta));
          controls.target.lerp(_targetGoal, 1 - Math.exp(-6 * delta));
          if (
            camera.position.distanceTo(_camGoal) < 0.03 &&
            controls.target.distanceTo(_targetGoal) < 0.03
          ) {
            camera.position.copy(_camGoal);
            controls.target.copy(_targetGoal);
            resetCamFlagRef.current = false;
          } else {
            camMoving = true;
          }
        }

        applyVisualHighlight();
        const dampingActive = controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || expMoving || feltMoving || camMoving || dampingActive) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    requestRenderRef.current = requestRender;

    const onControlsChange = () => requestRender();
    const onControlsStart = () => {
      resetCamFlagRef.current = false;
    };
    controls.addEventListener('change', onControlsChange);
    controls.addEventListener('start', onControlsStart);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickPart = (clientX: number, clientY: number): YurtPartId | null => {
      updatePointer(clientX, clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(yurt.interactableMeshes, false);
      for (const hit of hits) {
        const pid = hit.object.userData.partId as YurtPartId | undefined;
        if (!pid) continue;
        // Skip hidden felt proxies if felt is turned off
        if (
          hideFeltRef.current &&
          (pid === 'tuurduk' || pid === 'uzuk' || pid === 'tunduk_jabuu')
        ) {
          continue;
        }
        return pid;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragged camera, not a click
      const hitPart = pickPart(e.clientX, e.clientY);
      if (hitPart) {
        onSelectPartRef.current(hitPart);
        requestRender();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveTime < 60) return;
      lastMoveTime = now;
      const hit = pickPart(e.clientX, e.clientY);
      if (hit !== hoveredPart) {
        hoveredPart = hit;
        renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
        requestRender();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    // Initial render
    setIsLoading3D(false);
    requestRender();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('change', onControlsChange);
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();

      // Dispose all procedural resources
      yurt.disposables.geometries.forEach((g) => g.dispose());
      yurt.disposables.materials.forEach((m) => m.dispose());
      yurt.disposables.textures.forEach((tx) => tx.dispose());
      meadowGeo.dispose();
      meadowMat.dispose();
      peakGeo.dispose();
      peakMat.dispose();
      envRT.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeInfo =
    YURT_COMPONENTS.find((c) => c.id === selectedPart) || YURT_COMPONENTS[0];

  const handleResetCamera = () => {
    resetCamFlagRef.current = true;
    requestRenderRef.current();
  };

  return (
    <section id="explore" className="py-20 sm:py-28 bg-[#F6F0E5] text-[#172D27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#963E32] mb-2">
            {t.explorer.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#172D27] mb-4">
            {t.explorer.title}
          </h2>
          <p className="text-base text-[#172D27]/80 leading-relaxed">{t.explorer.subtitle}</p>
        </div>

        {/* Full-Width Unobstructed 3D Viewport with Collapsible Bottom Dock */}
        <div className="relative rounded-xl overflow-hidden border border-[#986B45]/25 bg-[#DCCBB0] shadow-sm">
          {/* Top-left subtle interaction cue (keeps center 3D model unobstructed) */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <div className="px-3 py-1.5 rounded-md bg-[#17243B]/85 text-[#F6F0E5] text-xs font-medium">
              {t.explorer.interactionHint}
            </div>
          </div>

          {isLoading3D && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#DCCBB0]">
              <div className="text-sm font-medium text-[#172D27]">Loading 3D Model…</div>
            </div>
          )}

          {webglFailed ? (
            /* Graceful SVG Architectural Diagram Fallback for devices without WebGL */
            <div className="h-[480px] sm:h-[580px] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#E9D8B8] to-[#D4C09E]">
              <p className="text-xs uppercase tracking-widest text-[#963E32] mb-4">
                {t.explorer.fallbackNotice}
              </p>
              <svg viewBox="0 0 420 260" className="w-full max-w-lg h-auto">
                <ellipse cx="210" cy="222" rx="155" ry="20" fill="#172D27" fillOpacity="0.12" />
                {/* Kerege */}
                <rect
                  x="75"
                  y="145"
                  width="270"
                  height="75"
                  rx="6"
                  fill="#F6F0E5"
                  stroke="#986B45"
                  strokeWidth="3"
                  onClick={() => onSelectPart('kerege')}
                  className="cursor-pointer"
                />
                {/* Dome / Uzuk */}
                <path
                  d="M75 145 Q115 80 175 62 L245 62 Q305 80 345 145 Z"
                  fill="#E9D8B8"
                  stroke="#986B45"
                  strokeWidth="3"
                  onClick={() => onSelectPart('uzuk')}
                  className="cursor-pointer"
                />
                {/* Tunduk */}
                <ellipse
                  cx="210"
                  cy="62"
                  rx="36"
                  ry="10"
                  fill="#963E32"
                  onClick={() => onSelectPart('tunduk')}
                  className="cursor-pointer"
                />
                {/* Door Bosogo */}
                <rect
                  x="188"
                  y="156"
                  width="44"
                  height="64"
                  fill="#986B45"
                  onClick={() => onSelectPart('bosogo')}
                  className="cursor-pointer"
                />
              </svg>
            </div>
          ) : (
            <div
              ref={containerRef}
              className="w-full h-[480px] sm:h-[600px] lg:h-[640px] touch-none"
              aria-label="Interactive 3D Kyrgyz Yurt Explorer"
            />
          )}

          {/* Collapsible Bottom Control Dock (Zero backdrop-blur over WebGL, center unobstructed) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[min(940px,94%)] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-md bg-[#17243B]/92 text-[#E9D8B8] text-xs font-medium border border-b-0 border-[#E9D8B8]/20 hover:bg-[#17243B] transition-colors whitespace-nowrap"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>{t.explorer.showControls}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>{t.explorer.hideControls}</span>
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="w-full rounded-lg bg-[#17243B]/92 border border-[#E9D8B8]/20 px-4 py-3 text-[#F6F0E5] shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Primary Exploded View Toggle */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setExploded((prev) => !prev)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                        exploded
                          ? 'bg-[#963E32] text-[#F6F0E5]'
                          : 'bg-[#E9D8B8] text-[#172D27] hover:bg-[#F6F0E5]'
                      }`}
                    >
                      <Layers className="w-4 h-4 shrink-0" />
                      <span>
                        {exploded ? t.explorer.assembledView : t.explorer.explodedView}
                      </span>
                    </button>

                    <label className="flex items-center gap-2 text-xs text-[#E9D8B8]">
                      <span className="whitespace-nowrap">{t.explorer.explodeAmount}</span>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={explodeFactor}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setExplodeFactor(val);
                          if (val > 0.05 && !exploded) setExploded(true);
                          if (val === 0 && exploded) setExploded(false);
                        }}
                        className="w-24 sm:w-32 accent-[#963E32] cursor-pointer"
                      />
                    </label>
                  </div>

                  {/* Secondary View Tools */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHideFelt((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#E9D8B8]/25 bg-[#172D27]/70 hover:bg-[#172D27] text-xs font-medium text-[#F6F0E5] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      {hideFelt ? (
                        <Eye className="w-3.5 h-3.5 text-[#E9D8B8]" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-[#E9D8B8]" />
                      )}
                      <span>{hideFelt ? t.explorer.restoreFelt : t.explorer.cutawayFelt}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetCamera}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#E9D8B8]/25 bg-[#172D27]/70 hover:bg-[#172D27] text-xs font-medium text-[#F6F0E5] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#E9D8B8]" />
                      <span>{t.explorer.resetCamera}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Component Selector Strip + Curatorial Specification Sheet */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="Yurt architectural components"
            className="flex flex-wrap gap-2 mb-6"
          >
            {YURT_COMPONENTS.map((comp) => {
              const active = comp.id === selectedPart;
              return (
                <button
                  key={comp.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectPart(comp.id)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#172D27] text-[#F6F0E5] border-[#172D27]'
                      : 'bg-white/60 text-[#172D27] border-[#986B45]/25 hover:border-[#963E32]/60'
                  }`}
                >
                  <span className="font-mono text-xs opacity-70 mr-1.5 tabular-nums">
                    {comp.order}
                  </span>
                  {comp.kyrgyzName}
                </button>
              );
            })}
          </div>

          {/* Museum Accession Specimen Sheet */}
          <div className="rounded-xl border border-[#986B45]/25 bg-[#FBF8F2] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-[#963E32] mb-2 tabular-nums">
                  <span>
                    {t.architecture.layerPrefix} {activeInfo.order}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeInfo.dimensions[language]}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172D27]">
                  {activeInfo.kyrgyzName}
                </h3>
                <p className="text-sm font-medium text-[#986B45] mt-1 mb-4">
                  {activeInfo.englishName}
                </p>
                <p className="text-base text-[#172D27]/85 leading-relaxed max-w-2xl">
                  {activeInfo.description[language]}
                </p>
              </div>

              <dl className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-[#986B45]/20 pt-5 lg:pt-0 lg:pl-8">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#986B45]">
                    {t.explorer.materialLabel}
                  </dt>
                  <dd className="text-sm text-[#172D27] mt-1 leading-relaxed">
                    {activeInfo.material[language]}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#986B45]/15">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#986B45]">
                    {t.explorer.functionLabel}
                  </dt>
                  <dd className="text-sm text-[#172D27] mt-1 leading-relaxed">
                    {activeInfo.functionText[language]}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#986B45]/15">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#963E32]">
                    {t.explorer.heritageLabel}
                  </dt>
                  <dd className="text-sm text-[#172D27]/90 mt-1 leading-relaxed">
                    {activeInfo.culturalNote[language]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <OrnamentDivider className="mt-16" />
      </div>
    </section>
  );
};
