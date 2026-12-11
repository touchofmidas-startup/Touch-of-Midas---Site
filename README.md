# Touch of Midas — Site

Site institucional público da Touch of Midas.

## Sobre o projeto

A página apresenta o ecossistema Touch of Midas, suas ventures, a iniciativa Munttron, sua tese e seu método de trabalho.

O site é público e não possui login, cadastro ou área autenticada.

## Tecnologias

- React
- TanStack Start e TanStack Router
- Vite
- Tailwind CSS
- Cloudflare Workers
- EmailJS para o formulário de contato

## Requisitos

- Node.js 22 ou compatível com a versão usada no CI
- npm

## Desenvolvimento local

Instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Build de produção

```bash
npm run build
```

## Publicação na Cloudflare

A configuração do Worker está em `wrangler.jsonc`. Para publicar usando uma conta Cloudflare autenticada no Wrangler:

```bash
npx wrangler deploy
```

O script `npm run deploy` executa o build e, em seguida, o deploy.

## Formulário de contato

O formulário usa EmailJS no navegador. Os identificadores do serviço, template e chave pública estão configurados em `src/components/site/Contact.jsx`.

Para o envio funcionar, o serviço e o template correspondentes precisam permanecer ativos e configurados no painel do EmailJS. A chave usada no navegador é uma chave pública; não coloque chaves privadas ou tokens de conta no código.

## Integração contínua

O GitHub Actions executa `npm ci` e `npm run build` em pushes e pull requests direcionados à branch `main`.

O workflow valida a compilação; ele não realiza o deploy na Cloudflare.

---

**Touch of Midas — Innovation · Technology · Intelligence**
