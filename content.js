(() => {
    const BUTTON_ID = "idSIButton9";
    let alreadyClicked = false;

    // Do not run inside iframes
    if (window.top !== window.self) return;

    function tryClickButton() {
        if (alreadyClicked) return;

        chrome.storage.local.get(["enabled"], (result) => {
            if (result.enabled === false) return;

            const button = document.getElementById(BUTTON_ID);
            if (!button) return;

            // Extra validation for safety
            const bodyText = document.body?.innerText || "";
            if (!/stay signed in\?/i.test(bodyText)) return;

            try {
                button.click();
                alreadyClicked = true;
                observer.disconnect();
                console.log("[Auto KMSI Clicker] Clicked 'Yes'");
            } catch (err) {
                console.warn("[Auto KMSI Clicker] Click failed:", err);
            }
        });
    }

    const observer = new MutationObserver(() => {
        tryClickButton();
    });

    function init() {
        tryClickButton();
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
