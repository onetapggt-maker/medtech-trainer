(() => {
  const result = document.getElementById('result');
  const resultSlot = document.getElementById('result-promo-slot');
  const dialog = document.getElementById('promo-dialog');
  const dialogSlot = document.getElementById('promo-dialog-slot');
  const open = document.getElementById('promo-open');
  const card = resultSlot.querySelector('.result-promo');
  const preview = card.querySelector('.promo-video');
  const previewStage = preview.closest('.promo-preview');
  const video = preview.querySelector('video');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visibleFraction = 0.5;
  let inView = false;
  let mostlyVisible = false;
  let playbackPreference = null;

  function syncPlayback() {
    const revealing = previewStage.getAnimations().some(animation =>
      animation.animationName === 'promo-reveal' && animation.playState === 'running');
    const shouldPlay = !revealing && !document.hidden && (playbackPreference ?? !reducedMotion.matches)
      && (playbackPreference === true ? inView : mostlyVisible);
    if (!shouldPlay) {
      video.pause();
    } else if (video.paused && !video.ended) {
      video.play().catch(() => updatePreviewLabel());
    }
  }

  function updatePreviewLabel() {
    preview.setAttribute('aria-label', video.paused || video.ended
      ? 'Воспроизвести видео профиля Telegram'
      : 'Приостановить видео профиля Telegram');
  }

  const visibility = new IntersectionObserver(([entry]) => {
    const wasMostlyVisible = mostlyVisible;
    inView = entry.isIntersecting;
    mostlyVisible = inView && entry.intersectionRatio >= visibleFraction;
    if (mostlyVisible && !wasMostlyVisible && video.ended) video.currentTime = 0;
    syncPlayback();
  }, {threshold: [0, visibleFraction]});
  visibility.observe(preview);

  preview.addEventListener('click', () => {
    playbackPreference = video.paused || video.ended;
    if (playbackPreference && video.ended) video.currentTime = 0;
    syncPlayback();
  });
  ['play', 'pause', 'ended'].forEach(event => video.addEventListener(event, updatePreviewLabel));
  previewStage.addEventListener('animationend', event => {
    if (event.target === previewStage && event.animationName === 'promo-reveal') syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);

  function resetVisibility() {
    inView = false;
    mostlyVisible = false;
    video.pause();
    visibility.unobserve(preview);
    visibility.observe(preview);
  }

  open.addEventListener('click', () => {
    if (dialog.open) return;
    dialogSlot.append(card);
    dialog.scrollTop = 0;
    dialog.showModal();
    resetVisibility();
  });
  function closePromo() {
    dialog.close();
    resultSlot.append(card);
    resetVisibility();
  }
  document.getElementById('promo-close').addEventListener('click', closePromo);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closePromo();
  });

  new MutationObserver(() => {
    if (card.parentElement === resultSlot && result.classList.contains('hidden')) resetVisibility();
  }).observe(result, {attributes:true, attributeFilter:['class']});
})();
