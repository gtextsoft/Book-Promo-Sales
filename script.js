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

  /* Testimonial carousel */
  var carouselRoot = document.querySelector("[data-testimonial-carousel]");
  if (carouselRoot && typeof window !== "undefined") {
    var track = carouselRoot.querySelector("[data-testimonial-track]");
    var viewport = carouselRoot.querySelector("[data-testimonial-viewport]");
    var prevBtn = carouselRoot.querySelector("[data-testimonial-prev]");
    var nextBtn = carouselRoot.querySelector("[data-testimonial-next]");
    var dotsHost = carouselRoot.querySelector("[data-testimonial-dots]");
    var slides = track ? [].slice.call(track.querySelectorAll(".testimonial-slide")) : [];
    var dots = [];
    var current = 0;
    var autoplayTimer = null;
    var intervalMs = 7000;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      if (reduceMotion.matches || slides.length < 2) return;
      stopAutoplay();
      autoplayTimer = setInterval(function () {
        goTo(current + 1);
      }, intervalMs);
    }

    function goTo(index) {
      if (!slides.length) return;
      var n = slides.length;
      var i = ((index % n) + n) % n;
      current = i;
      slides.forEach(function (slide, idx) {
        var active = idx === i;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        slide.setAttribute("aria-label", "Testimonial " + (idx + 1) + " of " + n);
      });
      dots.forEach(function (dot, idx) {
        var on = idx === i;
        dot.classList.toggle("is-active", on);
        dot.setAttribute("aria-selected", on ? "true" : "false");
        dot.setAttribute("tabindex", on ? "0" : "-1");
      });
    }

    if (slides.length && dotsHost) {
      slides.forEach(function (_, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "testimonial-dot" + (idx === 0 ? " is-active" : "");
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        b.setAttribute("aria-controls", slides[idx].id || "");
        b.setAttribute("aria-label", "Show testimonial " + (idx + 1) + " of " + slides.length);
        b.setAttribute("tabindex", idx === 0 ? "0" : "-1");
        b.addEventListener("click", function () {
          goTo(idx);
          startAutoplay();
        });
        dotsHost.appendChild(b);
        dots.push(b);
      });

      goTo(0);

      if (prevBtn) prevBtn.addEventListener("click", function () {
        goTo(current - 1);
        startAutoplay();
      });
      if (nextBtn) nextBtn.addEventListener("click", function () {
        goTo(current + 1);
        startAutoplay();
      });

      if (viewport) {
        viewport.addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowLeft") {
            ev.preventDefault();
            goTo(current - 1);
            startAutoplay();
          } else if (ev.key === "ArrowRight") {
            ev.preventDefault();
            goTo(current + 1);
            startAutoplay();
          }
        });
      }

      carouselRoot.addEventListener("mouseenter", stopAutoplay);
      carouselRoot.addEventListener("mouseleave", startAutoplay);
      carouselRoot.addEventListener("focusin", function (ev) {
        if (carouselRoot.contains(ev.target)) stopAutoplay();
      });
      carouselRoot.addEventListener("focusout", function (ev) {
        if (!carouselRoot.contains(ev.relatedTarget)) startAutoplay();
      });

      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stopAutoplay();
        else startAutoplay();
      });

      function onReduceMotionChange() {
        stopAutoplay();
        if (!reduceMotion.matches) startAutoplay();
      }
      if (typeof reduceMotion.addEventListener === "function") {
        reduceMotion.addEventListener("change", onReduceMotionChange);
      } else if (typeof reduceMotion.addListener === "function") {
        reduceMotion.addListener(onReduceMotionChange);
      }

      startAutoplay();
    }
  }

  /* Authority mentor spotlight — click a face to swap featured educator */
  var authorityRoot = document.querySelector("[data-authority-mentors]");
  if (authorityRoot) {
    var authorityImg = document.getElementById("authority-spotlight-img");
    var authorityName = document.getElementById("authority-spotlight-name");
    var authorityDesc = document.getElementById("authority-spotlight-desc");
    var authorityPanel = document.getElementById("authority-spotlight-panel");
    var authorityTabs = [].slice.call(authorityRoot.querySelectorAll("[data-mentor]"));

    var AUTHORITY_MENTORS = {
      akintayo: {
        name: "Dr. Stephen Akintayo",
        img: "https://gtexthomes.com/wp-content/uploads/2023/02/11zon_resized.jpg",
        alt: "Dr. Stephen Akintayo, Chairman of Gtext Holdings and investment educator",
        desc:
          "Forbes Best of Africa honoree and Chairman & CEO of Gtext Holdings—his wealth, real estate, and investment frameworks reach 850,000+ learners; materials tied to his teaching thread through this library.",
      },
      kiyosaki: {
        name: "Robert Kiyosaki",
        img:
          "https://s.yimg.com/ny/api/res/1.2/sEeUeEudW16riU43T7XH1A--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTM2MA--/https://media.zenfs.com/en/gobankingrates_644/534cd9d78bccba30f1c604340e8b5e3d",
        alt: "Robert Kiyosaki, author and financial educator",
        desc:
          "Event-based training from his teaching is included—so you learn the same conceptual spine many paid premium event prices to access.",
      },
      maxwell: {
        name: "John Maxwell",
        img: "https://blog.12min.com/wp-content/uploads/2018/04/34c-John-C.-Maxwell.gif",
        alt: "John Maxwell, leadership author and speaker",
        desc:
          "Leadership frameworks used by executives, pastors, and founders worldwide—included so you pair money skills with influence, culture, and team thinking.",
      },
      brown: {
        name: "Les Brown",
        img: "https://addicted2success.com/wp-content/uploads/2015/08/Les-Brown.jpg",
        alt: "Les Brown, motivational speaker and trainer",
        desc:
          "Peak performance and motivational discipline that helps you follow through when execution feels heavy—so your plan survives real life, not just week one.",
      },
      tracy: {
        name: "Brian Tracy",
        img: "https://s3.amazonaws.com/tesla-media/speaker_media/asset/9456/portrait_xl_70_9456.jpg",
        alt: "Brian Tracy, sales and success trainer",
        desc:
          "Sales psychology, goals, and personal effectiveness—bundled so income skills and daily productivity stay tied together instead of drifting apart.",
      },
      cardone: {
        name: "Grant Cardone",
        img: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Entrepreneur-Grant-Cardone_%28cropped%29.png",
        alt: "Grant Cardone, sales trainer and author",
        desc:
          "10X thinking and volume-oriented execution—relevant when you are ready to push offers, visibility, and follow-up at scale, not only read theory.",
      },
    };

    function setAuthorityMentor(key) {
      var m = AUTHORITY_MENTORS[key];
      if (!m || !authorityImg) return;
      authorityImg.src = m.img;
      authorityImg.alt = m.alt;
      if (authorityName) authorityName.textContent = m.name;
      if (authorityDesc) authorityDesc.textContent = m.desc;

      authorityTabs.forEach(function (tab) {
        var on = tab.getAttribute("data-mentor") === key;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
        if (on && authorityPanel && tab.id) {
          authorityPanel.setAttribute("aria-labelledby", tab.id);
        }
      });
    }

    authorityTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-mentor");
        if (key) setAuthorityMentor(key);
      });
    });

    var tablist = authorityRoot.querySelector('[role="tablist"]');
    if (tablist && authorityTabs.length) {
      var order = authorityTabs.map(function (t) {
        return t.getAttribute("data-mentor");
      });
      tablist.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        var activeBtn = null;
        for (var a = 0; a < authorityTabs.length; a++) {
          if (authorityTabs[a].classList.contains("is-active")) {
            activeBtn = authorityTabs[a];
            break;
          }
        }
        var idx = activeBtn ? order.indexOf(activeBtn.getAttribute("data-mentor")) : 0;
        if (idx < 0) idx = 0;
        var next =
          ev.key === "ArrowRight"
            ? (idx + 1) % order.length
            : (idx - 1 + order.length) % order.length;
        var nextKey = order[next];
        if (nextKey) {
          setAuthorityMentor(nextKey);
          if (authorityTabs[next]) authorityTabs[next].focus();
        }
        ev.preventDefault();
      });
    }

    setAuthorityMentor("akintayo");
  }
})();
