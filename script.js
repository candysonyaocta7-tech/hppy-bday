let timeLeft = 10;

const seconds = document.getElementById("seconds");
const button = document.getElementById("giftButton");
const container = document.querySelector(".container");
const photoPage = document.getElementById("photoPage");
const watchButton = document.getElementById("watchButton");
const videoPage = document.getElementById("videoPage");
const backToPhotosButton = document.getElementById("backToPhotos");
const readLetterButton = document.getElementById("readLetterButton");
const backToVideoButton = document.getElementById("backToVideoButton");
const birthdayVideo = document.getElementById("birthdayVideo");
const videoFallback = document.getElementById("videoFallback");
const letterPage = document.getElementById("letterPage");

const openGiftPage = () => {
    if (container) container.style.display = "none";
    if (photoPage) photoPage.style.display = "block";
};

const openVideoPage = () => {
    if (photoPage) photoPage.style.display = "none";
    if (videoPage) videoPage.style.display = "block";
    if (letterPage) letterPage.style.display = "none";

    if (birthdayVideo) {
        birthdayVideo.style.display = "block";
        if (videoFallback) videoFallback.style.display = "none";

        birthdayVideo.onerror = () => {
            birthdayVideo.style.display = "none";
            if (videoFallback) videoFallback.style.display = "flex";
        };

        birthdayVideo.onloadeddata = () => {
            birthdayVideo.style.display = "block";
            if (videoFallback) videoFallback.style.display = "none";
        };

        birthdayVideo.load();
    }
};

const openLetterPage = () => {
    if (videoPage) videoPage.style.display = "none";
    if (letterPage) letterPage.style.display = "block";
};

const backToPhotos = () => {
    if (videoPage) videoPage.style.display = "none";
    if (letterPage) letterPage.style.display = "none";
    if (photoPage) photoPage.style.display = "block";
    if (videoFallback) videoFallback.style.display = "none";
    if (birthdayVideo) birthdayVideo.style.display = "block";
};

const backToVideo = () => {
    if (letterPage) letterPage.style.display = "none";
    if (videoPage) videoPage.style.display = "block";
};

const countdown = setInterval(() => {
    timeLeft--;
    seconds.textContent = String(timeLeft).padStart(2, "0");

    if (timeLeft <= 0) {
        clearInterval(countdown);
        seconds.textContent = "00";

        if (button) {
            button.disabled = false;
            button.textContent = "♡ OPEN HER GIFT ♡";
        }

        openGiftPage();
    }
}, 1000);

if (button) {
    button.addEventListener("click", openGiftPage);
}

if (watchButton) {
    watchButton.addEventListener("click", openVideoPage);
}

if (backToPhotosButton) {
    backToPhotosButton.addEventListener("click", backToPhotos);
}

if (readLetterButton) {
    readLetterButton.addEventListener("click", openLetterPage);
}

if (backToVideoButton) {
    backToVideoButton.addEventListener("click", backToVideo);
}
