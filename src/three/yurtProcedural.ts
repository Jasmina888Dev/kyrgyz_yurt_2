import * as THREE from 'three';
import { YurtPartId } from '../types/yurt';

export interface YurtAssemblyRefs {
  root: THREE.Group;
  parts: Record<YurtPartId, THREE.Group>;
  interactableMeshes: THREE.Mesh[];
  partMeshes: Record<YurtPartId, THREE.Mesh[]>;
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

// Create authentic Kyrgyz wool felt texture with subtle organic fibers
function createFeltTexture(maxAnisotropy: number, isWarm = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isWarm ? '#EFE7D6' : '#F4EFE4';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle wool fiber flecks
  for (let i = 0; i < 4800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const len = 3 + Math.random() * 7;
    const angle = Math.random() * Math.PI * 2;
    ctx.strokeStyle =
      Math.random() > 0.5 ? 'rgba(152, 107, 69, 0.08)' : 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 0.8 + Math.random() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  // Faint panel seam lines
  ctx.strokeStyle = 'rgba(130, 95, 62, 0.16)';
  ctx.lineWidth = 2;
  for (let y = 128; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

// Create traditional Kyrgyz woven tegirich frieze band texture
function createTegirichTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#963E32';
  ctx.fillRect(0, 0, 1024, 128);

  // Top and bottom sand borders
  ctx.fillStyle = '#E9D8B8';
  ctx.fillRect(0, 0, 1024, 14);
  ctx.fillRect(0, 114, 1024, 14);

  ctx.fillStyle = '#172D27';
  ctx.fillRect(0, 14, 1024, 6);
  ctx.fillRect(0, 108, 1024, 6);

  // Repeating Kochkor Muyuz / diamond ornament motif
  const step = 64;
  for (let x = 0; x < 1024; x += step) {
    const cx = x + step / 2;
    const cy = 64;

    ctx.strokeStyle = '#E9D8B8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy);
    ctx.lineTo(cx, cy - 26);
    ctx.lineTo(cx + 22, cy);
    ctx.lineTo(cx, cy + 26);
    ctx.closePath();
    ctx.stroke();

    // Inner horn curls
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 4, 6, 0, Math.PI * 1.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 10, cy + 4, 6, Math.PI, Math.PI * 2.4);
    ctx.stroke();

    ctx.fillStyle = '#172D27';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(4, 1);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

// Create procedural Kyrgyz Shyrdak circular floor carpet texture
function createShyrdakTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#5C261E';
  ctx.fillRect(0, 0, 512, 512);

  // Outer border ring
  ctx.strokeStyle = '#E9D8B8';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.stroke();

  // Heritage red inner field
  ctx.fillStyle = '#963E32';
  ctx.beginPath();
  ctx.arc(cx, cy, 214, 0, Math.PI * 2);
  ctx.fill();

  // Radial kochkor muyuz medallions
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 155, cy + Math.sin(a) * 155);
    ctx.rotate(a + Math.PI / 2);

    ctx.strokeStyle = '#E9D8B8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.lineTo(0, -10);
    ctx.arc(-10, -10, 10, 0, Math.PI * 1.35);
    ctx.moveTo(0, -10);
    ctx.arc(10, -10, 10, Math.PI, Math.PI * 2.35, true);
    ctx.stroke();
    ctx.restore();
  }

  // Deep forest green inner ring
  ctx.fillStyle = '#172D27';
  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#E9D8B8';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function buildKyrgyzYurtScene(maxAnisotropy: number): YurtAssemblyRefs {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const interactableMeshes: THREE.Mesh[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Materials
  const willowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa6764c,
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  const birchMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x875633,
      roughness: 0.62,
      metalness: 0.06,
    })
  );
  const carvedTimberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b3f22,
      roughness: 0.58,
      metalness: 0.08,
    })
  );
  const rawhideMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x452b17,
      roughness: 0.88,
      metalness: 0.02,
    })
  );

  const feltWallTex = trackTex(createFeltTexture(maxAnisotropy, false));
  const feltRoofTex = trackTex(createFeltTexture(maxAnisotropy, true));
  const tegirichTex = trackTex(createTegirichTexture(maxAnisotropy));
  const shyrdakTex = trackTex(createShyrdakTexture(maxAnisotropy));

  const tuurdukMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: feltWallTex,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );
  const uzukMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: feltRoofTex,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );
  const jabuuMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf4eee1,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );
  const tegirichMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: tegirichTex,
      roughness: 0.85,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  );
  const ropeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x5d3d26,
      roughness: 0.9,
      metalness: 0.0,
    })
  );

  const root = new THREE.Group();

  // Architectural constants (meters-like scale)
  const R_WALL = 2.6;
  const H_WALL = 1.65;
  const R_TUNDUK = 0.72;
  const Y_TUNDUK = 3.55;
  const DOOR_HALF_ANGLE = 0.21; // radians half-width of doorway gap centered at +Z (theta = 0)

  const parts: Record<YurtPartId, THREE.Group> = {
    kerege: new THREE.Group(),
    uuk: new THREE.Group(),
    tunduk: new THREE.Group(),
    bosogo: new THREE.Group(),
    tuurduk: new THREE.Group(),
    uzuk: new THREE.Group(),
    tunduk_jabuu: new THREE.Group(),
  };

  const partMeshes: Record<YurtPartId, THREE.Mesh[]> = {
    kerege: [],
    uuk: [],
    tunduk: [],
    bosogo: [],
    tuurduk: [],
    uzuk: [],
    tunduk_jabuu: [],
  };

  const registerMesh = (partId: YurtPartId, mesh: THREE.Mesh) => {
    mesh.userData.partId = partId;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.layers.enable(1);
    interactableMeshes.push(mesh);
    partMeshes[partId].push(mesh);
    return mesh;
  };

  // =========================================================================
  // 0. GROUND FLOOR, SHYRDAK & HEARTH (Stationary Interior Base)
  // =========================================================================
  const interiorBase = new THREE.Group();
  const floorGeo = trackGeo(new THREE.CylinderGeometry(R_WALL + 0.08, R_WALL + 0.1, 0.04, 64));
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: shyrdakTex,
      roughness: 0.92,
      metalness: 0.0,
    })
  );
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = 0.02;
  floorMesh.receiveShadow = true;
  interiorBase.add(floorMesh);

  // Central Hearth (Ochok)
  const hearthRingGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.06, 12, 28));
  const hearthStoneMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x3b3531, roughness: 0.95, metalness: 0.05 })
  );
  const hearthRing = new THREE.Mesh(hearthRingGeo, hearthStoneMat);
  hearthRing.rotation.x = Math.PI / 2;
  hearthRing.position.y = 0.05;
  interiorBase.add(hearthRing);

  const emberGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.26, 0.04, 24));
  const emberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc24a24,
      emissive: 0xd95f18,
      emissiveIntensity: 0.9,
      roughness: 0.7,
    })
  );
  const emberMesh = new THREE.Mesh(emberGeo, emberMat);
  emberMesh.position.y = 0.04;
  interiorBase.add(emberMesh);

  // Stacked Sandyk Chests at the Tör (negative Z, opposite doorway)
  const chestGeo = trackGeo(new THREE.BoxGeometry(0.85, 0.42, 0.42));
  const chestMesh = new THREE.Mesh(chestGeo, carvedTimberMat);
  chestMesh.position.set(0, 0.25, -R_WALL + 0.55);
  chestMesh.castShadow = true;
  chestMesh.receiveShadow = true;
  interiorBase.add(chestMesh);

  const quiltGeo = trackGeo(new THREE.BoxGeometry(0.76, 0.22, 0.36));
  const quiltMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x963e32, roughness: 0.9 })
  );
  const quiltMesh = new THREE.Mesh(quiltGeo, quiltMat);
  quiltMesh.position.set(0, 0.57, -R_WALL + 0.55);
  interiorBase.add(quiltMesh);

  root.add(interiorBase);

  // =========================================================================
  // 1. KEREGE — Collapsible Wooden Lattice Wall (InstancedMesh)
  // =========================================================================
  const slatCountPerDir = 42;
  const totalSlats = slatCountPerDir * 2;
  const slatLen = 2.02;
  const slatGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.017, slatLen, 8));
  const keregeInstanced = new THREE.InstancedMesh(slatGeo, willowMat.clone(), totalSlats);
  trackMat(keregeInstanced.material as THREE.Material);
  keregeInstanced.castShadow = true;
  keregeInstanced.receiveShadow = true;
  keregeInstanced.userData.partId = 'kerege';
  keregeInstanced.layers.enable(1);

  const dummy = new THREE.Object3D();
  const arcStart = DOOR_HALF_ANGLE;
  const arcSpan = Math.PI * 2 - DOOR_HALF_ANGLE * 2;
  let instIdx = 0;

  for (let dir = -1; dir <= 1; dir += 2) {
    for (let i = 0; i < slatCountPerDir; i++) {
      const t = (i + 0.5) / slatCountPerDir;
      const theta = arcStart + t * arcSpan;
      const rOffset = dir === 1 ? R_WALL - 0.015 : R_WALL + 0.015;
      dummy.position.set(Math.sin(theta) * rOffset, H_WALL * 0.5, Math.cos(theta) * rOffset);
      dummy.rotation.set(0, theta, 0);
      dummy.rotateX(dir * 0.58);
      dummy.updateMatrix();
      keregeInstanced.setMatrixAt(instIdx++, dummy.matrix);
    }
  }
  keregeInstanced.instanceMatrix.needsUpdate = true;
  keregeInstanced.computeBoundingSphere();
  parts.kerege.add(keregeInstanced);

  // Invisible simplified proxy cylinder for reliable clicking & highlighting on the lattice
  const keregeProxyGeo = trackGeo(
    new THREE.CylinderGeometry(
      R_WALL + 0.04,
      R_WALL + 0.04,
      H_WALL,
      48,
      1,
      true,
      DOOR_HALF_ANGLE,
      arcSpan
    )
  );
  const keregeProxyMat = trackMat(
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  const keregeProxy = registerMesh('kerege', new THREE.Mesh(keregeProxyGeo, keregeProxyMat));
  keregeProxy.position.y = H_WALL * 0.5;
  keregeProxy.castShadow = false;
  parts.kerege.add(keregeProxy);

  // Top & Bottom tension cords on kerege
  const kRopeGeo = trackGeo(
    new THREE.TorusGeometry(R_WALL + 0.02, 0.014, 8, 64, arcSpan)
  );
  const kRope = registerMesh('kerege', new THREE.Mesh(kRopeGeo, rawhideMat.clone()));
  kRope.rotation.x = Math.PI / 2;
  kRope.rotation.z = -(Math.PI / 2 - DOOR_HALF_ANGLE);
  kRope.position.y = H_WALL - 0.05;
  parts.kerege.add(kRope);

  root.add(parts.kerege);

  // =========================================================================
  // 2. BOSOGO — Carved Wooden Entrance Frame & Double Doors (+Z axis)
  // =========================================================================
  const doorZ = R_WALL - 0.04;
  const doorW = 1.02;
  const jambGeo = trackGeo(new THREE.BoxGeometry(0.11, H_WALL + 0.08, 0.12));

  const leftJamb = registerMesh('bosogo', new THREE.Mesh(jambGeo, carvedTimberMat.clone()));
  leftJamb.position.set(-doorW / 2, (H_WALL + 0.08) / 2, doorZ);
  parts.bosogo.add(leftJamb);

  const rightJamb = registerMesh('bosogo', new THREE.Mesh(jambGeo, carvedTimberMat.clone()));
  rightJamb.position.set(doorW / 2, (H_WALL + 0.08) / 2, doorZ);
  parts.bosogo.add(rightJamb);

  // Lintel & Threshold
  const lintelGeo = trackGeo(new THREE.BoxGeometry(doorW + 0.24, 0.14, 0.15));
  const lintel = registerMesh('bosogo', new THREE.Mesh(lintelGeo, carvedTimberMat.clone()));
  lintel.position.set(0, H_WALL + 0.05, doorZ);
  parts.bosogo.add(lintel);

  const thresholdGeo = trackGeo(new THREE.BoxGeometry(doorW + 0.16, 0.11, 0.15));
  const threshold = registerMesh('bosogo', new THREE.Mesh(thresholdGeo, carvedTimberMat.clone()));
  threshold.position.set(0, 0.055, doorZ);
  parts.bosogo.add(threshold);

  // Double wooden doors (slightly open inward to invite inspection)
  const leafGeo = trackGeo(new THREE.BoxGeometry(doorW / 2 - 0.06, H_WALL - 0.12, 0.045));
  const leftLeaf = registerMesh('bosogo', new THREE.Mesh(leafGeo, willowMat.clone()));
  leftLeaf.position.set(-doorW / 4 - 0.08, H_WALL * 0.5, doorZ - 0.14);
  leftLeaf.rotation.y = 0.65;
  parts.bosogo.add(leftLeaf);

  const rightLeaf = registerMesh('bosogo', new THREE.Mesh(leafGeo, willowMat.clone()));
  rightLeaf.position.set(doorW / 4 + 0.08, H_WALL * 0.5, doorZ - 0.14);
  rightLeaf.rotation.y = -0.65;
  parts.bosogo.add(rightLeaf);

  root.add(parts.bosogo);

  // =========================================================================
  // 3. UUK — Authentic Curved Kyrgyz Roof Poles (alakan shoulder bend!)
  // =========================================================================
  // Build a curved profile in the X-Y plane, then rotate around Y for 46 poles
  const uukCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(R_WALL, H_WALL - 0.02, 0),
    new THREE.Vector3(R_WALL - 0.14, H_WALL + 0.48, 0), // Signature Kyrgyz alakan bend
    new THREE.Vector3(R_WALL * 0.65, H_WALL + 1.28, 0),
    new THREE.Vector3(R_TUNDUK + 0.02, Y_TUNDUK - 0.03, 0),
  ]);
  const singleUukGeo = trackGeo(new THREE.TubeGeometry(uukCurve, 20, 0.021, 8, false));

  const uukCount = 44;
  const uukInstanced = new THREE.InstancedMesh(singleUukGeo, willowMat.clone(), uukCount);
  trackMat(uukInstanced.material as THREE.Material);
  uukInstanced.castShadow = true;
  uukInstanced.receiveShadow = true;
  uukInstanced.userData.partId = 'uuk';
  uukInstanced.layers.enable(1);

  for (let i = 0; i < uukCount; i++) {
    const angle = (i / uukCount) * Math.PI * 2;
    dummy.position.set(0, 0, 0);
    dummy.rotation.set(0, angle, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    uukInstanced.setMatrixAt(i, dummy.matrix);
  }
  uukInstanced.instanceMatrix.needsUpdate = true;
  uukInstanced.computeBoundingSphere();
  parts.uuk.add(uukInstanced);

  // Proxy dome mesh for easy clicking on Uuk
  const uukLathePts = uukCurve.getPoints(16).map((p) => new THREE.Vector2(p.x, p.y));
  const uukProxyGeo = trackGeo(new THREE.LatheGeometry(uukLathePts, 36));
  const uukProxyMat = trackMat(
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  const uukProxy = registerMesh('uuk', new THREE.Mesh(uukProxyGeo, uukProxyMat));
  uukProxy.castShadow = false;
  parts.uuk.add(uukProxy);

  root.add(parts.uuk);

  // =========================================================================
  // 4. TUNDUK — Circular Birch Roof Crown with Crossed Chambarak Slats
  // =========================================================================
  const tundukRimGeo = trackGeo(new THREE.TorusGeometry(R_TUNDUK, 0.055, 16, 48));
  const tundukRim = registerMesh('tunduk', new THREE.Mesh(tundukRimGeo, birchMat.clone()));
  tundukRim.rotation.x = Math.PI / 2;
  tundukRim.position.y = Y_TUNDUK;
  parts.tunduk.add(tundukRim);

  // Secondary inner bevel ring
  const tundukInnerGeo = trackGeo(new THREE.TorusGeometry(R_TUNDUK - 0.05, 0.022, 10, 48));
  const tundukInner = registerMesh('tunduk', new THREE.Mesh(tundukInnerGeo, carvedTimberMat.clone()));
  tundukInner.rotation.x = Math.PI / 2;
  tundukInner.position.y = Y_TUNDUK + 0.02;
  parts.tunduk.add(tundukInner);

  // 3 + 3 Crossed Arched Chambarak Slats (authentic Kyrgyz flag emblem!)
  const slatOffsets = [-0.24, 0, 0.24];
  for (let axis = 0; axis < 2; axis++) {
    for (const off of slatOffsets) {
      const spanHalf = Math.sqrt(Math.max(0.05, R_TUNDUK * R_TUNDUK - off * off));
      const archCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-spanHalf, Y_TUNDUK, off),
        new THREE.Vector3(0, Y_TUNDUK + 0.24 - Math.abs(off) * 0.18, off),
        new THREE.Vector3(spanHalf, Y_TUNDUK, off),
      ]);
      const archGeo = trackGeo(new THREE.TubeGeometry(archCurve, 16, 0.022, 8, false));
      const archMesh = registerMesh('tunduk', new THREE.Mesh(archGeo, birchMat.clone()));
      if (axis === 1) {
        archMesh.rotation.y = Math.PI / 2;
      }
      parts.tunduk.add(archMesh);
    }
  }

  // Clickable disc proxy inside tündük
  const tundukHitGeo = trackGeo(new THREE.CylinderGeometry(R_TUNDUK, R_TUNDUK, 0.24, 24));
  const tundukHitMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
  const tundukHit = registerMesh('tunduk', new THREE.Mesh(tundukHitGeo, tundukHitMat));
  tundukHit.position.y = Y_TUNDUK + 0.08;
  tundukHit.castShadow = false;
  parts.tunduk.add(tundukHit);

  root.add(parts.tunduk);

  // =========================================================================
  // 5. TUURDUK — Felt Wall Covering + Patterned Tegirich Band
  // =========================================================================
  // Split into left & right halves so exploded view opens them dramatically!
  const halfSpan = (Math.PI * 2 - DOOR_HALF_ANGLE * 2) / 2;

  const rightFeltGeo = trackGeo(
    new THREE.CylinderGeometry(
      R_WALL + 0.07,
      R_WALL + 0.085,
      H_WALL + 0.06,
      36,
      1,
      true,
      DOOR_HALF_ANGLE,
      halfSpan
    )
  );
  const rightFelt = registerMesh('tuurduk', new THREE.Mesh(rightFeltGeo, tuurdukMat.clone()));
  rightFelt.position.y = H_WALL * 0.5 + 0.02;
  parts.tuurduk.add(rightFelt);

  const leftFeltGeo = trackGeo(
    new THREE.CylinderGeometry(
      R_WALL + 0.07,
      R_WALL + 0.085,
      H_WALL + 0.06,
      36,
      1,
      true,
      DOOR_HALF_ANGLE + halfSpan,
      halfSpan
    )
  );
  const leftFelt = registerMesh('tuurduk', new THREE.Mesh(leftFeltGeo, tuurdukMat.clone()));
  leftFelt.position.y = H_WALL * 0.5 + 0.02;
  parts.tuurduk.add(leftFelt);

  // Patterned Tegirich Frieze Band wrapping upper wall
  const bandGeo = trackGeo(
    new THREE.CylinderGeometry(
      R_WALL + 0.095,
      R_WALL + 0.095,
      0.24,
      48,
      1,
      true,
      DOOR_HALF_ANGLE,
      arcSpan
    )
  );
  const bandMesh = registerMesh('tuurduk', new THREE.Mesh(bandGeo, tegirichMat.clone()));
  bandMesh.position.y = H_WALL - 0.14;
  parts.tuurduk.add(bandMesh);

  root.add(parts.tuurduk);

  // =========================================================================
  // 6. UZUK — Curved Felt Roof Covering (2 Sweeping Dome Panels)
  // =========================================================================
  const uzukPoints = [
    new THREE.Vector2(R_WALL + 0.11, H_WALL - 0.05),
    new THREE.Vector2(R_WALL - 0.05, H_WALL + 0.52),
    new THREE.Vector2(R_WALL * 0.67, H_WALL + 1.33),
    new THREE.Vector2(R_TUNDUK + 0.04, Y_TUNDUK - 0.01),
  ];

  const uzukFrontGeo = trackGeo(new THREE.LatheGeometry(uzukPoints, 32, -Math.PI * 0.5, Math.PI));
  const uzukFront = registerMesh('uzuk', new THREE.Mesh(uzukFrontGeo, uzukMat.clone()));
  parts.uzuk.add(uzukFront);

  const uzukBackGeo = trackGeo(new THREE.LatheGeometry(uzukPoints, 32, Math.PI * 0.5, Math.PI));
  const uzukBack = registerMesh('uzuk', new THREE.Mesh(uzukBackGeo, uzukMat.clone()));
  parts.uzuk.add(uzukBack);

  // Decorative tension ropes draped down the roof felt
  const roofRopeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(R_WALL + 0.12, H_WALL - 0.02, 0),
    new THREE.Vector3(R_WALL - 0.04, H_WALL + 0.54, 0),
    new THREE.Vector3(R_WALL * 0.67, H_WALL + 1.35, 0),
    new THREE.Vector3(R_TUNDUK + 0.06, Y_TUNDUK, 0),
  ]);
  const roofRopeGeo = trackGeo(new THREE.TubeGeometry(roofRopeCurve, 16, 0.012, 6, false));
  for (let i = 0; i < 6; i++) {
    const rMesh = registerMesh('uzuk', new THREE.Mesh(roofRopeGeo, ropeMat.clone()));
    rMesh.rotation.y = (i / 6) * Math.PI * 2 + 0.3;
    parts.uzuk.add(rMesh);
  }

  root.add(parts.uzuk);

  // =========================================================================
  // 7. TUNDUK JABUU — Square Felt Skylight Cover (Pulled Back Half-Open)
  // =========================================================================
  // Modeled as a gently draped square felt flap folded slightly back so the sky-crown stays visible!
  const jabuuShape = new THREE.Shape();
  jabuuShape.moveTo(-0.82, -0.82);
  jabuuShape.lineTo(0.82, -0.82);
  jabuuShape.lineTo(0.82, 0.25);
  jabuuShape.lineTo(-0.82, 0.25);
  jabuuShape.closePath();

  const jabuuGeo = trackGeo(
    new THREE.ExtrudeGeometry(jabuuShape, {
      depth: 0.035,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.015,
      bevelSegments: 2,
    })
  );
  jabuuGeo.rotateX(Math.PI / 2);

  const jabuuMesh = registerMesh('tunduk_jabuu', new THREE.Mesh(jabuuGeo, jabuuMat.clone()));
  jabuuMesh.position.set(0, Y_TUNDUK + 0.24, -0.18);
  jabuuMesh.rotation.x = -0.18;
  parts.tunduk_jabuu.add(jabuuMesh);

  // Corner tie cords extending down from the cover
  const cordGeo = trackGeo(new THREE.CylinderGeometry(0.01, 0.01, 1.35, 6));
  const cordOffsets = [
    [-0.78, -0.92, 0.22, -0.45],
    [0.78, -0.92, -0.22, -0.45],
  ];
  for (const [cx, cz, rz, rx] of cordOffsets) {
    const cord = registerMesh('tunduk_jabuu', new THREE.Mesh(cordGeo, ropeMat.clone()));
    cord.position.set(cx, Y_TUNDUK - 0.35, cz);
    cord.rotation.set(rx, 0, rz);
    parts.tunduk_jabuu.add(cord);
  }

  root.add(parts.tunduk_jabuu);

  return {
    root,
    parts,
    interactableMeshes,
    partMeshes,
    disposables: { geometries, materials, textures },
  };
}
