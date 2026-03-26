const player = document.getElementById("audioPlayer");
const nowPlaying = document.getElementById("nowPlaying");

let currentSong = "";
let currentButton = null;

// ✅ FIXED SONG LIST
let songs = ["song1.mp3.mp3", "song2.mp3.mp3"];
let currentIndex = 0;

function togglePlay(button, song) {

    if (currentSong !== song) {
        player.src = song;
        currentSong = song;
        currentIndex = songs.indexOf(song);
    }

    if (player.paused) {
        player.play();
        button.innerText = "⏸";

        if (currentButton && currentButton !== button) {
            currentButton.innerText = "▶";
        }

        currentButton = button;
        nowPlaying.innerText = "Now Playing: " + song;

    } else {
        player.pause();
        button.innerText = "▶";
    }
}

// SEARCH FUNCTION
function searchSong() {
    let input = document.getElementById("search").value.toLowerCase();
    let songs = document.getElementsByClassName("song-card");

    for (let song of songs) {
        let name = song.getElementsByTagName("p")[0].innerText.toLowerCase();
        song.style.display = name.includes(input) ? "inline-block" : "none";
    }
}

let progress = document.getElementById("progress");

// Update progress automatically
player.addEventListener("timeupdate", () => {
    console.log(player.currentTime);

    if (player.duration) {
        progress.value = (player.currentTime / player.duration) * 100;
    }
});

// Seek
progress.addEventListener("input", () => {
    player.currentTime = (progress.value / 100) * player.duration;
});


// ✅ NEW: NEXT SONG
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;

    player.src = songs[currentIndex];
    player.play();

    if (currentButton) {
        currentButton.innerText = "▶";
    }

    nowPlaying.innerText = "Now Playing: " + songs[currentIndex];
}

// ✅ NEW: PREVIOUS SONG
function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;

    player.src = songs[currentIndex];
    player.play();

    if (currentButton) {
        currentButton.innerText = "▶";
    }

    nowPlaying.innerText = "Now Playing: " + songs[currentIndex];
}