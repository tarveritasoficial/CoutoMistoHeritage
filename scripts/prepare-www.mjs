import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('../www/', import.meta.url);
const assets = new URL('../assets/', import.meta.url);
await mkdir(output, { recursive: true });
await mkdir(assets, { recursive: true });
await cp(new URL('icons/icon-512.png', root), new URL('icon-only.png', assets));
await cp(new URL('icons/icon-512.png', root), new URL('splash.png', assets));

for (const file of [
  'index.html',
  'styles.css',
  'game.js',
  'audio.js',
  'CoutoMistoHeritage_intro_720p.mp4',
  'victory.mp4',
]) {
  await cp(new URL(file, root), new URL(file, output));
}
await cp(new URL('icons/', root), new URL('icons/', output), { recursive: true });

// Native builds use bundled assets and do not need the browser PWA install prompt
// or a service worker registration inside the Capacitor WebView.
const indexPath = new URL('index.html', output);
const html = await readFile(indexPath, 'utf8');
await writeFile(indexPath, html.replace(/\s*<script src="pwa\.js\?v=1"><\/script>/, ''), 'utf8');
console.log('Prepared bundled game assets in www/.');
