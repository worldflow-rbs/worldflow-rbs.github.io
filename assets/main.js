// The composed background loops silently without on-page controls.
const heroVideo = document.querySelector('.hero-video');
function resumeBackground() {
  if (!document.hidden) heroVideo.play().catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) heroVideo.pause();
  else resumeBackground();
});
resumeBackground();

