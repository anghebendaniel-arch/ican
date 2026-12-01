(function () {
  var ID = 'G-64J9GDR7DN';
  var CHAVE = 'ican_analytics';
  var DOMINIO = 'anghebendaniel-arch.github.io';

  function lerEscolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function gravarEscolha() {
    try { localStorage.setItem(CHAVE, 'desligado'); } catch (e) {}
  }
  function apagarEscolha() {
    try { localStorage.removeItem(CHAVE); } catch (e) {}
  }

  var desligado = lerEscolha() === 'desligado';

  if (desligado) {
    window['ga-disable-' + ID] = true;
  } else {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted'
    });
    gtag('js', new Date());
    gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function apagarCookies() {
    var passado = 'Thu, 01 Jan 1970 00:00:00 GMT';
    ['_ga', '_ga_64J9GDR7DN'].forEach(function (nome) {
      document.cookie = nome + '=; expires=' + passado + '; path=/';
      document.cookie = nome + '=; expires=' + passado + '; path=/; domain=' + DOMINIO;
    });
  }

  function botao(rotulo, aoTocar) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = rotulo;
    b.addEventListener('click', aoTocar);
    return b;
  }

  function mostrar(rodape, ligado) {
    rodape.textContent = '';
    if (ligado) {
      rodape.appendChild(document.createTextNode('Este site conta visitas com o Google Analytics, sem anúncios. '));
      rodape.appendChild(botao('Não quero ser contado', function () {
        gravarEscolha();
        window['ga-disable-' + ID] = true;
        if (typeof window.gtag === 'function') {
          window.gtag('consent', 'update', { analytics_storage: 'denied' });
        }
        apagarCookies();
        mostrar(rodape, false);
      }));
    } else {
      rodape.appendChild(document.createTextNode('Pronto: este navegador não é mais contado. '));
      rodape.appendChild(botao('Voltar a contar', function () {
        apagarEscolha();
        location.reload();
      }));
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var rodape = document.getElementById('aviso-analytics');
    if (rodape) mostrar(rodape, !desligado);
  });
})();
