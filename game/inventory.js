// inventory.js — the satchel strip at the bottom of the screen: two objects
// at most, the brass key and the folded letter. Clicking an object selects it
// so it can be used on a hotspot; clicking it again puts it back.

var Inventory = (function () {
  var slotsEl = null;
  var ITEMS = {
    key: { glyph: '\u{1F511}', name: 'Brass key', tip: 'A small brass key, warm from the sun.' },
    letter: { glyph: '\u2709', name: 'Folded letter', tip: 'A letter in a careful hand, folded three times.' },
  };

  function init() {
    slotsEl = document.getElementById('slots');
    render();
  }

  function render() {
    slotsEl.innerHTML = '';
    var shown = GameState.inventory.slice(0, 2);
    for (var i = 0; i < 2; i++) {
      var slot = document.createElement('div');
      slot.className = 'slot';
      if (i < shown.length) {
        var id = shown[i];
        var item = ITEMS[id];
        slot.textContent = item.glyph;
        slot.title = item.name + ' — ' + item.tip;
        slot.dataset.item = id;
        if (GameState.selectedItem === id) slot.classList.add('selected');
        slot.addEventListener('click', onSlotClick);
      } else {
        slot.classList.add('empty');
        slot.textContent = '·';
        slot.title = 'Empty';
      }
      slotsEl.appendChild(slot);
    }
  }

  function onSlotClick(event) {
    var id = event.currentTarget.dataset.item;
    if (!id) return;
    if (id === 'letter') {
      // Reading the letter is an action of its own, not a use-on-hotspot.
      readLetter();
      return;
    }
    GameState.selectedItem = GameState.selectedItem === id ? null : id;
    Sounds.click();
    render();
  }

  function readLetter() {
    if (GameState.letterRead) {
      Dialogue.show(['"My dearest Maren — trim the wick before you light the lamp, or the flame will smoke and die. I will watch for your light from the Alder. — Tomas"']);
      return;
    }
    GameState.letterRead = true;
    GameState.objective = 'Trim the lamp wick, then light the lamp.';
    Sounds.paper();
    Dialogue.show([
      '"My dearest Maren — trim the wick before you light the lamp, or the flame will smoke and die. I will watch for your light from the Alder. — Tomas"',
      'Maren: "Tomas wrote that the night he sailed. Trim the wick first, love."',
    ]);
    render();
  }

  return { init: init, render: render, ITEMS: ITEMS };
})();
