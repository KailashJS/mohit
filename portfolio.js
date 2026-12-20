/* Portfolio interactions: clickable gallery, inline YouTube and responsive game. */
const gallery = document.getElementById("gallery");
const photos = [...gallery.querySelectorAll("[data-photo] img")];
const dialog = document.getElementById("photoDialog");
const largePhoto = document.getElementById("largePhoto");
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  largePhoto.src = photos[currentPhoto].src;
  largePhoto.alt = photos[currentPhoto].alt;
  document.getElementById("counter").textContent = (currentPhoto + 1) + " / " + photos.length;
}
gallery.querySelectorAll("[data-photo]").forEach(button => {
  button.addEventListener("click", () => {
    showPhoto(Number(button.dataset.photo));
    dialog.showModal();
  });
});
document.getElementById("closePhoto").addEventListener("click", () => dialog.close());
document.getElementById("prevPhoto").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.getElementById("nextPhoto").addEventListener("click", () => showPhoto(currentPhoto + 1));
dialog.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") { showPhoto(currentPhoto - 1); MohitSound.play("click"); }
  if (e.key === "ArrowRight") { showPhoto(currentPhoto + 1); MohitSound.play("click"); }
});
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

const videoCover = document.getElementById("videoCover");
const videoPreview = videoCover.innerHTML;
const closeVideo = document.getElementById("closeVideo");
function playVlog() {
  const player = document.createElement("iframe");
  player.title = "Mohit's video blog";
  player.src = "https://www.youtube-nocookie.com/embed/nol0zFSGcOo?autoplay=1&playsinline=1&rel=0";
  player.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  videoCover.replaceChildren(player);
  closeVideo.hidden = false;
}
function bindVideoPreview() {
  document.getElementById("loadVideo").addEventListener("click", playVlog);
  const preview = document.getElementById("videoThumbnail");
  preview.addEventListener("error", () => { preview.hidden = true; });
}
bindVideoPreview();
closeVideo.addEventListener("click", () => {
  videoCover.innerHTML = videoPreview;
  closeVideo.hidden = true;
  bindVideoPreview();
});
const gameFrame = document.getElementById("gameFrame");
window.addEventListener("message", event => {
  if (event.source !== gameFrame.contentWindow || event.data?.type !== "milo-game-height") return;
  const height = Number(event.data.height);
  if (Number.isFinite(height) && height >= 240 && height <= 1200) gameFrame.style.height = height + "px";
});
MohitSound.bindToggle(document.getElementById("soundToggle"));
document.addEventListener("click", e => {
  const button = e.target.closest("button, a[href]");
  if (button && button.id !== "soundToggle") MohitSound.play("click");
}, true);
