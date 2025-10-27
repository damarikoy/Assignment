// Assignment 7 — Login page (jQuery)
// Task 0: $(document).ready
$(document).ready(function () {
  console.log("jQuery is ready on Login (A7)");

  // ===== Task 5: Animated counters =====
  function animateCounter($el, duration = 1100) {
    var target = parseInt($el.data("target"), 10) || 0;
    var startTime = performance.now();
    function tick(now) {
      var p = Math.min((now - startTime) / duration, 1);
      var val = Math.floor(target * p);
      $el.text(val.toLocaleString());
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Пускаем, когда секция видна
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $(e.target).find(".counter").each(function () {
            var $c = $(this);
            if (!$c.data("done")) { animateCounter($c); $c.data("done", true); }
          });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    var stats = document.getElementById("accountStats");
    if (stats) io.observe(stats);
  } else {
    var started = false;
    function startIf() {
      if (started) return;
      var s = document.getElementById("accountStats");
      if (!s) return;
      var r = s.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.75 && r.bottom > 0) {
        $("#accountStats .counter").each(function () {
          var $c = $(this);
          if (!$c.data("done")) { animateCounter($c); $c.data("done", true); }
        });
        started = true;
        $(window).off("scroll resize", startIf);
      }
    }
    $(window).on("scroll resize", startIf);
    startIf();
  }

  // ===== Task 8: Copy to Clipboard =====
  function fallbackCopy(text, btn) {
    var $ta = $("<textarea>").val(text)
      .css({ position: "fixed", left: "-9999px", top: "0" })
      .appendTo("body");
    $ta[0].select();
    try {
      document.execCommand("copy");
      $(btn).trigger("copy");
    } catch (e) {
      alert("Cannot copy automatically. Please copy manually.");
    } finally { $ta.remove(); }
  }

  $(".copy-btn").on("click", function () {
    var id = $(this).data("copyTarget");
    var text = $("#" + id).text().trim();
    var btn = this;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { $(btn).trigger("copy"); })
        .catch(function () { fallbackCopy(text, btn); });
    } else {
      fallbackCopy(text, btn);
    }
  });

  // Реакция на .on('copy')
  $(".copy-btn").on("copy", function () {
    var $btn = $(this);
    var $icon = $btn.find(".icon");
    var $tip  = $btn.siblings(".tooltip");
    var orig  = $icon.text();

    $icon.text("✔");
    $btn.attr("aria-label", "Copied!");
    $tip.text("Copied to clipboard!").addClass("show");

    setTimeout(function () {
      $icon.text(orig);
      $btn.removeAttr("aria-label");
      $tip.removeClass("show");
    }, 1500);
  });
});
