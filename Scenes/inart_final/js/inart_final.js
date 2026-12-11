function loadArt(id) {
    if ( id == 0 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/WasuDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/WasuBG.png"
        document.getElementById("ViewText").innerHTML = ""
    } else if ( id == 1 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/FlowerDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/WasuBG.png"
        document.getElementById("ViewText").innerHTML = ""
    }
}

function backToGallery() {
    document.getElementById("ViewArt").style.display = "none";
}