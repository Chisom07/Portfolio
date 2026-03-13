//remove intro after animation
const letters = document.querySelectorAll(".intro-text span");
const introScreen = document.querySelector(".intro-screen");

letters.forEach((letter,index)=>{

letter.style.animationDelay = `${index * 0.08}s`;

});


const totalDelay = letters.length * 80 + 800;

setTimeout(()=>{
introScreen.style.transform = "translateY(100%)";
}, totalDelay);

// black cursor
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', e => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});


//draggy social media icons
//const cursor = document.querySelector('.custom-cursor');
let mouseX= 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
const speed = 0.1;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    requestAnimationFrame(animate);
}

animate();


//hamburger menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const overlay = document.querySelector(".overlay");

menuBtn.addEventListener("click", () => {

menuBtn.classList.toggle("active");
navLinks.classList.toggle("active");
overlay.classList.toggle("active");

document.body.classList.toggle("no-scroll");

});


overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", closeMenu);
});


function closeMenu(){

menuBtn.classList.remove("active");
navLinks.classList.remove("active");
overlay.classList.remove("active");

document.body.classList.remove("no-scroll");

}


//h1 moves when hovered
const h1s = document.querySelectorAll('h1');

h1s.forEach(h1 => {
    h1.addEventListener('mouseenter', () => {
        document.addEventListener('mousemove', moveH1);
    });
    h1.addEventListener('mouseleave', () => {
        h1.style.transform = 'translate(0,0) rotate(0deg)';
        document.removeEventListener('mousemove', moveH1);
    });
});

function moveH1(e) {
    h1s.forEach(h1 => {
        const rect = h1.getBoundingClientRect();
        const offsetX = (e.clientX - (rect.left + rect.width / 2)) / 20;
        const offsetY = (e.clientY - (rect.top + rect.height / 2)) / 20;

        h1.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
}


//scroll reveal
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("active");
}
});
},{
threshold:0.1
});

revealElements.forEach(el=>{
observer.observe(el);
});


window.addEventListener("load", () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight){
      el.classList.add("active");
    }
  });
});