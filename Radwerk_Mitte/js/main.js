(function () {
  "use strict";

  // TODO: vor Launch eintragen
  var SHOP_URL = "";      // URL des externen B2C-Shops
  var CONTACT_EMAIL = ""; // Empfängeradresse für B2B-Anfragen

  var VIEWS = {
    "/": "view-start",
    "/kontakt": "view-start",
    "/b2b": "view-b2b",
    "/b2b/anfrage": "view-b2b",
    "/b2b/kliniken": "view-b2b",
    "/impressum": "view-impressum",
    "/datenschutz": "view-datenschutz"
  };
  var SCROLL_TARGETS = { "/kontakt": "kontakt", "/b2b/anfrage": "b2b-anfrage", "/b2b/kliniken": "b2b-kliniken" };

  var views = document.querySelectorAll(".view");
  var navLinks = document.querySelectorAll("[data-route]");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");

  /* Shop-Links */
  document.querySelectorAll("[data-shop]").forEach(function (a) {
    if (SHOP_URL) { a.href = SHOP_URL; }
    else { a.addEventListener("click", function (e) { e.preventDefault(); }); }
  });

  /* Router */
  function currentRoute() {
    var h = location.hash.replace(/^#/, "");
    if (h.charAt(0) !== "/") { return "/"; }
    h = h.replace(/\/+$/, "") || "/";
    return VIEWS[h] ? h : "/";
  }

  function render(initial) {
    var route = currentRoute();
    var viewId = VIEWS[route];
    var active = null;

    views.forEach(function (v) {
      var on = v.id === viewId;
      v.classList.toggle("is-active", on);
      if (on) { active = v; }
    });

    document.title = active.getAttribute("data-title") || document.title;

    navLinks.forEach(function (a) {
      if (a.getAttribute("data-route") === route ||
          ((route === "/b2b/anfrage" || route === "/b2b/kliniken") && a.getAttribute("data-route") === "/b2b")) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    closeMenu();

    var targetId = SCROLL_TARGETS[route];
    var target = targetId ? document.getElementById(targetId) : null;
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }

    if (!initial) {
      var h1 = active.querySelector("h1");
      var focusEl = target || h1;
      if (focusEl) {
        if (!focusEl.hasAttribute("tabindex")) { focusEl.setAttribute("tabindex", "-1"); }
        focusEl.focus({ preventScroll: true });
      }
    }
  }

  window.addEventListener("hashchange", function () { render(false); });
  render(true);

  /* Mobiles Menü */
  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* Anfrageformular */
  var form = document.getElementById("b2b-form");
  var note = document.getElementById("form-note");

  function setError(field, errId, msg) {
    var el = document.getElementById(errId);
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", errId);
    } else {
      el.hidden = true;
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    return !msg;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.textContent = "";
    var f = form.elements;
    var ok = [
      setError(f.name, "e-name", f.name.value.trim() ? "" : "Bitte geben Sie Ihren Namen an."),
      setError(f.org, "e-org", f.org.value.trim() ? "" : "Bitte geben Sie Ihre Organisation an."),
      setError(f.mail, "e-mail", /^\S+@\S+\.\S+$/.test(f.mail.value.trim()) ? "" : "Bitte geben Sie eine gültige E-Mail-Adresse an."),
      setError(f.msg, "e-msg", f.msg.value.trim() ? "" : "Bitte schreiben Sie uns kurz, worum es geht."),
      setError(f.consent, "e-consent", f.consent.checked ? "" : "Bitte stimmen Sie der Datenschutzerklärung zu.")
    ];
    if (ok.indexOf(false) !== -1) {
      var first = form.querySelector("[aria-invalid='true']");
      if (first) { first.focus(); }
      return;
    }

    if (!CONTACT_EMAIL) {
      note.textContent = "Der Versand ist noch nicht eingerichtet. Bitte nutzen Sie bis dahin die Kontaktdaten auf der Startseite.";
      return;
    }

    var subject = "Anfrage Dienstradleasing von " + f.org.value.trim();
    var body = "Name: " + f.name.value.trim() + "\n" +
               "Organisation: " + f.org.value.trim() + "\n" +
               "E-Mail: " + f.mail.value.trim() + "\n" +
               "Telefon: " + f.tel.value.trim() + "\n\n" +
               f.msg.value.trim();
    location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    note.textContent = "Ihr E-Mail-Programm öffnet sich. Bitte senden Sie die Nachricht dort ab.";
  });
})();
