/* O jogo 2D não usa service worker.
   Este arquivo só existe para desligar o service worker do jogo 3D que ficou registrado
   no endereço do 2D enquanto o site do 2D mostrava o 3D por engano.
   Ele apaga as cópias guardadas, se desliga e recarrega a página uma vez. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const nome of await caches.keys()) await caches.delete(nome);
  await self.registration.unregister();
  for (const aba of await self.clients.matchAll({ type: 'window' })) aba.navigate(aba.url);
})()));
