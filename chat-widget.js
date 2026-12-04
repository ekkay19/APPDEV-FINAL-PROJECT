// Floating AI chat box (Traventure Assistant UI).
// Add to every page, just before </body>:
// <script src="chat-widget.js"></script>
(() => {
  if (document.getElementById("travelAssistant")) return;

  const root = document.createElement("aside");
  root.id = "travelAssistant";
  root.className = "travel-assistant";
  root.innerHTML = `
    <section class="assistant-panel" id="assistantPanel" role="dialog" aria-label="Traventure travel assistant" hidden>
      <header class="assistant-header">
        <span class="assistant-avatar" aria-hidden="true">✦</span>
        <div><strong>Traventure Assistant</strong><small>Local trip helper · Available anytime</small></div>
        <button class="assistant-close" type="button" aria-label="Close travel assistant">×</button>
      </header>
      <div class="assistant-messages" id="assistantMessages" role="log" aria-live="polite" aria-relevant="additions"></div>
      <div class="assistant-prompts" aria-label="Suggested questions">
        <button type="button" data-assistant-prompt="Recommend a beach">Beaches</button>
        <button type="button" data-assistant-prompt="Plan a 2 day trip for nature">Plan a trip</button>
        <button type="button" data-assistant-prompt="Help me estimate my trip budget">Trip budget</button>
      </div>
      <form class="assistant-form" id="assistantForm">
        <label class="sr-only" for="assistantInput">Ask the travel assistant</label>
        <input id="assistantInput" type="text" maxlength="500" placeholder="Ask about places or trip ideas..." autocomplete="off" required>
        <button type="submit" aria-label="Send message" style="background-color: var(--purple-main)">↑</button>
      </form>
      <p class="assistant-disclaimer">Automated suggestions from Traventure’s destination list. No live AI, booking, or vendor pricing is connected.</p>
    </section>
    <button class="assistant-launcher" type="button" aria-controls="assistantPanel" aria-expanded="false" style="background-color: var(--purple-main)">
      <span aria-hidden="true">✦</span><span>Ask Traventure</span>
    </button>`;
  document.body.append(root);

  const panel = root.querySelector("#assistantPanel");
  const launcher = root.querySelector(".assistant-launcher");
  const messages = root.querySelector("#assistantMessages");
  const input = root.querySelector("#assistantInput");
  const sendBtn = root.querySelector("#assistantForm button[type='submit']");

  // Keep the conversation when the visitor moves between pages
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem("ta-history")) || []; } catch {}

  // Safely show text, turning [label](page.html) into links to your own pages only
  function show(role, text) {
    const div = document.createElement("div");
    div.className = "assistant-message " + role;
    const parts = String(text).replace(/\*\*/g, "").split(/\[([^\]]+)\]\(([^)\s]+)\)/);
    for (let i = 0; i < parts.length; i += 3) {
      div.append(parts[i]);
      if (i + 2 < parts.length) {
        const label = parts[i + 1], href = parts[i + 2];
        if (/^[\w\-./]+\.html(#[\w-]*)?$/.test(href) && !href.startsWith("//")) {
          const a = document.createElement("a");
          a.href = href;
          a.textContent = label;
          div.append(a);
        } else div.append(label);
      }
    }
    messages.append(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  async function send(text) {
    const value = text.trim();
    if (!value || sendBtn.disabled) return;
    input.value = "";
    sendBtn.disabled = true;
    show("traveler", value);
    const waiting = show("assistant", "Typing...");
    const payload = [...history, { role: "user", text: value }].slice(-7);
    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });
      if (res.status === 429) throw new Error("The assistant is busy. Please try again later.");
      const data = await res.json();
      if (!res.ok) throw new Error(data.reply);
      waiting.remove();
      show("assistant", data.reply);
      history = [...payload, { role: "assistant", text: data.reply }].slice(-6);
      try { sessionStorage.setItem("ta-history", JSON.stringify(history)); } catch {}
    } catch (err) {
      waiting.textContent = err instanceof SyntaxError || err instanceof TypeError
        ? "Can't reach the assistant right now." : err.message;
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  }

  launcher.addEventListener("click", () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    launcher.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) input.focus();
  });
  root.querySelector(".assistant-close").addEventListener("click", () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  });
  root.querySelector("#assistantForm").addEventListener("submit", (event) => {
    event.preventDefault();
    send(input.value);
  });
  root.querySelectorAll(".assistant-prompts button").forEach((button) => {
    button.addEventListener("click", () => send(button.dataset.assistantPrompt));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
    }
  });

  show("assistant", "Hi! Ask me about destinations or where to find things on this site.");
  history.forEach((m) => show(m.role, m.text));
})();