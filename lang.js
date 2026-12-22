(function () {
  var saved = null;
  try { saved = localStorage.getItem('lc_site_lang'); } catch (e) {}
  var browserLang = (navigator.language || 'zh').toLowerCase();
  var initial = (saved === 'en' || saved === 'zh') ? saved : (browserLang.indexOf('zh') === 0 ? 'zh' : 'en');
  document.documentElement.setAttribute('data-lang', initial);
  document.documentElement.setAttribute('lang', initial === 'zh' ? 'zh-CN' : 'en');

  function updateButtons(lang) {
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-set-lang') === lang;
      btns[i].classList.toggle('active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function setLang(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    try { localStorage.setItem('lc_site_lang', lang); } catch (e) {}
    updateButtons(lang);
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateButtons(document.documentElement.getAttribute('data-lang') || 'zh');
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-set-lang'));
      });
    }
  });
})();
