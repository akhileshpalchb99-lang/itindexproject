function showMessage(){
alert("Welcome to TechNova IT Academy!");
}

document.querySelectorAll("nav a").forEach(link=>{
link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});
});