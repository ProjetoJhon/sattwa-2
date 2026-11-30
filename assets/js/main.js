(function () {
  'use strict';

  var header = document.getElementById('header');
  var progress = document.getElementById('progress');
  var doc = document.documentElement;

  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop || 0;
    if (header) { header.classList.toggle('scrolled', y > 20); }
    var h = doc.scrollHeight - window.innerHeight;
    if (progress) { progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%'; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile drawer */
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  var closeBtn = document.getElementById('closeDrawer');

  function openDrawer() {
    if (!drawer) { return; }
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (burger) { burger.setAttribute('aria-expanded', 'true'); }
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer) { return; }
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); }
    document.body.style.overflow = '';
  }
  if (burger) { burger.addEventListener('click', openDrawer); }
  if (closeBtn) { closeBtn.addEventListener('click', closeDrawer); }
  if (drawer) {
    drawer.querySelectorAll('nav a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDrawer(); }
  });

  /* reveal on scroll */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ano do rodapé */
  var yr = document.getElementById('yr');
  if (yr) { yr.textContent = String(new Date().getFullYear()); }

  /* formulário -> mailto (nada é enviado pelo site) */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  function showStatus(msg) {
    if (!status) { return; }
    status.textContent = msg;
    status.classList.add('show');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) {
        var el = document.getElementById(id);
        return el && el.value ? el.value.trim() : '';
      };
      var nome = get('nome');
      var empresa = get('empresa');
      var email = get('email');
      var tel = get('telefone');
      var seg = get('segmento');
      var msg = get('mensagem');

      if (!nome || !empresa || !email || !msg) {
        showStatus('Preencha os campos obrigatórios: nome, empresa, e-mail e a descrição da necessidade.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showStatus('Confira o e-mail informado — ele parece incompleto.');
        return;
      }

      var assunto = 'Contato pelo site — ' + empresa;
      var corpo = [
        'Nome: ' + nome,
        'Empresa: ' + empresa,
        'E-mail: ' + email,
        'Telefone: ' + (tel || 'não informado'),
        'Segmento: ' + (seg || 'não informado'),
        '',
        'Necessidade:',
        msg,
        '',
        '— Mensagem gerada pelo site sattwaindustria.com.br'
      ].join('\n');

      var url = 'mailto:vendas@sattwaindustria.com.br?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
      showStatus('Abrindo seu aplicativo de e-mail com a mensagem pronta. Se nada abrir, escreva para vendas@sattwaindustria.com.br.');
      window.location.href = url;
    });
  }
})();
