// User-controlled Play/Pause toggle for video cards
document.querySelectorAll('.video-wrapper').forEach((wrapper) => {
  const video = wrapper.querySelector('video');
  const btn = wrapper.querySelector('.video-toggle-btn');

  btn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      btn.textContent = '⏸ Pause';
    } else {
      video.pause();
      btn.textContent = '▶ Play Video';
    }
  });
});
