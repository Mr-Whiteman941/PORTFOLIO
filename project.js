const links=document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(item=>item.classList.remove("active"));

this.classList.add("active");

});

});

console.log("Portfolio Loaded Successfully");

