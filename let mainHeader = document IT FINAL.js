let mainHeader = document.getElementById("main-header");
let bioText = document.getElementById("bio-text");
let mainImage = document.getElementById("main-image");
const lists = document.getElementsByClassName("list");

function toggleHeader() {
    mainHeader.textContent = "I'm Learning JavaScript!";
}

function changeColor() {
    bioText.style.color = "black";
}

function swapImage() {
    mainImage.src =
        "https://www.bing.com/images/search?view=detailV2&ccid=rz6jiP8q&id=E83877B20C20ED6335B88411F62E8D3264F81A65&thid=OIP.rz6jiP8quiY-iCYqqXgjCAHaEK&mediaurl=https%3a%2f%2ffwmedia.fandomwire.com%2fwp-content%2fuploads%2f2024%2f01%2f17124508%2ftoothless-1024x576.jpg&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.af3ea388ff2aba263e88262aa9782308%3frik%3dZRr4ZDKNLvYRhA%26pid%3dImgRaw%26r%3d0&exph=576&expw=1024&q=toothless&FORM=IRPRST&ck=0A3C2C00873072B2D5259751C9F9948C&selectedIndex=24&itb=0";
}

function changeBorder() {
    for (let i = 0; i < lists.length; i++) {
        lists[i].style.border = "4px solid purple";
    }
}
