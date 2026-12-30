// Three.js's current renderer requires an actual WebGL 2 context, not just
// the presence of a browser constructor. Dispose of the temporary probe.
export function supportsWebGL2(createCanvas = () => document.createElement('canvas')) {
  try {
    const context = createCanvas().getContext('webgl2', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
