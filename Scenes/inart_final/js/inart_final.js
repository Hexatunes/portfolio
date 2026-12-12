function load() {
    document.getElementById("bgm").volume = 0.8
}


function loadArt(id) {
    if ( id == 0 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/WasuDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/WasuBG.png"
        document.getElementById("ViewText").innerHTML = "Believe it or not, these are real, physical, paper hand puppets! This puppet of Vesna from Genshin Impact is one of my favorites.<br><br>WASU ART's puppets are so adorable but lifelike and creative at the same time. They have poseable joints, facial expressions, and accessories- all while the pins and mechanisms are cleanly hidden away. <br><br>His art style and creativity is actually a big inspiration for my game Atastria's art style! After seeing how many people in his comment sections were saying they'd love a game with this style, I wanted my game to have something similar but still distinctly different. You can check out his puppets moving in action at https://www.youtube.com/@Cermrnl"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Wasu.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()

        document.getElementById("ViewText").style.color = "Black"

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 1)"
    } else if ( id == 1 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/MikuDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/MikuBG.png"
        document.getElementById("ViewText").innerHTML = "What do you do when you need art for your game but can't draw?<br><br>I got recommended KeyFrameChef's amazing low poly retro 3D models- the one on the left is his Miku x Pokemon model which was the one I discovered him from. I grew up in the Nintendo 3DS era, so seeing him make models from that period with such accuracy blew my mind.<br><br>It made me want to get into 3D modeling myself, and when I finally got the courage to learn Blender, I had such a fun time making my own models for my games.<br><br>KeyFrameChef himself is a wonderful person too. I got to speak with him personally and he even went out of his way to give me pointers and tips. He's such an inspiring figure and extremely kind to beginners! His work is on https://www.youtube.com/@KeyframeChef"

        document.getElementById("ViewText").style.color = "White"
        document.getElementById("TextBG").style.backgroundColor = "rgba(0, 0, 0, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Miku.ogg"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 2 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/DokiDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/DokiBG.webp"
        document.getElementById("ViewText").innerHTML = "Do not let the cute dating sim exterior fool you into a false sense of security.<br><br>Doki Doki Literature Club by Dan Salvato mortified me on my first playthrough. It features extremely heavy yet important to discuss themes (and imagery) on mental health. Throughout the game, you encounter many poems (hence the literature in the name) that give you a glimpse into the lives of each character- depression, abuse, self harm, and existentialism. The one I've specifically chosen is Bottles, written in universe by the character Sayori. It's the player's first hint that she's suffering with depression underneath her cheerful personality.<br><br>DDLC's meta elements were groundbreaking at the time, but its these poems that showed me how stories can make people face these difficult conversations. It's hard to understand what someone is going through if you've never felt it yourself, but poems like these are a good starting point to want to educate yourself.<br><br>\"Happy thoughts.\""

        document.getElementById("ViewText").style.color = "White"

        document.getElementById("TextBG").style.backgroundColor = "rgba(0, 0, 0, 0.54)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Doki.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 3 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/HopeDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/HopeDisplay.jpg"
        document.getElementById("ViewText").innerHTML = "I studied for 200 hours, did 1,300 practice book pages, and 48 full practice exams for the SAT. For two years, there was a crushing, immense pressure from myself to get a perfect 1,600. I was absolutely determined.<br><br>...and it happened. I was so ready to give up after 3 previous attempts that all fell short. I have to thank my dad for giving me the push to take it just one last time. I remember nearly fainting when my guidance counselors and teachers handed me the paper with a huge congratulations. It said 1,600, and I'll never forget how proud of myself I am and how proud they are of me!<br><br>But it came at a cost. All of the persistent, suffocating stress and anxiety- the studying- it absolutely wrecked my body and mental health. I remember the absolute dread I felt throughout it all.<br><br>This album, Hope is the Thing with Feathers by Sweet Dove, is what got me through that time. It sounds corny, but going on walks, watching sunsets, and listening to this album really helped me when I felt like I was at my breaking point.<br><br>https://open.spotify.com/album/6Yv1yvepxwzXexhcz8KIeu?si=34537ea42a0443b7"

        document.getElementById("TextBG").style.backgroundColor = "rgba(255, 255, 255, 0.9)"
        document.getElementById("ViewText").style.color = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Hope.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    }else if ( id == 4 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/BiliDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/BiliBG.png"
        document.getElementById("ViewText").innerHTML = "The meaning of an art piece comes from each viewer.<br><br>For many, BiliBili's 2026 New Year's Gala is simply a fun animated movie to celebrate the renewal of the Chinese Lunar New Year. But when I watched it, I was really moved by the atmosphere. <br><br>The ending song in particular is a huge inspiration for my game Jade Stationery. We come right off an emotional resolution with a sequence that contrasts the warmth of being with loved ones and the frigid cold of New Year's winter. <br><br>Jade Stationery is a really personal and important project of mine. It's my tribute and love letter to my grandparents- one of whom has sadly passed. When I needed to envision the direction and atmosphere for it, I knew I want my players to feel the same thing I did when I first watched this movie. <br><br>I even translated the movie from Chinese to English! It took me 12 hours to edit all the subtitles. https://www.youtube.com/watch?v=l7jrxmbaZBw"

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.8)"

        document.getElementById("ViewText").style.color = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Bili.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 5 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/UnbeatableDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/UnbeatableBG.jpg"
        document.getElementById("ViewText").innerHTML = "Whenever I want to prove just how important love and passion is to making art, why AI can't replicate that, I always point to UNBEATABLE by D-CELL Games. <br><br>This indie project is absolutely overflowing with care and soul. The music, the art, the animation, the story. It's so... HUMAN. <br><br>Every single last detail and note proves just how much you need to love art and the craft to really make a good game. The story, though frustrating at times, is incredible heartfelt and sincere. You need a story and message that your heart is screaming to let the world hear. <br><br>I will be forward that I wish the game had a more nuanced and less polar take on police force, but looking at art critically is one of the beauties of it. In UNBEATABLE's story, music is illegal and you do crimes.<br><br>https://www.unbeatablegame.com/"

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.8)"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Unbeatable.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()

        document.getElementById("ViewText").style.color = "black"
    } else if ( id == 6 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/GenshinDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/GenshinBG.jpg"
        document.getElementById("ViewText").innerHTML = "The world of Teyvat was like a second home to me throughout highschool. With such a massive budget, so many skilled artists, musicians, and writers all came together to make a world brimming with culture and beauty I wish I could live in for even just a day. There are seven nations, each based off real world cultures and countries. Each with extremely charming and rich characters. Each with extensive story, atmosphere, and detail. <br><br>This game was such a huge part of my life and gave me a world to escape to when things got overwhelming.<br><br>It's a shame that the game is tied to so much controversy and corporate greed from its parent company Hoyoverse. But no matter what, it doesn't undermine how much love was poured into it by the artists that worked on the game."

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.9)"
        document.getElementById("ViewText").style.color = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Genshin.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 7 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/UndertaleDisplay.jpg"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/UndertaleBG.jpg"
        document.getElementById("ViewText").innerHTML = "First game to make me ugly cry.<br><br>You ever wish so desperately to experience something for the first time again? The things I would do to relive the magic of UNDERTALE once more.<br><br>UNDERTALE is a game about mercy. It's an RPG where you don't have to kill anyone, and you can't if you want to experience its best ending. I truly believe that UNDERTALE is one of THE MOST influencial and important pieces to video game history and culture. That's not just because it sold over 15 million copies, it challenged what video games are. The mechanics, the message, the story, it was all so revolutionary and shattering to the indie scene. <br><br>All of this, by the way, made by one 21 year old. Thank you, Toby Fox.<br><br>\"Despite everything... It's still you.\""

        document.getElementById("TextBG").style.backgroundColor = "rgba(255, 255, 255, 0.8)"
        document.getElementById("ViewText").style.color = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Undertale.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 8 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/NurtureDisplay.webp"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/NurtureBG.jpg"
        document.getElementById("ViewText").innerHTML = "Most important album of my life- Porter Robinson's Nurture was released around the height of COVID-19 and altered the course of my life forever. <br><br>It sounds cheesy, but really. This ablum completely changed the way I look at life and showed me why you need to keep going no matter what. <br><br>It showed me why you need to still find, protect, and provide beauty in life even when everything feels like it's burning.<br><br>Sweet Time made me want to appreciate every moment, Mother made me realize I need to let go of grievances and love my parents while they're still here, Blossom hit incredibly close with its challenging of death.<br><br>Nurture has found its way into every single one of my projects for good reason, and it's the biggest reason why my games try to inspire hope while also grounding in reality."

        document.getElementById("TextBG").style.backgroundColor = "rgba(240, 248, 255, 0.9)"
        document.getElementById("ViewText").style.color = "black"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/Nurture.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    } else if ( id == 9 ) {
        document.getElementById("ViewArt").style.display = "block";

        document.getElementById("LeftDisplay").src = "Scenes/inart_final/images/RhythmDoctorDisplay.png"
        document.getElementById("ViewBG").src = "Scenes/inart_final/images/RhythmDoctorBG.png"
        document.getElementById("ViewText").innerHTML = "You ever ball your eyes out to a RHYTHM game?????<br><br>Rhythm Doctor by 7th Beat Games is about appreciating overworked healthcare workers, showing love to our doctors, and the importance of humanity in care. In Rhythm Doctor, you play as a remote intern treating patients with the power of music and a single button. You get to know a loveable cast of diverse characters, and see firsthand just how grueling yet crucial being a doctor can be.<br><br>It's one of the most innovative and groundbreaking rhythm games out there. The moment I saw the game window MOVE ON IT'S OWN was the moment I realized \"Oh my goodness this is incredible, I want to do this...\"<br>This is the game that solidified my passion for game development."

        document.getElementById("TextBG").style.backgroundColor = "rgba(0, 0, 0, 0.5)"
        document.getElementById("ViewText").style.color = "white"

        document.getElementById("bgm").src = "Scenes/inart_final/bgms/RhythmDoctor.mp3"
        document.getElementById("bgm").currentTime = 0
        document.getElementById("bgm").play()
    }
}

function backToGallery() {
    document.getElementById("ViewArt").style.display = "none";
    document.getElementById("bgm").pause()
}