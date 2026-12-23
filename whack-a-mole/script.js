(function () {
  const stage = document.getElementById('stage');
  const info = document.getElementById('info');

  let timers = [];

  const say = t => { info.textContent = t; };
  const every = (f, ms) => { timers.push(setInterval(f, ms)); };
  const stop = () => { timers.forEach(clearInterval); timers = []; };

  function el(tag, parent, text = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  function grid(cols, n, click) {
    const g = el('div', stage);
    g.className = 'grid';
    g.style.gridTemplateColumns = `repeat(${cols},1fr)`;
    return Array.from({ length: n }, (_, i) => {
      const b = el('button', g);
      b.onclick = () => click(i);
      return b;
    });
  }

  function start() {
    stop();
    stage.textContent = '';

    let score = 0;
    let time = 30;
    let pos = -1;

    const holes = grid(3, 9, i => {
      if (i !== pos || !time) return;
      score++;
      holes[i].textContent = '';
      pos = -1;
      show();
    });

    const show = () => say(`Score: ${score}   Time: ${time}s`);

    every(() => {
      if (!time) return;
      if (pos >= 0) holes[pos].textContent = '';
      pos = (pos + 1 + (Math.random() * 8 | 0)) % 9;
      holes[pos].textContent = '🐹';
    }, 750);

    every(() => {
      time--;
      show();
      if (!time) {
        stop();
        if (pos >= 0) holes[pos].textContent = '';
        pos = -1;
        say('Time up! Score: ' + score);
      }
    }, 1000);

    show();
  }

  document.getElementById('restart').onclick = start;
  start();
})();
