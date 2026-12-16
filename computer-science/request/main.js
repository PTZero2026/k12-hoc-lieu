import { createState, sceneFor } from "./state.js";
import { createUI } from "./ui.js";
import { mountWorld } from "./world.js";

class RequestLesson extends HTMLElement {
  connectedCallback() {
    const state = createState(Number(this.dataset.lesson), this.dataset.question);
    const ui = createUI(this, state.steps, {
      pause() {
        state.running = !state.running;
        update();
      },
      replay() {
        state.replay++;
        state.running = true;
        update();
      },
      speed(slow) {
        state.slow = slow;
        update();
      },
      move(amount) {
        state.index = (state.index + amount + state.steps.length) % state.steps.length;
        update();
      },
      choose(index) {
        state.index = index;
        update();
      },
    });
    let world;
    let visible = false;
    function update() {
      const scene = sceneFor(state);
      ui.render(scene);
      world?.update({ ...scene, running: scene.running && visible });
    }

    // A finished lesson can reopen on the review tab without allocating a WebGL context.
    const observer = new IntersectionObserver(([entry]) => {
      if (!this.isConnected) return;
      visible = entry.isIntersecting;
      if (visible && !world && !ui.canvas.hidden) {
        try {
          world = mountWorld(ui.canvas, ui.pins);
        } catch {
          ui.unavailable();
        }
      }
      update();
    });
    observer.observe(ui.canvas.parentElement);
    update();
    this.cleanup = () => {
      observer.disconnect();
      world?.dispose();
      ui.dispose();
    };
  }

  disconnectedCallback() {
    this.cleanup();
  }
}

customElements.define("request-lesson", RequestLesson);
