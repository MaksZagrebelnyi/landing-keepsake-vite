import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

await mkdir('public/images', { recursive: true });
for (const file of await readdir('originals')) {
  const name = path.parse(file).name;
  for (const width of [300, 600]) {
    for (const format of ['avif', 'webp', 'jpg']) {
      await sharp(path.join('originals', file))
        .resize({ width })
        .toFile(`public/images/${name}-${width}.${format}`);
    }
  }
}
