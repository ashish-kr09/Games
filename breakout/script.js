(function () {
  const stage = document.getElementById('stage');
  const info = document.getElementById('info');

  let tick = null;
  let onKey = null;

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
    c.height = 420;
    const x = c.getContext('2d');

    let px = 160;
    const ball = { x: 200, y: 370, dx: 3, dy: -4 };
    let score = 0;

    const bricks = [];
    for (let r = 0; r < 5; r++)
      for (let k = 0; k < 8; k++)
        bricks.push({ x: k * 49 + 6, y: r * 22 + 30 });

    const move = v => { px = Math.max(0, Math.min(320, v)); };

    c.onpointermove = c.onpointerdown = e => {
      const r = c.getBoundingClientRect();
      move((e.clientX - r.left) * 400 / r.width - 40);
    };

    onKey = k => {
      if (k === 'ArrowLeft') move(px - 30);
      if (k === 'ArrowRight') move(px + 30);
    };

    say('Move with mouse, finger or arrows');

    tick = setInterval(() => {
      ball.x += ball.dx;
      ball.y += ball.dy;
      if (ball.x < 7 || ball.x > 393) ball.dx *= -1;
      if (ball.y < 7) ball.dy *= -1;
      if (ball.dy > 0 && ball.y >= 388 && ball.y <= 398 && ball.x > px - 6 && ball.x < px + 86) {
        ball.dy *= -1;
        ball.dx = (ball.x - px - 40) / 8;
      }

      const i = bricks.findIndex(b => ball.x > b.x - 6 && ball.x < b.x + 49 && ball.y > b.y - 6 && ball.y < b.y + 22);
      if (i >= 0) {
        bricks.splice(i, 1);
        ball.dy *= -1;
        score++;
        say('Score: ' + score);
      }

      x.clearRect(0, 0, 400, 420);
      x.fillStyle = '#e8467c';
      bricks.forEach(b => x.fillRect(b.x, b.y, 43, 16));
      x.fillStyle = '#8b75ff';
      x.fillRect(px, 395, 80, 10);
      x.fillStyle = '#ffb000';
      x.beginPath();
      x.arc(ball.x, ball.y, 7, 0, 7);
      x.fill();

      if (!bricks.length) {
        stop();
        say('You cleared every brick!');
      } else if (ball.y > 430) {
        stop();
        say('Game over. Score: ' + score);
      }
    }, 16);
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
