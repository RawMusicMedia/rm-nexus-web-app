(function () {
  var me = document.currentScript, page = me.getAttribute('data-page') || '', root = me.getAttribute('data-root') || './';
  var frame = document.getElementById('app'), off = document.getElementById('off'), exec = String(window.RS_EXEC_URL || '');
  if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(exec)) { off.hidden = false; off.querySelector('p').textContent = 'RM Nexus isn\'t set up yet. Add the Apps Script link to config.js.'; return; }
  var q = new URLSearchParams(location.search); if (page && !q.has('page')) q.set('page', page);
  var src = exec + (q.toString() ? '?' + q.toString() : '');
  var load = document.getElementById('load'); function done() { if (load) load.className = 'done'; }
  frame.addEventListener('load', function () { setTimeout(done, 400); }); setTimeout(done, 20000);
  function show() { off.hidden = navigator.onLine; if (!navigator.onLine) done(); if (navigator.onLine && frame.getAttribute('src') !== src) frame.setAttribute('src', src); }
  window.addEventListener('online', show); window.addEventListener('offline', show); show();
  // A new version of RM Nexus asks to be reloaded: reload just the app frame, keeping this page (and the screen they were on)
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.rawSpacesReload || !/^https:\/\/([\w-]+\.)*(google\.com|googleusercontent\.com)$/.test(e.origin)) return;
    var q2 = new URLSearchParams(q.toString()); if (d.page && !page) q2.set('page', d.page);
    src = exec + (q2.toString() ? '?' + q2.toString() : ''); if (load) load.className = '';
    frame.removeAttribute('src'); setTimeout(function () { frame.setAttribute('src', src); setTimeout(done, 20000); }, 50);
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(function () {});
})();
