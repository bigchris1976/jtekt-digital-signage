function updateClock() {
    document.getElementById("clock").innerHTML =
        new Date().toLocaleString();
}

setInterval(updateClock,1000);

updateClock();

const slides = document.querySelectorAll(".slide");

let current = 0;

setInterval(() => {

    slides[current].classList.remove("active");

    current++;

    if(current >= slides.length){
        current = 0;
    }

    slides[current].classList.add("active");

},7000);
