import { initSingers } from './singers.js';
import { renderConcert } from './concert.js';
import { initHeaderTone } from './header-tone.js';
import { initCardSnap } from './card-snap.js';
import { initFooterCue } from './footer-cue.js';

renderConcert();
initSingers();
initHeaderTone(); // after renderConcert, which may add or remove a card
initCardSnap();
initFooterCue();


// Autoplay onClick event to pause/play background video (click anywhere on landing)
var bgv = document.getElementById("IWLME");
var landing = document.getElementById("landing");
var crest = document.getElementById("crest");

window.addEventListener('load', () => {
  crest.classList.add('attention');
  document.getElementById("about-group-picture").classList.add('fadeslideU');
})
bgv.pause();
bgv.style.filter = "blur(5px) brightness(0.4)";
bgv.style.transition = "all 1s ease-in-out";

landing.addEventListener("click", function(e) {
    if (bgv.paused) {
      bgv.play();
      bgv.style.filter = "none";
    }
    else {
      bgv.pause();
      bgv.style.filter = "blur(5px) brightness(0.4)";
      bgv.style.transition = "all 0.6s ease-in-out";
    }
})

// play/pause icon under the crest
var playBtn = document.getElementById("landing-play");
function syncPlayButton() {
  var playing = !bgv.paused;
  playBtn.classList.toggle("is-playing", playing);
  playBtn.setAttribute("aria-label", playing ? "Pause background video" : "Play background video");
}
bgv.addEventListener("play", syncPlayButton);
bgv.addEventListener("pause", syncPlayButton);
syncPlayButton();


// NavBar mobile interaction (injected instead)

let navbar = document.getElementById("navbar-mobile");
let popout = document.getElementById("navbar-mobile-pop-up");
let overlay = document.getElementById("overlay");
navbar.addEventListener("click", function(e) {
  navbar.classList.toggle("change");
  popout.classList.toggle("change");
  overlay.classList.toggle("change");
})

const gallery = document.getElementById("cloud-gallery");

function populateGallery() {
  const CLOUD_NAME = "dzvswz1rz";
  const THUMB = "c_fill,w_480,h_480,f_auto,q_auto";
  const FULL = "c_limit,w_2560,f_auto,q_auto";

  if (gallery.children.length > 0) return;

  const galleryURLs = Array.from({length: 47}, (_, i) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${FULL}/tlp/gallery/${String(i+1).padStart(2,'0')}.jpg`
  );
  const thumbURLs = Array.from({length: 47}, (_, i) =>
    `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${THUMB}/tlp/gallery/${String(i+1).padStart(2,'0')}.jpg`
  );

  const thumbs = thumbURLs.slice().reverse();

  galleryURLs.slice().reverse().forEach((url, idx) => {
    const lblink = document.createElement("a");
    lblink.className = "gallery-img-container";
    lblink.setAttribute("href", url);
    lblink.setAttribute("data-fslightbox", "gallery");
    
    const img = new Image();
    img.src = thumbs[idx];
    img.alt = `Gallery image ${idx+1}`;
    img.className = "gallery-img";
    img.loading = "lazy";
    img.decoding = "async";

    img.onerror = () => console.warn(`Image not found: ${url}`);

    lblink.appendChild(img);
    gallery.appendChild(lblink);
  })

  refreshFsLightbox();
}

window.addEventListener("DOMContentLoaded", populateGallery);
window.addEventListener("pageshow", (e) => {
  if(e.persisted) {
    populateGallery();
  }
});
