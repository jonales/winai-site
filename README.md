# WINAI Gestão Integrada · página de apresentação

Página pública do WINAI. Produção: https://winai.app.br/ (Hostinger). Cópia: https://jonales.github.io/winai-site/ (GitHub Pages).

HTML, CSS e JS estáticos, sem build e sem dependências. O código-fonte do WINAI é privado.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html`, `site.css`, `site.js` | A página: capítulos, fólio, bobina, contadores e entrada das capturas |
| `privacidade.html`, `cookies.html` | Políticas (modelo técnico; precisam de revisão jurídica antes de publicar) |
| `scrollcraft.js`, `scrollcraft.css` | Engine da skill [scroll-craft](https://github.com/nateherkai/scroll-craft). **Não editar**: ajustes vão no `site.css`/`site.js` |
| `fonts/` | Archivo, Geist e Geist Mono em WOFF2 (latin e latin-ext), servidas pelo próprio site. `fonts/fonts.css` tem os `@font-face` |
| `telas/` | Capturas de homologação em WebP, com dados desfocados. Cada tela tem `nome.webp` (até 1600 px) e `nome-800.webp` |
| `og-winai.jpg` | Imagem de compartilhamento (1200×630) |
| `sitemap.xml`, `robots.txt` | Para buscadores |
| `scrollcraft/` | Brief e registro da construção |
| `DECISOES.md` | Log de decisões do site |

Tokens de cor e tipo ficam no topo do `site.css` (`--sc-*` vêm da engine; `--papel*` e `--tela-fundo` são da página). Não use cores literais fora dali.

## Rodar localmente

```sh
python -m http.server 8765
```

e abra http://localhost:8765/.

## Atualizar as capturas

As capturas oficiais saem do repositório `winai-apresentacao` (feitas em homologação pelo E2E do WINAI, já desfocadas).
Para trocar uma tela, converta de lá com Pillow, mantendo o nome:

```python
from PIL import Image
im = Image.open('../winai-apresentacao/telas/01-dashboard.jpg').convert('RGB')
for w, suf in ((1600, ''), (800, '-800')):
    tw = min(w, im.width); th = round(im.height * tw / im.width)
    im.resize((tw, th), Image.LANCZOS).save(f'telas/01-dashboard{suf}.webp', 'WEBP', quality=80, method=6)
```

Depois acerte `width`/`height` e o `srcset` no `index.html` com o tamanho real da maior versão. Nunca publique captura
com nome, documento, telefone, e-mail, chave, token ou URL interna visíveis.

## Privacidade e consentimento

A página **não usa cookies, localStorage, sessionStorage, analytics, pixels nem recursos de terceiros** (auditoria de
18/12/2026: nenhuma requisição fora do domínio e nenhum `Set-Cookie` em produção). Por isso não há banner de
consentimento, só o aviso no rodapé e as duas políticas.

### Se um dia precisar de um script não essencial

Ele **não pode** entrar como `<script src>` direto no HTML. O caminho é:

1. Criar o banner de consentimento antes (título "Sua privacidade importa"; botões "Aceitar todos", "Recusar não
   essenciais" e "Personalizar" com o mesmo peso; categorias só das que existirem; escolha guardada com versão da
   política, data e validade de 12 meses; acessível por teclado, com `Esc` e foco gerenciado).
2. Deixar o script inerte no HTML, marcado com a categoria:
   ```html
   <script type="text/plain" data-consentimento="estatisticas" data-src="https://exemplo/analytics.js"></script>
   ```
3. Só depois do aceite daquela categoria, o JS do banner cria um `<script>` real com o `data-src`.
4. Incluir o link "Preferências de cookies" no rodapé (reabre o painel), listar o cookie na tabela de `cookies.html`,
   mudar a data das duas políticas e subir a versão da política para pedir o consentimento de novo.

## Publicação

Não há deploy automático para winai.app.br: os arquivos são enviados à Hostinger à mão. O GitHub Pages publica a
branch `main`.
