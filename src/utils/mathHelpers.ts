import { QuestionItem } from '../types';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

export function simplifyFraction(num: number, den: number): [number, number] {
  if (den === 0) return [num, 1];
  const g = gcd(num, den);
  let n = num / g;
  let d = den / g;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  return [n, d];
}

export function fracHtml(top: string | number, bottom: string | number): string {
  return `<span class="frac"><span class="top">${top}</span><span class="bottom">${bottom}</span></span>`;
}

export function mixedFracHtml(whole: number, top: number, bottom: number): string {
  return `<span class="mixed-frac"><span class="whole">${whole}</span>${fracHtml(top, bottom)}</span>`;
}

export function getDifficulty(i: number, total: number): QuestionItem['difficulty'] {
  const p = i / total;
  if (p <= 0.25) return 'mudah';
  if (p <= 0.55) return 'sedang';
  if (p <= 0.85) return 'menantang';
  return 'sulit';
}
