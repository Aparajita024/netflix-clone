const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
    const btn = question.querySelector("button");
    const arrow = question.querySelector('.arrow')

    btn.addEventListener("click", () => {
    question.classList.toggle("active");
    arrow.classList.toggle("rotate")
  });
});


let btn = document.querySelector(".lang-btn")
let select = document.getElementById('language')

btn.addEventListener("click", () => {
    select.focus()
    select.click()
})

const carousel = document.querySelector('.trending-carousel');
const nextBtn = document.querySelector('.right-slider button');
const prevBtn = document.querySelector('.left-slider button');

const slideAmount = 220; 

nextBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: slideAmount, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: -slideAmount, behavior: 'smooth' });
});

function autoSlide() {
    if (Math.ceil(carousel.scrollLeft + carousel.clientWidth) >= carousel.scrollWidth) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
    } else {
        carousel.scrollBy({ left: slideAmount, behavior: "smooth" });
    }
}

setInterval(autoSlide, 3000);