const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const greeting = document.getElementById("greeting");
const nextBtn = document.getElementById("nextBtn");

const firstScene = document.getElementById("firstScene");
const birthdayScene = document.getElementById("birthdayScene");

const videoNextBtn = document.getElementById("videoNextBtn");
const videoScene = document.getElementById("videoScene");
const birthdayVideo = document.getElementById("birthdayVideo");
const wishBtn = document.getElementById("wishBtn");

const wishScene = document.getElementById("wishScene");
const memoriesBtn = document.getElementById("memoriesBtn");
const memoriesScene = document.getElementById("memoriesScene");

const memoryPhoto = document.getElementById("memoryPhoto");
const memoryCaption = document.getElementById("memoryCaption");
const memoryNextBtn = document.getElementById("memoryNextBtn");

const finalScene = document.getElementById("finalScene");
const finalBtn = document.getElementById("finalBtn");
const finalLetter = document.getElementById("finalLetter");
const finalEnding = document.getElementById("finalEnding");
const finalFlowers = document.getElementById("finalFlowers");

const musicBtn = document.getElementById("musicBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

const introVideoScene = document.getElementById("introVideoScene");
const introVideo = document.getElementById("introVideo");
const introStartBtn = document.getElementById("introStartBtn");

// Kitob sahifasi
const bookScene = document.getElementById("bookScene");
const bookProgress = document.getElementById("bookProgress");
const bookChapterTitle = document.getElementById("bookChapterTitle");
const bookImage = document.getElementById("bookImage");
const bookText = document.getElementById("bookText");
const bookFlipPage = document.getElementById("bookFlipPage");
const nextChapterBtn = document.getElementById("nextChapterBtn");
const closeBookBtn = document.getElementById("closeBookBtn");

// Kitobning 5 ta bobi
let chapterIndex = 0;

let chapters = [
    {
        title: "01-bob — Sayohat uchun maslahat...",
        image: "images/one.png",
        text: "Sayohat qilishizni yoqtirishingizni bilish qiyin emas, bu yer Laplandiya juda ertaknoma joy, albatta borish nasib qilsin☺️..."
    },
    {
        title: "02-bob —  $10 million va $20 million orasida ekan narxi😶",
        image: "images/two.png",
        text: "Manuchi juda qimmat mashina ekanda😪, expensify f1, g'alati yerda yotib ketgandek bo'ladiku odam ichida, nimasini yoqtirasiz🤨 ."
    },
    {
        title: "03-bob — Tilaklar ichida eng yaxshisi",
        image: "images/three.jpg",
        text: "Sevimli insonlaringiz bilan borishlik nasib qilsin😊"
    },
    {
        title: "04-bob — Library of Congress ",
        image: "images/four.jpg",
        text: "Biroz sirli insonligingizni inobatga olsak siz haqizda uncha ham ko'p ma'lumotga ega emasman, shunday ekan o'zimga yoqqani ham qolib ketmasin🤣"
    },
    {
        title: "05-bob — Break time",
        image: "images/five.jpg",
        text: "Bugun sizning kuningiz shunday ekan sevimli cartoon bilan yanada yaxshiroq😉. Tug'ilgan kuningiz muborak bo'lsin! ✨"
    }
];

// Kitob bobini ekranga chiqarish
function showChapter() {
    bookProgress.innerText = "0" + (chapterIndex + 1) + " / 05";
    bookChapterTitle.innerText = chapters[chapterIndex].title;
    bookImage.src = chapters[chapterIndex].image;
    bookText.innerText = chapters[chapterIndex].text;
}

// Kitobni varaqlash animatsiyasi
let isFlipping = false;

nextChapterBtn.addEventListener("click", function() {
    if (isFlipping) return;
    if (chapterIndex >= chapters.length - 1) return;

    isFlipping = true;

    bookFlipPage.classList.remove("flipping");
    void bookFlipPage.offsetWidth;
    bookFlipPage.classList.add("flipping");

    setTimeout(function() {
        chapterIndex++;
        showChapter();

        bookFlipPage.classList.remove("flipping");
        isFlipping = false;

        if (chapterIndex === chapters.length - 1) {
            nextChapterBtn.classList.add("hidden");
            closeBookBtn.classList.remove("hidden");
        }
    }, 750);
});

// 1. Konvertni ochish
openBtn.addEventListener("click", function() {
    envelope.classList.add("open");
    openBtn.style.display = "none";

    setTimeout(function() {
        greeting.classList.remove("hidden");
    }, 1000);
});

// 0. Video tugagach konvert sahifasiga o'tish
introVideo.addEventListener("ended", function() {
    introVideoScene.classList.add("hidden");
    firstScene.classList.remove("hidden");
});

// Boshlash tugmasi bosilganda video ovoz bilan boshlanadi
introStartBtn.addEventListener("click", function() {
    introStartBtn.style.display = "none";

    introVideo.play().catch(function() {
        introStartBtn.style.display = "inline-block";
    });
});

// 2. Tug'ilgan kun sahifasiga o'tish
nextBtn.addEventListener("click", function() {
    transitionScene(firstScene, birthdayScene);
    createConfetti();
});

// 3. Konfetti yaratish (professional va minimalistik belgilar)
function createConfetti() {
    let symbols = ["✨", "✦", "🎉", "✧", "🎊"];

    for (let i = 0; i < 35; i++) {
        let item = document.createElement("div");
        item.className = "confetti";

        item.innerText = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        item.style.left = Math.random() * 100 + "vw";
        item.style.animationDuration = (3 + Math.random() * 3) + "s";
        item.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(item);

        setTimeout(function() {
            item.remove();
        }, 7000);
    }
}

// 4. Tug'ilgan kun sahifasidan videoga o'tish
videoNextBtn.addEventListener("click", function() {
    transitionScene(birthdayScene, videoScene);

    wishBtn.classList.add("hidden");
    birthdayVideo.currentTime = 0;
});

// 5. Video tugaganda tilak tugmasini chiqarish
birthdayVideo.addEventListener("ended", function() {
    wishBtn.classList.remove("hidden");
});

// 6. Video sahifasidan tilak sahifasiga o'tish
wishBtn.addEventListener("click", function() {
    transitionScene(videoScene, wishScene);
    birthdayVideo.pause();
});

// 7. Xotira rasmlari va matnlari
let memoryIndex = 0;

let memoryPhotos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg"
];

let memoryTexts = [
    "Ba'zi insonlar hayotimizga yangi mazmun va yo'nalish olib kiradi...",
    "Eng oddiy suhbatlar ham vaqt o'tib qadrli xotiraga aylanadi. (Ayniqsa kitoblar haqida bo'lsa😉)",
    "Aytgancha sizga oq rang va tabassum juda yarashadi😁",
    "Yorqin lahzalar xotirada uzoq saqlanib qoladi...( rasmlarga rozi bo'ling🙈) ✦",
    " Ishonamanki sizni oldinda bundan-da ulkan muvaffaqiyatlar kutmoqda... ✨"
];

// 8. Rasm va matnni chiqarish
function showMemory() {
    let card = document.getElementById("memoryCard");

    memoryPhoto.classList.add("photo-changing");
    memoryCaption.classList.add("caption-changing");
    card.classList.add("photo-moving");

    setTimeout(function() {
        memoryPhoto.innerHTML =
            '<img src="' + memoryPhotos[memoryIndex] +
            '" alt="Xotira rasmi">';

        memoryCaption.innerText = memoryTexts[memoryIndex];

        memoryPhoto.classList.remove("photo-changing");
        memoryCaption.classList.remove("caption-changing");
        card.classList.remove("photo-moving");

        let newImage = memoryPhoto.querySelector("img");
        newImage.classList.add("photo-enter");
    }, 350);
}

// 9. Tilak sahifasidan xotiralarga o'tish
memoriesBtn.addEventListener("click", function() {
    transitionScene(wishScene, memoriesScene);

    memoryIndex = 0;

    memoryNextBtn.classList.remove("hidden");
    finalBtn.classList.add("hidden");

    showMemory();

    birthdayMusic.play().then(function() {
        musicBtn.innerText = "♫ Musiqani o'chirish";
        musicBtn.classList.add("playing");
    }).catch(function() {
        musicBtn.innerText = "♫ Musiqani yoqish";
        musicBtn.classList.remove("playing");
    });
});

// 10. Keyingi xotiraga o'tish
memoryNextBtn.addEventListener("click", function() {
    if (memoryIndex < memoryPhotos.length - 1) {
        memoryIndex++;
        showMemory();
    }

    if (memoryIndex === memoryPhotos.length - 1) {
        memoryNextBtn.classList.add("hidden");
        finalBtn.classList.remove("hidden");
    }
});

// 11. Sichqoncha ortidan nafis yulduzchalar
let lastSparkleTime = 0;

document.addEventListener("mousemove", function(event) {
    if (Date.now() - lastSparkleTime < 140) return;

    lastSparkleTime = Date.now();

    let sparkle = document.createElement("span");
    sparkle.className = "mouse-heart";

    let symbols = ["✦", "·", "✧", "✨"];

    sparkle.innerText = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";
    sparkle.style.fontSize = (10 + Math.random() * 8) + "px";

    document.body.appendChild(sparkle);

    setTimeout(function() {
        sparkle.remove();
    }, 1000);
});

// 12. Musiqani yoqish va o'chirish
musicBtn.addEventListener("click", function() {
    if (birthdayMusic.paused) {
        birthdayMusic.play().then(function() {
            musicBtn.innerText = "♫ Musiqani o'chirish";
            musicBtn.classList.add("playing");
        }).catch(function() {
            musicBtn.innerText = "♫ Musiqani yoqish";
        });
    } else {
        birthdayMusic.pause();
        musicBtn.innerText = "♫ Musiqani yoqish";
        musicBtn.classList.remove("playing");
    }
});

// 13. Xotiralardan kitobga o'tish
finalBtn.addEventListener("click", function() {
    transitionScene(memoriesScene, bookScene);

    chapterIndex = 0;

    nextChapterBtn.classList.remove("hidden");
    closeBookBtn.classList.add("hidden");

    showChapter();
});

// 14. Kitob yopilgach yakuniy maktubga o'tish
// ===== 8-SAHIFA: INTERAKTIV BOSQICHLAR =====
const timelineScene = document.getElementById("timelineScene");
const stepNodes = document.querySelectorAll(".step-node");
const stepperFill = document.getElementById("stepperFill");
const stageCard = document.getElementById("stageCard");
const stageBadge = document.getElementById("stageBadge");
const stageIcon = document.getElementById("stageIcon");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");
const stageQuote = document.getElementById("stageQuote");
const nextStageBtn = document.getElementById("nextStageBtn");
const toLockBtn = document.getElementById("toLockBtn");

const stagesData = [
    {
        badge: "I BOSQICH • BOSHLANISH",
        icon: "🧭",
        title: "Ilmning fazli",
        desc: "   Meni yaqinlarimga ma'lumki men til o'rganishda juda no'noq edim. Shunaqa dangasa qizga o'rgata oldingiz Alloh rozi bo'lsin😊",
        quote: "«To'g'ri ko'rsatilgan birgina yo'nalish — kelajakdagi katta natijalarning boshlanishidir, Inshaaloh.»"
    },
    {
        badge: "II BOSQICH • YUKSALISH",
        icon: "💡",
        title: "O'zimga bo'lgan ishonch",
        desc: "Sizlardan nafaqat ilm balki hayot davomida as qotadigan ko'p narsalarni o'rgandim..",
        quote: "«Haqiqiy ustoz shogirdiga tayyor javobni emas, o'z kuchiga ishonchni beradi.»"
    },
    {
        badge: "III BOSQICH • E'TIROF",
        icon: "🏛️",
        title: "Ustozlikdanda ko'proq...",
        desc: " Menga har doim ham do'stona maslahat beradigan yaqinlarim safi kengayganidan mamnunman☺️.",
        quote: "«Ba'zi insonlarning hurmati vaqt va masofa o'tgani sari yanada ortib boraveradi...»"
    },
    {
        badge: "IV BOSQICH • YANGI MARRA",
        icon: "✨",
        title: "Bugungi kun — Shukrona kuni",
        desc: "Sizning yangi yoshingiz va oldinda kutayotgan ulkan muvaffaqiyatlaringizning boshlanishi bu albatta.",
        quote: "«Oldinda sizni eng yorqin zafarlar va muvaffaqiyatlar shohsupasi kutmoqda....»"
    }
];

let currentStage = 0;

function updateStage(index) {
    currentStage = index;

    // Progress chizig'ini to'ldirish (0%, 33%, 66%, 100%)
    stepperFill.style.width = (index / (stagesData.length - 1)) * 100 + "%";

    // Nuqtalarni yangilash
    stepNodes.forEach((node, i) => {
        node.classList.remove("active", "completed");
        if (i < index) {
            node.classList.add("completed");
        } else if (i === index) {
            node.classList.add("active");
        }
    });

    // Kartani yumshoq animatsiya bilan almashtirish
    stageCard.classList.add("stage-changing");

    setTimeout(function() {
        stageBadge.innerText = stagesData[index].badge;
        stageIcon.innerText = stagesData[index].icon;
        stageTitle.innerText = stagesData[index].title;
        stageDesc.innerText = stagesData[index].desc;
        stageQuote.innerText = stagesData[index].quote;

        stageCard.classList.remove("stage-changing");
    }, 250);

    // Oxirgi bosqichga yetganda tugmani almashtirish
    if (index === stagesData.length - 1) {
        nextStageBtn.classList.add("hidden");
        toLockBtn.classList.remove("hidden");
    } else {
        nextStageBtn.classList.remove("hidden");
        toLockBtn.classList.add("hidden");
    }
}

stepNodes.forEach(function(node) {
    node.addEventListener("click", function() {
        let step = Number(node.getAttribute("data-step"));
        updateStage(step);
    });
});

nextStageBtn.addEventListener("click", function() {
    if (currentStage < stagesData.length - 1) {
        updateStage(currentStage + 1);
    }
});

// 14. Kitob yopilgach Bosqichlar sahifasiga o'tish
closeBookBtn.addEventListener("click", function() {
    transitionScene(bookScene, timelineScene);
    updateStage(0);
});
// 14. Kitob yopilgach Vaqt jadvaliga o'tish
closeBookBtn.addEventListener("click", function() {
    transitionScene(bookScene, timelineScene);
});

// ===== 9-SAHIFA: SIRLI KOD (QULF) =====
const lockScene = document.getElementById("lockScene");
const lockIcon = document.getElementById("lockIcon");
const passcodeInput = document.getElementById("passcodeInput");
const lockError = document.getElementById("lockError");
const unlockBtn = document.getElementById("unlockBtn");

// MUHIM: Shu yerga ustozingizning tug'ilgan kuni/yili yoki ramziy 4 xonali kodni yozing!
const SECRET_CODE = "1710";

toLockBtn.addEventListener("click", function() {
    transitionScene(timelineScene, lockScene);
    passcodeInput.value = "";
    lockError.classList.add("hidden");
});

function checkPasscode() {
    if (passcodeInput.value.trim() === SECRET_CODE) {
        lockError.classList.add("hidden");
        lockIcon.innerText = "🔓";
        lockIcon.classList.add("unlocked");

        setTimeout(function() {
            transitionScene(lockScene, finalScene);

            setTimeout(function() {
                finalLetter.classList.remove("hidden");
                createFinalSparkles();
            }, 700);

            setTimeout(function() {
                finalEnding.classList.remove("hidden");
            }, 3000);

            setTimeout(function() {
                finalFlowers.classList.remove("hidden");
            }, 4000);
        }, 700);
    } else {
        lockError.classList.remove("hidden");
        passcodeInput.classList.add("shake-error");
        setTimeout(function() {
            passcodeInput.classList.remove("shake-error");
        }, 450);
    }
}

unlockBtn.addEventListener("click", checkPasscode);

passcodeInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkPasscode();
    }
});

// 15. Yakuniy sahifadagi uchuvchi yulduzchalar
function createFinalSparkles() {
    let symbols = ["✦", "✨", "✧"];
    for (let i = 0; i < 25; i++) {
        let sparkle = document.createElement("span");
        sparkle.className = "final-flying-heart";

        sparkle.innerText = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.fontSize = (12 + Math.random() * 14) + "px";
        sparkle.style.animationDelay = (Math.random() * 2) + "s";

        document.body.appendChild(sparkle);

        setTimeout(function() {
            sparkle.remove();
        }, 6000);
    }
}

// Sahnalarni yumshoq almashtirish
function transitionScene(oldScene, newScene) {
    oldScene.classList.add("sceneFadeOut");

    setTimeout(function() {
        oldScene.classList.add("hidden");
        oldScene.classList.remove("sceneFadeOut");

        newScene.classList.remove("hidden");
    }, 500);
}