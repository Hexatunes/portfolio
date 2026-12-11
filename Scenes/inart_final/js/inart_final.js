function load() {
    document.getElementById("bgm").volume = 0.8
}


function loadArt(id) {
    if ( id == 0 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/WasuDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/WasuBG.png"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54);"
    } else if ( id == 1 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/FlowerDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/FlowerBG.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Flower.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 2 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/DokiDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/DokiBG.webp"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Doki.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 3 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/BiliDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/BiliBG.png"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Bili.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 4 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/HopeDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/HopeDisplay.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Hope.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    }else if ( id == 5 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/UnbeatableDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/UnbeatableBG.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Unbeatable.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 6 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/UndertaleDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/UndertaleBG.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Undertale.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 7 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/GenshinDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/GenshinBG.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Genshin.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 8 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/NurtureDisplay.webp"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/NurtureBG.jpg"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.9)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Nurture.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 9 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/RhythmDoctorDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/RhythmDoctorBG.png"
        document.getElementById("ViewText").innerHTML = ""

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.2)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/RhythmDoctor.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    }
}

function backToGallery() {
    document.getElementById("ViewArt").style.display = "none";
    document.getElementById("bgm").pause()
}