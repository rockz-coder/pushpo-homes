export type House = {
  /** Places the floors: top = distance of every floor from the top of the screen, in pixels */
  set: (tops: number[], stage: number, time: number) => void
  size: (width: number, height: number) => void
  point: (x: number, y: number) => void
  destroy: () => void
}
export const buildHouse: (canvas: HTMLCanvasElement, rooms: string[], small: boolean) => House
