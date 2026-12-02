import { initSingers } from './singers.js';
import { renderConcert } from './concert.js';
import { initHeaderTone } from './header-tone.js';
import { initCardSnap } from './card-snap.js';

// Content cards built from src/data/
renderConcert();
initSingers();
initHeaderTone(); // after renderConcert, which may add or remove the concert card
initCardSnap();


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

// (The "In Concert" landing link stops its own click from toggling the video — see concert.js.)

// Play/pause icon under the crest follows the video's real state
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
  console.log(popout);
})

const gallery = document.getElementById("cloud-gallery");

function populateGallery() {
  const CLOUD_NAME = "dzvswz1rz";
  const ASSET_FOLDER = "tlp";
  // Cloudinary resizes and picks the best format (WebP/AVIF) on the fly:
  const THUMB = "c_fill,w_480,h_480,f_auto,q_auto"; // grid thumbnails (sharp on high-res screens)
  const FULL = "c_limit,w_2560,f_auto,q_auto";      // lightbox view: capped at 2560px instead of the original upload

  // already built (e.g. returning to the page with the back button) — don't add the photos twice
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

    img.onerror = () => console.warn(`Image not found: ${url}`);

    lblink.appendChild(img);
    gallery.appendChild(lblink);
  })

  refreshFsLightbox(); // register all the photos with the lightbox once, after they're added
}

window.addEventListener("DOMContentLoaded", populateGallery);
window.addEventListener("pageshow", (e) => {
  if(e.persisted) {
    populateGallery();
  }
});
