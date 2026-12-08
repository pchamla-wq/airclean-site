/* L'ouverture Didam sur le site (demande de Pierre-Yves, 8/12/2026) : comme dans les apps
   (packages/mobile-kit/src/IntroLogo.tsx), le logo apparaît en fondu en grandissant un peu, avec le
   « ta-DAM », puis la page apparaît en fondu. Un clic la passe. Une fois par onglet.
   Son : le navigateur refuse de jouer un son avant le premier geste du visiteur. On essaie tout de
   suite ; refusé, il part au premier clic ou toucher, seulement dans les 10 secondes. */
(function () {
  try { if (sessionStorage.getItem("didamIntro")) return; sessionStorage.setItem("didamIntro", "1"); } catch (e) {}
  var root = document.documentElement, body = document.body;
  var o = document.createElement("div");
  o.id = "intro";
  o.setAttribute("aria-hidden", "true");
  o.innerHTML = '<svg viewBox="-4 -170 596 176"><g stroke="currentColor" stroke-width="28" stroke-linecap="round" fill="none">  <circle cx="50" cy="-50" r="36"/><line x1="86" y1="-150" x2="86" y2="-14"/>  <line x1="140" y1="-86" x2="140" y2="-14"/>  <circle cx="230" cy="-50" r="36"/><line x1="266" y1="-150" x2="266" y2="-14"/>  <circle cx="360" cy="-50" r="36"/><line x1="396" y1="-86" x2="396" y2="-14"/>  <path d="M454,-14 V-58 a30,30 0 0 1 60,0 V-14 M514,-58 a30,30 0 0 1 60,0 V-14"/></g><path transform="translate(117.0 -161.0) scale(1.9167)" d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#F2A900"/></svg>';
  body.insertBefore(o, body.firstChild);
  root.classList.add("intro-ouverte");

  var debut = Date.now();
  try {
    var son = new Audio("assets/didam.mp3");
    son.volume = 0.9;
    var p = son.play();
    if (p && p.catch) p.catch(function () {
      var geste = function () {
        retirer();
        if (Date.now() - debut <= 10000) { try { son.currentTime = 0; son.play().catch(function () {}); } catch (e) {} }
      };
      var retirer = function () {
        removeEventListener("pointerdown", geste, true);
        removeEventListener("keydown", geste, true);
      };
      addEventListener("pointerdown", geste, true);
      addEventListener("keydown", geste, true);
      setTimeout(retirer, 10000);
    });
  } catch (e) {}

  requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add("on"); }); });
  var parti = false;
  function partir() {
    if (parti) return;
    parti = true;
    o.classList.add("fin");
    root.classList.remove("intro-ouverte");
    setTimeout(function () { o.remove(); }, 600);
  }
  setTimeout(partir, 2300);
  o.addEventListener("click", partir);
  addEventListener("keydown", function (e) { if (e.key === "Escape") partir(); });
})();
