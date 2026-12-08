
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.querySelector("button:not(#offline-mode):not(#online-mode)");

let currentMode = localStorage.getItem("hs_mode") || "offline";

let memories = JSON.parse(
  localStorage.getItem("hs_memories") || "[]"
);

function saveMemory(text) {
  memories.push({
    text: text,
    date: new Date().toLocaleString("id-ID")
  });

  localStorage.setItem(
    "hs_memories",
    JSON.stringify(memories)
  );
}

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");

  if (message.toLowerCase().startsWith("ingat:")) {
    const memory = message.slice(6).trim();

    if (memory) {
      saveMemory(memory);
      addMessage("Baik, kusimpan di memoriku.", "ai");
    } else {
      addMessage("Apa yang harus kuingat?", "ai");
    }
  } else if (message.toLowerCase() === "lihat memoriku") {
    const result = memories.map((m, i) =>
      `${i + 1}. ${m.text}`
    );

    addMessage(
      result.length ? result.join("\n") : "Belum ada memori.",
      "ai"
    );
  } else {
    addMessage(
      "Pesanmu kuterima. Otak AI sungguhanku belum terhubung.",
      "ai"
    );
  }

  userInput.value = "";
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendButton.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

document.getElementById("offline-mode").onclick = () => {
  currentMode = "offline";
  localStorage.setItem("hs_mode", currentMode);
  alert("Mode Offline aktif!");
};

document.getElementById("online-mode").onclick = () => {
  currentMode = "online";
  localStorage.setItem("hs_mode", currentMode);
  alert("Mode Online dipilih. AI online belum terhubung.");
};
