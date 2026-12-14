
(() => {

    "use strict";

    // =====================================
    // CONFIGURATION
    // =====================================

    const STORAGE_KEY = "agroc_winter_effects";
    const DEFAULT_LEVEL = 2;
    const MAX_LEVEL = 5;

    const snowSymbols = ["❄", "❅", "✦", "·"];

    const christmasSymbols = [
        "🎄", "🔔", "⭐", "🎁", "❄️", "🧦"
    ];

    // =====================================
    // LOAD SAVED SETTINGS
    // =====================================

    function loadLevel() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved === null) {
                return DEFAULT_LEVEL;
            }

            const number = Number(saved);

            if (!Number.isFinite(number)) {
                return DEFAULT_LEVEL;
            }

            return Math.max(0, Math.min(MAX_LEVEL, number));

        } catch (error) {

            return DEFAULT_LEVEL;

        }

    }

    let level = loadLevel();

    // =====================================
    // CREATE THE HTML INTERFACE
    // =====================================

    const interfaceRoot = document.createElement("div");

    interfaceRoot.id = "winterEffects";

    interfaceRoot.innerHTML = `

        <div id="winterSnowLayer"
             aria-hidden="true">
        </div>

        <div id="winterDecorationLayer"
             aria-hidden="true">
        </div>

        <aside id="winterControlPanel"
               aria-label="Christmas effects controls">

            <div class="winterHeader">

                <span>WINTER MODULE</span>

                <span id="winterLevel">
                    02 / 05
                </span>

            </div>

            <div class="winterButtons">

                <button id="winterMinus"
                        type="button"
                        aria-label="Reduce Christmas effects">
                    −
                </button>

                <button id="winterPlus"
                        type="button"
                        aria-label="Increase Christmas effects">
                    +
                </button>

                <button id="winterClear"
                        type="button"
                        aria-label="Clear all Christmas effects">
                    X
                </button>

            </div>

            <div id="winterStatus">
                WINTER SYSTEM ACTIVE
            </div>

        </aside>

    `;

    document.body.appendChild(interfaceRoot);

    // =====================================
    // GET ELEMENTS
    // =====================================

    const snowLayer =
        document.getElementById("winterSnowLayer");

    const decorationLayer =
        document.getElementById("winterDecorationLayer");

    const levelText =
        document.getElementById("winterLevel");

    const statusText =
        document.getElementById("winterStatus");

    const minusButton =
        document.getElementById("winterMinus");

    const plusButton =
        document.getElementById("winterPlus");

    const clearButton =
        document.getElementById("winterClear");

    // =====================================
    // SAVE SETTINGS
    // =====================================

    function saveLevel() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                String(level)
            );

        } catch (error) {

            console.warn("Winter settings could not be saved.");

        }

    }

    // =====================================
    // GENERATE SNOW
    // =====================================

    function createSnow() {

        snowLayer.replaceChildren();

        if (level === 0) return;

        const particleCount = level * 14;

        for (let i = 0; i < particleCount; i++) {

            const flake = document.createElement("span");

            flake.className = "winterFlake";

            flake.textContent =
                snowSymbols[
                    Math.floor(Math.random() * snowSymbols.length)
                ];

            flake.style.left =
                Math.random() * 100 + "%";

            flake.style.setProperty(
                "--flake-size",
                8 + Math.random() * 15 + "px"
            );

            flake.style.setProperty(
                "--flake-opacity",
                0.35 + Math.random() * 0.6
            );

            flake.style.setProperty(
                "--fall-time",
                8 + Math.random() * 10 + "s"
            );

            flake.style.setProperty(
                "--fall-delay",
                -Math.random() * 15 + "s"
            );

            flake.style.setProperty(
                "--drift",
                Math.random() * 140 - 70 + "px"
            );

            snowLayer.appendChild(flake);

        }

    }

    // =====================================
    // GENERATE CHRISTMAS DECORATIONS
    // =====================================

    function createDecorations() {

        decorationLayer.replaceChildren();

        if (level === 0) return;

        const positions = [

            ["2%", "12%"],
            ["7%", "42%"],
            ["2%", "78%"],

            ["98%", "12%"],
            ["93%", "42%"],
            ["98%", "78%"],

            ["23%", "3%"],
            ["77%", "3%"],

            ["45%", "95%"],
            ["65%", "95%"]

        ];

        const decorationCount = level * 2;

        for (let i = 0; i < decorationCount; i++) {

            const ornament = document.createElement("span");

            ornament.className = "winterOrnament";

            ornament.textContent =
                christmasSymbols[
                    i % christmasSymbols.length
                ];

            ornament.style.left = positions[i][0];
            ornament.style.top = positions[i][1];

            decorationLayer.appendChild(ornament);

        }

    }

    // =====================================
    // UPDATE INTERFACE
    // =====================================

    function updateInterface() {

        levelText.textContent =
            String(level).padStart(2, "0") + " / 05";

        minusButton.disabled = level === 0;
        plusButton.disabled = level === MAX_LEVEL;
        clearButton.disabled = level === 0;

        if (level === 0) {

            statusText.textContent = "ALL EFFECTS DISABLED";

        } else {

            statusText.textContent =
                "WINTER SYSTEM ACTIVE";

        }

    }

    // =====================================
    // REFRESH EVERYTHING
    // =====================================

    function refreshEffects() {

        createSnow();

        createDecorations();

        updateInterface();

        saveLevel();

    }

    // =====================================
    // BUTTON COMMANDS
    // =====================================

    plusButton.addEventListener("click", () => {

        if (level < MAX_LEVEL) {

            level++;

            refreshEffects();

        }

    });

    minusButton.addEventListener("click", () => {

        if (level > 0) {

            level--;

            refreshEffects();

        }

    });

    clearButton.addEventListener("click", () => {

        level = 0;

        refreshEffects();

    });

    // =====================================
    // INITIALIZE
    // =====================================

    refreshEffects();

})();
