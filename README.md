# Kitnet Adamantina — Site Oficial (Next.js + Tailwind CSS)

Migração do site `kitnetadamantina.framer.website` para **Next.js 15 (App Router) + Tailwind CSS**, otimizado para deploy contínuo com custo zero na **Vercel** (`kitnet.vercel.app`).

## Principais recursos
- **Fidelidade visual + SEO técnico completo:** paleta oficial (`#0D5934`, `#DBF0E6`, `#181B1A`, `#3D4341`), tipografia `Archivo` + `Inter`, um único `<h1>`, `JSON-LD` (`ApartmentComplex` + `FAQPage`), `sitemap.xml`, `robots.txt` e imagens otimizadas em WebP/AVIF.
- **Bifurcação clara (Aluguel Mensal vs. Diárias no Airbnb):** caminhos dedicados desde o Hero e o menu, com botões de WhatsApp pré-preenchidos por intenção.
- **Cards dinâmicos do Airbnb (ISR — 6h):** `src/lib/airbnb.ts` consulta as páginas oficiais dos 4 apartamentos (01, 06, 12 e 05) no servidor com revalidação automática a cada 6 horas (`revalidate = 21600`), atualizando título, nota, foto de capa e tags de climatização automaticamente sempre que algo mudar no Airbnb — com fallback estático local 100% seguro caso o Airbnb não responda.
- **Revalidação sob demanda (opcional):** chame `/api/revalidate?secret=SEU_SEGREDO` (defina `REVALIDATE_SECRET` na Vercel) se quiser forçar a atualização na hora.

## Rodando localmente
```bash
npm install
npm run dev
```

## Deploy na Vercel
1. Faça push deste repositório para o GitHub (ou conecte diretamente ao projeto existente `kitnet.vercel.app` na Vercel).
2. A Vercel detecta Next.js automaticamente e faz deploy contínuo a cada push na `main`.
