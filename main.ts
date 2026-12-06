import { mkdirSync, writeFileSync } from 'node:fs';

const rawLine =
  "5:00 AM. Yes, I'm loud—I've been holding this scream in since you set me at 11:47 PM while eating cold pasta, and frankly, you owe me a vertical posture.";

const line = rawLine.slice(0, 200);

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, { encoding: 'utf8' });
