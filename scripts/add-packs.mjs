// Añade los packs temáticos de packs.json al catalog.json recién generado por el CLI de la app.
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const catalog = JSON.parse(await readFile(new URL('catalog.json', root), 'utf8'));
const themed = JSON.parse(await readFile(new URL('packs.json', root), 'utf8'));
const ids = new Set(catalog.entries.map((e) => e.id));
for (const p of themed) for (const id of p.storyIds) if (!ids.has(id)) throw new Error(`El pack ${p.id} cita una historia que no existe: ${id}`);

// Solo se publican los packs temáticos: los automáticos del CLI (uno por mundo) se descartan.
catalog.packs = themed;
await writeFile(new URL('catalog.json', root), `${JSON.stringify(catalog, null, 1)}\n`, 'utf8');
console.log(`Catálogo con ${catalog.entries.length} historias y ${catalog.packs.length} packs`);
