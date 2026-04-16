(function () {
  var y = document.getElementById("y");
  if (y) y.textContent = String(new Date().getFullYear());

  var bar = document.getElementById("read-progress");
  if (bar) {
    function onScroll() {
      var doc = document.documentElement;
      var scrollTop = doc.scrollTop || document.body.scrollTop;
      var height = doc.scrollHeight - doc.clientHeight;
      var pct = height > 0 ? (scrollTop / height) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var copyBtn = document.getElementById("copy-dsa");
  var codeEl = document.getElementById("code-dsa");
  if (copyBtn && codeEl && navigator.clipboard && navigator.clipboard.writeText) {
    copyBtn.addEventListener("click", function () {
      var text = codeEl.textContent || "DSA";
      navigator.clipboard.writeText(text).then(function () {
        var prev = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        copyBtn.setAttribute("aria-label", "Code copied");
        window.setTimeout(function () {
          copyBtn.textContent = prev;
          copyBtn.setAttribute("aria-label", "Copy code DSA");
        }, 2000);
      });
    });
  }
})();
