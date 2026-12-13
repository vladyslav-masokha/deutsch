import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const original = await readFile(resolve(dist, 'index.html'), 'utf8');
const scriptTag = /<script[^>]+src="\.\/([^"]+)"[^>]*><\/script>/;
const styleTag = /<link[^>]+href="\.\/([^"]+\.css)"[^>]*>/;
const scriptPath = original.match(scriptTag)?.[1];
const stylePath = original.match(styleTag)?.[1];
if (!scriptPath || !stylePath) throw new Error('Production assets missing. Run npm run build first.');

const script = await readFile(resolve(dist, scriptPath), 'utf8');
let styles = await readFile(resolve(dist, stylePath), 'utf8');
for (const name of ['berlin.jpg', 'scenes.jpg']) {
  const image = await readFile(resolve(dist, 'images', name));
  styles = styles.replaceAll('../images/' + name, 'data:image/jpeg;base64,' + image.toString('base64'));
}
const html = original
  .replace(scriptTag, () => '<script type="module">' + script.replaceAll('</script', '<\\/script') + '</script>')
  .replace(styleTag, () => '<style>' + styles + '</style>');
await writeFile(resolve(dist, 'DTZ-Studio.html'), html);
