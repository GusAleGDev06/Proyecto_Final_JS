function upDate(previewPic){

    let imageDiv=document.getElementById("image");

    imageDiv.style.backgroundImage=`url('${previewPic.src}')`;

    imageDiv.innerHTML=previewPic.alt;

}

function unDo(){

    let imageDiv=document.getElementById("image");

    imageDiv.style.backgroundImage="url('')";

    imageDiv.innerHTML="Hover over an image or navigate with TAB to preview it.";

}

function initializeGallery(){

    console.log("Gallery loaded.");

    let previews=document.querySelectorAll(".preview");

    for(let i=0;i<previews.length;i++){

        previews[i].setAttribute("tabindex","0");

    }

}