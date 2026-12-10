// Pastel colour pairs (background + text) shared by avatars, icons and tiles.
export type Tone = 'mist' | 'mint' | 'blush' | 'sun';

export const TONE_CLASSES: Record<Tone, string> = {
  mist: 'bg-mist text-primary',
  mint: 'bg-mint text-mint-ink',
  blush: 'bg-blush text-blush-ink',
  sun: 'bg-sun text-sun-ink',
};

const TONES: Tone[] = ['mint', 'blush', 'mist', 'sun'];

export function toneFor(id: number): Tone {
  return TONES[Math.abs(id - 1) % TONES.length];
}

// Stable position for any id (numbers and the random strings of new records).
export function toneIndex(id: number | string): number {
  const value =
    typeof id === 'number' ? id - 1 : [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return Math.abs(value) % TONES.length;
}
