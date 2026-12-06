// dialogue.js — everything Maren says, and the dialogue box itself.
// Maren remembers what the player has done: her lines change with the flags
// in state.js, so talking to her twice never repeats the same old line.

var Dialogue = (function () {
  var box = null, speakerEl = null, lineEl = null, continueBtn = null;
  var queue = [];      // lines waiting to be shown, in order
  var onDone = null;   // called when the queue runs out

  function init() {
    box = document.getElementById('dialogue');
    speakerEl = document.getElementById('speaker');
    lineEl = document.getElementById('line');
    continueBtn = document.getElementById('continue');
    continueBtn.addEventListener('click', advance);
  }

  // Maren's lines, chosen by what the player has already done.
  function marenLines() {
    if (GameState.lampLit) {
      return [
        'Maren: "Look at her turn, love. The Alder is coming home."',
        'Maren: "He always said a lit lamp is a promise kept. Tonight it is."',
      ];
    }
    if (GameState.letterRead) {
      return [
        'Maren: "So that is what my Tomas wrote. Trim the wick, then light it."',
        'Maren: "Go on, love. The lamp is waiting, and so is the ship."',
      ];
    }
    if (GameState.chestOpen) {
      return [
        'Maren: "The chest is open at last. There is a folded letter inside."',
        'Maren: "Take it, love. It is the last letter Tomas ever wrote me."',
      ];
    }
    if (GameState.keyFound) {
      return [
        'Maren: "You found the key! It hung by the door all along."',
        'Maren: "The sea-chest by the wall — the key fits its brass lock."',
      ];
    }
    if (GameState.lookedThroughScope) {
      return [
        'Maren: "You saw her? The Alder, out on the dark water?"',
        'Maren: "And the key — did you see it glint by the door? Take it, love."',
      ];
    }
    if (GameState.talkedToMaren) {
      return [
        'Maren: "The ship Alder comes tonight, and my lamp must be lit to guide her in."',
        'Maren: "Look through the brass telescope first, love. It shows the whole bay."',
      ];
    }
    return [
      'Maren: "Oh! A visitor, at dusk. I am Maren, keeper of this light."',
      'Maren: "The ship Alder comes tonight, and my lamp must be lit to guide her home."',
      'Maren: "But the sea-chest is locked, and I have lost its key. Will you help an old keeper?"',
    ];
  }

  function show(lines, done) {
    queue = lines.slice();
    onDone = done || null;
    box.classList.remove('hidden');
    advance();
  }

  function advance() {
    if (queue.length === 0) {
      hide();
      return;
    }
    var raw = queue.shift();
    var split = raw.indexOf(': ');
    if (split > 0) {
      speakerEl.textContent = raw.slice(0, split);
      lineEl.textContent = raw.slice(split + 2);
    } else {
      speakerEl.textContent = '';
      lineEl.textContent = raw;
    }
    if (queue.length === 0) continueBtn.textContent = 'Close \u2715';
    else continueBtn.textContent = 'Continue \u25B6';
  }

  function hide() {
    box.classList.add('hidden');
    var done = onDone;
    onDone = null;
    if (done) done();
  }

  function isOpen() { return !box.classList.contains('hidden'); }

  return { init: init, show: show, marenLines: marenLines, isOpen: isOpen, hide: hide };
})();
