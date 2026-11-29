// Переключатель языков, общий для всех страниц.
// Язык: ?lang=xx в адресе → сохранённый выбор → язык браузера → en.
// Доступны только те языки, для которых на странице есть блок data-content.
(function(){
  // Название игры на языке страницы — как в App Store.
  var NAMES = {ru:'Шпион', en:'Spy', es:'Espía', de:'Spion', fr:'Espion', it:'Spia', pt:'Espião', ja:'スパイ', zh:'谁是卧底', el:'Κατάσκοπος'};
  var buttons = document.querySelectorAll('.lang button');
  var available = [];
  document.querySelectorAll('[data-content]').forEach(function(el){ available.push(el.getAttribute('data-content')); });
  buttons.forEach(function(b){ if (available.indexOf(b.getAttribute('data-lang')) < 0) b.hidden = true; });
  function match(code){
    if (!code) return null;
    code = String(code).toLowerCase();
    if (available.indexOf(code) >= 0) return code;
    var base = code.split(/[-_]/)[0];
    return available.indexOf(base) >= 0 ? base : null;
  }
  function set(lang){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-content]').forEach(function(el){
      el.hidden = (el.getAttribute('data-content') !== lang);
    });
    buttons.forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-lang')===lang); });
    var name = NAMES[lang] || NAMES.en;
    var brand = document.getElementById('brand-name');
    if (brand) brand.textContent = name;
    var h1 = document.querySelector('[data-content="' + lang + '"] h1');
    if (h1) document.title = h1.textContent.trim() + ' — ' + name;
  }
  buttons.forEach(function(b){ b.addEventListener('click', function(){
    var l = b.getAttribute('data-lang'); set(l);
    try{ localStorage.setItem('spy.lang', l); }catch(e){}
  }); });
  var param = null; try{ param = new URLSearchParams(location.search).get('lang'); }catch(e){}
  var saved = null; try{ saved = localStorage.getItem('spy.lang'); }catch(e){}
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language;
  set(match(param) || match(saved) || match(browser) || 'en');
})();
