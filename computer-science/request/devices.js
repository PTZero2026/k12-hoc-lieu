import * as THREE from "./three.min.js";
import { RoundedBoxGeometry } from "./three.min.js";

const ink = "#28231f";

function part(parent, geometry, color, x, y, z, outline = 0) {
  const material = new THREE.MeshStandardMaterial({ color, roughness: 0.78 });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (outline) {
    const shell = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: ink, side: THREE.BackSide }));
    geometry.computeBoundingBox();
    const size = geometry.boundingBox.getSize(new THREE.Vector3());
    shell.scale.set(1 + outline / size.x, 1 + outline / size.y, 1 + outline / size.z);
    mesh.add(shell);
  }
  parent.add(mesh);
  return mesh;
}

function box(parent, size, position, color, radius = 0.04, outline = 0) {
  return part(parent, new RoundedBoxGeometry(...size, 3, radius), color, ...position, outline);
}

function base(color) {
  const device = new THREE.Group();
  box(device, [2.55, 0.36, 2.55], [0, 0.21, 0], color, 0.17, 0.045);
  box(device, [2.41, 0.08, 2.41], [0, 0.36, 0], "#fff8ed", 0.04);
  return device;
}

export function laptop() {
  const group = base("#ecdac3");
  const body = new THREE.Group();
  group.add(body);
  body.rotation.y = Math.PI / 2;
  box(body, [1.95, 0.09, 1.32], [0, 0.48, 0], "#efe9df", 0.05, 0.026);
  box(body, [0.54, 0.012, 0.29], [0, 0.531, 0.43], "#cbc2b6", 0.008);
  box(body, [0.5, 0.012, 0.26], [0, 0.538, 0.43], "#fffaf1");
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(0.113, 0.022, 0.113, 2, 0.009),
    new THREE.MeshStandardMaterial({ color: "#d1c8bf" }), 60);
  for (let i = 0; i < keys.count; i++) {
    keys.setMatrixAt(i, new THREE.Matrix4().makeTranslation((i % 12 - 5.5) * 0.14, 0.542, -0.44 + Math.floor(i / 12) * 0.14));
  }
  keys.castShadow = true;
  body.add(keys);

  const lid = new THREE.Group();
  body.add(lid);
  lid.position.set(0, 0.5, -0.59);
  lid.rotation.x = -0.12;
  box(lid, [1.98, 1.26, 0.115], [0, 0.64, 0], "#413d38", 0.056, 0.034);
  box(lid, [1.8, 1.08, 0.022], [0, 0.65, 0.061], "#fff9ed", 0.012);
  box(lid, [1.78, 0.14, 0.02], [0, 1.11, 0.076], "#ebe5da");
  for (const [i, color] of ["#ec8366", "#efbd54", "#79ad78"].entries()) {
    part(lid, new THREE.SphereGeometry(0.033, 12, 8), color, -0.8 + 0.093 * i, 1.11, 0.087);
  }
  box(lid, [1.13, 0.075, 0.013], [0.17, 1.11, 0.091], "#fffcf6");
  const banner = box(lid, [1.54, 0.36, 0.019], [0, 0.775, 0.077], "#c4adde");
  box(lid, [1.19, 0.071, 0.019], [-0.175, 0.436, 0.077], "#b9b1aa");
  box(lid, [0.82, 0.056, 0.019], [-0.36, 0.277, 0.077], "#d4c9bb");
  const cursor = box(lid, [0.024, 0.19, 0.012], [-0.65, 0.775, 0.093], "#543b76");
  return { group, cursor, banner, lid };
}

export function server() {
  const group = base("#90b8e5");
  const leds = [];
  for (let i = 0; i < 3; i++) {
    const y = 0.66 + i * 0.44;
    box(group, [1.75, 0.39, 1.53], [0, y, 0], "#9fc6f4", 0.084, 0.04);
    box(group, [1.49, 0.23, 0.05], [0, y, 0.758], "#343946");
    for (const x of [-0.56, -0.37]) {
      leds.push(part(group, new THREE.SphereGeometry(0.055, 12, 8), "#a2e99d", x, y, 0.79));
    }
    for (let line = 0; line < 5; line++) {
      box(group, [0.038, 0.13, 0.02], [0.18 + line * 0.09, y, 0.789], "#c5ddfc");
    }
  }
  return { group, leds };
}

export function database() {
  const group = base("#bfa9e4");
  for (let i = 0; i < 3; i++) {
    part(group, new THREE.CylinderGeometry(0.86, 0.86, 0.403, 56), "#c4a9ed", 0, 0.64 + i * 0.45, 0, 0.048);
  }
  part(group, new THREE.CylinderGeometry(0.845, 0.845, 0.02, 56), "#e5d6ff", 0, 1.75, 0);
  return { group };
}
