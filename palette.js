(function () {
  "use strict";

  // ========================================
  // PALETTE
  // Automatic Theme & Color Switcher
  // ========================================

  const STORAGE_COLOR = "palette-color";
  const STORAGE_MODE = "palette-mode";

  const colors = {
    blue: "#4070F4",
    orange: "#FF7F50",
    purple: "#8E44AD",
    green: "#2ECC71"
  };


  // ========================================
  // CREATE PALETTE UI
  // ========================================

  function createPalette() {

    if (document.getElementById("palette-widget")) {
      return;
    }

    const widget = document.createElement("div");

    widget.id = "palette-widget";

    widget.innerHTML = `
      <button
        id="palette-toggle"
        type="button"
        aria-label="Open Palette"
        title="Palette"
      >
        🎨
      </button>

      <div id="palette-panel">

        <div id="palette-header">

          <div>
            <strong>Palette</strong>
            <span>Theme Switcher</span>
          </div>

          <button
            id="palette-close"
            type="button"
            aria-label="Close Palette"
          >
            ×
          </button>

        </div>


        <div id="palette-mode-section">

          <button
            id="palette-mode"
            type="button"
          >

            <span id="palette-mode-icon">🌙</span>

            <span id="palette-mode-text">
              Dark Mode
            </span>

          </button>

        </div>


        <div id="palette-colors">

          <p>Choose a color</p>

          <div id="palette-color-buttons">

            <button
              class="palette-color blue"
              data-color="#4070F4"
              aria-label="Blue"
              title="Blue"
            ></button>

            <button
              class="palette-color orange"
              data-color="#FF7F50"
              aria-label="Orange"
              title="Orange"
            ></button>

            <button
              class="palette-color purple"
              data-color="#8E44AD"
              aria-label="Purple"
              title="Purple"
            ></button>

            <button
              class="palette-color green"
              data-color="#2ECC71"
              aria-label="Green"
              title="Green"
            ></button>

          </div>

        </div>

      </div>
    `;

    document.body.appendChild(widget);
  }


  // ========================================
  // APPLY COLOR
  // ========================================

  function applyColor(color) {

    document.documentElement.style.setProperty(
      "--theme-color",
      color
    );

    document.documentElement.style.setProperty(
      "--logo-color",
      color
    );

    document.documentElement.style.setProperty(
      "--palette-color",
      color
    );

    localStorage.setItem(
      STORAGE_COLOR,
      color
    );


    // Mark selected color

    document
      .querySelectorAll(".palette-color")
      .forEach(function (button) {

        button.classList.toggle(
          "selected",
          button.dataset.color === color
        );

      });
  }


  // ========================================
  // APPLY DARK / LIGHT MODE
  // ========================================

  function applyMode(mode) {

    const isDark = mode === "dark";

    document.body.classList.toggle(
      "dark",
      isDark
    );

    document.documentElement.classList.toggle(
      "palette-dark",
      isDark
    );

    localStorage.setItem(
      STORAGE_MODE,
      mode
    );


    const modeIcon =
      document.getElementById("palette-mode-icon");

    const modeText =
      document.getElementById("palette-mode-text");


    if (modeIcon && modeText) {

      if (isDark) {

        modeIcon.textContent = "☀️";
        modeText.textContent = "Light Mode";

      } else {

        modeIcon.textContent = "🌙";
        modeText.textContent = "Dark Mode";

      }

    }
  }


  // ========================================
  // SETUP
  // ========================================

  function setupPalette() {

    createPalette();


    const toggle =
      document.getElementById("palette-toggle");

    const panel =
      document.getElementById("palette-panel");

    const close =
      document.getElementById("palette-close");

    const mode =
      document.getElementById("palette-mode");


    // ======================================
    // OPEN PALETTE
    // ======================================

    toggle.addEventListener(
      "click",
      function (event) {

        event.stopPropagation();

        panel.classList.toggle("open");

      }
    );


    // ======================================
    // CLOSE PALETTE
    // ======================================

    close.addEventListener(
      "click",
      function (event) {

        event.stopPropagation();

        panel.classList.remove("open");

      }
    );


    // ======================================
    // DARK / LIGHT
    // ======================================

    mode.addEventListener(
      "click",
      function () {

        const isDark =
          document.body.classList.contains("dark");

        applyMode(
          isDark ? "light" : "dark"
        );

      }
    );


    // ======================================
    // COLOR BUTTONS
    // ======================================

    document
      .querySelectorAll(".palette-color")
      .forEach(function (button) {

        button.addEventListener(
          "click",
          function (event) {

            event.stopPropagation();

            const color =
              button.dataset.color;

            applyColor(color);

          }
        );

      });


    // ======================================
    // CLICK OUTSIDE
    // ======================================

    document.addEventListener(
      "click",
      function (event) {

        if (
          !widgetContains(event.target)
        ) {

          panel.classList.remove("open");

        }

      }
    );


    // ======================================
    // ESCAPE
    // ======================================

    document.addEventListener(
      "keydown",
      function (event) {

        if (event.key === "Escape") {

          panel.classList.remove("open");

        }

      }
    );


    // ======================================
    // LOAD SAVED SETTINGS
    // ======================================

    const savedColor =
      localStorage.getItem(STORAGE_COLOR);

    const savedMode =
      localStorage.getItem(STORAGE_MODE);


    if (savedColor) {

      applyColor(savedColor);

    } else {

      applyColor(colors.blue);

    }


    if (savedMode) {

      applyMode(savedMode);

    } else {

      applyMode("light");

    }
  }


  // ========================================
  // CHECK IF CLICK IS INSIDE PALETTE
  // ========================================

  function widgetContains(element) {

    const widget =
      document.getElementById("palette-widget");

    return widget &&
      widget.contains(element);
  }


  // ========================================
  // START
  // ========================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      setupPalette
    );

  } else {

    setupPalette();

  }

})();
