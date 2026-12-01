# Dental House — protótipo do site novo

Protótipo privado do redesign do site da Dental House (Coimbra), feito pela Insight Creative Studio.
**Não é público:** o site tem `noindex` e não deve ser partilhado fora da clínica.

## Correr localmente

```bash
npm install
npm run dev
```

## Publicar na Vercel (link privado)

1. Entrar em vercel.com → **Add New → Project** → importar este repositório (branch `claude/charming-davinci-yb6qtn`).
2. A Vercel deteta o Vite sozinha (Build: `npm run build`, Output: `dist`). Carregar em **Deploy**.
3. O link `*.vercel.app` é o que se envia à clínica. O Google não o indexa (`vercel.json` + `robots.txt` + meta `noindex`).

## Estrutura

- `assets/` — material original (fotos do site, landing page, Instagram e vídeos).
- `scripts/optimize-media.mjs` — gera `public/media/` (webp otimizado, recortes, vídeos comprimidos). Correr com `npm run media` depois de mudar algo em `assets/`.
- `src/data/clinic.ts` — todos os dados da clínica (contactos, horário, tratamentos, equipa, avaliações).
- `src/i18n/index.tsx` — textos PT/EN.
- `src/sections/` — uma secção por ficheiro.

## Marcação online

Fluxo em 5 passos (tratamento → dia → hora → dados → confirmar) que segue o horário real da clínica
(seg–sex 9h–13h e 14h–19h, quinta até às 18h). No fim abre o WhatsApp da clínica (+351 936 306 025)
com a mensagem já escrita. A clínica confirma o pedido. Para a versão final, pode ligar-se a uma agenda real (ex.: Cal.com).
