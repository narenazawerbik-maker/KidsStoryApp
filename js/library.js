async function loadLibrary(){

const response=await fetch("library.json");

const data=await response.json();

const library=document.getElementById("library");

data.stories.forEach(story=>{

library.innerHTML+=`

<div class="card" onclick="openStory('${story.id}')">

<img src="${story.cover}">

<h2>${story.title}</h2>

</div>

`;

});

}

function openStory(id){

localStorage.setItem("currentStory",id);

location.href="reader.html";

}

loadLibrary();