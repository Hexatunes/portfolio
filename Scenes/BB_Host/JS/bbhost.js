
const SERVER_URL = "http://localhost:3000"; // must be https:// when your page is on GitHub Pages

const socket = io(SERVER_URL);

const uid = sessionStorage.getItem("uid") ?? (() => {
  const id = crypto.randomUUID();
  sessionStorage.setItem("uid", id);
  return id;
})();

let session = JSON.parse(sessionStorage.getItem("session") ?? "null"); // { code, name?, role }
const saveSession = () => sessionStorage.setItem("session", JSON.stringify(session));

// ⸻⸻⸻⸻⸻⸻ CREATE LOBBY ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

var waitingForPlayers = false

function createLobby() {

    return new Promise((resolve, reject) => {

        socket.emit("host:create", { uid }, (res) => {

            if (!res?.ok) return reject(new Error(res?.error ?? "Failed"));
            session = { code: res.code, role: "host" };
            saveSession();
            resolve(res.code);

            waitingForPlayers = true

            hide("CreateLobby")
            show("WaitingLobby")

            setText("LobbyCode", res.code)

        });

    });
}

function renderLobby(players) {
    var playerList = document.getElementById("PlayerList");

    playerList.innerHTML = "";


    for ( const p of players ) {

        var plr = document.createElement("p");
        plr.className = "WaitingPlayerName";
        plr.innerHTML = p.name

        playerList.appendChild(plr)
    }
}

// ⸻⸻⸻⸻⸻⸻ INCOMING ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

socket.on("lobby", ({ players }) => {
  renderLobby(players);
});

socket.on("state", (state) => {
  // board and game state only
});

// ⸻⸻⸻⸻⸻⸻ HELPERS ⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻ //

function show(id) {
    document.getElementById(id).style.display = "block";
}

function hide(id) {
    document.getElementById(id).style.display = "none";
}

function setText(id, newText) {
    document.getElementById(id).innerHTML = newText
}
