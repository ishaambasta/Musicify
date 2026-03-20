const songData = [
    { "id": 1, "title": "Aaye Ho Meri Zindagi", "artist": "Udit Narayan", "genre": "Bollywood", "src": "songs/AayeHoMeriZindagi.mp3", "img": "covers/aaye.png" },
    { "id": 2, "title": "Barishein", "artist": "Anuv Jain", "genre": "Indie", "src": "songs/Barishein.mp3", "img": "covers/barishein.png" },
    { "id": 3, "title": "Halka Halka Suroor", "artist": "Nusrat Fateh Ali Khan", "genre": "Sufi", "src": "songs/HalkaHalkaSuroor.mp3", "img": "covers/halka.jpeg" },
    { "id": 4, "title": "Qismat", "artist": "Ammy Virk", "genre": "Punjabi", "src": "songs/Qismat.mp3", "img": "covers/qismat.png" },
    { "id": 5, "title": "Shiv Kailasho Ke Wasi", "artist": "Hansraj Raghuwanshi", "genre": "Bhakti", "src": "songs/ShivKailashoKeVasi.mp3", "img": "covers/shiv.png" },
    { "id": 6, "title": "Teri Jhuki Nazar", "artist": "Shafqat Amanat Ali", "genre": "Bollywood", "src": "songs/TeriJhukiNazar.mp3", "img": "covers/teri.png" }
];

let currentSong = songData[0];
let playlists = {};
let activePlaylistName = null;


// THEME TOGGLE LOGIC
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    
    const btn = document.getElementById("theme-btn");
    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "☀️"; // Sun for light mode
    } else {
        btn.textContent = "🌙"; // Moon for dark mode
    }
}

document.getElementById("theme-btn").onclick = toggleTheme;

const themeBtn = document.getElementById("theme-toggle-btn");
if (themeBtn) {
    themeBtn.onclick = toggleTheme;
}

// RENDER ALL SONGS
function renderSongs(songsToDisplay) {
    const listContainer = document.getElementById("all-songs-list");
    if(!listContainer) return;
    listContainer.innerHTML = ""; 

    songsToDisplay.forEach(song => {
        const btn = document.createElement("button");
        btn.className = "song-item-btn";
        btn.innerHTML = `<strong>${song.title}</strong><p>${song.artist}</p>`;
        btn.onclick = () => loadSong(song);
        listContainer.appendChild(btn);
    });
}

// LOAD & PLAY
function loadSong(song){
    const mainAudio = document.getElementById("main-audio");
    mainAudio.src = song.src;
    document.getElementById("card-img").src = song.img;
    document.getElementById("song-title").textContent = song.title;
    document.getElementById("song-artist").textContent = song.artist;
    mainAudio.play();
    currentSong = song;
}

// PLAYLIST CORE
function createPlaylist() {
    const name = document.getElementById("playlist-name-input").value.trim();
    if (name && !playlists[name]) {
        playlists[name] = [];
        renderPlaylistNames();
        document.getElementById("playlist-name-input").value = "";
    }
}

//RENDERING PLAYLIST NAMES
function renderPlaylistNames() {
    const container = document.getElementById("playlist-names-container");
    container.innerHTML = "";
    Object.keys(playlists).forEach(name => {
        const btn = document.createElement("button");
        btn.textContent = name;
        btn.onclick = () => renderPlaylistSongs(name);
        container.appendChild(btn);
    });
}

//ADD TO PLAYLIST 
function addToPlaylist() {
    if (!activePlaylistName) return alert("Select a playlist first!");
    if (!playlists[activePlaylistName].some(s => s.id === currentSong.id)) {
        playlists[activePlaylistName].push(currentSong);
        renderPlaylistSongs(activePlaylistName);
    }
}

//RENDER PLAYLIST SONGS
function renderPlaylistSongs(name) {
    activePlaylistName = name;
    document.getElementById("display-playlist-name").textContent = name;
    const container = document.getElementById("playlist-songs-list");
    container.innerHTML = "";
    playlists[name].forEach(song => {
        const item = document.createElement("div");
        item.innerHTML = `<span>${song.title}</span> <button onclick="removeFromPlaylist(${song.id})">❌</button>`;
        item.onclick = (e) => { if(e.target.tagName !== 'BUTTON') loadSong(song); };
        container.appendChild(item);
    });
}

//REMOVE FROM PLAYLIST 
function removeFromPlaylist(id) {
    playlists[activePlaylistName] = playlists[activePlaylistName].filter(s => s.id !== id);
    renderPlaylistSongs(activePlaylistName);
}

// EVENT LISTENERS
document.getElementById("play-btn").onclick = () => {
    const a = document.getElementById("main-audio");
    a.paused ? a.play() : a.pause();
};
document.getElementById("next-btn").onclick = () => {
    let i = (songData.findIndex(s => s.id === currentSong.id) + 1) % songData.length;
    loadSong(songData[i]);
};
document.getElementById("prev-btn").onclick = () => {
    let i = (songData.findIndex(s => s.id === currentSong.id) - 1 + songData.length) % songData.length;
    loadSong(songData[i]);
};
document.getElementById("search-input").oninput = (e) => {
    const s = e.target.value.toLowerCase();
    renderSongs(songData.filter(song => song.title.toLowerCase().includes(s)));
};
document.getElementById("create-playlist-btn").onclick = createPlaylist;
document.getElementById("add-to-playlist-btn").onclick = addToPlaylist;
document.getElementById("genre-filter").onchange = (e) => {
    const g = e.target.value;
    renderSongs(g === "all" ? songData : songData.filter(s => s.genre === g));
};

// INITIALIZE
renderSongs(songData);
loadSong(songData[0]);