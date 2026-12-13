/* Bo'Cocon — intro d'ouverture, en-tête, menu mobile, formulaires et apparitions au défilement */
(function () {
  "use strict";

  var root = document.documentElement;
  var intro = document.getElementById("intro");
  root.classList.add("js-main");

  /* Défilement en douceur seulement une fois la page chargée : en arrivant par le menu sur
     une partie d'une autre page (concept.html#engagements), la page s'ouvre directement au
     bon endroit, au lieu de s'ouvrir en haut puis de glisser jusqu'en bas. */
  function smoothLater() {
    requestAnimationFrame(function () {
      setTimeout(function () { root.classList.add("smooth-scroll"); }, 60);
    });
  }
  if (document.readyState === "complete") smoothLater();
  else window.addEventListener("load", smoothLater);

  function ready() {
    root.classList.add("is-ready");
  }

  /* ---------- Intro : le « B » s'ouvre, puis le Pic Saint-Loup et la Vaunage ---------- */
  function playIntro() {
    var finished = false;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.classList.add("intro-lock");

    function finish() {
      if (finished) return;
      finished = true;
      ready();
      intro.remove();
      root.classList.remove("intro-lock", "intro-on");
    }

    function leave() {
      if (finished || intro.classList.contains("is-leaving")) return;
      intro.classList.add("is-leaving");
    }

    intro.addEventListener("animationstart", function (e) {
      // la page d'accueil apparaît pendant que l'intro s'efface
      if (e.target === intro && /^introOut/.test(e.animationName)) ready();
    });
    intro.addEventListener("animationend", function (e) {
      if (e.target === intro && /^introOut/.test(e.animationName)) finish();
    });

    intro.addEventListener("click", leave);
    window.addEventListener("wheel", leave, { passive: true, once: true });
    window.addEventListener("touchmove", leave, { passive: true, once: true });
    document.addEventListener("keydown", function onKey(e) {
      if (finished) return document.removeEventListener("keydown", onKey);
      if (["Escape", "Enter", " ", "ArrowDown", "PageDown"].indexOf(e.key) !== -1) {
        e.preventDefault();
        leave();
      }
    });

    // filet de sécurité si les animations ne se déclenchent pas
    window.setTimeout(finish, 7500);
  }

  if (intro && root.classList.contains("intro-on")) {
    playIntro();
  } else {
    if (intro) intro.remove();
    ready();
  }

  /* ---------- En-tête au défilement ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* « concept.html » vise-t-il la page en cours ? (« / », « /concept » et « /concept.html ») */
  function samePage(path) {
    if (!path) return true;
    var bare = function (p) { return p.replace(/^\.?\//, "").replace(/\.html$/, "").replace(/^index$/, ""); };
    return bare(path) === bare(location.pathname.split("/").pop() || "");
  }

  /* aller tout de suite à une hauteur, sans glisser (malgré « scroll-behavior: smooth ») */
  function jumpTo(y) {
    root.style.scrollBehavior = "auto";
    void getComputedStyle(root).scrollBehavior;   /* pris en compte tout de suite */
    try { window.scrollTo({ top: y, behavior: "instant" }); }
    catch (err) { window.scrollTo(0, y); }        /* anciens navigateurs */
    root.style.scrollBehavior = "";
  }

  /* la section atteinte par un lien interne reçoit le focus (sans faire défiler) :
     au clavier, on continue depuis elle */
  function focusSection(target) {
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  /* derrière le menu ouvert, la page est inerte (Tab et lecteurs d'écran restent dans le menu) */
  var behind = function () {   /* cherchés à chaque fois : le contenu (<main>) peut changer */
    return ["main", ".site-footer", ".skip-link"].map(function (s) {
      return document.querySelector(s);
    }).filter(Boolean);
  };
  var openY = 0;
  /* keepPlace : en refermant (X ou Échap), on revient exactement où l'on était */
  function setNav(open, keepPlace) {
    if (open) {
      openY = window.scrollY;
      nav.scrollTop = 0;   /* le menu s'ouvre toujours par le haut */
    }
    root.classList.toggle("nav-open", open);
    behind().forEach(function (el) { el.inert = open; });
    if (!open && keepPlace && Math.abs(window.scrollY - openY) > 1) jumpTo(openY);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!root.classList.contains("nav-open"), true);
    });
    /* un lien du menu, ou le logo : le menu se ferme */
    (header || nav).addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (!link) return;
      setNav(false);
      /* ordinateur : le petit menu des sous-parties se replie après un choix,
         même si la souris reste dessus */
      var item = link.closest(".nav__list > li");
      if (item && item.querySelector(".nav__sub")) item.classList.add("is-folded");
      /* au clavier (Entrée), vers une partie de la page en cours : on continue depuis elle */
      var href = link.getAttribute("href") || "";
      var cut = href.indexOf("#");
      if (e.detail === 0 && cut !== -1 && href.length > cut + 1 &&
          samePage(href.slice(0, cut))) {
        focusSection(document.getElementById(href.slice(cut + 1)));
      }
    });
    /* le petit menu replié se rouvre au prochain survol ou au prochain passage au clavier */
    nav.querySelectorAll(".nav__list > li").forEach(function (item) {
      if (!item.querySelector(".nav__sub")) return;
      item.addEventListener("mouseenter", function () { item.classList.remove("is-folded"); });
      item.addEventListener("focusin", function (e) {
        if (!item.contains(e.relatedTarget)) item.classList.remove("is-folded");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (root.classList.contains("nav-open")) {
        setNav(false, true);
        toggle.focus({ preventScroll: true });
        return;
      }
      /* ordinateur : Échap referme le petit menu des sous-parties */
      var open = nav.querySelector(".nav__list > li:hover, .nav__list > li:focus-within");
      if (open && open.querySelector(".nav__sub")) open.classList.add("is-folded");
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (mq) {
      if (mq.matches) setNav(false);
    });
    /* menu ouvert : la page derrière ne défile pas. On ne touche pas au défilement de
       html / body (ça faisait disparaître l'en-tête sur téléphone) : on bloque juste le
       geste, sauf si le menu est plus haut que l'écran et doit défiler lui-même.
       Le zoom à deux doigts reste possible. */
    var holdPage = function (e) {
      if (!root.classList.contains("nav-open")) return;
      if ((e.touches && e.touches.length > 1) || e.ctrlKey) return;
      if (nav.scrollHeight > nav.clientHeight + 1 && nav.contains(e.target)) return;
      e.preventDefault();
    };
    if (header) {
      header.addEventListener("touchmove", holdPage, { passive: false });
      header.addEventListener("wheel", holdPage, { passive: false });
    }
  }

  /* Tout ce qui dépend du contenu de la page (<main>) : lancé au chargement, puis de
     nouveau après chaque changement de page sans rechargement (plus bas). */
  function initPage() {
    /* ---------- Formules : les bocaux se retournent ----------
       Survol = retournement seulement avec une vraie souris ;
       clic / toucher / Entrée / Espace = bascule partout. */
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    document.querySelectorAll(".jar").forEach(function (jar) {
      var btn = jar.querySelector(".jar__toggle");
      var front = jar.querySelector(".jar__face--front");
      var back = jar.querySelector(".jar__face--back");
      var pinned = null;   /* null = suit le survol ; true / false = choix explicite */
      var hovering = false;

      function render() {
        var flipped = pinned === null ? (hovering && fine.matches) : pinned;
        jar.classList.toggle("is-flipped", flipped);
        btn.setAttribute("aria-expanded", String(flipped));
        front.inert = flipped;
        back.inert = !flipped;
        front.setAttribute("aria-hidden", String(flipped));
        back.setAttribute("aria-hidden", String(!flipped));
      }
      function toggle() {
        pinned = !jar.classList.contains("is-flipped");
        render();
      }

      /* le bouton dit « Voir le détail » / « Revenir » : il bascule toujours */
      btn.addEventListener("click", toggle);
      /* tap / clic n'importe où sur le bocal (sauf sur le lien ou le bouton).
         Si la souris l'a déjà retourné au survol, le clic le « garde » ouvert ;
         un second clic le referme. */
      jar.addEventListener("click", function (e) {
        if (e.target.closest("a, button")) return;
        if (pinned === null && hovering && fine.matches) { pinned = true; render(); return; }
        toggle();
      });
      jar.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        hovering = true;
        render();
      });
      jar.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "mouse") return;
        hovering = false;
        if (pinned === false) pinned = null;   /* le survol suivant retourne de nouveau */
        render();
      });
      render();
    });

    /* ---------- Compléments (Douces énergies, Les courses) ----------
       Ils ne se prennent qu'en plus d'une formule : les cases restent grisées tant
       qu'aucune formule n'est choisie. Renvoie les compléments cochés. */
    function syncAddons(form, hasFormula) {
      var chosen = [];
      form.querySelectorAll(".addon input").forEach(function (x) {
        x.disabled = !hasFormula;
        if (!hasFormula) x.checked = false;
        if (x.checked) chosen.push(x);
      });
      return chosen;
    }
    var addonNames = function (chosen) { return chosen.map(function (x) { return x.value; }); };
    function pickRadio(form, value) {
      return value ? [].slice.call(form.querySelectorAll('input[type="radio"]'))
        .filter(function (x) { return x.value === value; })[0] : null;
    }
    function checkAddons(form, names) {
      form.querySelectorAll(".addon input").forEach(function (x) {
        if (!x.disabled && names.indexOf(x.value) !== -1) x.checked = true;
      });
    }

    /* e-mail prérempli : le bouton ouvre la messagerie (mailto:) ; sur ordinateur, le lien
       « Écrire depuis Gmail » ouvre le même e-mail dans Gmail (utile quand on lit ses
       e-mails sur le site de Gmail : l'ordinateur n'a alors aucune messagerie à ouvrir) */
    function setMail(form, button, subject, body) {
      button.href = "mailto:bococon.contact@gmail.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      var gmail = form.querySelector("[data-gmail]");
      if (gmail) {
        gmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=bococon.contact%40gmail.com&su=" +
          encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }
    }

    /* ---------- Réserver : récapitulatif en direct et e-mail prérempli ---------- */
    var bookForm = document.getElementById("booking-form");
    if (bookForm) {
      var bookSend = document.getElementById("booking-send");
      var bookExtraLine = document.querySelector("[data-book-extra]");
      var wantedAddon = "";   /* « Réserver » au dos de Douces énergies / Les courses */
      var giftSwitch = document.querySelector("[data-gift-switch]");
      var recap = {};
      document.querySelectorAll("[data-book]").forEach(function (el) {
        recap[el.getAttribute("data-book")] = { el: el, fallback: el.textContent };
      });
      /* « 1 010 € », « 62,5 € » */
      var euros = function (n) { return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + "\u00a0€"; };
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      var now = new Date();
      var minIso = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
      bookForm.elements["book-date"].min = minIso;
      /* date en toutes lettres ; une date passée (ou une année incomplète) est ignorée */
      var longDate = function (iso) {
        var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
        if (!p || iso < minIso) return "";
        var d = new Date(+p[1], p[2] - 1, +p[3]);
        var s = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        return d.getDate() === 1 ? s.replace(" 1 ", " 1er ") : s;
      };
      /* « à Calvisson », mais « aux Matelles », « au Triadou » */
      var inTown = function (t) {
        var m = /^(les|le)\s+(.+)$/i.exec(t);
        return m ? (m[1].toLowerCase() === "les" ? "aux " : "au ") + m[2] : "à " + t;
      };
      var bookUpdate = function () {
        var checked = bookForm.querySelector('input[name="book-formule"]:checked');
        if (checked && wantedAddon) {
          bookForm.querySelectorAll(".addon input").forEach(function (x) {
            if (x.value === wantedAddon) x.checked = true;
          });
          wantedAddon = "";
        }
        var chosen = syncAddons(bookForm, !!checked);
        var extras = addonNames(chosen);
        var price = checked ? +checked.getAttribute("data-price") : 0;
        /* prix total ; le crédit d'impôt n'est compté que sur ce qui y a droit (data-credit) */
        var total = price, net = price / 2;
        chosen.forEach(function (x) {
          var p = +x.getAttribute("data-price");
          total += p;
          net += x.getAttribute("data-credit") === "1" ? p / 2 : p;
        });
        var v = {
          formule: checked ? checked.value : "",
          name: bookForm.elements["book-name"].value.trim(),
          tel: bookForm.elements["book-tel"].value.trim(),
          town: bookForm.elements["book-town"].value.trim(),
          date: longDate(bookForm.elements["book-date"].value),
          msg: bookForm.elements["book-msg"].value.trim()
        };
        var shown = {
          formule: v.formule,
          price: price ? "À partir de " + euros(total) + ", soit" : "",
          net: price ? euros(net) : "",
          "net-label": price ? "après crédit d’impôt" : "",
          date: v.date ? "À partir du " + v.date : "",
          town: v.town ? "Chez vous, " + inTown(v.town) : ""
        };
        Object.keys(recap).forEach(function (key) {
          recap[key].el.textContent = shown[key] || recap[key].fallback;
          if (key === "formule" || key === "date" || key === "town") {
            recap[key].el.classList.toggle("is-empty", !shown[key]);
          }
        });
        if (bookExtraLine) {
          bookExtraLine.hidden = !extras.length;
          bookExtraLine.textContent = "+ " + extras.join(" · ");
        }
        var body = [
          "Bonjour,",
          "",
          "Je souhaite réserver une formule Bo’Cocon.",
          "",
          "Formule : " + (v.formule ? v.formule + " (à partir de " + euros(price) + ")" : "à définir ensemble"),
          "En plus : " + (chosen.length ? chosen.map(function (x) {
            return x.value + " (" + x.getAttribute("data-price-text") + ")";
          }).join(", ") : "non"),
          "Date souhaitée : " + (v.date || "à définir ensemble"),
          "Commune : " + (v.town || "…"),
          "Nom : " + (v.name || "…"),
          "Téléphone : " + (v.tel || "…"),
          "Message : " + (v.msg || "…"),
          "",
          "Merci de me recontacter pour confirmer la réservation."
        ].join("\n");
        setMail(bookForm, bookSend,
          "Réservation Bo’Cocon" + (v.formule ? " – " + v.formule : "") + extras.map(function (n) { return " + " + n; }).join(""),
          body);
        /* « C'est pour offrir » emmène à la page Offrir avec les mêmes choix */
        if (giftSwitch) {
          var q = [];
          if (v.formule) q.push("formule=" + encodeURIComponent(v.formule));
          if (extras.length) q.push("extras=" + encodeURIComponent(extras.join(",")));
          giftSwitch.setAttribute("href", "offrir.html" + (q.length ? "?" + q.join("&") : ""));
        }
      };
      /* arrivée depuis le dos d'un bocal : reserver.html?formule=… ou ?complement=… */
      bookForm.prefill = function (params) {
        var extras = (params.get("extras") || "").split(",").filter(Boolean);
        if (params.get("complement")) extras.push(params.get("complement"));
        var radio = pickRadio(bookForm, params.get("formule"));
        if (radio) radio.checked = true;
        else if (extras.length) wantedAddon = extras[0];   /* coché dès qu'une formule est choisie */
        bookUpdate();
        checkAddons(bookForm, extras);
        bookUpdate();
      };
      bookForm.addEventListener("input", bookUpdate);
      bookForm.addEventListener("change", bookUpdate);
      bookForm.addEventListener("submit", function (e) { e.preventDefault(); });
      bookUpdate();
    }

    /* ---------- Offrir : aperçu de la carte cadeau et e-mail prérempli ---------- */
    /* Numéro de carte cadeau : 6 chiffres au hasard, par exemple 482917 (avant le 13/12/2026 :
       BC-AAMM-NNNN ; la cuisinière a demandé plus court, seulement des chiffres). Sans espace :
       on le retrouve tel quel en le cherchant dans Gmail. */
    function newCardNumber() {
      var n = 100000 + Math.floor(Math.random() * 900000);
      try { var r = new Uint32Array(1); crypto.getRandomValues(r); n = 100000 + r[0] % 900000; } catch (err) {}
      return String(n);
    }
    /* Lien « Réservé à Bo’Cocon » de l’e-mail d’Offrir : …/carte-cadeau#<choix>.<numéro>.
       Les choix (formule, compléments, pour, de, petit mot) sont codés en base64 « url » :
       rien que des lettres, des chiffres, « - » et « _ » (pas d’espace, de « % », de « + » ni
       de « & »), pour que les messageries en fassent un lien cliquable : avec l’ancien format
       (#n=…&formule=…&pour=…), le lien n’était pas cliquable chez la cuisinière (13/12/2026).
       Le numéro de la carte, en clair, termine le lien. Les anciens liens restent lus. */
    var GIFT_FORMULES = ["Première lueur", "Semaine allégée", "Cocon mois d’or"];
    var GIFT_EXTRAS = ["Douces énergies", "Les courses"];
    function giftEncode(v) {
      var f = GIFT_FORMULES.indexOf(v.formule), x = 0;
      v.extras.forEach(function (name) { var i = GIFT_EXTRAS.indexOf(name); if (i !== -1) x |= 1 << i; });
      var parts = [f === -1 ? v.formule || "" : String(f + 1), x ? String(x) : "", v.pour || "", v.de || "", v.mot || ""]
        .map(function (t) { return t.replace(/\s+/g, " ").trim(); });
      while (parts.length && !parts[parts.length - 1]) parts.pop();
      var bytes = new TextEncoder().encode(parts.join("\n")), bin = "";
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") + "." + v.n;
    }
    function giftDecode(hash) {
      var out = { n: "", formule: "", extras: [], pour: "", de: "", mot: "" };
      if (hash.indexOf("=") !== -1) {   /* ancien lien : #n=…&formule=…&extras=…&pour=…&de=…&mot=… */
        var q = new URLSearchParams(hash);
        Object.keys(out).forEach(function (k) { out[k] = q.get(k) || ""; });
        out.extras = out.extras ? out.extras.split(",") : [];
        return out;
      }
      var m = /^([\w-]*)\.(\d+)$/.exec(hash);
      if (!m) return out;
      out.n = m[2];
      try {
        var bin = atob(m[1].replace(/-/g, "+").replace(/_/g, "/")), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var p = new TextDecoder().decode(bytes).split("\n"), x = parseInt(p[1], 10) || 0;
        out.formule = /^\d+$/.test(p[0] || "") ? GIFT_FORMULES[p[0] - 1] || "" : p[0] || "";
        out.extras = GIFT_EXTRAS.filter(function (name, i) { return x & (1 << i); });
        out.pour = p[2] || ""; out.de = p[3] || ""; out.mot = p[4] || "";
      } catch (err) {}
      return out;
    }

    var giftForm = document.getElementById("gift-form");
    if (giftForm) {
      var giftOrder = document.getElementById("gift-order");
      var giftNumber = newCardNumber();   /* le même tant que la page reste ouverte */
      /* lien vers la page qui fabrique la carte (carte-cadeau.html), avec les choix dans la
         partie « # » de l'adresse (giftEncode) : elle n'est jamais envoyée au serveur. Sur
         Cloudflare, les adresses n'ont pas de « .html » (/offrir) : on fait pareil (/carte-cadeau). */
      var atelierLink = function (v, extras) {
        var page = /\.html$/.test(location.pathname) ? "carte-cadeau.html" : "carte-cadeau";
        return new URL(page, location.href).href + "#" +
          giftEncode({ n: giftNumber, formule: v.formule, extras: extras, pour: v.to, de: v.from, mot: v.msg });
      };
      var giftExtraLine = document.querySelector("[data-gift-extra]");
      var out = {};
      document.querySelectorAll("[data-gift]").forEach(function (el) {
        out[el.getAttribute("data-gift")] = { el: el, fallback: el.textContent };
      });
      var giftUpdate = function () {
        var checked = giftForm.querySelector('input[name="gift-formule"]:checked');
        var extras = addonNames(syncAddons(giftForm, !!checked));
        if (giftExtraLine) {
          giftExtraLine.hidden = !extras.length;
          giftExtraLine.textContent = "+ " + extras.join(" · ");
        }
        var values = {
          formule: checked ? checked.value : "",
          to: giftForm.elements["gift-to"].value.trim(),
          from: giftForm.elements["gift-from"].value.trim(),
          msg: giftForm.elements["gift-msg"].value.trim()
        };
        Object.keys(out).forEach(function (key) {
          out[key].el.textContent = values[key] || out[key].fallback;
          out[key].el.classList.toggle("is-empty", !values[key]);
        });
        var body = [
          "Bonjour,",
          "",
          "Je souhaite offrir une carte cadeau Bo’Cocon.",
          "",
          "N° de carte : " + giftNumber,
          "Formule : " + (values.formule || "à définir ensemble"),
          "En plus : " + (extras.length ? extras.join(", ") : "non"),
          "Pour : " + (values.to || "…"),
          "De la part de : " + (values.from || "…"),
          "Petit mot : " + (values.msg || "…"),
          "",
          "Merci de me recontacter pour finaliser la commande.",
          "",
          "—",
          "Réservé à Bo’Cocon, pour préparer la carte une fois le paiement reçu :",
          atelierLink(values, extras)
        ].join("\n");
        setMail(giftForm, giftOrder,
          "Carte cadeau Bo’Cocon" + (values.formule ? " – " + values.formule : "") + extras.map(function (n) { return " + " + n; }).join("") + " – n° " + giftNumber,
          body);
      };
      /* arrivée depuis « C'est pour offrir » : offrir.html?formule=…&extras=… */
      giftForm.prefill = function (params) {
        var radio = pickRadio(giftForm, params.get("formule"));
        if (radio) radio.checked = true;
        giftUpdate();
        checkAddons(giftForm, (params.get("extras") || "").split(",").filter(Boolean));
        giftUpdate();
      };
      giftForm.addEventListener("input", giftUpdate);
      giftForm.addEventListener("change", giftUpdate);
      giftForm.addEventListener("submit", function (e) { e.preventDefault(); });
      giftUpdate();
    }

    /* ---------- Atelier de la carte cadeau (carte-cadeau.html, page de Bo'Cocon) ----------
       Un code évite qu'un client ouvre la carte avant d'avoir payé. Le code n'est écrit nulle
       part : seule son empreinte est ici, calculée lentement (PBKDF2, 600 000 tours, avec un
       sel) pour qu'essayer tous les codes prenne beaucoup trop de temps. Ce n'est pas un
       coffre-fort (le site n'a pas de serveur) : la vraie garantie, c'est le numéro de la
       carte, que Bo'Cocon vérifie à la réservation.
       La carte est dessinée dans un <canvas>, puis envoyée (partage du téléphone) ou
       téléchargée en image PNG. */
    var atelier = document.getElementById("atelier");
    if (atelier) {
      var LOCK = {
        sel: "4b095dade65a6cbbe747deed7b9324fe",
        tours: 600000,
        empreinte: "8b3e62cea4cc49f73b5f71f58fbb5509030b6df2a207f0f43ba5febf519c1f12"
      };
      var lockForm = document.getElementById("atelier-lock");
      var lockButton = lockForm.querySelector("button");
      var work = document.getElementById("atelier-work");
      var lockError = lockForm.querySelector(".atelier__error");
      var hex = function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      };
      var showLockError = function (text) {
        lockError.textContent = text;
        lockError.hidden = false;
      };
      lockForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (lockButton.disabled) return;
        /* espaces, points, tirets et majuscules ne comptent pas */
        var code = lockForm.elements.code.value.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (!code) return;
        if (!window.crypto || !crypto.subtle || !window.TextEncoder) {
          showLockError("Ce navigateur ne peut pas ouvrir cette page.");
          return;
        }
        lockButton.disabled = true;
        lockButton.textContent = "Vérification…";
        lockError.hidden = true;
        var enc = new TextEncoder();
        crypto.subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveBits"]).then(function (key) {
          return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(LOCK.sel), iterations: LOCK.tours }, key, 256);
        }).then(function (bits) {
          lockButton.disabled = false;
          lockButton.textContent = "Ouvrir";
          if (hex(bits) !== LOCK.empreinte) {
            showLockError("Ce n’est pas le bon code.");
            lockForm.elements.code.select();
            return;
          }
          lockForm.hidden = true;
          work.hidden = false;
          startAtelier();
        }).catch(function () {
          lockButton.disabled = false;
          lockButton.textContent = "Ouvrir";
          showLockError("Ce navigateur ne peut pas ouvrir cette page.");
        });
      });

      var startAtelier = function () {
        var form = document.getElementById("atelier-form");
        var canvas = document.getElementById("atelier-card");
        var ctx = canvas.getContext("2d");
        var shareBtn = document.getElementById("atelier-share");
        var download = document.getElementById("atelier-download");
        var W = canvas.width, H = canvas.height;
        var C = { cream: "#fef9f0", taupe: "#c6b6a9", brown: "#744537", espresso: "#512814" };
        var SERIF = '"Cormorant Garamond", Georgia, serif', SANS = 'Jost, "Helvetica Neue", Arial, sans-serif';
        var blob = null, blobUrl = "", pending = 0;

        /* les choix arrivent par le lien de l'e-mail (giftDecode) */
        var got = giftDecode(location.hash.slice(1));
        form.elements.n.value = got.n || newCardNumber();
        form.elements.formule.value = got.formule;
        form.querySelectorAll('input[name="extras"]').forEach(function (box) { box.checked = got.extras.indexOf(box.value) !== -1; });
        form.elements.pour.value = got.pour;
        form.elements.de.value = got.de;
        form.elements.mot.value = got.mot;

        var values = function () {
          return {
            n: form.elements.n.value.trim(),
            formule: form.elements.formule.value,
            extras: [].slice.call(form.querySelectorAll('input[name="extras"]:checked')).map(function (b) { return b.value; }),
            pour: form.elements.pour.value.trim(),
            de: form.elements.de.value.trim(),
            mot: form.elements.mot.value.trim(),
            valable: form.elements.valable.value
          };
        };

        /* texte espacé (lettres écartées, comme les petits titres du site) */
        var spaced = function (text, x, y, spacing, align) {
          var chars = Array.from(text), widths = chars.map(function (c) { return ctx.measureText(c).width; });
          var total = widths.reduce(function (a, b) { return a + b; }, 0) + spacing * Math.max(0, chars.length - 1);
          var cx = align === "right" ? x - total : align === "center" ? x - total / 2 : x;
          ctx.textAlign = "left";
          chars.forEach(function (c, i) { ctx.fillText(c, cx, y); cx += widths[i] + spacing; });
          return total;
        };
        /* découpe en lignes d'une largeur maximale */
        var wrap = function (text, maxW, maxLines) {
          var words = text.split(/\s+/), lines = [], line = "";
          words.forEach(function (w) {
            var test = line ? line + " " + w : w;
            if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
            else line = test;
          });
          if (line) lines.push(line);
          if (lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            var last = lines[maxLines - 1];
            while (last && ctx.measureText(last + "…").width > maxW) last = last.slice(0, -1);
            lines[maxLines - 1] = last + "…";
          }
          return lines;
        };
        var roundRect = function (x, y, w, h, r) {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.arcTo(x + w, y, x + w, y + h, r);
          ctx.arcTo(x + w, y + h, x, y + h, r);
          ctx.arcTo(x, y + h, x, y, r);
          ctx.arcTo(x, y, x + w, y, r);
          ctx.closePath();
        };
        var longDate = function (iso) {
          var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
          if (!m) return "";
          var mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
          return (+m[3] === 1 ? "1er" : +m[3]) + " " + mois[+m[2] - 1] + " " + m[1];
        };

        var arch = new Image();
        arch.src = "assets/arche-b.png";

        var draw = function () {
          var v = values();
          ctx.clearRect(0, 0, W, H);
          /* fond taupe et liseré crème, comme la carte de la page Offrir */
          roundRect(0, 0, W, H, 44);
          ctx.fillStyle = C.taupe;
          ctx.fill();
          roundRect(30, 30, W - 60, H - 60, 28);
          ctx.strokeStyle = "rgba(254, 249, 240, .75)";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          /* l'arche « B » à gauche */
          if (arch.complete && arch.naturalWidth) {
            var ah = 620, aw = ah * arch.naturalWidth / arch.naturalHeight;
            ctx.drawImage(arch, 130, 110, aw, ah);
          }
          /* à droite : le texte, centré en hauteur au-dessus de la ligne du bas */
          var x = 640, maxW = W - x - 120, blocks = [];
          ctx.textBaseline = "alphabetic";
          ctx.font = "600 30px " + SANS;
          blocks.push({ h: 30, gap: 0, paint: function (y) { ctx.fillStyle = C.cream; ctx.font = "600 30px " + SANS; spaced("CARTE CADEAU", x, y + 30, 7); } });
          /* « Pour Prénom » : aussi grand que possible, sur 2 lignes au plus */
          var pour = "Pour " + (v.pour || "…"), size = 96;
          ctx.font = "italic 500 " + size + "px " + SERIF;
          while (size > 64 && ctx.measureText(pour).width > maxW) { size -= 4; ctx.font = "italic 500 " + size + "px " + SERIF; }
          var pourLines = wrap(pour, maxW, 2), pourSize = size;
          blocks.push({ h: pourLines.length * pourSize * 1.05, gap: 18, paint: function (y) {
            ctx.fillStyle = C.espresso; ctx.font = "italic 500 " + pourSize + "px " + SERIF; ctx.textAlign = "left";
            pourLines.forEach(function (l, i) { ctx.fillText(l, x, y + pourSize * .82 + i * pourSize * 1.05); });
          } });
          if (v.formule) {
            ctx.font = "600 48px " + SERIF;
            var fw = Math.min(maxW, ctx.measureText(v.formule).width + 120);
            blocks.push({ h: 96, gap: 34, paint: function (y) {
              ctx.beginPath();
              ctx.ellipse(x + fw / 2, y + 48, fw / 2, 46, 0, 0, Math.PI * 2);
              ctx.fillStyle = C.cream; ctx.fill();
              ctx.lineWidth = 4; ctx.strokeStyle = C.espresso; ctx.stroke();
              ctx.fillStyle = C.espresso; ctx.font = "600 48px " + SERIF; ctx.textAlign = "center";
              ctx.fillText(v.formule, x + fw / 2, y + 63);
              ctx.textAlign = "left";
            } });
          }
          if (v.extras.length) {
            blocks.push({ h: 40, gap: 20, paint: function (y) {
              ctx.fillStyle = C.espresso; ctx.font = "italic 500 40px " + SERIF; ctx.textAlign = "left";
              ctx.fillText("+ " + v.extras.join(" · "), x, y + 32);
            } });
          }
          if (v.mot) {
            ctx.font = "italic 400 42px " + SERIF;
            var motLines = wrap(v.mot, maxW, 4);
            blocks.push({ h: motLines.length * 54, gap: 32, paint: function (y) {
              ctx.fillStyle = C.brown; ctx.font = "italic 400 42px " + SERIF; ctx.textAlign = "left";
              motLines.forEach(function (l, i) { ctx.fillText(l, x, y + 36 + i * 54); });
            } });
          }
          if (v.de) {
            ctx.font = "400 30px " + SANS;
            var deLines = wrap("De la part de " + v.de, maxW, 2);
            blocks.push({ h: deLines.length * 40, gap: 30, paint: function (y) {
              ctx.fillStyle = C.brown; ctx.font = "400 30px " + SANS;
              deLines.forEach(function (l, i) { spaced(l, x, y + 28 + i * 40, 2.4); });
            } });
          }
          var total = blocks.reduce(function (t, b, i) { return t + b.h + (i ? b.gap : 0); }, 0);
          var y = Math.max(80, 110 + (620 - total) / 2);
          blocks.forEach(function (b, i) { if (i) y += b.gap; b.paint(y); y += b.h; });
          /* ligne du bas : numéro, date de validité, adresse du site */
          ctx.strokeStyle = "rgba(81, 40, 20, .2)";
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(130, 820); ctx.lineTo(W - 130, 820); ctx.stroke();
          ctx.fillStyle = C.espresso;
          ctx.font = "500 27px " + SANS;
          if (v.n) spaced("Carte n° " + v.n, 130, 884, 3);
          spaced("bococon.fr", W - 130, 884, 3, "right");
          var until = longDate(v.valable);
          if (until) { ctx.font = "400 27px " + SANS; spaced("Valable jusqu’au " + until, W / 2 + 40, 884, 1.5, "center"); }
          save();
        };

        /* l'image à envoyer / télécharger */
        var save = function () {
          var ticket = ++pending;
          canvas.toBlob(function (b) {
            if (!b || ticket !== pending) return;
            blob = b;
            if (blobUrl) URL.revokeObjectURL(blobUrl);
            blobUrl = URL.createObjectURL(b);
            download.href = blobUrl;
            download.download = "carte-cadeau-" + (values().n || "bococon").replace(/[^\w-]+/g, "") + ".png";
          }, "image/png");
        };
        download.addEventListener("click", function (e) { if (!blob) e.preventDefault(); });

        /* « Envoyer la carte » : le partage du téléphone (WhatsApp, Messages, e-mail…) */
        try {
          var probe = new File([new Blob(["x"], { type: "image/png" })], "x.png", { type: "image/png" });
          shareBtn.hidden = !(navigator.canShare && navigator.canShare({ files: [probe] }));
        } catch (err) { shareBtn.hidden = true; }
        shareBtn.addEventListener("click", function () {
          if (!blob) return;
          var file = new File([blob], download.download, { type: "image/png" });
          navigator.share({ files: [file], title: "Carte cadeau Bo’Cocon" }).catch(function () { /* partage annulé */ });
        });

        var queued = false;
        var redraw = function () {
          if (queued) return;
          queued = true;
          requestAnimationFrame(function () { queued = false; draw(); });
        };
        form.addEventListener("input", redraw);
        form.addEventListener("change", redraw);
        form.addEventListener("submit", function (e) { e.preventDefault(); });

        /* on attend les polices du site et l'arche avant de dessiner */
        draw();
        var ready = [arch.decode ? arch.decode().catch(function () {}) : Promise.resolve()];
        if (document.fonts && document.fonts.load) {
          ["600 30px Jost", "400 30px Jost", "500 27px Jost", 'italic 500 96px "Cormorant Garamond"',
           'italic 400 42px "Cormorant Garamond"', '600 48px "Cormorant Garamond"'].forEach(function (f) {
            ready.push(document.fonts.load(f).catch(function () {}));
          });
        }
        Promise.all(ready).then(draw);
      };
    }

    /* ---------- Choix transmis d'une page à l'autre (?formule=…&extras=…) ---------- */
    function prefillForms(params) {
      [bookForm, giftForm].forEach(function (form) {
        if (form && form.prefill && !form.closest("[hidden]")) form.prefill(params);
      });
    }
    if (location.search) prefillForms(new URLSearchParams(location.search));

    /* ---------- Apparitions au défilement ---------- */
    var items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      root.classList.add("reveal-all");
    }
  }
  initPage();

  /* ---------- Changer de page sans recharger ----------
     En passant d'une page à l'autre, le navigateur du téléphone effaçait l'écran un instant
     (écran noir en mode sombre, remarque du propriétaire, 09/12/2026). Pour les liens vers
     les pages du site, on va chercher la page suivante et on ne remplace que le contenu
     (<main>), avec un fondu : l'en-tête et le pied de page restent en place. La page est
     préchargée dès que le doigt touche le lien (ou que la souris le survole). Au moindre
     souci, la page se charge normalement. */
  if (window.fetch && window.DOMParser && history.pushState) {
    var pages = {};          /* pages déjà chargées, par adresse (sans #) */
    var busy = false, queued = null;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    /* « formules », « formules.html » et « formules.html?x » → même clé que l'adresse affichée */
    var pageKey = function (u) {
      return u.pathname.split("/").pop().replace(/\.html$/, "").replace(/^index$/, "") + u.search;
    };
    var shown = pageKey(location);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    /* lien vers une page du site ? (pas les e-mails, téléphones, sites extérieurs, fichiers) */
    var pageLink = function (a) {
      if (!a || !a.href || a.hasAttribute("download") || (a.target && a.target !== "_self")) return null;
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin) return null;
      if (!/^([\w-]+(\.html)?)?$/.test(u.pathname.split("/").pop())) return null;
      return u;
    };
    var load = function (u) {
      var key = u.href.split("#")[0];
      if (!pages[key]) {
        pages[key] = fetch(key, { credentials: "same-origin" }).then(function (res) {
          if (!res.ok || (res.headers.get("content-type") || "").indexOf("text/html") === -1) throw new Error("page");
          return res.text().then(function (html) { return { html: html, url: res.url }; });
        });
        pages[key].catch(function () { delete pages[key]; });
      }
      return pages[key];
    };
    var warm = function (e) {
      var u = pageLink(e.target.closest ? e.target.closest("a") : null);
      if (u && pageKey(u) !== shown) load(u).catch(function () {});
    };
    document.addEventListener("touchstart", warm, { passive: true });
    document.addEventListener("mouseover", warm, { passive: true });
    document.addEventListener("focusin", warm);

    /* la hauteur atteinte est retenue dans l'historique (bouton Retour) */
    var saveTimer;
    var saveY = function () {
      try { history.replaceState({ y: window.scrollY }, ""); } catch (err) {}
    };
    window.addEventListener("scroll", function () {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveY, 250);
    }, { passive: true });

    var place = function (u, y) {
      if (typeof y === "number") return jumpTo(y);
      var t = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (!t) return jumpTo(0);
      root.style.scrollBehavior = "auto";
      t.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = "";
    };
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, Math.max(0, ms)); }); };

    var swapPage = function (u, push, y) {
      if (busy) { queued = [u, push, y]; return; }
      busy = true;
      var main = document.querySelector("main");
      var fade = still.matches ? 0 : 160, t0 = Date.now();
      if (push) { clearTimeout(saveTimer); saveY(); }
      if (fade) main.classList.add("is-leaving");
      load(u).then(function (got) {
        var doc = new DOMParser().parseFromString(got.html, "text/html");
        if (!doc.querySelector("main")) throw new Error("page");
        return wait(fade - (Date.now() - t0)).then(function () { return [doc, got.url]; });
      }).then(function (r) {
        var doc = r[0];
        var dest = new URL(r[1] || u.href);       /* adresse finale (Cloudflare enlève « .html ») */
        if (!dest.search) dest.search = u.search;
        dest.hash = u.hash;
        if (push) history.pushState({ y: null }, "", dest.href);
        else if (dest.href !== location.href) history.replaceState(history.state, "", dest.href);
        document.title = doc.title;
        var desc = doc.querySelector('meta[name="description"]');
        var mine = document.querySelector('meta[name="description"]');
        if (desc && mine) mine.setAttribute("content", desc.getAttribute("content"));
        document.body.setAttribute("data-page", doc.body.getAttribute("data-page") || "");
        document.querySelectorAll("[data-nav]").forEach(function (a) {
          var twin = doc.querySelector('[data-nav="' + a.getAttribute("data-nav") + '"]');
          if (twin && twin.hasAttribute("aria-current")) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
        });
        var next = document.importNode(doc.querySelector("main"), true);
        if (fade) next.classList.add("is-entering");
        main.replaceWith(next);
        shown = pageKey(dest);
        initPage();
        place(u, y);
        onScroll();
        next.focus({ preventScroll: true });   /* lecteurs d'écran : on repart du contenu */
        if (fade) requestAnimationFrame(function () {
          requestAnimationFrame(function () { next.classList.remove("is-entering"); });
        });
        busy = false;
        if (queued) { var q = queued; queued = null; swapPage(q[0], q[1], q[2]); }
      }).catch(function () {
        location.href = u.href;   /* au moindre souci : chargement normal */
      });
    };

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var u = pageLink(e.target.closest ? e.target.closest("a") : null);
      if (!u) return;
      if (pageKey(u) === shown) {
        if (u.hash) return;     /* même page, vers une de ses parties : défilement habituel */
        e.preventDefault();     /* même page : on remonte simplement en haut */
        window.scrollTo({ top: 0, behavior: still.matches ? "auto" : "smooth" });
        return;
      }
      e.preventDefault();
      swapPage(u, true);
    });
    window.addEventListener("popstate", function (e) {
      var u = new URL(location.href);
      var y = e.state && typeof e.state.y === "number" ? e.state.y : undefined;
      if (pageKey(u) === shown) { place(u, y); return; }   /* même page (#…) */
      swapPage(u, false, y);
    });
  }

  /* ---------- Année du pied de page ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
