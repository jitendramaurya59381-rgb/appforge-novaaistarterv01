const API_BASE = (window.NOVA_CONFIG && window.NOVA_CONFIG.API_BASE || "").replace(/\/$/, "");
const form = document.getElementById("chatForm");
const input = document.getElementById("prompt");
const messagesEl = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendBtn = document.getElementById("sendBtn");
let history = [];

function addMessage(role, content) {
  welcome.style.display = "none";
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "Y" : "N";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  // textContent prevents model output from being interpreted as HTML.
  bubble.textContent = content;
  row.append(avatar, bubble);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return bubble;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || sendBtn.disabled) return;
  addMessage("user", clean);
  history.push({ role: "user", content: clean });
  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;
  const answer = addMessage("assistant", "NOVA is thinking…");
  answer.classList.add("typing");
  try {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || `Request failed (${response.status})`);
    }
    const data = await response.json();
    const reply = data.reply || "The model returned an empty response.";
    answer.textContent = reply;
    answer.classList.remove("typing");
    history.push({ role: "assistant", content: reply });
  } catch (err) {
    answer.textContent = `Connection error: ${err.message}. Check that the backend and model endpoint are running.`;
    answer.classList.remove("typing");
    // Keep history user turn; user can retry after fixing the connection.
  } finally {
    sendBtn.disabled = false;
    input.focus();
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
}
form.addEventListener("submit", e => { e.preventDefault(); sendMessage(input.value); });
input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = `${Math.min(input.scrollHeight,160)}px`; });
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => sendMessage(btn.dataset.prompt)));
document.getElementById("newChat").addEventListener("click", () => {
  history = []; messagesEl.replaceChildren(); welcome.style.display = "flex";
  document.getElementById("sidebar").classList.remove("open");
});
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
