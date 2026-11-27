(() => {
  document.getElementById('header').insertAdjacentHTML('afterend', `
    <section class="quick-poll" aria-labelledby="quick-poll-title">
        <h2 id="quick-poll-title">Кирилл — легенда?</h2>
        <div class="poll-actions">
            <button type="button" id="poll-yes">Да</button>
            <div class="poll-lane">
                <button type="button" id="poll-no" disabled>Нет</button>
            </div>
        </div>
    </section>
    <dialog id="poll-result" aria-labelledby="poll-result-title">
        <div class="poll-celebration" aria-hidden="true">✦</div>
        <h2 id="poll-result-title">Ты абсолютно прав!</h2>
        <button type="button" id="poll-back" autofocus>На титульный лист</button>
    </dialog>
  `);
  const panel = document.querySelector('.quick-poll');
  const lane = panel.querySelector('.poll-lane');
  const yes = document.getElementById('poll-yes');
  const no = document.getElementById('poll-no');
  const result = document.getElementById('poll-result');
  const back = document.getElementById('poll-back');
  let target = null;

  function dodge(event) {
    const rect = lane.getBoundingClientRect();
    const button = no.getBoundingClientRect();
    const clearance = event.pointerType === 'touch' ? 32 : 24;
    const withinReach = event.clientX >= button.left - clearance && event.clientX <= button.right + clearance
      && event.clientY >= button.top - clearance && event.clientY <= button.bottom + clearance;
    if (!withinReach) return;

    const maxX = Math.max(0, rect.width - button.width - 8);
    const maxY = Math.max(0, rect.height - button.height - 8);
    const candidates = [[0, 0], [maxX, 0], [0, maxY], [maxX, maxY]];
    const distance = ([x, y]) => Math.hypot(rect.left + 4 + x + button.width / 2 - event.clientX,
      rect.top + 4 + y + button.height / 2 - event.clientY);
    const [x, y] = candidates.reduce((best, point) => distance(point) > distance(best) ? point : best);
    const nextTarget = x + ':' + y;
    if (nextTarget === target) return;
    target = nextTarget;
    no.style.setProperty('--dodge-x', x + 'px');
    no.style.setProperty('--dodge-y', y + 'px');
  }

  function resetNo() {
    target = null;
    no.style.removeProperty('--dodge-x');
    no.style.removeProperty('--dodge-y');
  }

  panel.addEventListener('pointermove', dodge);
  panel.addEventListener('pointerdown', dodge);
  window.addEventListener('resize', resetNo);
  yes.addEventListener('click', () => result.showModal());
  back.addEventListener('click', () => result.close());
  result.addEventListener('close', () => {
    resetNo();
    window.scrollTo(0, 0);
    yes.focus({preventScroll:true});
  });
})();
