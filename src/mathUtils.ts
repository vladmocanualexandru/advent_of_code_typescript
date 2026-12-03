export function negativeModulo(a: number, b: number): number {
  return ((a % b) + b) % b;
}
