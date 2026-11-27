(() => {
  const result = document.getElementById('result');
  const resultSlot = document.getElementById('result-promo-slot');
  const dialog = document.getElementById('promo-dialog');
  const dialogSlot = document.getElementById('promo-dialog-slot');
  const open = document.getElementById('promo-open');
  const card = resultSlot.querySelector('.result-promo');
  const video = card.querySelector('video');

  open.addEventListener('click', () => {
    if (dialog.open) return;
    dialogSlot.append(card);
    dialog.scrollTop = 0;
    dialog.showModal();
  });
  function closePromo() {
    video.pause();
    dialog.close();
    resultSlot.append(card);
  }
  document.getElementById('promo-close').addEventListener('click', closePromo);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closePromo();
  });

  new MutationObserver(() => {
    if (card.parentElement === resultSlot && result.classList.contains('hidden')) video.pause();
  }).observe(result, {attributes:true, attributeFilter:['class']});
})();
