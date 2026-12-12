
/* =====================================
   TOOLSY - COMMON NAVBAR SYSTEM
===================================== */

(function () {

    const navbar = document.getElementById("navbar-placeholder");

    if (!navbar) return;

    const pageType = navbar.dataset.type || "tool";
    const categoryName = navbar.dataset.category || "General Utilities";
    const categoryLink = navbar.dataset.categoryLink || "utilities.html";

    let navigationLinks = "";

    if (pageType === "tool") {

        navigationLinks = `
            <a href="${categoryLink}">${categoryName}</a>
            <a href="index.html">Home</a>
        `;

    } else {

        navigationLinks = `
            <a href="index.html">Home</a>
        `;

    }

    navbar.innerHTML = `
        <header class="navbar">
            <div class="container">

                <a href="index.html" class="logo">
                    Toolsy<span>.</span>
                </a>

                <nav>
                    ${navigationLinks}

                    <button
                        class="btn"
                        id="theme-toggle"
                        type="button"
                    >
                        Switch Theme
                    </button>
                </nav>

            </div>
        </header>
    `;

    const themeButton = document.getElementById("theme-toggle");

    if (themeButton && window.ThemeController) {

        themeButton.addEventListener("click", function () {
            window.ThemeController.toggle();
        });

    }

})();
