const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slides");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");
const toggleAutoBtn = document.querySelector(".toggleAuto");

let currentIndex = 0;
let autoPlayInterval;
let touchStartX = 0, 
    touchMoveX = 0,
    diff = 0;

function initSlider() {
    const sliderLength = slides.length;
    for (let index = 0; index < sliderLength; index++) {
        const dotDiv = document.createElement("div");
        if (index === 0) {
            dotDiv.classList.add("active");
        }
        dotDiv.classList.add("dot");
        dotDiv.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dotDiv);
    }
    startAutoPlay();
}

initSlider();

function updateSlider() {
    const dots = document.querySelectorAll(".dot");

    slider.style.transform = `translateX(-${currentIndex * 100}%)`; 
    dots.forEach((dotElement, index) => {
        dotElement.classList.remove("active"); 
        if (currentIndex === index) {
            dotElement.classList.add("active");
        }
    });
}

prev.addEventListener("click", () => {
    prevSlide();
});

next.addEventListener("click", () => {
    nextSlide();
});

function nextSlide() {
    currentIndex = (currentIndex + 1 + slides.length) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 1000 * 2);
}

toggleAutoBtn.addEventListener("click", () => {
    if (!autoPlayInterval) {
        startAutoPlay();
        toggleAutoBtn.textContent = "Пауза";
    } else {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
        toggleAutoBtn.textContent = "Старт";
    }
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight") {
        nextSlide(); 
    } else if (e.key === "ArrowLeft") {
        prevSlide();
    }
});

function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length; 
    updateSlider();
}

slider.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX; 
});

slider.addEventListener("touchmove", (e) => {
    touchMoveX = e.touches[0].clientX; 
});

slider.addEventListener("touchend", () => {
    diff = touchStartX - touchMoveX;
    if (diff > 50) goToSlide(currentIndex + 1);     
    if (diff < -50) goToSlide(currentIndex - 1);   
    touchStartX = 0;
    touchMoveX = 0;
});

slider.addEventListener("mousedown", (e) => {
    touchStartX = e.clientX;
});

slider.addEventListener("mousemove", (e) => {
    if (touchStartX !== 0) {
        touchMoveX = e.clientX;
        const diffLocal = ((touchStartX - touchMoveX) / slider.offsetWidth) * 100;
        diff = diffLocal;

        slider.style.transform = `translateX(-${currentIndex * 100 + diff}%)`;
    }
});

slider.addEventListener("mouseup", () => {
    if (diff > 0) {
        nextSlide();
    } else {
        prevSlide();
    }
    touchStartX = 0;
});

slider.addEventListener("mouseleave", () => {
    if (touchStartX !== 0) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
        touchStartX = 0;
    }
});


