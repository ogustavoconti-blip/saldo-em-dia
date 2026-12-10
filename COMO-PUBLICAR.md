# Saldo em Dia: como publicar a versão de teste (custo zero)

Esta pasta é o app completo. Não precisa de servidor nem de banco de dados: cada pessoa guarda os próprios dados no navegador do computador dela.

## Opção 1: Netlify Drop (mais simples, sem programação)
1. Acesse https://app.netlify.com/drop e crie uma conta gratuita.
2. Arraste a pasta `saldo-em-dia` inteira para a página.
3. O Netlify gera um link (ex.: `https://nome-aleatorio.netlify.app`). Em "Site configuration", dá para trocar o nome do link.
4. Para atualizar: em "Deploys", arraste a pasta nova. Quem já usa recebe a versão nova ao abrir o app, sem perder os dados.

## Opção 2: GitHub Pages
1. Crie uma conta gratuita em https://github.com e um repositório novo (ex.: `saldo-em-dia`).
2. Envie os arquivos desta pasta (botão "Add file › Upload files").
3. Em "Settings › Pages", escolha a branch `main` e a pasta `/ (root)`.
4. O link fica `https://SEU-USUARIO.github.io/saldo-em-dia/`.

## O que mandar para quem vai testar
- O link.
- "Abra no Chrome ou no Edge e clique em **Instalar app** (ícone na barra de endereço). Assim ele ganha ícone na área de trabalho."
- "Seus dados ficam só no seu computador. Use **baixar backup** de vez em quando."

## Avisos importantes
- Se a pessoa limpar os dados do navegador ou usar janela anônima, os dados somem. O backup resolve.
- Cada computador tem os próprios dados. Para levar para outro, use baixar e restaurar backup.
- O endereço precisa ser sempre o mesmo: os dados ficam presos ao link. Não troque o nome do site depois que as pessoas começarem a usar.
- Não abra o `index.html` direto do computador (dois cliques): funciona, mas sem "Instalar app" e com dados separados do site publicado.
