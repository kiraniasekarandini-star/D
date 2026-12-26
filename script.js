/* =====================================
   PASSWORD SETTINGS
===================================== */

const correctPassword = "1302";


/* =====================================
   ELEMENTS
===================================== */

const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");
const welcomeCard = document.getElementById("welcomeCard");
const welcomePage = document.querySelector(".welcome-page");

const giftPage = document.getElementById("giftPage");
const giftWrapper = document.getElementById("giftWrapper");
const giftBox = document.getElementById("giftBox");
const clickHint = document.getElementById("clickHint");
const giftMessage = document.getElementById("giftMessage");
const nextButton = document.getElementById("nextButton");

const pinContainer = document.querySelector(".pin-container");


/* =====================================
   PIN KEYPAD INTERACTION
===================================== */

const pinKeys = document.querySelectorAll(".pin-key[data-number]");
const pinDots = document.querySelectorAll("#pinDots span");
const pinDelete = document.getElementById("pinDelete");
const pinSubmit = document.getElementById("pinSubmit");

// UPDATE TITIK PIN
function updatePinDots() {
    const value = passwordInput.value;

    pinDots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < value.length);
    });
}

// KLIK ANGKA
pinKeys.forEach(button => {
    button.addEventListener("click", function() {

        if (passwordInput.value.length < 4) {
            passwordInput.value += this.dataset.number;
            updatePinDots();
        }

    });
});

// HAPUS ANGKA TERAKHIR
pinDelete.addEventListener("click", function() {

    passwordInput.value = passwordInput.value.slice(0, -1);

    updatePinDots();

});

// TOMBOL PANAH
pinSubmit.addEventListener("click", function() {

    checkPassword();

});

// UPDATE TITIK KETIKA PIN DIKOSONGKAN
updatePinDots();

/* =====================================
   ONLY ALLOW NUMBERS
===================================== */

passwordInput.addEventListener("input", function() {

    passwordInput.value = passwordInput.value
        .replace(/\D/g, "")
        .slice(0, 4);

    errorMessage.style.display = "none";

});


/* =====================================
   CHECK PIN
===================================== */

function checkPassword() {

    const enteredPassword = passwordInput.value;

    // PIN BENAR
    if (enteredPassword === correctPassword) {

    errorMessage.style.display = "none";
    unlockButton.disabled = true;

    musicWidget.classList.remove("hidden");
    
    welcomePage.style.transition = "opacity 1s ease";
    welcomePage.style.opacity = "0";

    setTimeout(() => {

        welcomePage.classList.add("hidden");

        giftPage.classList.remove("hidden");

        giftPage.style.display = "flex";

    }, 1000);

}

    // PIN SALAH
    else {

        errorMessage.style.display = "block";

        pinContainer.classList.remove("shake");

        void pinContainer.offsetWidth;

        pinContainer.classList.add("shake");

        passwordInput.value = "";

        passwordInput.focus();

    }

}


/* =====================================
   UNLOCK BUTTON
===================================== */

unlockButton.addEventListener("click", checkPassword);


/* =====================================
   ENTER KEY
===================================== */

passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        checkPassword();

    }

});


/* =====================================
   GIFT BOX ANIMATION
===================================== */

let giftOpened = false;

giftWrapper.addEventListener("click", function() {

    if (giftOpened) {
        return;
    }

    giftOpened = true;

    // Animasi kado terbuka
    giftBox.classList.add("opened");
    clickHint.style.display = "none";

    // Tunggu animasi kado selesai
    setTimeout(() => {

        const starTransition = document.getElementById("starTransition");

        // Membuat bintang-bintang
        for (let i = 0; i < 45; i++) {
            const star = document.createElement("span");

            star.classList.add("transition-star");
            star.textContent = Math.random() > 0.5 ? "✦" : "✧";

            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDelay = Math.random() * 0.8 + "s";

            starTransition.appendChild(star);
        }

        // Tampilkan animasi bintang
        starTransition.classList.add("active");

        // Pindah ke halaman lilin
        setTimeout(() => {

            giftPage.classList.add("hidden");
            giftPage.style.opacity = "1";

            starTransition.classList.remove("active");
            starTransition.innerHTML = "";

            birthdayPage.classList.remove("hidden");
            birthdayPage.style.opacity = "0";

            setTimeout(() => {
                birthdayPage.style.transition = "opacity 1s ease";
                birthdayPage.style.opacity = "1";
            }, 50);

        }, 1800);

    }, 800);

});


/* NEXT BUTTON - BIRTHDAY PAGE */

const birthdayPage = document.getElementById("birthdayPage");




/* CANDLE INTERACTION */

const candles = document.querySelectorAll(".candle");

const candleInstruction = document.getElementById("candleInstruction");
const birthdayWish = document.getElementById("birthdayWish");
const birthdayNext = document.getElementById("birthdayNext");

candles.forEach(function(candle) {

    candle.addEventListener("click", function() {

        if (candle.classList.contains("blown")) {
            return;
        }

        candle.classList.add("blown");

        const remainingCandles = document.querySelectorAll(
            ".candle:not(.blown)"
        );

        if (remainingCandles.length === 0) {

            candleInstruction.textContent = "All candles are blown out! ♡";

            birthdayWish.classList.remove("hidden");

            birthdayNext.classList.remove("hidden");

        }

    });

});/* =========================
/* =====================================
   CONTINUE TO LETTER PAGE
===================================== */

/* GOLDEN STAR TRANSITION TO LETTER */

birthdayNext.addEventListener("click", function() {

    
    const goldenTransition = document.getElementById("goldenStarTransition");

    // Bersihkan bintang sebelumnya
    goldenTransition.innerHTML = "";

    // Buat 100 bintang
    for (let i = 0; i < 100; i++) {

        const star = document.createElement("span");

        star.classList.add("golden-star");

        star.textContent = Math.random() > 0.5 ? "✦" : "✧";

        // Posisi bintang memenuhi layar
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        // Ukuran bintang bervariasi
        star.style.fontSize = (12 + Math.random() * 25) + "px";

        // Waktu kemunculan bervariasi
        star.style.animationDelay = (Math.random() * 0.5) + "s";

        goldenTransition.appendChild(star);
    }

    // Tampilkan bintang
    goldenTransition.classList.add("active");

    // Tunggu animasi selesai, lalu pindah halaman
    setTimeout(() => {

        birthdayPage.classList.add("hidden");
        birthdayPage.style.opacity = "1";

        letterPage.classList.remove("hidden");
        letterPage.style.opacity = "0";

        setTimeout(() => {

            letterPage.style.transition = "opacity 1s ease";
            letterPage.style.opacity = "1";

            goldenTransition.classList.remove("active");

            setTimeout(() => {
                goldenTransition.innerHTML = "";
            }, 500);

        }, 50);

    }, 2200);

});

/* =====================================
   BIRTHDAY LETTER & LITTLE NOTES
===================================== */

const letterPage = document.getElementById("letterPage");

const envelope = document.getElementById("envelope");
const letterHint = document.getElementById("letterHint");

const envelopeIntro = document.getElementById("envelopeIntro");
const letterScrollPage = document.getElementById("letterScrollPage");



const openNotesButton = document.getElementById("openNotesButton");
const anotherNoteButton = document.getElementById("anotherNoteButton");

const noteCard = document.getElementById("noteCard");
const noteMessage = document.getElementById("noteMessage");

const littleNotesSection = document.getElementById("littleNotesSection");
const notesJar = document.getElementById("notesJar");

/* =====================================
   OPEN ENVELOPE
===================================== */

let letterOpened = false;


envelope.addEventListener("click", function() {

    if (letterOpened) {
        return;
    }

    letterOpened = true;

    letterHint.textContent = "A little something just for you ♡";

    // Tampilkan isi surat
    letterScrollPage.classList.remove("hidden");

    // Scroll perlahan ke bagian surat
    requestAnimationFrame(function() {
        letterPage.scrollTo({
            top: letterScrollPage.offsetTop,
            behavior: "smooth"
        });
    });

});


   




/* =====================================
   LITTLE NOTES MESSAGES
===================================== */

const wishes = [

    "I hope you never forget how special you are to me. ♡",

    "You deserve happiness in every little thing you do.",

    "I hope all your dreams slowly find their way to you.",

    "I'm proud of you, even for the things you think are small.",

    "May this year bring you more reasons to smile.",

    "I wish every day brings you as much happiness as you bring into my life.",

    "Thank you for being someone who makes me smile.",

    "One of my favorite things is seeing you smile. ♡"

];


// Menyimpan pesan yang belum pernah muncul
let availableWishes = [...wishes];

function getRandomWish() {

    // Jika semua pesan sudah muncul, tampilkan pesan pemberitahuan
    if (availableWishes.length === 0) {
        return "You've opened all your little wishes! Thank you for reading them all ♡";
    }

    // Ambil satu pesan secara acak
    const randomIndex = Math.floor(Math.random() * availableWishes.length);

    // Ambil pesan dari daftar
    const selectedWish = availableWishes[randomIndex];

    // Hapus pesan yang sudah muncul
    availableWishes.splice(randomIndex, 1);

    return selectedWish;
}

/* =====================================
   ANIMATE WISH JAR
===================================== */


function animateJar() {

    // Ambil semua kotak di dalam jar
    const notes = notesJar.querySelectorAll(".jar-note");

    // Hapus animasi sebelumnya
    notes.forEach(function(note) {
        note.classList.remove("shake-note");
    });

    // Memulai ulang animasi
    void notesJar.offsetWidth;

    // Jalankan animasi pada setiap kotak
    notes.forEach(function(note) {
        note.classList.add("shake-note");
    });

    // Tunggu sampai animasi selesai
    return new Promise(function(resolve) {

        setTimeout(function() {

            notes.forEach(function(note) {
                note.classList.remove("shake-note");
            });

            resolve();

        }, 1000);

    });
}


/* ANIMATE NOTES INSIDE THE JAR */

function animateJar() {
    const notes = notesJar.querySelectorAll(".jar-note");

    notes.forEach(function(note) {
        note.classList.remove("shake-note");
    });

    // Mengulang animasi dari awal
    void notesJar.offsetWidth;

    notes.forEach(function(note) {
        note.classList.add("shake-note");
    });

    return new Promise(function(resolve) {
        setTimeout(function() {
            notes.forEach(function(note) {
                note.classList.remove("shake-note");
            });

            resolve();
        }, 900);
    });
}


/* OPEN FIRST NOTE */

openNotesButton.addEventListener("click", async function() {

    openNotesButton.disabled = true;

    // Animasi kotak di dalam jar
    await animateJar();

    // Mengambil pesan acak
    noteMessage.textContent = getRandomWish();

    // Menampilkan kartu pesan
    noteCard.classList.remove("hidden");

    openNotesButton.classList.add("hidden");

    openNotesButton.disabled = false;

});



/* PICK ANOTHER NOTE */

anotherNoteButton.addEventListener("click", async function() {

    // Jika semua pesan sudah habis
    if (availableWishes.length === 0) {
        noteMessage.textContent =
            "You've opened all your little wishes! Thank you for reading them all ♡";

        anotherNoteButton.disabled = true;
        anotherNoteButton.textContent = "All wishes opened ♡";
        return;
    }

    anotherNoteButton.disabled = true;

    await animateJar();

    noteMessage.textContent = getRandomWish();

    noteCard.style.animation = "none";
    void noteCard.offsetWidth;
    noteCard.style.animation = "noteAppear 0.6s ease";

    anotherNoteButton.disabled = false;

    // Jika pesan terakhir sudah muncul, nonaktifkan tombol
    if (availableWishes.length === 0) {
        anotherNoteButton.disabled = true;
        anotherNoteButton.textContent = "All wishes opened ♡";
    }
});


const musicWidget = document.getElementById("musicWidget");
const musicToggle = document.getElementById("musicToggle");
const birthdayMusic = document.getElementById("birthdayMusic");

let isPlaying = false;

// Tombol Play dan Pause
musicToggle.addEventListener("click", function() {
    if (isPlaying) {
        birthdayMusic.pause();
    } else {
        birthdayMusic.play().catch(function(error) {
            console.log("Musik gagal diputar:", error);
        });
    }
});

// Ketika musik mulai diputar
birthdayMusic.addEventListener("play", function() {
    isPlaying = true;
    musicToggle.textContent = "Ⅱ";
    musicWidget.classList.add("playing");
});

// Ketika musik berhenti
birthdayMusic.addEventListener("pause", function() {
    isPlaying = false;
    musicToggle.textContent = "▶";
    musicWidget.classList.remove("playing");
});

const closeNoteButton = document.getElementById("closeNoteButton");

closeNoteButton.addEventListener("click", function() {
    noteCard.classList.add("hidden");
});


// PIXEL WELCOME PAGE

const entryGate = document.getElementById("entryGate");
const firstChoice = document.getElementById("firstChoice");
const noConfirmation = document.getElementById("noConfirmation");

const entryYes = document.getElementById("entryYes");
const entryNo = document.getElementById("entryNo");
const backToChoice = document.getElementById("backToChoice");

// Klik YES: masuk halaman PIN
const loadingScreen = document.getElementById("loadingScreen");
const loadingProgress = document.getElementById("loadingProgress");
const loadingPercent = document.getElementById("loadingPercent");

// Klik YES: tampilkan loading
entryYes.addEventListener("click", function() {

    firstChoice.classList.add("hidden");
    loadingScreen.classList.remove("hidden");

    let progress = 0;

    const loadingInterval = setInterval(function() {

        progress += 1;

        loadingProgress.style.width = progress + "%";
        loadingPercent.textContent = progress + "%";

        if (progress >= 100) {
            clearInterval(loadingInterval);

            setTimeout(function() {
                entryGate.style.display = "none";
            }, 300);
        }

    }, 30);

});


// Klik NO: tampilkan halaman konfirmasi
entryNo.addEventListener("click", function() {
    firstChoice.classList.add("hidden");
    noConfirmation.classList.remove("hidden");
});

// Klik GO BACK: kembali ke halaman YES / NO
backToChoice.addEventListener("click", function() {
    noConfirmation.classList.add("hidden");
    firstChoice.classList.remove("hidden");
});


// PIXEL BUTTON CLICK SOUND

let audioContext;

function playClickSound() {

// SUARA KHUSUS TOMBOL PIN
function playPinSound() {

    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "square";

    oscillator.frequency.setValueAtTime(
        880,
        audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        1200,
        audioContext.currentTime + 0.04
    );

    gain.gain.setValueAtTime(
        0.06,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.08
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.09);
}

    // Buat audio context saat pertama kali tombol diklik
    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    // Suara pixel 8-bit
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(
        650,
        audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        350,
        audioContext.currentTime + 0.08
    );

    // Volume suara
    gain.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.09
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Efek suara untuk semua tombol
document.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (button && !button.disabled) {
        playClickSound();
    }

});

// STAR TRANSITION SOUND

const starTransitionSound =
    document.getElementById("starTransitionSound");

function playStarTransitionSound() {
    if (!starTransitionSound) return;

    starTransitionSound.currentTime = 0;
    starTransitionSound.volume = 0.35;

    starTransitionSound.play().catch(function(error) {
        console.log("Star sound gagal diputar:", error);
    });
}

