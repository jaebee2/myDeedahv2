 const unlockDate = new Date(
    2026,
    7,      // August (0 = January)
    31,
    12,
    0,
    0
);

const countdownScreen = document.getElementById("countdownScreen");
const birthdayPage = document.getElementById("birthdayPage");
const introContainer = document.getElementById("introVideoContainer");
const introVideo = document.getElementById("introVideo");

const birthdaySound = new Audio("assets/audio/happy-birthday.mp3");

function updateCountdown() {

    const now = new Date();

    const difference = unlockDate - now;

   if (difference <= 0) {

    clearInterval(timer);

    startBirthdaySequence();

    return;

}
async function startBirthdaySequence() {

    // Hide countdown
    countdownScreen.style.display = "none";

    // Show black screen with video
    introContainer.style.display = "flex";

    // Play Happy Birthday sound
    try{
        await birthdaySound.play();
    }catch(e){
        console.log(e);
    }

    // Wait until the sound finishes
    birthdaySound.onended = function(){

        // Start the intro video
        introVideo.play();

    };

}
introVideo.onended = async function(){

    introContainer.style.display = "none";

    birthdayPage.style.display = "block";

    try{

        await music.play();

    }catch(e){}

};

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}
const music = new Audio("assets/music/happy-birthday.mp3");
music.loop = true;
music.volume = 0.4;

// Unlock audio after the first user interaction
//document.addEventListener("click", () => {
   // music.play().then(() => {
       // music.pause();
       // music.currentTime = 0;
   // }).catch(() => {});
//}, { once: true });

// Play automatically when countdown ends
function unlockWebsite() {
    music.play();
}

updateCountdown();
document.addEventListener("keydown", function(e){

    if(e.key.toLowerCase() === "u"){

        unlockWebsite();

        countdownScreen.style.display="none";

        birthdayPage.style.display="block";

        clearInterval(timer);

    }

});


const timer = setInterval(updateCountdown, 1000);
    let datetxt = "31st August 2026";
    let datatxtletter = "My love. You are a very special girl. I always silently thank you for coming into my life. Today, I wish you all the best, lots of health, and lots of joy. I always hope we will celebrate many more birthdays like this together. Happy birthday to you.💕";
    let titleLetter = "To you";
    let charArrDate = datetxt.split('');
    let charArrDateLetter = datatxtletter.split('');
    let charArrTitle = titleLetter.split('');
    let currentIndex = 0;
    let currentIndexLetter = 0;
    let currentIndexTitle = 0;
    let date__of__birth = document.querySelector(".date__of__birth span");
    let text__letter = document.querySelector(".text__letter p");
    setTimeout(function () {
        timeDatetxt = setInterval(function () {
            if (currentIndex < charArrDate.length) {
                date__of__birth.textContent += charArrDate[currentIndex];
                currentIndex++;
            }
            else {
                let i = document.createElement("i");
                i.className = "fa-solid fa-star"
                document.querySelector(".date__of__birth").prepend(i)
                document.querySelector(".date__of__birth").appendChild(i.cloneNode(true))
                clearInterval(timeDatetxt)
            }
        }, 100)
    }, 12000)

    var intervalContent;
    var intervalTitle;
    $("#btn__letter").on("click", function () {
        $(".box__letter").slideDown()
        setTimeout(function () {
            $(".letter__border").slideDown();
        }, 1000)
        setTimeout(function () {
            intervalTitle = setInterval(function () {
                if (currentIndexTitle < charArrTitle.length) {
                    document.querySelector(".title__letter").textContent += charArrTitle[currentIndexTitle];
                    let i = document.createElement("i");
                    i.className = "fa-solid fa-heart"
                    document.querySelector(".title__letter").appendChild(i)
                    currentIndexTitle++;
                }
                else {
                    clearInterval(intervalTitle)
                }
            }, 100)
        }, 2000)
        setTimeout(function () {
            document.querySelector("#heart__letter").classList.add("animationOp");
            document.querySelector(".love__img").classList.add("animationOp");
            document.querySelector("#mewmew").classList.add("animationOp");
        }, 2800)
        setTimeout(function () {
            document.querySelectorAll(".heart").forEach((item) => {
                item.classList.add("animation")
            })
        }, 3500)
        setTimeout(function () {
            intervalContent = setInterval(function () {
                if (currentIndexLetter < charArrDateLetter.length) {
                    text__letter.textContent += charArrDateLetter[currentIndexLetter];
                    currentIndexLetter++;
                }
                else {
                    clearInterval(intervalContent)
                }
            }, 50)
        }, 6000)
    })
    $(".close").on("click", function () {
        clearInterval(intervalContent)
        document.querySelector(".title__letter").textContent = "";
        text__letter.textContent = "";
        currentIndexLetter = 0
        currentIndexTitle = 0
        document.querySelector("#heart__letter").classList.remove("animationOp");
        document.querySelector(".love__img").classList.remove("animationOp");
        document.querySelector("#mewmew").classList.remove("animationOp");
        document.querySelectorAll(".heart").forEach((item) => {
            item.classList.remove("animation")
        })
        $(".box__letter").slideUp();
        $(".letter__border").slideUp();
    })



    let mailBox = document.querySelector('.mail')
    let boxmail = document.querySelector('.boxMail')
    var close = document.querySelector('.fa-xmark')
    mailBox.onclick = function () {
        mailBox.classList.toggle('active')
        boxmail.classList.add('active')
    }

    close.addEventListener('click', function () {
        boxmail.classList.remove('active')
    })