// shots.js — screenshot presets for the maker's own screenshots. Reading
// ?shot=start|cover|chest|end sets the game to that moment, so each render
// is a real frame of the game's own code. Players never use this.

var Shots = (function () {
  function apply() {
    var params = new URLSearchParams(window.location.search);
    var shot = params.get('shot');
    if (!shot) return;
    if (shot === 'start') {
      // Opening moment: nothing done yet, Maren mid-greeting.
      Dialogue.show(['Maren: "Oh! A visitor, at dusk. I am Maren, keeper of this light."', 'Maren: "The ship Alder comes tonight, and my lamp must be lit to guide her home."']);
    } else if (shot === 'cover') {
      // The cover: key and letter both in the satchel, dialogue open, every
      // hotspot ringed and labelled.
      GameState.talkedToMaren = true;
      GameState.lookedThroughScope = true;
      GameState.keyFound = true;
      GameState.chestOpen = true;
      GameState.letterTaken = true;
      addItem('key');
      addItem('letter');
      GameState.objective = 'Read the folded letter in your satchel.';
      Inventory.render();
      Dialogue.show(['Maren: "The ship Alder comes tonight, and my lamp must be lit to guide her home."', 'Maren: "But the sea-chest is locked, and I have lost its key. Will you help an old keeper?"']);
    } else if (shot === 'chest') {
      // The chest stands open, the letter still inside it.
      GameState.talkedToMaren = true;
      GameState.lookedThroughScope = true;
      GameState.keyFound = true;
      GameState.chestOpen = true;
      addItem('key');
      GameState.objective = 'Take the folded letter from the chest.';
      Inventory.render();
      Dialogue.show(['The brass key turns with a soft click. Inside the chest, wrapped in oilcloth, lies a folded letter.']);
    } else if (shot === 'end') {
      // The ending: lamp burning, ship answering, Maren's last line.
      GameState.talkedToMaren = true;
      GameState.lookedThroughScope = true;
      GameState.keyFound = true;
      GameState.chestOpen = true;
      GameState.letterTaken = true;
      GameState.letterRead = true;
      GameState.wickTrimmed = true;
      GameState.lampLit = true;
      addItem('key');
      addItem('letter');
      GameState.objective = 'The lamp is lit. The Alder is coming home.';
      Scene.setLampGlowTarget(1);
      Inventory.render();
      Dialogue.show(['Maren: "Look at her turn, love. The Alder is coming home."']);
    }
  }

  return { apply: apply };
})();
