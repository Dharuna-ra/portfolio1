/*====================================================
                LENIS SMOOTH SCROLL
====================================================*/

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: false
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

/*====================================================
            ACTIVE NAVIGATION
====================================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 180;

        if (scrollY >= top) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

/*====================================================
                COUNTER
====================================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;
            const speed = target / 80;

            const update = () => {

                count += speed;

                if(count < target){
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(update);
                }else{
                    counter.innerText = target;
                }

            };

            update();
            counterObserver.unobserve(counter);

        }

    });

},{threshold:0.5});

counters.forEach(counter=>counterObserver.observe(counter));

/*====================================================
            PROGRESS BAR
====================================================*/

const progressBars = document.querySelectorAll(".progress-fill");

const progressObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.width =
                getComputedStyle(entry.target).width;

        }

    });

}, {
    threshold: .4
});

progressBars.forEach(bar => {

    bar.style.width = "0";

    progressObserver.observe(bar);

});

/*====================================================
                GSAP HERO
====================================================*/

gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content", {

    x: -120,

    opacity: 0,

    duration: 1.3,

    ease: "power3.out"

});

gsap.from(".hero-image", {

    x: 120,

    opacity: 0,

    duration: 1.3,

    delay: .2,

    ease: "power3.out"

});

gsap.from(".floating-card", {

    opacity: 0,

    y: 80,

    stagger: .3,

    duration: 1

});

/*====================================================
            SECTION REVEAL
====================================================*/

gsap.utils.toArray(".section").forEach(section => {

    gsap.from(section, {

        opacity: 0,

        y: 80,

        duration: 1,

        ease: "power2.out",

        scrollTrigger: {

            trigger: section,

            start: "top 80%"

        }

    });

});

/*====================================================
            PARALLAX EFFECT
====================================================*/

document.addEventListener("mousemove", e => {

    const x = (window.innerWidth / 2 - e.pageX) / 50;

    const y = (window.innerHeight / 2 - e.pageY) / 50;

    gsap.to(".blob1", {

        x,

        y,

        duration: 2

    });

    gsap.to(".blob2", {

        x: -x,

        y: -y,

        duration: 2

    });

});

/*====================================================
            HEADER EFFECT
====================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background =
            "rgba(255,255,255,.65)";

        header.style.boxShadow =
            "0 10px 40px rgba(0,0,0,.08)";

    } else {

        header.style.background =
            "rgba(255,255,255,.15)";

        header.style.boxShadow = "none";

    }

});


/*====================================================
            STOCK GRAPH ANIMATION
====================================================*/

const graph = document.querySelector("#graph-line");

if(graph){

let progress = 0;

setInterval(() => {

progress += 4;

graph.style.strokeDashoffset = 1600 - progress;

if(progress >= 1600){

progress = 0;

graph.style.strokeDashoffset = 1600;

}

},30);

}

/*====================================================
                MAGNETIC BUTTONS
====================================================*/

const buttons = document.querySelectorAll(".primary-btn,.secondary-btn");

buttons.forEach(button=>{

button.addEventListener("mousemove",(e)=>{

const rect = button.getBoundingClientRect();

const x = e.clientX - rect.left - rect.width/2;

const y = e.clientY - rect.top - rect.height/2;

button.style.transform=`translate(${x*0.15}px,${y*0.15}px)`;

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translate(0,0)";

});

});

/*====================================================
                CARD TILT
====================================================*/

const cards=document.querySelectorAll(".project-card,.skill-card,.stat-card,.contact-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y/rect.height)-0.5)*-10;

const rotateY=((x/rect.width)-0.5)*10;

card.style.transform=

`perspective(1000px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

});

});

/*====================================================
                FLOATING PARTICLES
====================================================*/

for(let i=0;i<18;i++){

const particle=document.createElement("span");

particle.className="particle";

particle.style.left=Math.random()*100+"vw";

particle.style.animationDuration=(10+Math.random()*12)+"s";

particle.style.animationDelay=Math.random()*6+"s";

document.body.appendChild(particle);

}

/*====================================================
                SCROLL PROGRESS BAR
====================================================*/

const progress=document.createElement("div");

progress.className="scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const value=(window.scrollY/total)*100;

progress.style.width=value+"%";

});

/*====================================================
                MOBILE MENU
====================================================*/

const menu=document.querySelector(".menu-btn");

const nav=document.querySelector(".nav-links");

if(menu){

menu.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}

/*====================================================
            FLOATING PROFILE
====================================================*/

gsap.to(".profile-image",{

y:-18,

repeat:-1,

yoyo:true,

duration:3,

ease:"sine.inOut"

});

/*====================================================
            HERO GLOW
====================================================*/

gsap.to(".image-glow",{

scale:1.2,

opacity:.8,

repeat:-1,

yoyo:true,

duration:3

});

/*====================================================
            FADE NAVBAR LINKS
====================================================*/

gsap.from(".nav-links li",{

opacity:0,

y:-30,

stagger:.12,

duration:1,

delay:.4

});

/*====================================================
            SOCIAL ICONS
====================================================*/

document.querySelectorAll(".social-links a").forEach(icon=>{

icon.addEventListener("mouseenter",()=>{

gsap.to(icon,{

rotation:360,

duration:.6

});

});

});

/*====================================================
            SECTION TITLE ANIMATION
====================================================*/

gsap.utils.toArray(".section-title").forEach(title=>{

gsap.from(title,{

scrollTrigger:{

trigger:title,

start:"top 85%"

},

y:40,

opacity:0,

duration:1

});

});

/*====================================================
            PAGE LOADER
====================================================*/

window.addEventListener("load",()=>{

const loader=document.createElement("div");

loader.style.position="fixed";

loader.style.inset="0";

loader.style.background="#F8EDEE";

loader.style.zIndex="999999";

loader.style.transition=".8s";

document.body.appendChild(loader);

setTimeout(()=>{

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},900);

},600);

});

/*====================================================
            CONSOLE MESSAGE
====================================================*/

console.log(

"%cDesigned for Dharuna RA",

"color:#6D213C;font-size:20px;font-weight:bold;"

);

console.log(

"%cBuilt with HTML • CSS • JavaScript",

"color:#C8A96A;font-size:15px;"

);
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
