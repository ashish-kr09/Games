# Five-game arcade

The single-file arcade has been split into one folder per game. Each folder is
self-contained (`index.html`, `style.css`, `script.js`) and can be opened on its
own or served from any static server.

```
Games/
├── index.html          ← hub page linking to all five games
├── snake/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── tic-tac-toe/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── memory-match/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── whack-a-mole/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── breakout/
    ├── index.html
    ├── style.css
    └── script.js
```

Open `index.html` in a browser to start. Each game page has an "← Arcade" link
back to the hub and its own "Restart game" button.
