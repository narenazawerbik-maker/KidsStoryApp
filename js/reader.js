let page = 0;
let story = null;
let language = "ru";

async function loadBook() {

    try {

        const response = await fetch("story.json");

        if (!response.ok) {
            throw new Error("Cannot load story.json");
        }

        story = await response.json();

        showPage();

    } catch (error) {

        console.error("Error loading story:", error);

    }

}

function showPage() {

    const img = document.getElementById("pageImage");
    const txt = document.getElementById("pageText");

    img.src = story.pages[page].image;

    txt.innerText = story.pages[page].text[language];

}

document.getElementById("next").addEventListener("click", function () {

    if (page < story.pages.length - 1) {

        page++;

        showPage();

    }

});

document.getElementById("prev").addEventListener("click", function () {

    if (page > 0) {

        page--;

        showPage();

    }

});

document.getElementById("language").addEventListener("change", function () {

    language = this.value;

    showPage();

});

document.getElementById("listen").addEventListener("click", function () {

    if (!story) return;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        story.pages[page].text[language]
    );

    switch (language) {

        case "ar":
            speech.lang = "ar-SA";
            break;

        case "ru":
            speech.lang = "ru-RU";
            break;

        case "tr":
            speech.lang = "tr-TR";
            break;

        default:
            speech.lang = "en-US";

    }

    speech.rate = 0.9;
    speech.pitch = 1;

    speechSynthesis.speak(speech);

});

loadBook();