(function () {
  const stage = document.getElementById('stage');
  const info = document.getElementById('info');

  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  const say = t => { info.textContent = t; };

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
    stage.textContent = '';

    const board = Array(9).fill('');
    let over = false;

    const cells = grid(3, 9, i => {
      if (over || board[i]) return;
      put(i, 'X');
      if (check()) return;

      const free = board.map((v, i) => v ? null : i).filter(v => v !== null);
      if (!free.length) { check(); return; }

      const finish = m => free.find(i =>
        lines.some(l => l.includes(i) && l.filter(j => board[j] === m).length === 2));

      put(finish('O') ?? finish('X') ?? (board[4] ? free[Math.random() * free.length | 0] : 4), 'O');
      check();
    });

    function put(i, m) {
      board[i] = m;
      cells[i].textContent = m;
    }

    function check() {
      const w = lines.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
      if (w) {
        over = true;
        w.forEach(i => { cells[i].className = 'on'; });
        say(board[w[0]] === 'X' ? 'You win!' : 'Computer wins');
      } else if (board.every(v => v)) {
        over = true;
        say("It's a draw");
      }
      return over;
    }

    say('You are X. Your move.');
  }

  document.getElementById('restart').onclick = start;
  start();
})();
