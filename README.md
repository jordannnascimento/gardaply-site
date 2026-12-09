# GardaPly — HTML, CSS e JavaScript

## Versão atual

Visual institucional tradicional, com detalhes modernos discretos. Cabeçalho branco, logo colorido, títulos proporcionais, banner de floresta, cartões simples e layouts responsivos.

- 13 páginas: Home, About Garda, catálogo, contato e 9 páginas de produtos.
- Navegação por 4 categorias: Plywood / Boards, Timber, Handles e Decking.
- Home e catálogo com os 9 produtos, filtro de categoria e busca.
- Fotos fornecidas pelo usuário para Eucalyptus Plywood, Pine Plywood, Pallet Timber, Eucalyptus Timber e Tauari Handles; demais fotos obtidas do site atual da GardaPly.
- Formulário na Home e na página de contato.
- Sem os blocos promocionais riscados na referência. As categorias antigas que foram retiradas não aparecem no catálogo.
- Sem frameworks, fontes externas, compilação ou PHP.

## Organização dos arquivos

- `index.html`: Home.
- `why-choose-gardaply/index.html`: About Garda. O endereço anterior foi mantido para preservar links existentes.
- `wood-products-catalog/index.html`: catálogo completo.
- `contact-gardaply/index.html`: contato.
- Subpastas dos produtos: `pine-plywood`, `eucalyptus-plywood`, `pine-egp`, `pallet-timber`, `pine-timber`, `eucalyptus-timber`, `pine-handles`, `tauari-handles` e `native-wood-decking`.
- `assets/css/site.css`: identidade visual, layout e responsividade.
- `assets/js/site.js`: menus, filtros, busca, formulário e botão para voltar ao topo.
- `assets/data/products.json`: informações do catálogo.
- `assets/data/image-sources.json`: origem das fotografias e arquivos utilizados.
- `assets/images/`: fotografias, mapa e logos.
- `.htaccess`: redirecionamentos e cabeçalhos para Apache/LiteSpeed.
- `sitemap.xml` e `robots.txt`: índice e orientação de rastreamento.

## Abrir no computador

Os links e arquivos usam caminhos relativos à página atual. Assim, a mesma estrutura funciona tanto na raiz de um domínio quanto em uma pasta de projeto, como `https://jordannnascimento.github.io/gardaply-site/`. Para navegar pelas 13 páginas no computador, abra a pasta raiz do projeto (a que contém `index.html`) com um servidor local, como a extensão Live Server do VS Code. Um servidor local reproduz corretamente a navegação por diretórios. Se Python estiver instalado, abra o Terminal na pasta raiz do projeto e execute:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Para encerrar, pressione Control + C no Terminal.

## Enviar à Hostinger

Em uma hospedagem que aceite arquivos HTML, envie **o conteúdo da pasta raiz do projeto** para a raiz `public_html`, incluindo as pastas de produtos e `assets/`. O arquivo inicial deve ficar em `public_html/index.html`.

O pacote é destinado à hospedagem de arquivos. A publicação no domínio é uma etapa separada.

## Formulário de contato

O botão **Prepare inquiry email** abre um rascunho no aplicativo de e-mail do visitante, endereçado a `sales@gardaply.com`. O visitante revisa a mensagem e pressiona Enviar no aplicativo. O formulário não faz envio automático por servidor.

Os links de orçamento das páginas de produto preenchem o campo Product of interest. Os campos obrigatórios são validados, e textos muito longos podem ser copiados para envio manual.

## Fotografias e informações dos produtos

As fotografias permanecem nos formatos originais. As imagens de toras enviadas na conversa não foram inseridas porque representam produtos removidos na referência.

Eucalyptus Timber utiliza a fotografia enviada pelo usuário, com espelhamento horizontal aplicado pela classe CSS `image-mirrored`. O arquivo original fica em `assets/images/eucalyptus-timber.webp`. Pine Timber mantém sua imagem própria.

Tauari Handles utiliza a fotografia enviada pelo usuário em `assets/images/tauari-handles.webp`, com legenda indicando que é uma referência da madeira. Pine Handles mantém a imagem de cabos do site atual.

A fotografia de Pine Plywood tem resolução original de 338 × 450 px. Especificações e documentação aplicável são confirmadas por produto, fornecedor e pedido.

## Verificação

Foram conferidos a estrutura das 13 páginas, os destinos locais de links e imagens, as categorias, os textos removidos e a sintaxe JavaScript. A renderização visual em navegador não foi executada neste ambiente; confira a apresentação em computador e celular ao abrir o site localmente ou na hospedagem.
