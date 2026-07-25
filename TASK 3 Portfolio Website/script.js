// =============================
// SELECT ELEMENTS
// =============================

const menuAnchors = document.querySelectorAll(".navigationLinks a");
const contentBlocks = document.querySelectorAll("section");

// =============================
// ACTIVE NAVIGATION
// =============================

window.addEventListener("scroll", () => {

    let currentArea = "";

    contentBlocks.forEach((part) => {

        const blockTop = part.offsetTop - 120;
        const blockHeight = part.offsetHeight;

        if (window.scrollY >= blockTop &&
            window.scrollY < blockTop + blockHeight) {

            currentArea = part.getAttribute("id");
        }

    });

    menuAnchors.forEach((item) => {

        item.classList.remove("activeLink");

        if (item.getAttribute("href") === "#" + currentArea) {

            item.classList.add("activeLink");

        }

    });

});

// =============================
// SMOOTH SCROLL
// =============================

menuAnchors.forEach((item) => {

    item.addEventListener("click", function(event){

        event.preventDefault();

        const targetSection =
        document.querySelector(this.getAttribute("href"));

        targetSection.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// =============================
// SCROLL TO TOP BUTTON
// =============================

const riseButton = document.createElement("button");

riseButton.innerHTML = "↑";

riseButton.id = "goTop";

document.body.appendChild(riseButton);

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        riseButton.style.display = "block";

    }

    else{

        riseButton.style.display = "none";

    }

});

riseButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// =============================
// FADE-IN ANIMATION
// =============================

const observerTool = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("showElement");

        }

    });

},{

    threshold:0.2

});

contentBlocks.forEach((block)=>{

    block.classList.add("hiddenElement");

    observerTool.observe(block);

});
