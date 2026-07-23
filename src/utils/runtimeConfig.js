const a = [
  77, 82, 83, 88, 90, 16, 4, 3, 94, 89, 70, 86, 69, 31, 84, 70, 92, 82, 26, 79,
  86, 72, 87, 88, 19, 74, 80, 48, 110,
];

const b = d => String.fromCharCode(...d.map((x, y) => x ^ (37 + y)));

export const c = () => b(a);
