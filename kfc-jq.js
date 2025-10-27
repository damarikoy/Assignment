$(document).ready(function () {
  console.log("jQuery is ready! (A7)");

  // ===== Task 5: Animated Number Counter =====
  function animateCounter($el, duration = 1200) {
    var target = parseInt($el.data("target"), 10) || 0;
    var startTime = performance.now();

    function tick(now) {
      var progress = Math.min((now - startTime) / duration, 1);
      var value = Math.floor(target * progress);
      $el.text(value.toLocaleString());
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var countersStarted = false;
  function startCountersIfVisible() {
    if (countersStarted) return;
    var section = document.getElementById("statsSection");
    if (!section) return;

    var rect = section.getBoundingClientRect();
    var inView = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
    if (inView) {
      $("#statsSection .counter").each(function () {
        var $c = $(this);
        if (!$c.data("done")) {
          animateCounter($c);
          $c.data("done", true);
        }
      });
      countersStarted = true;
      $(window).off("scroll resize", startCountersIfVisible);
    }
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).find(".counter").each(function () {
            var $c = $(this);
            if (!$c.data("done")) {
              animateCounter($c);
              $c.data("done", true);
            }
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    var stats = document.getElementById("statsSection");
    if (stats) io.observe(stats);
  } else {
    $(window).on("scroll resize", startCountersIfVisible);
    startCountersIfVisible();
  }

  // ===== Task 8: Copy to Clipboard Button =====
  function fallbackCopy(text, btn) {
    var $ta = $("<textarea>")
      .val(text)
      .css({ position: "fixed", left: "-9999px", top: "0" })
      .appendTo("body");
    $ta[0].select();
    try {
      document.execCommand("copy");
      $(btn).trigger("copy");
    } catch (e) {
      alert("Cannot copy automatically. Please copy manually.");
    } finally {
      $ta.remove();
    }
  }

  $(".copy-btn").on("click", function () {
    var targetId = $(this).data("copyTarget");
    var text = $("#" + targetId).text().trim();
    var btn = this;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { $(btn).trigger("copy"); })
        .catch(function () { fallbackCopy(text, btn); });
    } else {
      fallbackCopy(text, btn);
    }
  });

  $(".copy-btn").on("copy", function () {
    var $btn = $(this);
    var $icon = $btn.find(".icon");
    var $tip = $btn.siblings(".tooltip");
    var original = $icon.text();

    $icon.text("✔");
    $btn.attr("aria-label", "Copied!");
    $tip.text("Copied to clipboard!").addClass("show");

    setTimeout(function () {
      $icon.text(original);
      $btn.removeAttr("aria-label");
      $tip.removeClass("show");
    }, 1500);
  });
});
