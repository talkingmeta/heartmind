/* Heart & Mind Management Consulting — shared interactions */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* --- Mobile menu toggle --- */
    var menuBtn = document.querySelector("[data-menu-toggle]");
    var mobileMenu = document.querySelector("[data-mobile-menu]");
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", function () {
        var open = mobileMenu.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        var icon = menuBtn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = open ? "close" : "menu";
      });
      // Close the menu after tapping a link.
      mobileMenu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileMenu.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          var icon = menuBtn.querySelector(".material-symbols-outlined");
          if (icon) icon.textContent = "menu";
        });
      });
    }

    /* --- FAQ accordion --- */
    document.querySelectorAll(".faq-item .faq-question").forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.closest(".faq-item");
        var isOpen = item.classList.contains("open");
        // Optional: close siblings for a cleaner single-open accordion.
        var group = item.parentElement;
        if (group) {
          group.querySelectorAll(".faq-item.open").forEach(function (other) {
            if (other !== item) {
              other.classList.remove("open");
              var b = other.querySelector(".faq-question");
              if (b) b.setAttribute("aria-expanded", "false");
            }
          });
        }
        item.classList.toggle("open", !isOpen);
        q.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      });
    });

    /* --- Scroll reveal --- */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach(function (el) {
        io.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  });
})();
