let language = "ru";

async function loadStory() {

    const response = await fetch("story.json");

    const story = await response.json();

    document.getElementById("title").innerText =
        story.title[language];

    document.getElementById("cover").src =
        story.cover;

}

loadStory();

document.getElementById("startButton").onclick = function () {

    window.location.href = "reader.html";

};if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("service-worker.js");

    });

}