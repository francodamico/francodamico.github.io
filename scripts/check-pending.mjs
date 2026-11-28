/**
 * Lista los datos marcados como "// PENDIENTE" en src/data.
 * No frena la publicación: solo te recuerda qué falta completar.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = new URL('../src/data/', import.meta.url);
const found = [];
for (const file of readdirSync(dir)) {
  const lines = readFileSync(new URL(file, dir), 'utf8').split('\n');
  lines.forEach((line, i) => {
    const m = line.match(/\/\/\s*PENDIENTE:?\s*(.*)$/);
    if (m) found.push(`  • ${join('src/data', file)}:${i + 1} — ${m[1]}`);
  });
}
if (found.length) {
  console.log(`\n📝 Contenido pendiente (${found.length}):\n${found.join('\n')}\n`);
} else {
  console.log('\n✅ No hay contenido pendiente.\n');
}
