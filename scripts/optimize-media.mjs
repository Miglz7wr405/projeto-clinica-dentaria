// Converte o material de assets/ para public/media/ (webp otimizado + vídeos comprimidos).
// Uso: npm run media
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

const SRC = 'assets/images';
const OUT = 'public/media';
mkdirSync(OUT, { recursive: true });

const webp = (input, out, { width = 1400, extract, quality = 80 } = {}) => {
  let img = sharp(input);
  if (extract) img = img.extract(extract);
  return img
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(out);
};

// 1) Todas as imagens, mesma estrutura de pastas
const folders = ['marca', 'clinica', 'equipa', 'tratamentos', 'avaliacoes', 'instagram'];
for (const folder of folders) {
  const dir = join(SRC, folder);
  mkdirSync(join(OUT, folder), { recursive: true });
  for (const f of readdirSync(dir)) {
    const { name, ext } = parse(f);
    if (ext === '.svg') continue;
    const width = folder === 'avaliacoes' || folder === 'marca' ? 900 : 1400;
    await webp(join(dir, f), join(OUT, folder, `${name}.webp`), { width });
  }
}

// 2) Fundadores recortados dos posts do Instagram (sem o texto do post)
mkdirSync(join(OUT, 'equipa'), { recursive: true });
await webp(join(SRC, 'instagram/dr-rodrigo-proposito.jpg'), join(OUT, 'equipa/rodrigo-gouveia.webp'), {
  extract: { left: 0, top: 25, width: 278, height: 742 },
});
await webp(join(SRC, 'instagram/dra-paula-historia-2000.jpg'), join(OUT, 'equipa/paula-clemente.webp'), {
  extract: { left: 505, top: 90, width: 215, height: 729 },
});

await webp(join(SRC, 'instagram/foto-equipa-completa.jpg'), join(OUT, 'equipa/equipa-grupo.webp'), {
  extract: { left: 0, top: 235, width: 720, height: 589 },
});

// 3) Antes/depois: cada caso (antes em cima, depois em baixo) dividido em duas imagens
mkdirSync(join(OUT, 'antes-depois'), { recursive: true });
for (const f of readdirSync(join(SRC, 'antes-depois'))) {
  const { name } = parse(f);
  const input = join(SRC, 'antes-depois', f);
  const { width, height } = await sharp(input).metadata();
  const half = Math.floor(height / 2);
  const h = half - 110; // corta a etiqueta "ANTES"/"DEPOIS" gravada na foto
  await webp(input, join(OUT, 'antes-depois', `${name}-antes.webp`), { extract: { left: 0, top: 0, width, height: h }, width: 1080 });
  await webp(input, join(OUT, 'antes-depois', `${name}-depois.webp`), { extract: { left: 0, top: half + 10, width, height: h - 10 }, width: 1080 });
}

// 4) Vídeos: comprimidos para web (+ versão curta e sem som para o hero)
mkdirSync(join(OUT, 'videos'), { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const vids = readdirSync('assets/videos').filter((f) => f.endsWith('.mp4'));
for (const f of vids) {
  const out = join(OUT, 'videos', f);
  if (existsSync(out) && statSync(out).mtimeMs > statSync(join('assets/videos', f)).mtimeMs) continue;
  ff(['-i', join('assets/videos', f), '-vf', 'scale=720:-2', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow',
    '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', out]);
}
const heroLoop = join(OUT, 'videos/hero-loop.mp4');
if (!existsSync(heroLoop)) {
  ff(['-ss', '8', '-t', '12', '-i', 'assets/videos/video-destaque.mp4', '-vf', 'scale=480:-2', '-an',
    '-c:v', 'libx264', '-crf', '28', '-preset', 'slow', '-movflags', '+faststart', heroLoop]);
}
for (const f of readdirSync('assets/videos').filter((f) => f.endsWith('.jpg'))) {
  await webp(join('assets/videos', f), join(OUT, 'videos', `${parse(f).name}.webp`), { width: 720 });
}
console.log('media ok');
