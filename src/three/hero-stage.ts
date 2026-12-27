import { Group, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, type WebGLRenderer } from "three";
import { createMark } from "./mark";
import { keyLight, studioLight } from "./studio";

/** The hero scene: the logo standing on a studio floor. The still image and the live version both use it. */
export function createHeroStage(renderer: WebGLRenderer) {
  const scene = new Scene();
  scene.environment = studioLight(renderer);
  const mark = createMark(), turntable = new Group();
  turntable.add(mark);
  scene.add(turntable);
  const floor = new Mesh(new PlaneGeometry(420, 420), new ShadowMaterial({ color: 0x1a2470, opacity: 0.24 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  scene.add(floor);
  const light = keyLight(scene, -80, 165, 105, 230, 11);
  const camera = new PerspectiveCamera(22, 1, 10, 1200);
  camera.position.set(0, 88, 330);
  camera.lookAt(4, 47, 0);

  function size(width: number, height: number) { camera.aspect = width / height; camera.updateProjectionMatrix(); }
  /** x and y run from -1 to 1. Zero is the resting pose used by the still image. */
  function pose(x: number, y: number) {
    turntable.rotation.y = -0.5 + x * 0.42;
    turntable.rotation.x = y * 0.03;
    light.position.set(-80 + x * 40, 165, 105);
  }
  pose(0, 0);
  return { scene, camera, size, pose, render: () => renderer.render(scene, camera) };
}
