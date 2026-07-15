const games = [
{
title:"TACTICOOL",
desc:"Top tactical multiplayer shooter",
bg:"3.jpg"
},
{
title:"HUSTLE CASTLE",
desc:"Build your kingdom and army",
bg:"4.jpg"
},
{
title:"LEFT TO SURVIVE",
desc:"Zombie survival action game",
bg:"5.jpg"
}
];

const tabs = document.querySelectorAll(".tab");
const heroBg = document.getElementById("hero-bg");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");

let index=0;
let timer;

function update(i){
index=i;

tabs.forEach(t=>{
t.classList.remove("active");
t.querySelector(".fill").style.width="0%";
});

tabs[i].classList.add("active");

heroBg.style.backgroundImage=`url(${games[i].bg})`;
heroTitle.innerText=games[i].title;
heroDesc.innerText=games[i].desc;

restart();
}

function auto(){
timer=setInterval(()=>{
index=(index+1)%games.length;
update(index);
},5000);
}

function restart(){
clearInterval(timer);
auto();
}

tabs.forEach((t,i)=>{
t.addEventListener("click",()=>update(i));
});

update(0);
auto();


// this is third section of
const wrapper = document.querySelector('.cards-wrapper');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

nextBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: 350, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: -350, behavior: 'smooth' });
});


// This is the fourth section of javascript 
document.addEventListener("DOMContentLoaded", function() {
    const tabs = document.querySelectorAll('.game-tab');
    const mainImg = document.getElementById('main-display-img');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');

            // Change image with a simple fade effect
            const newSrc = this.getAttribute('data-image');
            
            mainImg.style.opacity = '0.7'; // Fade out
            setTimeout(() => {
                mainImg.src = newSrc;
                mainImg.style.opacity = '1'; // Fade in
            }, 200);
        });
    });
});

// Fifth section of java script 
const movingLogo = document.getElementById('movingLogo');

movingLogo.addEventListener('click', () => {
    // Agar class hai toh hatayega, nahi hai toh laga dega
    movingLogo.classList.toggle('move-left');
});
