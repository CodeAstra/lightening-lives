// Whether this device can draw the soft shadows under a page's 3D objects (hero-objects.js, conditions.js, boxes.js, steps.js).
// They are worked out in a picture of half-float numbers, which the graphics of some phones cannot draw into; there the whole
// sheet under the object comes out as shadow, a grey square on the page (31 December 2026, the user, on a phone: "i see a odd
// gray color"). So it is asked before anything is drawn, and seen for itself in the first drawing; if either says no, the
// finished picture stays.
export const canShade = (renderer) => {
  const gl = renderer.getContext();
  return Boolean(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float'));
};
// Asked straight after a drawing: the sun is to the upper left, so no shadow ever reaches the lower left corner.
export const shadeIsRight = (renderer) => {
  const gl = renderer.getContext(); const px = new Uint8Array(4);
  gl.readPixels(1, 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  return px[3] < 12;
};
