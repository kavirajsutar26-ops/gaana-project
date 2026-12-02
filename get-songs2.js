export let songs = await getSongs();

export let currentIndex = 0; //original songs array mein song ka index.
export let currentPlaylist = [];
export let currentSong = new Audio();



export async function getSongs() {

    let response = await fetch("./songs.json");

    if (!response.ok) {
        throw new Error("Songs JSON file load nahi hui");
    }

    let songs = await response.json();

    return songs;
}


// Songs show karne ka function
export function showSongs(songIndexes) {

    const albumContent = document.getElementById("albumContent");

    albumContent.innerHTML = "";

    currentPlaylist = songIndexes;

    songIndexes.forEach(function(index, listIndex) {

        let song = songs[index];

        const songElement = document.createElement("div");

        songElement.classList.add("songItem");

        songElement.innerHTML = `
            <span>${listIndex + 1}.</span>
            <p>${song.name}</p>
        `;

        albumContent.appendChild(songElement);

        songElement.addEventListener("click", function() {
            playSong(index);
        });

    });
}


// PLAY SONG
export function playSong(index) {
    
    currentIndex = index;

    console.log(songs[index].url);

    currentSong.src = songs[index].url;
    currentSong.play()
    .then(function() {
        alert("Song successfully playing!");
    })
    .catch(function(error) {
        alert("Error: " + error.message);
    });

    showSongInfo();

    document.querySelector(".songTitle p").textContent = songs[index].name;

    document.querySelectorAll(".singerMoving span").forEach(function(span) {
        span.textContent = songs[index].singer;
    });

    document.querySelector(".songThumbnail img").src = songs[index].image;

    document.querySelector("#playPause img").src = "pause.svg";
}


// SHOW SONG INFO
export function showSongInfo() {
    document.querySelector(".songInfo").style.display = "flex";
}
