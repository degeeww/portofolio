/* admin.js — owner mode. Visitors never see the upload controls.
   Activate once in your own browser:  index.html?admin=YOUR_KEY   (key = CONFIG.adminKey)
   Deactivate:                          index.html?admin=off                                */
(function () {
  var KEY = 'portfolio-admin';
  var param = new URLSearchParams(location.search).get('admin');
  App.isAdmin = false;
  try {
    if (param === 'off') localStorage.removeItem(KEY);
    else if (param && CONFIG.adminKey && param === CONFIG.adminKey) localStorage.setItem(KEY, '1');
    App.isAdmin = !!CONFIG.adminKey && localStorage.getItem(KEY) === '1';
  } catch (e) { /* storage blocked: stay in visitor mode */ }
  document.documentElement.classList.toggle('is-admin', App.isAdmin);
})();