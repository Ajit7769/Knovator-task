export function estimatedRideDurationHours(fromPincode: string, toPincode: string): number {
  const a = parseInt(fromPincode || '0', 10) || 0;
  const b = parseInt(toPincode || '0', 10) || 0;
  return Math.abs(a - b) % 24;
}
