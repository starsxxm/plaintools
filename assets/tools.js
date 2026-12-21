
"use strict";
window.PT = {
  num: function (id) { var el = document.getElementById(id); var v = el ? parseFloat(el.value) : 0; return isFinite(v) ? v : 0; },
  val: function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; },
  money: function (n) {
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(n).toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  },
  pct: function (n) { return (isFinite(n) ? n : 0).toFixed(1) + "%"; },
  set: function (id, text) { var el = document.getElementById(id); if (el) el.textContent = text; },
  cls: function (id, good) { var el = document.getElementById(id); if (el) el.className = "big " + (good ? "good" : "bad"); },
  live: function (calc) {
    document.querySelectorAll("input,select,textarea").forEach(function (el) {
      el.addEventListener("input", calc); el.addEventListener("change", calc);
    });
    calc();
  },
  copy: function (id, btn) {
    var el = document.getElementById(id);
    var done = function () { if (btn) { var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function(){btn.textContent=t;}, 1600); } };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(el.value || el.textContent).then(done, function(){ el.select(); document.execCommand("copy"); done(); });
    } else { el.select(); document.execCommand("copy"); done(); }
  }
};
