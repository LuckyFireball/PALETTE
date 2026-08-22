(function (window) {

  "use strict";


  const Palette = {

    version: "1.0.0",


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

      if (
        document.querySelector(
          ".palette-theme-switcher"
        )
      ) {

        return;

      }


      const container =
        document.createElement("div");

      container.className =
        "palette-theme-switcher";


      const button =
        document.createElement("button");

      button.className =
        "palette-theme-button";

      button.innerHTML =
        "🎨";

      button.setAttribute(
        "aria-label",
        "Open Palette theme switcher"
      );


      const panel =
        document.createElement("div");

      panel.className =
        "palette-theme-panel";


      const title =
        document.createElement("h3");

      title.textContent =
        "Theme Switcher";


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

          colorButton.style.background =
            color;

          colorButton.addEventListener(
            "click",
            () => {

              this.setColor(color);

            }
          );


          colors.appendChild(
            colorButton
          );

        }
      );


      panel.appendChild(title);

      panel.appendChild(colors);


      container.appendChild(button);

      container.appendChild(panel);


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
    // DARK MODE
    // ========================================

    toggleDarkMode: function () {

      document.body.classList.toggle(
        "palette-dark"
      );


      const dark =
        document.body.classList.contains(
          "palette-dark"
        );


      localStorage.setItem(
        "palette-dark",
        dark
      );

    },


    // ========================================
    // LOAD SAVED SETTINGS
    // ========================================

    loadSavedTheme: function () {

      const color =
        localStorage.getItem(
          "palette-color"
        );


      if (color) {

        this.setColor(color);

      }


      const dark =
        localStorage.getItem(
          "palette-dark"
        );


      if (
        dark === "true"
      ) {

        document.body.classList.add(
          "palette-dark"
        );

      }

    }

  };


  // ========================================
  // GLOBAL PALETTE OBJECT
  // ========================================

  window.Palette = Palette;


})(window);