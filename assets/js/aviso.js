/* WINAI · aviso de privacidade.
   A página não usa cookies nem rastreadores, então não há consentimento a pedir:
   o aviso só informa. Aparece na primeira visita e some quando a pessoa clica em
   "Entendi". A escolha fica no localStorage (chave winai.aviso), com a versão do
   aviso, a data e validade de 12 meses; se VERSAO mudar, o aviso volta.
   Sem JS o aviso não existe, e nada roda. Qualquer link com data-abrir-aviso
   reabre o aviso. */
(function () {
  'use strict';

  var VERSAO = '2026-12-18';
  var CHAVE = 'winai.aviso';
  var DOZE_MESES = 365 * 24 * 60 * 60 * 1000;

  function lido() {
    try {
      var r = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      return !!r && r.versao === VERSAO && Date.now() < r.expira;
    } catch (e) { return false; }
  }
  function gravar() {
    try {
      var agora = Date.now();
      localStorage.setItem(CHAVE, JSON.stringify({ versao: VERSAO, data: new Date(agora).toISOString(), expira: agora + DOZE_MESES }));
    } catch (e) { /* storage bloqueado: o aviso volta na próxima visita */ }
  }

  var caixa = null, voltarPara = null;

  function montar() {
    caixa = document.createElement('section');
    caixa.className = 'aviso';
    caixa.setAttribute('aria-labelledby', 'aviso-titulo');
    caixa.hidden = true;
    caixa.innerHTML =
      '<h2 class="aviso__titulo" id="aviso-titulo">Sua privacidade importa</h2>' +
      '<p class="aviso__texto">Esta página não usa cookies, analytics nem publicidade, e não carrega nada de terceiros. ' +
      'Ela só guarda no seu navegador que você já viu este aviso.</p>' +
      '<div class="aviso__acoes">' +
        '<button type="button" class="aviso__ok">Entendi</button>' +
        '<a class="aviso__link" href="privacidade.html">Política de privacidade</a>' +
      '</div>';
    // Logo depois do "pular para o conteúdo": quem navega por teclado chega nele cedo.
    var pular = document.querySelector('.pular');
    if (pular && pular.nextSibling) document.body.insertBefore(caixa, pular.nextSibling);
    else document.body.insertBefore(caixa, document.body.firstChild);
    caixa.querySelector('.aviso__ok').addEventListener('click', fechar);
    caixa.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });
  }

  function abrir(focar) {
    if (!caixa) montar();
    voltarPara = focar ? document.activeElement : null;
    caixa.hidden = false;
    document.body.classList.add('aviso-aberto');
    // Na primeira visita não rouba o foco; quando reaberto pelo rodapé, leva o foco ao botão.
    requestAnimationFrame(function () {
      caixa.classList.add('aviso--visivel');
      if (focar) caixa.querySelector('.aviso__ok').focus();
    });
  }

  function fechar() {
    if (!caixa || caixa.hidden) return;
    gravar();
    var tinhaFoco = caixa.contains(document.activeElement);
    caixa.classList.remove('aviso--visivel');
    document.body.classList.remove('aviso-aberto');
    caixa.hidden = true;
    if (tinhaFoco) {
      var alvo = voltarPara && document.contains(voltarPara) ? voltarPara : document.querySelector('main');
      if (alvo === document.querySelector('main') && !alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
      if (alvo) alvo.focus({ preventScroll: true });
    }
    voltarPara = null;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-abrir-aviso]');
    if (!a) return;
    e.preventDefault();
    abrir(true);
  });

  if (!lido()) abrir(false);
})();
