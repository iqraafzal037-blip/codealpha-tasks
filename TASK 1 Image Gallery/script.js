const photoCollection = document.querySelectorAll(".galleryImage");

const popupArea = document.getElementById("popupWindow");

const largeView = document.getElementById("displayPhoto");

const hidePopup = document.getElementById("closeBtn");

const previousPhoto = document.getElementById("backBtn");

const nextPhoto = document.getElementById("forwardBtn");

let activePicture = 0;


photoCollection.forEach((item,index)=>{

    item.addEventListener("click",()=>{

        activePicture=index;

        showCurrentPhoto();

    });

});

function showCurrentPhoto(){

    popupArea.style.display="flex";

    largeView.src=photoCollection[activePicture].src;

}

hidePopup.onclick=function(){

    popupArea.style.display="none";

}

nextPhoto.onclick=function(){

    activePicture++;

    if(activePicture>=photoCollection.length){

        activePicture=0;

    }

    showCurrentPhoto();

}

previousPhoto.onclick=function(){

    activePicture--;

    if(activePicture<0){

        activePicture=photoCollection.length-1;

    }

    showCurrentPhoto();

}