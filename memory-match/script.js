(function () {
  const stage = document.getElementById('stage');
  const info = document.getElementById('info');

  let timers = [];

  const say = t => { info.textContent = t; };
  const stop = () => { timers.forEach(clearTimeout); timers = []; };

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

    const deck = ['🐶', '🐱', '🦊', '🐸', '🐼', '🦁', '🐵', '🐧'].flatMap(e => [e, e]);
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.random() * (i + 1) | 0;
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    let open = [];
    let moves = 0;
    let found = 0;

    const cards = grid(4, 16, i => {
      if (open.length === 2 || cards[i].textContent) return;
      cards[i].textContent = deck[i];
      open.push(i);
      if (open.length < 2) return;

      moves++;
      const [a, b] = open;
      if (deck[a] === deck[b]) {
        cards[a].className = cards[b].className = 'on';
        open = [];
        found++;
        say(found === 8 ? `You won in ${moves} moves!` : 'Moves: ' + moves);
      } else {
        say('Moves: ' + moves);
        timers.push(setTimeout(() => {
          cards[a].textContent = cards[b].textContent = '';
          open = [];
        }, 700));
      }
    });

    say('Find all 8 pairs');
  }

  document.getElementById('restart').onclick = start;
  start();
})();
