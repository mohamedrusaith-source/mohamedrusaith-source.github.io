(function () {
  "use strict";

  var navToggle = document.getElementById("nav-toggle");
  var primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 860) {
          navToggle.setAttribute("aria-expanded", "false");
          primaryNav.classList.remove("is-open");
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  var stepTabs = Array.prototype.slice.call(document.querySelectorAll(".step-tab"));
  var stepPanels = Array.prototype.slice.call(document.querySelectorAll(".workflow-panel"));

  function activateStep(stepNum) {
    stepTabs.forEach(function (tab) {
      var isMatch = tab.getAttribute("data-step") === stepNum;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.setAttribute("tabindex", isMatch ? "0" : "-1");
    });

    stepPanels.forEach(function (panel) {
      var isMatch = panel.id === "panel-step-" + stepNum;
      panel.classList.toggle("is-active", isMatch);
      if (isMatch) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });
  }

  stepTabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateStep(tab.getAttribute("data-step"));
    });

    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % stepTabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + stepTabs.length) % stepTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = stepTabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        var targetTab = stepTabs[nextIndex];
        activateStep(targetTab.getAttribute("data-step"));
        targetTab.focus();
      }
    });
  });

  var copyButtons = document.querySelectorAll(".copy-email-btn");
  var feedbackEl = document.querySelector(".copy-feedback");

  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email") || "audit@rusaith.me";
      var labelEl = btn.querySelector(".copy-label");

      function showConfirmation() {
        if (labelEl) {
          labelEl.textContent = "Copied";
        }
        if (feedbackEl) {
          feedbackEl.textContent = "Copied " + email + " to clipboard.";
        }
        window.setTimeout(function () {
          if (labelEl) {
            labelEl.textContent = "Copy email";
          }
          if (feedbackEl) {
            feedbackEl.textContent = "";
          }
        }, 2500);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showConfirmation).catch(function () {
          if (feedbackEl) {
            feedbackEl.textContent = "Email address: " + email;
          }
        });
      } else if (feedbackEl) {
        feedbackEl.textContent = "Email address: " + email;
      }
    });
  });
})();
