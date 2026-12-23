(function () {
  const stage = document.getElementById('stage');
  const info = document.getElementById('info');

  let onKey = null;
  let tick = null;

  const say = t => { info.textContent = t; };
  const stop = () => { if (tick) { clearInterval(tick); tick = null; } };

  function el(tag, parent, text = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  function start() {
    stop();
    stage.textContent = '';

    const c = el('canvas', stage);
    c.width = 400;
    c.height = 400;
    const x = c.getContext('2d');

    let s = [{ x: 10, y: 10 }];
    let d = { x: 1, y: 0 };
    let next = { x: 1, y: 0 };
    let food = { x: 15, y: 10 };
    let score = 0;

    const turn = (a, b) => { if (a !== -d.x || b !== -d.y) next = { x: a, y: b }; };
    const keys = {
      ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]
    };
    onKey = k => { if (keys[k]) turn(keys[k][0], keys[k][1]); };

    const pad = el('div', stage);
    pad.className = 'row';
    [['◀', 'ArrowLeft'], ['▲', 'ArrowUp'], ['▼', 'ArrowDown'], ['▶', 'ArrowRight']]
      .forEach(([t, k]) => { el('button', pad, t).onclick = () => onKey(k); });

    function draw() {
      x.clearRect(0, 0, 400, 400);
      x.fillStyle = '#e8467c';
      x.fillRect(food.x * 20 + 2, food.y * 20 + 2, 16, 16);
      x.fillStyle = '#ffb000';
      s.forEach(p => x.fillRect(p.x * 20 + 1, p.y * 20 + 1, 18, 18));
    }

    say('Score: 0 (arrow keys or buttons)');
    draw();

    tick = setInterval(() => {
      d = next;
      const h = { x: s[0].x + d.x, y: s[0].y + d.y };
      const eat = h.x === food.x && h.y === food.y;
      const body = eat ? s : s.slice(0, -1);
      if (h.x < 0 || h.y < 0 || h.x > 19 || h.y > 19 || body.some(p => p.x === h.x && p.y === h.y)) {
        stop();
        say('Game over. Score: ' + score);
        return;
      }
      s = [h, ...body];
      if (eat) {
        score++;
        say('Score: ' + score);
        if (s.length === 400) { stop(); say('You filled the board!'); return; }
        do {
          food = { x: Math.random() * 20 | 0, y: Math.random() * 20 | 0 };
        } while (s.some(p => p.x === food.x && p.y === food.y));
      }
      draw();
    }, 130);
  }

  document.getElementById('restart').onclick = start;
  addEventListener('keydown', e => {
    if (onKey && e.key.startsWith('Arrow')) {
      e.preventDefault();
      onKey(e.key);
    }
  });

  start();
})();
