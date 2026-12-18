const giftBtn = document.getElementById("giftBtn");
const videoSection = document.getElementById("videoSection");
const surpriseVideo = document.getElementById("surpriseVideo");

giftBtn.addEventListener("click", async () => {
  giftBtn.classList.add("hidden");
  videoSection.classList.remove("hidden");

  try {
    await surpriseVideo.play();
  } catch (err) {
    console.error("Erreur lecture vidéo :", err);
  }
});