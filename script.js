const songs = [
  { id: 1, title: "Unbwogable", artist: "Gidi Gidi Maji Maji", durationSec: 245, genre: "Hip-hop", liked: true },
  { id: 2, title: "Malaika", artist: "Fadhili William", durationSec: 210, genre: "Classic", liked: false },
  { id: 3, title: "Sura Yako", artist: "Sauti Sol", durationSec: 224, genre: "Afro-pop", liked: true },
  { id: 4, title: "Wamlambez", artist: "Sailors", durationSec: 196, genre: "Gengetone", liked: false },
  { id: 5, title: "Nikikupata", artist: "Otile Brown", durationSec: 232, genre: "Afro-pop", liked: false },
  { id: 6, title: "Dandia", artist: "Jua Cali", durationSec: 218, genre: "Genge", liked: true },
];


const tableBody = document.getElementById("data-output");

function updateTotals() {
    const totalSeconds = songs.reduce((total, song) => total + song.durationSec, 0);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("total-duration").textContent =
        `${minutes}:${seconds.toString().padStart(2, "0")}`;

    document.getElementById("liked-count").textContent =
        songs.filter(song => song.liked).length;
}

function renderSongs() {
    tableBody.innerHTML = ""; // Clear table

    songs.forEach((song, index) => {

        const minutes = Math.floor(song.durationSec / 60);
        const seconds = song.durationSec % 60;
        const duration = `${minutes}:${seconds.toString().padStart(2, "0")}`;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${song.id}</td>
            <td>${song.title}</td>
            <td>${song.artist}</td>
            <td>${duration}</td>
            <td>${song.genre}</td>
            <td></td>
            <td></td>
        `;

        // Like checkbox
        const likeCheckbox = document.createElement("input");
        likeCheckbox.type = "checkbox";
        likeCheckbox.checked = song.liked;

        likeCheckbox.addEventListener("change", () => {
            song.liked = likeCheckbox.checked;
            updateTotals();
        });

        row.children[5].appendChild(likeCheckbox);

        // Up button
        const upBtn = document.createElement("button");
        upBtn.textContent = "Up";

        upBtn.addEventListener("click", () => {
            if (index > 0) {
                [songs[index], songs[index - 1]] = [songs[index - 1], songs[index]];
                renderSongs();
            }
        });

        // Down button
        const downBtn = document.createElement("button");
        downBtn.textContent = "Down";

        downBtn.addEventListener("click", () => {
            if (index < songs.length - 1) {
                [songs[index], songs[index + 1]] = [songs[index + 1], songs[index]];
                renderSongs();
            }
        });

        row.children[6].append(upBtn, downBtn);

        tableBody.appendChild(row);
    });

    updateTotals();
}

renderSongs();