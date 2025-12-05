const toggle = document.getElementById("toggle");
const statusEl = document.getElementById("status");
const statusTextEl = document.getElementById("statusText");

function updateUI(enabled) {
    if (!statusEl || !statusTextEl) return;

    statusEl.classList.toggle("status-on", enabled);
    statusEl.classList.toggle("status-off", !enabled);

    statusTextEl.textContent = enabled
        ? "Auto-click is enabled"
        : "Auto-click is disabled";
}

// Load saved state on open
chrome.storage.local.get(["enabled"], (result) => {
    const enabled = result.enabled !== false; // default: true
    toggle.checked = enabled;
    updateUI(enabled);
});

// Save toggle state + update visuals
toggle.addEventListener("change", () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ enabled });
    updateUI(enabled);
});
