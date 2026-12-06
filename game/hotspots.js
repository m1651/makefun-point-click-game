// hotspots.js — the clickable places in the scene and the puzzle chain they
// drive: telescope -> key -> sea-chest -> letter -> trimmed wick -> lit lamp.
// Each hotspot knows when it can be used, what it is called, and what it does.

var Hotspots = (function () {
  var canvas = null;

  var list = [
    {
      id: 'telescope', x: 930, y: 432, rx: 95, ry: 42,
      label: function () { return GameState.lookedThroughScope ? 'Telescope' : 'Brass telescope'; },
      available: function () { return true; },
      onClick: function () {
        if (!GameState.lookedThroughScope) {
          GameState.lookedThroughScope = true;
          GameState.objective = 'A brass key glints by the cottage door. Take it.';
          Sounds.scope();
          Dialogue.show([
            'Through the brass telescope the bay opens wide: a ship, the Alder, rides low on the dark water, her sails still up.',
            'Maren: "There she is! And look — the key! It glints on its hook by the door, where Tomas hung it years ago."',
          ]);
        } else {
          Dialogue.show(['The Alder draws closer with every wave. Her lanterns are lit; she is looking for the shore light.']);
        }
      },
    },
    {
      id: 'keyhook', x: 588, y: 412, rx: 26, ry: 30,
      label: function () { return 'Brass key'; },
      available: function () { return GameState.lookedThroughScope && !GameState.keyFound; },
      onClick: function () {
        GameState.keyFound = true;
        addItem('key');
        GameState.objective = 'Use the brass key on the sea-chest.';
        Sounds.pickup();
        Inventory.render();
        Dialogue.show(['You lift the brass key from its hook. It is warm from the last of the sun, and small enough to hide in a fist.']);
      },
    },
    {
      id: 'chest', x: 426, y: 480, rx: 62, ry: 42,
      label: function () { return GameState.chestOpen ? 'Open sea-chest' : 'Locked sea-chest'; },
      available: function () { return true; },
      onClick: function () {
        if (!GameState.chestOpen) {
          if (GameState.selectedItem === 'key') {
            GameState.chestOpen = true;
            GameState.selectedItem = null;
            GameState.objective = 'Take the folded letter from the chest.';
            Sounds.unlock();
            Inventory.render();
            Dialogue.show([
              'The brass key turns with a soft click. Inside the chest, wrapped in oilcloth, lies a folded letter.',
              'Maren: "Tomas\'s letter. Take it, love. It is the last thing he wrote me."',
            ]);
          } else if (GameState.keyFound) {
            Dialogue.show(['The sea-chest is locked with a brass lock. You are holding the key — select it in your satchel first, then click the chest.']);
          } else {
            Dialogue.show(['The sea-chest is locked with a brass lock. Maren has lost its key somewhere around the cottage.']);
          }
          return;
        }
        if (!GameState.letterTaken) {
          GameState.letterTaken = true;
          addItem('letter');
          GameState.objective = 'Read the folded letter in your satchel.';
          Sounds.paper();
          Inventory.render();
          Dialogue.show(['You take the folded letter. The paper is soft with age; the handwriting is careful and unhurried.']);
        } else {
          Dialogue.show(['The chest holds only oilcloth and the smell of salt and old wood now.']);
        }
      },
    },
    {
      id: 'lamp', x: 1100, y: 468, rx: 62, ry: 44,
      label: function () {
        if (GameState.lampLit) return 'Burning lamp';
        if (GameState.wickTrimmed) return 'Oil lamp — light it';
        return 'Oil lamp';
      },
      available: function () { return true; },
      onClick: function () {
        if (GameState.lampLit) {
          Dialogue.show(['The lamp burns steady and bright. Out on the water, the Alder answers with her own light.']);
          return;
        }
        if (!GameState.letterRead) {
          Dialogue.show(['The oil lamp stands cold. Its wick is ragged and dry — lighting it now would only smoke. Something in the chest may say how to tend it.']);
          return;
        }
        if (!GameState.wickTrimmed) {
          GameState.wickTrimmed = true;
          GameState.objective = 'Light the lamp.';
          Sounds.trim();
          Dialogue.show(['You trim the wick short and neat, the way the letter says. The lamp is ready to burn.']);
          return;
        }
        GameState.lampLit = true;
        GameState.objective = 'The lamp is lit. The Alder is coming home.';
        Sounds.light();
        Scene.setLampGlowTarget(1);
        Dialogue.show([
          'Maren: "There it is — the light! Tomas always said a lit lamp is a promise kept."',
          'Far out on the water, the Alder turns her bow toward the shore.',
        ], function () { GameState.gameWon = true; });
      },
    },
    {
      id: 'maren', x: 700, y: 420, rx: 48, ry: 92,
      label: function () { return 'Maren, the keeper'; },
      available: function () { return true; },
      onClick: function () {
        var first = !GameState.talkedToMaren;
        Dialogue.show(Dialogue.marenLines(), function () {
          if (first) {
            GameState.talkedToMaren = true;
            GameState.objective = 'Look through the brass telescope.';
          }
        });
      },
    },
  ];

  function init(canvasEl) {
    canvas = canvasEl;
    canvas.addEventListener('click', onCanvasClick);
    canvas.addEventListener('mousemove', onCanvasMove);
  }

  function toCanvasCoords(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (Scene.W / rect.width),
      y: (event.clientY - rect.top) * (Scene.H / rect.height),
    };
  }

  function hitAt(x, y) {
    // Later hotspots sit above earlier ones: the key hook over the cottage.
    for (var i = list.length - 1; i >= 0; i--) {
      var h = list[i];
      if (!h.available()) continue;
      var dx = (x - h.x) / h.rx;
      var dy = (y - h.y) / h.ry;
      if (dx * dx + dy * dy <= 1) return h;
    }
    return null;
  }

  function onCanvasClick(event) {
    if (Dialogue.isOpen() || GameState.gameWon) return;
    var p = toCanvasCoords(event);
    var h = hitAt(p.x, p.y);
    if (h) {
      Sounds.click();
      h.onClick();
    }
  }

  function onCanvasMove(event) {
    if (Dialogue.isOpen()) { canvas.style.cursor = 'default'; return; }
    var p = toCanvasCoords(event);
    canvas.style.cursor = hitAt(p.x, p.y) ? 'pointer' : 'default';
  }

  return { init: init, list: list, hitAt: hitAt };
})();
