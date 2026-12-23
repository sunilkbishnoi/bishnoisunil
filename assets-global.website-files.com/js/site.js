(function () {
  var forms = document.querySelectorAll("form.wf-form, form[id^='wf-form-'], form[data-name='Contact Page Form'], form[data-name='Home Contact Form']");
  forms.forEach(function (form) {
    form.setAttribute("method", "post");
    form.addEventListener("submit", function (event) {
      if ((form.getAttribute("method") || "").toLowerCase() === "get") {
        event.preventDefault();
      }
    });
  });

  var menuButton = document.querySelector(".w-nav-button");
  if (menuButton) {
    var syncExpanded = function () {
      var expanded = menuButton.classList.contains("w--open");
      menuButton.setAttribute("aria-expanded", expanded ? "true" : "false");
      menuButton.setAttribute("aria-label", expanded ? "Close menu" : "Open menu");
    };
    menuButton.addEventListener("click", function () {
      window.setTimeout(syncExpanded, 0);
    });
    syncExpanded();
  }
})();
