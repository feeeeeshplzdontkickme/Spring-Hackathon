// ==========================================================
// Spring Hackathon: nav.js
// Follow the slides. Write your code under each task comment.
// ==========================================================

// N4: Open and close the menu when the Menu button is clicked
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');


toggle.addEventListener('click', ()=> {
    const act = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', act);
});


// S2 (stretch): Close the menu after a link is clicked
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () =>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
});
});
