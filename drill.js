// Consume the fragment so refreshing or sharing the landing page won't replay the drill.
if (location.hash === '#mail-drill') {
  history.replaceState(history.state, '', location.href.split('#')[0]);
  const login = new URL('login.html', location.href);
  const referrer = document.referrer && new URL(document.referrer);
  const fromLogin = referrer && referrer.origin === login.origin && referrer.pathname === login.pathname;
  if (fromLogin || location.protocol === 'file:') {
    document.querySelector('#drill').showModal();
  }
}
