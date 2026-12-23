export const MAP_WIDTH = 860;
export const MAP_HEIGHT = 430;

export const calculateMapCoords = (
  clientX: number,
  clientY: number,
  svgRect: DOMRect,
  pan: { x: number; y: number },
  zoom: number
) => {
  const scaleX = MAP_WIDTH / svgRect.width;
  const scaleY = MAP_HEIGHT / svgRect.height;
  const sx = (clientX - svgRect.left) * scaleX;
  const sy = (clientY - svgRect.top) * scaleY;
  const mx = (sx - MAP_WIDTH / 2 - pan.x) / zoom + MAP_WIDTH / 2;
  const my = (sy - MAP_HEIGHT / 2 - pan.y) / zoom + MAP_HEIGHT / 2;
  return [mx, my] as [number, number];
};

export const calculatePanning = (
  dx: number,
  dy: number,
  svgRect: DOMRect,
  zoom: number,
  px: number,
  py: number
) => {
  const scaleX = MAP_WIDTH / svgRect.width;
  const maxPan = (zoom - 1) * 340 + 70;
  return {
    x: Math.max(-maxPan, Math.min(maxPan, px + dx * scaleX)),
    y: Math.max(-maxPan * 0.65, Math.min(maxPan * 0.65, py + dy * scaleX)),
  };
};
