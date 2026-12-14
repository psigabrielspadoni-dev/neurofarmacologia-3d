# Neurofarmacologia 3D — aplicativo instalável

Esta pasta é o aplicativo completo. Três arquivos fazem o trabalho:

- `index.html` — o aplicativo em si
- `manifest.webmanifest` — nome, ícone e cores de quando ele é instalado
- `sw.js` — guarda a página para abrir sem internet
- `icone-*.png` — ícones da tela de início e do menu Iniciar

## Caminho 1 — abrir no Windows sem instalar nada

Dê dois cliques em `index.html`. Abre no navegador padrão e funciona.
Precisa de internet, porque a biblioteca 3D é baixada na hora. Nesse modo
o aplicativo não é instalado nem funciona offline.

## Caminho 2 — instalar no Windows e no iPhone (recomendado)

Primeiro publique esta pasta em um endereço https. Qualquer um destes serve,
é gratuito e não precisa de servidor próprio:

- Netlify Drop (https://app.netlify.com/drop): arraste a pasta inteira na página
- Cloudflare Pages, Vercel ou GitHub Pages: suba os arquivos no repositório

O endereço gerado (algo como `https://seu-nome.netlify.app`) é o aplicativo.

**No iPhone e no iPad:** abra o endereço no Safari (precisa ser o Safari),
toque em Compartilhar e em "Adicionar à Tela de Início". O ícone aparece junto
com os outros aplicativos, abre em tela cheia, sem barra de navegação, e depois
da primeira abertura funciona sem internet.

**No Windows:** abra o endereço no Edge ou no Chrome e clique no ícone de
instalar, do lado direito da barra de endereço (ou menu > Aplicativos >
Instalar este site). Ele ganha janela própria, atalho no menu Iniciar e passa
a abrir sem internet.

**No Android:** Chrome oferece "Instalar aplicativo" sozinho.

## Caminho 3 — executável de verdade (.exe) ou App Store

Só vale a pena se você precisar distribuir fora do navegador.

**Windows (.exe), com Tauri:** instale Node.js e Rust, depois:

    npm create tauri-app@latest
    # aponte a pasta de conteúdo para esta pasta e rode:
    npm run tauri build

Sai um instalador `.msi`/`.exe` de poucos megabytes. Com Electron o caminho é
parecido, mas o arquivo final passa de 100 MB.

**iOS (App Store), com Capacitor:** precisa de um Mac com Xcode e de conta no
Apple Developer Program, que custa US$ 99 por ano.

    npm install @capacitor/cli @capacitor/core
    npx cap init
    npx cap add ios
    npx cap sync
    npx cap open ios

Para uso próprio, o Caminho 2 entrega quase a mesma experiência sem nada disso.

## Atualizar depois

Trocar o `index.html` por uma versão nova e publicar de novo basta. Para forçar
quem já instalou a receber a atualização, mude a linha `const CACHE =
'neurofarmaco-3d-v1'` do `sw.js` para `v2`, `v3`, e assim por diante.

## Limite conhecido

A biblioteca 3D (three.js) é baixada de um CDN na primeira abertura. Pelo
Caminho 2 ela fica guardada e o aplicativo passa a abrir offline. Pelo
Caminho 1, com arquivo local, é preciso estar online toda vez.
