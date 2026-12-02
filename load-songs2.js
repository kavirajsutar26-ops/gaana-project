import {
    songs,
    currentIndex,
    currentPlaylist,
    currentSong,
    showSongs,
    playSong,
} from "./get-songs2.js";

const albumHTML = document.getElementById("albumContent").innerHTML;



// All SONGS button click
document.getElementById("allSongsBtn").addEventListener("click", function () {

    let allIndexes = songs.map(function (song, index) {
        return index;
    });

    showSongs(allIndexes);

});


// ALBUM button click
document.getElementById("albumsBtn").addEventListener("click", function () {

    document.getElementById("albumContent").innerHTML = albumHTML;

});


// CARD click
document.getElementById("albumContent").addEventListener("click", function (e) {

    let card = e.target.closest(".card");

    if (!card) return;

    let singer = card.dataset.singer;

    let singerIndexes = songs
        .map(function (song, index) {
            return song.singer.toLowerCase() === singer.toLowerCase()
                ? index
                : -1;
        })
        .filter(function (index) {
            return index !== -1;
        });

    showSongs(singerIndexes);
});


// PLAY PAUSE BUTTON click
document.getElementById("playPause").addEventListener("click", function () {
    alert("Play button clicked!");
    if (currentSong.paused) {

        if (currentSong.src) {
            currentSong.play();
        } else if (songs.length > 0) {
            playSong(currentIndex);
        }

        document.querySelector("#playPause img").src = "pause.svg";

    } else {

        currentSong.pause();

        document.querySelector("#playPause img").src = "play.svg";
    }

});


// NEXT SONG button click
document.getElementById("next").addEventListener("click", function () {

    if (currentPlaylist.length === 0) return;

    let position = currentPlaylist.indexOf(currentIndex); //current playlist mein song ki position.

    position++;

    if (position >= currentPlaylist.length) {
        position = 0;
    }

    playSong(currentPlaylist[position]);

});

// PREVIOUS SONG button click
document.getElementById("previous").addEventListener("click", function () {

    if (currentPlaylist.length === 0) return;

    let position = currentPlaylist.indexOf(currentIndex);

    position--;

    if (position < 0) {
        position = currentPlaylist.length - 1;
    }

    playSong(currentPlaylist[position]);

});


// SONG KHATAM HONE PER AUTOMATICALLY NEXT SONG
currentSong.addEventListener("ended", function () {

    if (currentPlaylist.length === 0) return;

    let position = currentPlaylist.indexOf(currentIndex);

    position++;

    if (position >= currentPlaylist.length) {
        position = 0;
    }

    playSong(currentPlaylist[position]);

});



const searchInput = document.getElementById("songSearch");
const searchResults = document.getElementById("searchResults");

// SEARCH INPUT
searchInput.addEventListener("input", function () {

    let searchText = this.value.trim().toLowerCase();

    searchResults.innerHTML = "";

    if (searchText === "") {
        searchResults.style.display = "none";
        return;
    }

    // MATCHING SINGERS
    let singers = [...new Set(
        songs
            .filter(function (song) {
                return song.singer.toLowerCase().includes(searchText);
            })
            .map(function (song) {
                return song.singer;
            })
    )];

    // MATCHING SONGS
    let matchingSongs = songs.filter(function (song) {
        return song.name.toLowerCase().includes(searchText);
    });

    // SHOW SINGERS
    singers.forEach(function (singer) {

        let result = document.createElement("div");

        result.classList.add("searchResult");

        result.innerHTML = `
            ${singer}
            <span class="searchType">Singer</span>
        `;

        searchResults.appendChild(result);

        result.addEventListener("click", function () {

            let singerIndexes = songs
                .map(function (song, index) {
                    return song.singer.toLowerCase() === singer.toLowerCase()
                        ? index
                        : -1;
                })
                .filter(function (index) {
                    return index !== -1;
                });

            showSongs(singerIndexes);

            searchResults.style.display = "none";
            searchInput.value = singer;

        });

    });

    // SHOW SONGS
    matchingSongs.forEach(function (song) {

        let result = document.createElement("div");

        result.classList.add("searchResult");

        result.innerHTML = `
            ${song.name}
            <span class="searchType">Song</span>
        `;

        searchResults.appendChild(result);

        result.addEventListener("click", function () {

            let index = songs.indexOf(song);

            playSong(index);

            searchResults.style.display = "none";
            searchInput.value = song.name;

        });

    });

    searchInput.addEventListener("keydown", function (e) {

        if (e.key === "Tab") {

            let firstResult = searchResults.firstElementChild;

            if (firstResult) {
                e.preventDefault();
                firstResult.click();
            }

        }

    });

    // SHOW OR HIDE RESULTS
    searchResults.style.display =
        searchResults.children.length > 0 ? "block" : "none";

});

