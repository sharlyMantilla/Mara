// Regenera assets/tailwind.css con solo las clases de Tailwind que usan las páginas y los scripts.
// Hace falta ejecutarlo únicamente cuando se agregan clases nuevas de Tailwind a un HTML o a un script:
//   node scripts/build-css.mjs
// Usa npx (viene con Node) para bajar Tailwind 3 a una carpeta temporal; no instala nada en el proyecto
// y la tienda publicada no depende de esto: solo sirve el archivo assets/tailwind.css ya generado.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..').replace(/\\/g, '/');
const tmp = mkdtempSync(path.join(tmpdir(), 'mara-css-'));
const config = path.join(tmp, 'tailwind.config.cjs');
const entrada = path.join(tmp, 'in.css');
const salida = path.join(root, 'assets', 'tailwind.css');

writeFileSync(config, `module.exports = { content: ${JSON.stringify([`${root}/*.html`, `${root}/p/*.html`, `${root}/assets/*.js`, `${root}/scripts/*.mjs`])}, theme: { extend: {} }, plugins: [] };\n`);
writeFileSync(entrada, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
try {
  execFileSync('npx', ['--yes', 'tailwindcss@3.4.17', '-c', config, '-i', entrada, '-o', salida, '--minify'], { stdio: 'inherit', shell: process.platform === 'win32' });
  console.log('assets/tailwind.css:', statSync(salida).size, 'bytes');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
