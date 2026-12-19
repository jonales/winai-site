# Log de decisões

## 2026-12-18 · Revisão para a versão 7.1 do WINAI

- **Capturas reaproveitadas do `winai-apresentacao`, não recapturadas.** O WINAI não tem docker-compose; depende do
  Oracle do Winthor em homologação. As capturas da v7.1.2 (10/12/2026) já foram feitas pelo E2E de homologação, com
  dados desfocados. Conferidas uma a uma (IPs, clientes e valores desfocados).
- **WebP em duas larguras com `srcset`.** O peso da página no celular caiu de 2,9 MB para 438 KB.
- **Fontes hospedadas no site.** O Google Fonts era o único terceiro; sem ele a página não fala com ninguém ao abrir,
  e some o bloqueio de renderização.
- **Aviso informativo em vez de banner de consentimento.** Não há cookie nem script não essencial, então não há o que
  aceitar ou recusar. O aviso aparece sozinho na primeira visita (o visitante espera vê-lo) com um só botão,
  "Entendi". Para não reaparecer a cada página, grava `winai.aviso` no localStorage por 12 meses: uso necessário,
  sem identificar ninguém, listado na política de cookies. O README explica como virar banner se isso mudar.
- **Fólio no celular some ao rolar para baixo e volta ao subir.** A pílula fixa cobria a última linha lida. Esconder
  ao descer libera o texto sem tirar o acesso ao capítulo atual; um fundo sólido não resolveria, porque o problema é
  a sobreposição, não a transparência. No desktop o fólio é uma coluna própria e não sobrepõe nada.
- **Contato: suporte@4c3rt0.com.br** no lugar do link de issue do GitHub. Rótulo padronizado: "Fale conosco".
- **Copyright 2024–2027**, a pedido do dono (o primeiro commit do WINAI é de 23/07/2024).
- **Políticas como modelo técnico.** Escritas a partir do que a página faz; dependem de revisão jurídica e dos dados
  do controlador (razão social, CNPJ, endereço, encarregado), que não foram inventados.
- **Novidades só do README público** do `winai-apresentacao` (tema escuro, DataCrazy CRM, relatórios A4/Excel/CSV,
  Sugestões e melhorias, Java 25 LTS). Funções posteriores às capturas (liberação de bloqueio no faturamento,
  12/12) ficaram de fora até entrarem no README público.

## 2026-12-18 · Organização dos arquivos

- **Tudo que a página carrega fica em `assets/`** (css, js, fontes, imagens/telas); na raiz ficam só as páginas, o
  sitemap, o robots e o README. Documentação de processo (decisões, brief do scroll-craft) foi para `docs/`.
- **Nomes de pastas em português** (`fontes`, `imagens`, `telas`), no mesmo idioma do conteúdo e do código do site.
- Na Hostinger, os arquivos antigos da raiz (`site.css`, `site.js`, `aviso.js`, `scrollcraft.*`, `fonts/`, `telas/`,
  `winai-logo.png`, `og-winai.jpg`) devem ser apagados depois do envio da nova estrutura.
