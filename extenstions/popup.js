// popup.js
const helloBtn = document.getElementById("helloBtn");
const backendBtn = document.getElementById("backendBtn");
const logEl = document.getElementById("log");

function log(msg) {
  if (logEl) logEl.textContent = (new Date()).toLocaleTimeString() + " — " + msg;
  console.log("AI Job Buddy (popup):", msg);
}

// A: Print Hello World into the active tab console by injecting a small content script
helloBtn.addEventListener("click", async () => {
  try {
    // inject a script that logs "Hello World" in the page context
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      log("No active tab found.");
      return;
    }
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        console.log("AI Job Buddy says: Hello World!");
        // Also create a small on-page banner (optional)
        const id = "ai-buddy-smoke-banner";
        if (!document.getElementById(id)) {
          const b = document.createElement("div");
          b.id = id;
          b.textContent = "AI Job Buddy — Hello World!";
          Object.assign(b.style, {
            position: "fixed",
            bottom: "12px",
            right: "12px",
            padding: "8px 10px",
            background: "rgba(0,0,0,0.75)",
            color: "white",
            zIndex: 999999,
            borderRadius: "6px",
            fontSize: "12px"
          });
          document.body.appendChild(b);
          setTimeout(() => b.remove(), 3000);
        }
      }
    });
    log('Injected "Hello World" into page console and banner.');
  } catch (err) {
    console.error(err);
    log("Error injecting Hello World. See console.");
  }
});

// B: Call the backend /health endpoint and show response
backendBtn.addEventListener("click", async () => {
  try {
    const resp = await fetch("http://localhost:4000/health");
    const json = await resp.json();
    log("Backend responded: " + JSON.stringify(json));
  } catch (err) {
    console.error(err);
    log("Failed calling backend: " + err.toString());
  }
});
