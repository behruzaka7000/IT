const songs = [
    {
        title: "OXIRI",
        artist: "Asl Wayne",
        src: "music/Asl_Wayne-Oxiri.mp3",
        cover: "images/aslwayne.jpg"
    },
    {
        title: "ganimat",
        artist: "Asl Wayne",
        src: "music/asl-wayne-ganimat_(uzhits.net).mp3",
        cover: "images/aslwayne.jpg"
    },
    {
        title: "au",
        artist: "Asl Wayne",
        src: "music/asl-wayne-lilone-au_(uzhits.net) (1).mp3",
        cover: "images/aslwayne.jpg"
    },
    {
        title: "tushunmidi",
        artist: "Asl Wayne",
        src: "music/asl-wayne-tushunmidi_(uzhits.net).mp3",
        cover: "images/aslwayne.jpg"
    },
];

let currentSong = 0;
let isPlaying = false;

const audio = new Audio();

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const current = document.getElementById("current");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");


function loadSong(index){

    audio.src = songs[index].src;

    cover.src = songs[index].cover;

    title.innerText = songs[index].title;

    artist.innerText = songs[index].artist;

    updatePlaylist();

}

loadSong(currentSong);


function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    cover.classList.add("playing");

}

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    cover.classList.remove("playing");

}

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }else{

        playSong();

    }

});


nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong>=songs.length){

        currentSong=0;

    }

    loadSong(currentSong);

    playSong();

});

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong<0){

        currentSong=songs.length-1;

    }

    loadSong(currentSong);

    playSong();

});


audio.addEventListener("timeupdate",()=>{

    progress.max = audio.duration;

    progress.value = audio.currentTime;

    current.innerText =
    formatTime(audio.currentTime);

    duration.innerText =
    formatTime(audio.duration);

});

progress.addEventListener("input",()=>{

    audio.currentTime = progress.value;

});


volume.addEventListener("input",()=>{

    audio.volume = volume.value;

});


audio.addEventListener("ended",()=>{

    nextBtn.click();

});


function formatTime(time){

    if(isNaN(time)) return "0:00";

    const minute =
    Math.floor(time/60);

    const second =
    Math.floor(time%60);

    return `${minute}:${second<10?"0":""}${second}`;

}


function updatePlaylist(){

    playlist.innerHTML="";

    songs.forEach((song,index)=>{

        const li =
        document.createElement("li");

        if(index===currentSong){

            li.classList.add("active");

        }

        li.innerHTML=`

            <span class="song-name">
                ${song.title}
            </span>

            <span class="song-duration">
                ▶
            </span>

        `;

        li.addEventListener("click",()=>{

            currentSong=index;

            loadSong(index);

            playSong();

        });

        playlist.appendChild(li);

    });

}