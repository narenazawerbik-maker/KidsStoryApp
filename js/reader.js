let page = 0;
let story = null;

// اللغة الافتراضية
let language = "ru";

async function loadBook() {

    const response = await fetch("story.json");
    story = await response.json();

    showPage();

}

function showPage() {

    document.getElementById("pageImage").src =
        story.pages[page].image;

}

// تغيير اللغة
document.getElementById("language").addEventListener("change", function () {

    language = this.value;

});

// التالي
document.getElementById("next").addEventListener("click", function () {

    if (page < story.pages.length - 1) {

        page++;

        showPage();

    }

});

// السابق
document.getElementById("prev").addEventListener("click", function () {

    if (page > 0) {

        page--;

        showPage();

    }

});

// الاستماع
document.getElementById("listen").addEventListener("click", function () {

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        story.pages[page].text[language]
    );

    // اختيار صوت اللغة
    switch (language) {

        case "ru":
            speech.lang = "ru-RU";
            break;

        case "tr":
            speech.lang = "tr-TR";
            break;

        case "en":
            speech.lang = "en-US";
            break;

        case "ar":
            speech.lang = "ar-SA";
            break;

    }

    speech.rate = 0.9;
    speech.pitch = 1;

    speechSynthesis.speak(speech);

});

loadBook();