const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top=window.scrollY;
const offset=section.offsetTop-300;

if(top>offset){

section.style.opacity="1";
section.style.transform="translateY(0)";

}

});

});

sections.forEach(section=>{

section.style.opacity="0";
section.style.transform="translateY(60px)";
section.style.transition="1s";

});

const sections = [
    "About",
    "Hobbies",
    "Contact"
];

for (let i = 0; i < sections.length; i++) {
    console.log("Loading " + sections[i] + " section...");
}