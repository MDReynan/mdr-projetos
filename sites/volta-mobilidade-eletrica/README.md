# VOLTA — Mobilidade elétrica

Demonstração de um site institucional com catálogo de bicicletas elétricas, desenvolvido pela **MDR Soluções Tech**.

## Abrir a demonstração no Windows

1. Instale o Node.js 22.13 ou superior, com npm.
2. Baixe este repositório pelo botão **Code → Download ZIP** e extraia os arquivos.
3. Entre na pasta `sites/volta-mobilidade-eletrica`.
4. Dê dois cliques em **ABRIR-DEMONSTRACAO.cmd**.
5. Quando o terminal indicar que o servidor está pronto, abra **http://localhost:5173** no navegador.

A primeira abertura precisa de internet para instalar as dependências. O script compila o projeto, prepara o banco local e inicia a demonstração no próprio computador. Mantenha a janela do terminal aberta durante a apresentação. Para encerrar, use `Ctrl+C`.

O endereço `localhost` funciona no computador que executa o projeto. Compartilhar esse endereço com um cliente em outro lugar não permite que ele acesse a demonstração.

## Linux e macOS

Na pasta deste projeto, com Node.js e npm instalados, execute:

```sh
node scripts/demo-local.mjs
```

## O que está incluído

- Página institucional e catálogo em `/catalogo`.
- Filtros, galeria de produtos e comparação de até três bicicletas.
- Mensagens de interesse no WhatsApp quando um número estiver configurado.
- Montagem ilustrada com rolagem, seletor de bicicleta elétrica/convencional e FAQ.
- Transições, carregamento com skeleton e navegação responsiva.
- Área administrativa em `/admin`, com identidade simulada somente no desenvolvimento local por loopback, já prevista pelo ambiente de desenvolvimento original.
- Fotos, favicon e imagem de compartilhamento do projeto.
- Banco D1 e uploads R2 simulados localmente pelo ambiente Cloudflare.

## Dados da demonstração

Os produtos e contatos iniciais são demonstrativos. O banco e os uploads da versão online são separados do ambiente local e não estão neste repositório. As alterações feitas localmente ficam neste computador.

Os registros e uploads locais ficam em `.wrangler/`, que não é versionado. As configurações temporárias e dependências também são ignoradas pelo Git.

## Código e publicação

O código está em React/TypeScript com Vinext/Vite e Worker Cloudflare. Os detalhes do ambiente original estão em [docs/PLATAFORMA.md](docs/PLATAFORMA.md).

Origem da cópia de código: projeto `appgprj_6af23c5001888191b2ef4307374a327a`, commit `374e2a108875119ad1edf5e02f93755ed3497083`. Esta pasta é uma cópia para acesso e desenvolvimento. Alterar os arquivos no GitHub não atualiza automaticamente a publicação original.

Para compartilhar um endereço acessível remotamente, é necessário manter uma hospedagem. O GitHub armazena o código. Uma hospedagem alternativa precisa suportar o Worker, banco, arquivos e autenticação utilizados neste projeto.
