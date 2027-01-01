(() => {
  "use strict";
  const button = document.getElementById("shellButton");
  if (!button || button.dataset.pbShellBound === "true") return;
  button.dataset.pbShellBound = "true";
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.href = "./shell/";
  }, true);
})();