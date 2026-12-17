// DailyPromise — /app, la page du QR code et des bios : envoie chaque téléphone au bon endroit.
// Chargé dans <head>, après platform.js. Sans JavaScript, ou sur ordinateur, la page montre les deux boutons.
// ?c=<canal> marque le lien App Store (ct=<canal>) pour savoir d'où viennent les téléchargements
// dans App Store Connect > Analyses > Sources. Canal inconnu ou absent : ct=qr.
(function () {
  var channels = ['qr', 'tiktok', 'clara', 'youtube', 'instagram', 'facebook', 'reddit', 'email', 'espritleger', '365promesses'];
  var asked = (location.search.match(/[?&]c=([a-z]+)/) || [])[1];
  var channel = channels.indexOf(asked) >= 0 ? asked : 'qr';
  var store = 'https://apps.apple.com/app/apple-store/id6818246394?pt=129546955&ct=' + channel + '&mt=8';

  if (!/[?&]platform=/.test(location.search)) { // ?platform= : vérification manuelle, pas de redirection
    var platform = document.documentElement.getAttribute('data-platform');
    if (platform === 'ios') { location.replace(store); return; }
    if (platform === 'android') { location.replace('/beta#android'); return; }
  }

  // Sur ordinateur, le gros bouton App Store porte aussi le bon canal.
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('a.btn-store.for-ios');
    for (var i = 0; i < buttons.length; i++) buttons[i].href = store;
  });
})();
