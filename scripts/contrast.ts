// Confere os pares de cor de texto do DESIGN.md contra WCAG 2.x (4.5:1 texto, 3:1 foco e bordas).
const hex = (h: string) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h: string) => {
  const [r = 0, g = 0, b = 0] = hex(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
};
const pairs: [string, string, string, number][] = [
  ['ink on wall', '#16264a', '#eceeea', 4.5],
  ['ink on paper', '#16264a', '#ffffff', 4.5],
  ['muted on wall', '#4b5567', '#eceeea', 4.5],
  ['muted on paper', '#4b5567', '#ffffff', 4.5],
  ['accent on wall', '#2343b8', '#eceeea', 4.5],
  ['accent on paper', '#2343b8', '#ffffff', 4.5],
  ['paper on accent (botão)', '#ffffff', '#2343b8', 4.5],
  ['paper on ink (botão em hover)', '#ffffff', '#16264a', 4.5],
];
let fail = false;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  if (r < min) {
    fail = true;
  }
  console.log(`${r >= min ? 'ok  ' : 'FAIL'} ${name}: ${r.toFixed(2)}:1 (min ${min})`);
}
process.exit(fail ? 1 : 0);
