/* =========================================
   DOM HELPERS
========================================= */

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);


/* =========================================
   SCREEN NAVIGATION
========================================= */

const screens = [...$$(".screen")];

function go(id){

  const target = document.getElementById(id);

  if(!target) return;

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  target.classList.add("active");

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

}

$$("[data-next]").forEach(button => {

  button.addEventListener("click", () => {
    go(button.dataset.next);
  });

});


/* =========================================
   BACKGROUND MUSIC
========================================= */

const music = $("#bgMusic");
const musicBtn = $("#musicBtn");

if(music && musicBtn){

  /* MUSIC VOLUME */
  music.volume = 0.20;

  /* MUSIC BUTTON */
  musicBtn.addEventListener("click", async () => {

    try{

      if(music.paused){

        await music.play();

        musicBtn.innerHTML =
          "♫ &nbsp; Playing our song... ♡";

      }else{

        music.pause();

        musicBtn.innerHTML =
          "♫ &nbsp; This song reminded me of you. Play it.";

      }

    }catch(error){

      musicBtn.innerHTML =
        "♫ &nbsp; Add your song in images/song.mp3";

    }

  });

}


/* =========================================
   MEMORY CAROUSEL
========================================= */

const carousel = $("#memoryCarousel");
const dots = $("#dots");
const cards = [...$$(".memory-card")];

if(carousel && dots && cards.length){

  cards.forEach((_, index) => {

    const dot = document.createElement("span");

    if(index === 0){
      dot.classList.add("active");
    }

    dots.appendChild(dot);

  });

  carousel.addEventListener("scroll", () => {

    const center =
      carousel.scrollLeft +
      carousel.clientWidth / 2;

    let activeIndex = 0;
    let smallestDistance = Infinity;

    cards.forEach((card, index) => {

      const cardCenter =
        card.offsetLeft +
        card.offsetWidth / 2;

      const distance =
        Math.abs(cardCenter - center);

      if(distance < smallestDistance){

        smallestDistance = distance;
        activeIndex = index;

      }

    });

    [...dots.children].forEach((dot, index) => {

      dot.classList.toggle(
        "active",
        index === activeIndex
      );

    });

  });

}


/* =========================================
   QUIZ
========================================= */

const questions = [
  "Agar gussa koi bhi ho, to sorry kaun bolta hai? 🥰",
  "Hum dono mein se zyada care kaun karta hai? ❤️",
  "Hum dono mein se zyada drama kaun karta hai? 😂"
];

let currentQuestion = 0;
let selectedAnswer = null;

const question = $("#question");
const nextQuestion = $("#nextQuestion");
const quizHint = $("#quizHint");
const answers = [...$$(".answer")];

function renderQuestion(){

  if(!question || !nextQuestion || !quizHint) return;

  question.textContent =
    questions[currentQuestion];

  selectedAnswer = null;

  nextQuestion.disabled = true;
  nextQuestion.classList.remove("ready");

  answers.forEach(answer => {
    answer.classList.remove("selected");
  });

  quizHint.textContent =
    "Pick an answer to continue ♥";

}


answers.forEach(answer => {

  answer.addEventListener("click", () => {

    answers.forEach(item => {
      item.classList.remove("selected");
    });

    answer.classList.add("selected");

    selectedAnswer =
      answer.dataset.answer;

    if(nextQuestion){

      nextQuestion.disabled = false;
      nextQuestion.classList.add("ready");

    }

    if(quizHint){

      quizHint.textContent =
        "Perfect choice ♥";

    }

  });

});


if(nextQuestion){

  nextQuestion.addEventListener("click", () => {

    if(selectedAnswer === null) return;

    currentQuestion++;

    if(currentQuestion < questions.length){

      renderQuestion();

      return;

    }

    if(question){

      question.textContent =
        "Okay... you really know us! ❤️";

    }

    const answersContainer = $(".answers");

    if(answersContainer){
      answersContainer.style.display = "none";
    }

    nextQuestion.style.display = "none";

    if(quizHint){

      quizHint.textContent =
        "Scroll down for one last little surprise ♥";

    }

  });

}


/* =========================================
   RESET / AGAIN BUTTON
========================================= */

const againButton = $("#again");

if(againButton){

  againButton.addEventListener("click", () => {

    currentQuestion = 0;

    renderQuestion();

    go("intro");

  });

}


/* =========================================
   FALLING PETALS
========================================= */

const petalsContainer = $("#petals");

if(petalsContainer){

  for(let i = 0; i < 18; i++){

    const petal =
      document.createElement("span");

    petal.className = "petal";

    petal.textContent =
      Math.random() > 0.5
        ? "♡"
        : "✿";

    petal.style.left =
      `${Math.random() * 100}%`;

    petal.style.setProperty(
      "--x",
      `${Math.random() * 160 - 80}px`
    );

    petal.style.animationDuration =
      `${6 + Math.random() * 7}s`;

    petal.style.animationDelay =
      `${Math.random() * 6}s`;

    petalsContainer.appendChild(petal);

  }

}


/* =========================================
   LOCAL VIDEO
========================================= */

const rakhiVideo = $("#rakhiVideo");
const videoEmpty = $("#videoEmpty");

if(rakhiVideo && videoEmpty){

  rakhiVideo.addEventListener("loadeddata", () => {

    videoEmpty.classList.add("hidden");

  });

  rakhiVideo.addEventListener("error", () => {

    videoEmpty.classList.remove("hidden");

  });

}