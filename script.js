// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {

    if(menu.style.display === "flex"){

        menu.style.display = "none";

    }else{

        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.position = "absolute";
        menu.style.top = "80px";
        menu.style.right = "20px";
        menu.style.width = "220px";
        menu.style.background = "#0b1b33";
        menu.style.padding = "20px";
        menu.style.borderRadius = "10px";
        menu.style.boxShadow = "0 10px 20px rgba(0,0,0,.4)";
    }

});

// Close Menu on Link Click

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        if(window.innerWidth <= 768){

            menu.style.display = "none";

        }

    });

});

// Sticky Header Effect

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background = "#07111f";
        header.style.transition = ".3s";

    }else{

        header.style.background = "#0b1b33";

    }

});

// Scroll Animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".box,.course,.feature,form").forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition=".8s";

    observer.observe(el);

});

// Contact Form

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank You! Your message has been sent successfully.");

    form.reset();

});

// Hero Button Animation

const btn = document.querySelector(".btn");

setInterval(()=>{

    btn.style.transform="scale(1.05)";

    setTimeout(()=>{

        btn.style.transform="scale(1)";

    },500);

},2000);

// Current Year in Footer

const footer = document.querySelector("footer p:last-child");

footer.innerHTML = "© " + new Date().getFullYear() + " ITIndex Academy | All Rights Reserved";