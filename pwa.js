(() => {
  'use strict';

  const installButton = document.getElementById('install-app');
  let installPrompt = null;

  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.navigator.standalone === true;

  const hideInstallButton = () => {
    if (installButton) installButton.classList.add('hidden');
  };

  if (isStandalone()) hideInstallButton();

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (installButton && !isStandalone()) installButton.classList.remove('hidden');
  });

  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (!installPrompt) return;
      installButton.disabled = true;
      try {
        installPrompt.prompt();
        await installPrompt.userChoice;
      } catch (error) {
        console.warn('PWA installation prompt was not completed.', error);
      } finally {
        installPrompt = null;
        installButton.disabled = false;
        hideInstallButton();
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    hideInstallButton();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .catch(error => console.warn('Offline support could not be enabled.', error));
    });
  }
})();
