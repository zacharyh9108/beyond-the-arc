export function scenario(
  two: number,
  three: number,
  share: number,
  attempts: number,
) {
  const ev2 = (two / 100) * 2;
  const ev3 = (three / 100) * 3;
  const mixed = (share / 100) * ev3 + (1 - share / 100) * ev2;
  return {
    ev2,
    ev3,
    mixed,
    points: attempts * mixed,
    breakEven: (two * 2) / 3,
  };
}
export function projectedAccuracy(
  base: number,
  distance: number,
  penalty: number,
) {
  return Math.max(0, Math.min(100, base - (distance - 23.75) * penalty));
}
export function arcPath(radius: number, corners: boolean) {
  const x = corners ? 22 : Math.min(25, radius);
  const y = Math.sqrt(radius * radius - x * x);
  const start = corners
    ? `M ${25 - x} 0 L ${25 - x} ${5.25 + y}`
    : `M ${25 - x} ${5.25 + y}`;
  return `${start} A ${radius} ${radius} 0 0 0 ${25 + x} ${5.25 + y}${corners ? ` L ${25 + x} 0` : ""}`;
}
