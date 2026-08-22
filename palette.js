(function (window) {

  "use strict";


  const Palette = {

    version: "1.1.0",


    // ========================================
    // INITIALIZE
    // ========================================

    init: function (options = {}) {

      const settings = {

        colors: options.colors || [
          "#4070F4",
          "#FF7F50",
          "#8E44AD",
          "#2ECC71"
        ],

        darkMode:
          options.darkMode !== false,

        position:
          options.position || "bottom-right"

      };


      this.settings = settings;


      this.createThemeSwitcher();

      this.loadSavedTheme();

    },


    // ========================================
    // CREATE UI
    // ========================================

    createThemeSwitcher: function () {

      // Prevent duplicate widgets
      if (
        document.querySelector(
          ".palette-theme-switcher"
        )
      ) {

        return;

      }


      // ========================================
      // CONTAINER
      // ========================================

      const container =
        document.createElement("div");

      container.className =
        "palette-theme-switcher";


      // ========================================
      // MAIN BUTTON
      // ========================================

      const button =
        document.createElement("button");

      button.className =
        "palette-theme-button";

      button.innerHTML =
        "🎨";

      button.type =
        "button";

      button.setAttribute(
        "aria-label",
        "Open Palette theme switcher"
      );


      // ========================================
      // PANEL
      // ========================================

      const panel =
        document.createElement("div");

      panel.className =
        "palette-theme-panel";


      // ========================================
      // TITLE
      // ========================================

      const title =
        document.createElement("h3");

      title.textContent =
        "Palette";


      // ========================================
      // COLOR SECTION
      // ========================================

      const colorSection =
        document.createElement("div");

      colorSection.className =
        "palette-section";


      const colorTitle =
        document.createElement("span");

      colorTitle.className =
        "palette-section-title";

      colorTitle.textContent =
        "Accent Color";


      const colors =
        document.createElement("div");

      colors.className =
        "palette-colors";


      this.settings.colors.forEach(
        (color) => {

          const colorButton =
            document.createElement("button");

          colorButton.className =
            "palette-color-button";

          colorButton.type =
            "button";

          colorButton.style.background =
            color;

          colorButton.setAttribute(
            "aria-label",
            "Set accent color to " + color
          );


          colorButton.addEventListener(
            "click",
            () => {

              this.setColor(color);

              this.updateActiveColor(
                color
              );

            }
          );


          colors.appendChild(
            colorButton
          );

        }
      );


      colorSection.appendChild(
        colorTitle
      );

      colorSection.appendChild(
        colors
      );


      // ========================================
      // DARK MODE SECTION
      // ========================================

      const darkSection =
        document.createElement("div");

      darkSection.className =
        "palette-section";


      const darkButton =
        document.createElement("button");

      darkButton.className =
        "palette-dark-mode-button";

      darkButton.type =
        "button";


      const darkText =
        document.createElement("span");

      darkText.textContent =
        "Dark Mode";


      const toggle =
        document.createElement("span");

      toggle.className =
        "palette-toggle";


      darkButton.appendChild(
        darkText
      );

      darkButton.appendChild(
        toggle
      );


      darkButton.addEventListener(
        "click",
        () => {

          this.toggleDarkMode();

          this.updateDarkToggle(
            toggle
          );

        }
      );


      darkSection.appendChild(
        darkButton
      );


      // ========================================
      // BUILD PANEL
      // ========================================

      panel.appendChild(
        title
      );

      panel.appendChild(
        colorSection
      );


      if (
        this.settings.darkMode
      ) {

        panel.appendChild(
          darkSection
        );

      }


      container.appendChild(
        button
      );

      container.appendChild(
        panel
      );


      // ========================================
      // ADD TO PAGE
      // ========================================

      document.body.appendChild(
        container
      );


      // ========================================
      // OPEN / CLOSE
      // ========================================

      button.addEventListener(
        "click",
        (event) => {

          event.stopPropagation();

          container.classList.toggle(
            "active"
          );

        }
      );


      // Close when clicking outside
      document.addEventListener(
        "click",
        (event) => {

          if (
            !container.contains(
              event.target
            )
          ) {

            container.classList.remove(
              "active"
            );

          }

        }
      );


      // ========================================
      // INITIAL STATE
      // ========================================

      this.updateDarkToggle(
        toggle
      );

    },


    // ========================================
    // SET COLOR
    // ========================================

    setColor: function (color) {

      document.documentElement.style.setProperty(
        "--palette-color",
        color
      );


      localStorage.setItem(
        "palette-color",
        color
      );

    },


    // ========================================
    // UPDATE ACTIVE COLOR
    // ========================================

    updateActiveColor: function (color) {

      const buttons =
        document.querySelectorAll(
          ".palette-color-button"
        );


      buttons.forEach(
        (button) => {

          const buttonColor =
            button.style.backgroundColor;


          if (
            buttonColor === color ||
            button.style.background === color
          ) {

            button.classList.add(
              "active"
            );

          } else {

            button.classList.remove(
              "active"
            );

          }

        }
      );

    },


    // ========================================
    // DARK MODE
    // ========================================

    toggleDarkMode: function () {

      document.documentElement.classList.toggle(
        "palette-dark"
      );


      const dark =
        document.documentElement.classList.contains(
          "palette-dark"
        );


      localStorage.setItem(
        "palette-dark",
        dark
      );

    },


    // ========================================
    // UPDATE DARK MODE TOGGLE
    // ========================================

    updateDarkToggle: function (toggle) {

      if (!toggle) {

        return;

      }


      const dark =
        document.documentElement.classList.contains(
          "palette-dark"
        );


      if (dark) {

        toggle.classList.add(
          "active"
        );

      } else {

        toggle.classList.remove(
          "active"
        );

      }

    },


    // ========================================
    // LOAD SAVED SETTINGS
    // ========================================

    loadSavedTheme: function () {

      // ========================================
      // LOAD COLOR
      // ========================================

      const color =
        localStorage.getItem(
          "palette-color"
        );


      if (color) {

        this.setColor(
          color
        );

        this.updateActiveColor(
          color
        );

      }


      // ========================================
      // LOAD DARK MODE
      // ========================================

      const dark =
        localStorage.getItem(
          "palette-dark"
        );


      if (
        dark === "true"
      ) {

        document.documentElement.classList.add(
          "palette-dark"
        );

      }

    }

  };


  // ========================================
  // GLOBAL PALETTE OBJECT
  // ========================================

  window.Palette = Palette;


  // ========================================
  // AUTO INITIALIZE
  // ========================================

  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      function () {

        Palette.init();

      }
    );

  } else {

    Palette.init();

  }


})(window);
