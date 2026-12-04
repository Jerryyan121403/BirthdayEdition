/* =========================================================
    01. FLOWER MATRIX
========================================================= */
const flowerSymbols = ["🌸", "🌷", "🌺", "💮", "✿", "❀", "♡", "🌼", "💗"];

let flowerInterval;

function createFlowerStream() {
    const matrix = document.getElementById("flower-matrix");
    if (!matrix) return;

    const stream = document.createElement("div");
    stream.className = "flower-stream";
    stream.style.left = Math.random() * 100 + "vw";

    const speed = 5 + Math.random() * 7;
    stream.style.animationDuration = speed + "s";
    stream.style.fontSize = 14 + Math.random() * 12 + "px";
    stream.style.opacity = 0.3 + Math.random() * 0.7;
    stream.style.gap = 6 + Math.random() * 14 + "px";

    const flowerCount = 12 + Math.floor(Math.random() * 10);
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement("span");
        flower.textContent = flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];
        stream.appendChild(flower);
    }

    matrix.appendChild(stream);
    setTimeout(() => stream.remove(), speed * 1000 + 500);
}

function startFlowerMatrix() {
    for (let i = 0; i < 12; i++) {
        setTimeout(createFlowerStream, i * 180);
    }
    flowerInterval = setInterval(createFlowerStream, 300);
}

function stopFlowerMatrix() {
    clearInterval(flowerInterval);
    const matrix = document.getElementById("flower-matrix");
    if (matrix) matrix.innerHTML = "";
}

startFlowerMatrix();

/* =========================================================
    02. OPEN SURPRISE + BALLOONS
========================================================= */
let surpriseOpened = false;

function openSurprise() {
    if (surpriseOpened) return;
    surpriseOpened = true;

    stopFlowerMatrix();

    document.getElementById("intro-screen")?.classList.add("hide");

    setTimeout(() => {
        document.getElementById("main-content")?.classList.add("show");

        const balloonLayer = document.getElementById("balloon-layer");
        if (balloonLayer) balloonLayer.classList.add("active");

        startHearts();
        burstHearts();
    }, 500);
}

/* =========================================================
    03. BIRTHDAY COUNTDOWN
========================================================= */
function getNextBirthday() {
    const now = new Date();
    const year = now.getFullYear();
    let birthday = new Date(year, 11, 24, 0, 0, 0);

    if (now >= birthday) {
        birthday = new Date(year + 1, 11, 24, 0, 0, 0);
    }
    return birthday;
}

function updateCountdown() {
    const now = new Date();
    const birthdayDate = getNextBirthday();
    const difference = birthdayDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");
    const messageElement = document.getElementById("countdown-message");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement || !messageElement) {
        return;
    }

    if (now.getMonth() === 11 && now.getDate() === 24) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        messageElement.textContent = "It's your special day! Happy Birthday! 🎂";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
    messageElement.textContent = "Counting down to December 24! 💗";
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================================================
    04. COMIC FLIP GALLERY
========================================================= */
document.querySelectorAll(".comic-card").forEach((card) => {
    function flipCard() {
        const isFlipped = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", String(isFlipped));
    }

    card.addEventListener("click", flipCard);
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flipCard();
        }
    });
});

/* =========================================================
    05. BIRTHDAY LETTER
========================================================= */
function toggleLetter() {
    const letter = document.getElementById("birthday-letter");
    const button = document.getElementById("letter-button");
    if (!letter || !button) return;

    letter.classList.toggle("open");
    const isOpen = letter.classList.contains("open");

    button.textContent = isOpen ? "CLOSE THE LETTER ♡" : "OPEN THE LETTER ♡";
    if (isOpen) burstHearts();
}

/* =========================================================
    06. GIFT SURPRISE
========================================================= */
function openGift() {
    const giftMessage = document.getElementById("gift-message");
    const giftBox = document.getElementById("gift-box");
    if (!giftMessage || !giftBox) return;

    giftMessage.classList.toggle("show");
    const isOpen = giftMessage.classList.contains("show");

    giftBox.textContent = isOpen ? "🎉" : "🎁";
    if (isOpen) burstHearts();
}

document.getElementById("gift-box")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGift();
    }
});

/* =========================================================
    07. MUSIC PLAYER
========================================================= */
const songs = [
    { title: "Song One", artist: "My birthday playlist", file: "music/birthday-song.mp3", icon: "🎵" },
    
    { title: "Song Two", artist: "Sweet melodies",       file: "music/song2.mp3", icon: "🌷" },
    { title: "Song Three", artist: "Happy little vibes",   file: "music/song3.mp3", icon: "🌸" },
];

let currentSongIndex = 0;

const audio        = document.getElementById("audio-player");
const playBtn      = document.getElementById("play-btn");
const progress     = document.getElementById("progress");
const volumeSlider = document.getElementById("volume");
const albumArt     = document.getElementById("album-art");
const musicStatus  = document.getElementById("music-status");

/* LOAD SONG */
function loadSong(index) {
    if (!audio || !songs[index]) return;

    currentSongIndex = index;
    const song = songs[index];
    audio.src = song.file;

    document.getElementById("song-title").textContent = song.title;
    document.getElementById("song-artist").textContent = song.artist;

    if (albumArt) {
        albumArt.textContent = song.icon;
        albumArt.classList.remove("playing");
    }

    document.querySelectorAll(".song-item").forEach((item, i) => {
        item.classList.toggle("active", i === index);
        const indicator = item.querySelector(".song-play-indicator");
        if (indicator) indicator.textContent = i === index ? "▶" : "♫";
    });

    if (musicStatus) musicStatus.textContent = "READY TO PLAY";
    if (playBtn) playBtn.textContent = "▶";
    if (progress) progress.value = 0;

    document.getElementById("current-time").textContent = "0:00";
    document.getElementById("duration").textContent = "0:00";
}

/* PLAY SONG */
async function playSong() {
    if (!audio) return;
    try {
        await audio.play();
        if (playBtn) playBtn.textContent = "❚❚";
        if (albumArt) albumArt.classList.add("playing");
        if (musicStatus) musicStatus.textContent = "NOW PLAYING ♪";
    } catch (error) {
        if (musicStatus) musicStatus.textContent = "FILE NOT FOUND";
        console.error("Audio playback error:", error);
    }
}

/* PAUSE SONG */
function pauseSong() {
    if (!audio) return;
    audio.pause();
    if (playBtn) playBtn.textContent = "▶";
    if (albumArt) albumArt.classList.remove("playing");
    if (musicStatus) musicStatus.textContent = "PAUSED";
}

/* TOGGLE PLAY */
function togglePlay() {
    if (!audio) return;
    if (audio.paused) playSong();
    else pauseSong();
}

/* NEXT SONG */
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

/* PREVIOUS SONG */
function previousSong() {
    if (!audio) return;
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

/* SELECT SONG */
function selectSong(index) {
    loadSong(index);
    playSong();
}

/* TIME FORMAT */
function formatTime(seconds) {
    if (!isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ":" + String(secs).padStart(2, "0");
}

/* AUDIO PROGRESS */
audio?.addEventListener("timeupdate", () => {
    if (!audio.duration || !progress) return;
    progress.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById("current-time").textContent = formatTime(audio.currentTime);
});

/* AUDIO DURATION */
audio?.addEventListener("loadedmetadata", () => {
    document.getElementById("duration").textContent = formatTime(audio.duration);
});

/* SEEK */
progress?.addEventListener("input", () => {
    if (!audio?.duration) return;
    audio.currentTime = (progress.value / 100) * audio.duration;
});

/* VOLUME */
if (audio && volumeSlider) {
    audio.volume = 0.7;
    volumeSlider.addEventListener("input", () => {
        audio.volume = Number(volumeSlider.value);
    });
}

/* AUTO NEXT TRACK */
audio?.addEventListener("ended", nextSong);

/* AUDIO PLAY EVENT */
audio?.addEventListener("play", () => {
    if (playBtn) playBtn.textContent = "❚❚";
    if (albumArt) albumArt.classList.add("playing");
    if (musicStatus) musicStatus.textContent = "NOW PLAYING ♪";
});

/* AUDIO PAUSE EVENT */
audio?.addEventListener("pause", () => {
    if (playBtn) playBtn.textContent = "▶";
    if (albumArt) albumArt.classList.remove("playing");
});

/* AUDIO ERROR */
audio?.addEventListener("error", () => {
    if (musicStatus) musicStatus.textContent = "UNABLE TO LOAD SONG";
});

/* INITIAL SONG */
loadSong(0);

/* =========================================================
    08. FLOATING HEARTS
========================================================= */
let heartsInterval;

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";

    const hearts = ["♡", "♥", "💗", "💕", "💖"];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 15 + Math.random() * 25 + "px";
    heart.style.animationDuration = 4 + Math.random() * 5 + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 9500);
}

function startHearts() {
    if (heartsInterval) return;
    createHeart();
    heartsInterval = setInterval(createHeart, 600);
}

/* =========================================================
    09. HEART BURST
========================================================= */
function burstHearts() {
    const heartSymbols = ["💗", "♡", "💕", "🌸", "✨"];

    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("div");
        heart.className = "burst-heart";
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.setProperty("--moveX", (Math.random() - 0.5) * 500 + "px");
        heart.style.setProperty("--moveY", (Math.random() - 0.5) * 500 + "px");
        heart.style.fontSize = 15 + Math.random() * 25 + "px";

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1300);
    }
}