import { OrthographicCamera, Vector3 } from "./three.min.js";

export function diagramCamera() {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 90);
  camera.position.set(12, 11, 12);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  function fit(width, height, count) {
    // Reserve space above and below the projected solids for their labels.
    const across = [0, 5.9, 9.1, 12.3][count];
    const tall = count === 3 ? 7.65 : 5.95;
    const span = Math.max(across, tall * width / height);
    camera.right = span / 2;
    camera.left = -camera.right;
    camera.top = span * height / (2 * width) + 0.77;
    camera.bottom = 1.54 - camera.top;
    camera.updateProjectionMatrix();
  }

  function pin(element, position, offsetY) {
    const point = new Vector3().copy(position);
    point.y += offsetY;
    point.project(camera);
    element.style.left = (point.x + 1) * 50 + "%";
    element.style.top = (1 - point.y) * 50 + "%";
  }

  return { camera, fit, pin };
}
