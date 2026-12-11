const SERVER_URL = "http://localhost:3000"; // must be https:// when your page is on GitHub Pages

const socket = io(SERVER_URL);

const uid = sessionStorage.getItem("uid") ?? (() => {
  const id = crypto.randomUUID();
  sessionStorage.setItem("uid", id);
  return id;
})();

let session = JSON.parse(sessionStorage.getItem("session") ?? "null"); // { code, name?, role }
const saveSession = () => sessionStorage.setItem("session", JSON.stringify(session));

// ⸻⸻⸻⸻⸻⸻ JOIN LOBBY ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

function joinLobby() {

    var name = document.getElementById("UsernameInput").value;
    var code = document.getElementById("CodeInput").value;

    return new Promise((resolve, reject) => {
    socket.emit("player:join", { uid, name, code }, (res) => {
        if (!res?.ok) return reject(new Error(res?.error ?? "Failed"));
        session = { code: res.code, name: res.name, role: "player" };
        saveSession();
        resolve(res);

        hide("EnterCode")
        show("WaitingForStart")
    });
    });
}

// Auto-rejoin after a refresh or dropped connection
socket.on("connect", () => {
  if (!session) return;
  if (session.role === "host") socket.emit("host:join", { uid, code: session.code });
  else socket.emit("player:join", { uid, name: session.name, code: session.code });
});

// ⸻⸻⸻⸻⸻⸻ OUTGOING ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

// Bundle any payload with this client's ID and send it to the server's handleAction()
function send(payload) {
  socket.emit("action", { uid, code: session.code, payload });
}

// Answer a request_input from the server (resolves the server's `await askPlayer(...)`)
function reply(requestId, payload = {}) {
  socket.emit("input:response", { uid, code: session.code, requestId, payload });
}

// ⸻⸻⸻⸻⸻⸻ INCOMING ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

// Server Wants a Reply
const inputHandlers = {
  roll_dice({ requestId, data }) {
    // show your "Roll dice!" button; when clicked:
    //   rollButton.onclick = () => { rollButton.hidden = true; reply(requestId); };
  },
  // pick_target({ requestId, data }) { ... reply(requestId, { targetUid }); }
};

socket.on("request_input", (req) => inputHandlers[req.type]?.(req));

// Server gave up waiting (timeout): hide the prompt
socket.on("request_cancelled", ({ requestId }) => {
  // hide whatever UI belongs to requestId
});


// ⸻⸻⸻⸻⸻⸻ HELPERS ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

function show(id) {
    document.getElementById(id).style.display = "block";
}

function hide(id) {
    document.getElementById(id).style.display = "none";
}


/* ---------------- usage ---------------- */
// Host page:   const code = await createLobby();   // show `code` on screen
// Player page: await joinLobby("Hansen", "ABCD");
// Anywhere:    send({ type: "chat", text: "hi" });