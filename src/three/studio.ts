import {
  CanvasTexture, Color, DirectionalLight, EquirectangularReflectionMapping, MeshPhysicalMaterial, NeutralToneMapping, PMREMGenerator,
  Scene, SRGBColorSpace, VSMShadowMap, WebGLRenderer, type Texture,
} from "three";

/** Shared look for everything 3D on the site: one set of materials, one light set-up. */
export const PALETTE = { ink: "#0a1036", electric: "#2a38ff", cyan: "#19c9ea", violet: "#7b4dff", white: "#ffffff", mist: "#dde3fa" };

export function glossy(color: string, options: { roughness?: number; clearcoat?: number } = {}) {
  return new MeshPhysicalMaterial({ color: new Color(color === PALETTE.electric ? "#1a27fa" : color), roughness: options.roughness ?? 0.42, metalness: 0, clearcoat: options.clearcoat ?? 0.7, clearcoatRoughness: 0.22, envMapIntensity: 0.75 });
}

export function createRenderer(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = VSMShadowMap;
  renderer.setClearColor(0x000000, 0);
  return renderer;
}

/** A photographer's studio: soft boxes on a pale surround. Drawn once to a small canvas, so nothing is downloaded. */
export function studioLight(renderer: WebGLRenderer): Texture {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const g = c.getContext("2d")!;
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, "#d5dcf5"); sky.addColorStop(0.5, "#8c97c4"); sky.addColorStop(0.52, "#aab4dc"); sky.addColorStop(1, "#7c86b4");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  const box = (x: number, y: number, w: number, h: number, color: string) => { g.filter = "blur(6px)"; g.fillStyle = color; g.fillRect(x, y, w, h); g.filter = "none"; };
  box(40, 30, 80, 80, "#ffffff"); box(210, 14, 110, 30, "#ffffff"); box(420, 40, 40, 110, "#ffffff"); box(140, 60, 20, 100, "#ffffff");
  box(270, 90, 110, 40, "#141b45"); box(0, 118, 30, 30, "#141b45");
  const texture = new CanvasTexture(c);
  texture.mapping = EquirectangularReflectionMapping; texture.colorSpace = SRGBColorSpace;
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(texture).texture;
  texture.dispose(); pmrem.dispose();
  return env;
}

export function keyLight(scene: Scene, x: number, y: number, z: number, reach: number, softness = 8) {
  const light = new DirectionalLight(0xffffff, 2.1);
  light.position.set(x, y, z);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: reach * 6 });
  light.shadow.radius = softness; light.shadow.blurSamples = 24; light.shadow.bias = -0.0004;
  // A soft light near the camera keeps faces that look at the viewer clean and white.
  const fill = new DirectionalLight(0xffffff, 0.7);
  fill.position.set(x * -0.4, y * 0.5, reach * 2.4);
  scene.add(light, light.target, fill);
  return light;
}
