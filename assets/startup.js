// Este aviso funciona aunque no se llegue a ejecutar el programa de la arena.
(function () {
  var entry = document.currentScript.getAttribute('data-entry');
  var finished = false, box;
  function showProblem() {
    if (finished || box) return;
    var lang = document.documentElement.lang;
    function copy(es, en, zh) { return lang === 'en' ? en : lang === 'zh-Hans' ? zh : es; }
    var help = document.getElementById('fileHelp'), clock = document.getElementById('countdown');
    if (help) help.hidden = true;
    if (clock) clock.textContent = copy('Inicio pendiente', 'Waiting to start', '等待启动');
    box = document.createElement('div');
    box.className = 'network-note';
    box.id = 'startupNotice';
    box.setAttribute('role','alert');
    box.textContent = copy(
      'La página no pudo iniciar. Si descargaste un ZIP, extraelo completo y abrí el HTML en un navegador actualizado.',
      'The page could not start. If you downloaded a ZIP, extract all the files and open the HTML in an up-to-date browser.',
      '页面启动失败。如果下载的是 ZIP 文件，请完整解压后使用最新版浏览器打开 HTML。'
    );
    var retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = copy('Reintentar','Try again','重试');
    retry.onclick = function () { location.reload(); };
    box.appendChild(retry);
    document.body.insertBefore(box, document.body.firstChild);
  }
  var timeout = setTimeout(showProblem, 12000);
  document.addEventListener('woofia-ready',function () {
    finished = true;
    clearTimeout(timeout);
    if (box) box.remove();
  }, {once:true});
  // La copia autocontenida ya lleva todo el programa en este mismo HTML.
  if (!entry) return;
  document.addEventListener('DOMContentLoaded',function () {
    function load(src, asModule) {
      var script = document.createElement('script');
      script.async = false;
      if (asModule) script.type = 'module';
      script.src = src;
      script.onerror = showProblem;
      document.body.appendChild(script);
    }
    if (location.protocol === 'file:') {
      load('./assets/local/portraits.js', false);
      load('./assets/local/' + entry, false);
    } else {
      load('./assets/' + entry, true);
    }
  }, {once:true});
})();
