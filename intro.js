(() => {
  const intro = document.getElementById('trainer-intro');
  const skip = document.getElementById('intro-skip');
  const scenes = [...intro.querySelectorAll('.intro-scene')];
  const meters = [...intro.querySelectorAll('.intro-progress i')];
  const sceneDuration = 5000;
  const seenKey = 'medtech-intro-seen-v1';
  const timers = [];

  try {
    if (localStorage.getItem(seenKey)) return;
  } catch {
    // The intro still works when the browser blocks storage.
  }

  function showScene(index) {
    scenes.forEach((scene, i) => { scene.hidden = i !== index; });
    meters.forEach((meter, i) => {
      meter.classList.toggle('intro-progress-active', i === index);
      meter.classList.toggle('intro-progress-done', i < index);
    });
  }

  function finishIntro() {
    timers.forEach(clearTimeout);
    intro.close();
    try { localStorage.setItem(seenKey, '1'); } catch {}
    const title = document.querySelector('#header h1');
    title.tabIndex = -1;
    title.focus({preventScroll:true});
  }
  skip.addEventListener('click', finishIntro);
  intro.addEventListener('cancel', event => {
    event.preventDefault();
    finishIntro();
  });

  intro.style.setProperty('--intro-scene-duration', sceneDuration + 'ms');
  intro.showModal();
  showScene(0);
  for (let index = 1; index < scenes.length; index++) {
    timers.push(setTimeout(() => showScene(index), index * sceneDuration));
  }
  timers.push(setTimeout(finishIntro, scenes.length * sceneDuration));
})();
