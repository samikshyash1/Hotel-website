import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await mkdir(output, { recursive: true });
await Promise.all(['index.html', 'styles.css'].map(file =>
  copyFile(new URL(file, root), new URL(file, output))
));
const source = await readFile(new URL('src/site.ts', root), 'utf8');
await writeFile(new URL('site.js', output), stripTypeScriptTypes(source));
