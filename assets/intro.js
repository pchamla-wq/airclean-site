/* L'ouverture Didam sur le site (demande de Pierre-Yves, 8/12/2026) : comme dans les apps
   (packages/mobile-kit/src/IntroLogo.tsx), le logo (symbole maison-serrure + « didam », charte du 11/12) apparaît en fondu en grandissant un peu, avec le
   « ta-DAM », puis la page apparaît en fondu. Un clic la passe. Une fois par onglet.
   Son : le navigateur refuse de jouer un son avant le premier geste du visiteur. On essaie tout de
   suite ; refusé, il part au premier clic ou toucher, seulement dans les 10 secondes. */
(function () {
  try { if (sessionStorage.getItem("didamIntro")) return; sessionStorage.setItem("didamIntro", "1"); } catch (e) {}
  var root = document.documentElement, body = document.body;
  var o = document.createElement("div");
  o.id = "intro";
  o.setAttribute("aria-hidden", "true");
  o.innerHTML = '<div class="intro-logo"><svg viewBox="0 0 48 48"><path d="M24 5.5c1 0 2 .4 2.8 1.1l14 12.3c.8.7 1.2 1.7 1.2 2.7V39a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V21.6c0-1 .4-2 1.2-2.7l14-12.3c.8-.7 1.8-1.1 2.8-1.1z" fill="#F26B4E"/><path d="M24 20.5a4.5 4.5 0 0 1 2.4 8.3L27.6 36h-7.2l1.2-7.2A4.5 4.5 0 0 1 24 20.5z" fill="#1B2340"/><path class="etincelle" transform="translate(37 1) scale(.42)" d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#F5B83D"/></svg><span>didam</span></div>';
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
