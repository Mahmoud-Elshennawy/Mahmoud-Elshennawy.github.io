/* Small progressive enhancements. The page works without this file. */
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var btn = document.querySelector(".copy-btn");
  if (!btn) return;

  var label = btn.textContent;
  var timer = null;

  function done(text) {
    btn.textContent = text;
    btn.classList.add("is-done");
    clearTimeout(timer);
    timer = setTimeout(function () {
      btn.textContent = label;
      btn.classList.remove("is-done");
    }, 1800);
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  btn.addEventListener("click", function () {
    var email = btn.getAttribute("data-email") || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () { done("Copied"); },
        function () { done(legacyCopy(email) ? "Copied" : "Press Ctrl+C"); }
      );
    } else {
      done(legacyCopy(email) ? "Copied" : "Press Ctrl+C");
    }
  });
})();
