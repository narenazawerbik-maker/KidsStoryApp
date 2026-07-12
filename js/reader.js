let page = 0;
let story = null;
let language = "ar";

async function loadBook() {

    try {

        const currentStory = localStorage.getItem("currentStory") || "shana";

        const response = await fetch(`stories/${currentStory}/story.json`);

        if (!response.ok) {
            throw new Error("Story not found");
        }

        story = await response.json();

        language = story.languages[0];

        document.getElementById("language").value = language;

        showPage();

    } catch (e) {

        console.error(e);

        document.getElementById("pageText").innerHTML =
            "❌ تعذر تحميل القصة";

    }

}

function showPage() {

    if (!story) return;

    const current = story.pages[page];

    document.getElementById("pageImage").src = current.image;

    document.getElementById("pageText").innerText =
        current.text[language] ||
        current.text["ar"] ||
        "";

}

document.getElementById("next").onclick = () => {

    if (page < story.pages.length - 1) {

        page++;

        showPage();

    }

};

document.getElementById("prev").onclick = () => {

    if (page > 0) {

        page--;

        showPage();

    }

};

document.getElementById("language").onchange = function () {

    language = this.value;

    showPage();

};

document.getElementById("listen").onclick = () => {

    if (!story) return;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        story.pages[page].text[language] ||
        story.pages[page].text["ar"]
    );

    switch (language) {

        case "ar":
            speech.lang = "ar-SA";
            break;

        case "en":
            speech.lang = "en-US";
            break;

        case "ru":
            speech.lang = "ru-RU";
            break;

        case "tr":
            speech.lang = "tr-TR";
            break;

    }

    speech.rate = 0.9;

    speech.pitch = 1;

    speechSynthesis.speak(speech);

};

loadBook();