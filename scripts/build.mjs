import { cp, copyFile, mkdir, rm } from 'node:fs/promises';

const projectRoot = new URL('../', import.meta.url);
const outputDirectory = new URL('../dist/', import.meta.url);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of ['index.html', 'dogrun.html', '_headers']) {
  await copyFile(new URL(file, projectRoot), new URL(file, outputDirectory));
}

for (const directory of ['css', 'img', 'js']) {
  await cp(
    new URL(`${directory}/`, projectRoot),
    new URL(`${directory}/`, outputDirectory),
    { recursive: true },
  );
}

console.log('Cloudflare Pages用の公開ファイルを dist に生成しました。');
