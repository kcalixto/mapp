# mapp

Monorepo com duas áreas:

| Pasta   | O que é                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------- |
| `hub/`  | PWA (Vite + React + TS) mobile-first: hub de sites, instalável no celular, servido via CloudFront     |
| `apps/` | Sites/serviços linkados pelo hub + a infra do próprio hub: stack única serverless@v3, ver [`apps/README.md`](apps/README.md) |

Requisito: Node >= 22.

## `hub/`: hub de sites (PWA)

```sh
cd hub
npm install
npm run dev      # desenvolvimento (sem service worker)
npm run build    # gera dist/ com sw.js + manifest.webmanifest
npm run preview  # serve o dist/ em localhost: testa o PWA/offline de verdade
```

### Instalar no celular

A URL de produção é o output `HubURL` da stack (`https://<id>.cloudfront.net`; veja com `cd apps && npx serverless info --stage prod --verbose`).

- **Android (Chrome):** abrir a URL, menu ⋮, **Instalar app**.
- **iOS (Safari):** abrir a URL, Compartilhar, **Adicionar à Tela de Início**.

O app abre em tela cheia (standalone) e funciona offline (o shell e os covers ficam em cache pelo service worker). Os sites linkados ainda precisam de rede.

Tocar num card navega para o site. Como ele está fora do escopo do PWA, no Android abre numa aba sobreposta (Custom Tab) com um **X** que volta ao hub.

Atualizações: cada deploy gera um `sw.js` novo, e o app instalado se atualiza sozinho na próxima abertura (`registerType: "autoUpdate"`).

### Adicionar um site ao hub

1. Adicione uma entrada em [`hub/src/sites.tsx`](hub/src/sites.tsx): `{ slug, url, title }` (opcionais: `cover`, `icon`).
2. Coloque o cover em `hub/public/<slug>.jpg` (ex.: `bilhete-unico-app.jpg`). Se for outro formato, informe o caminho em `cover` (ex.: `cover: "/luna-dev.png"`).
3. A config é importada no build, então é preciso rebuild + deploy para refletir mudanças.

### Ícones do PWA

Gerados a partir de [`hub/public/icon.svg`](hub/public/icon.svg). Depois de editar o SVG:

```sh
cd hub && npx pwa-assets-generator
```

e commite os PNGs gerados em `hub/public/`.

## Deploy (GitHub Actions → Serverless v3)

Workflow: [`.github/workflows/deploy-apps.yml`](.github/workflows/deploy-apps.yml)

- Dispara em push na `main` que toque `apps/**` ou `hub/**` (ou manualmente via *Run workflow*).
- Uma única stack CloudFormation (`apps/serverless.yml`) provisiona e sincroniza todos os apps **e o hub** (bucket S3 privado `mapp-hub-prod` + CloudFront com HTTPS). Detalhes e runbook em [`apps/README.md`](apps/README.md).
- Credenciais: secrets `AWS_ACCESS_KEY_ID` e `AWS_SECRET_ACCESS_KEY` do repositório.
