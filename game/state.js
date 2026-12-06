// state.js — the game's single source of truth: flags, items and progress.
// Nothing here draws or listens; other files read and change this state.

var GameState = {
  // Story flags, in the order the puzzle chain sets them.
  talkedToMaren: false,   // Maren has told you about the ship and the lost key
  lookedThroughScope: false, // the telescope showed the ship and the key's glint
  keyFound: false,        // the brass key is in the satchel
  chestOpen: false,       // the sea-chest stands open
  letterTaken: false,     // the folded letter is in the satchel
  letterRead: false,      // the letter's secret is known: trim the wick first
  wickTrimmed: false,     // the lamp's wick is trimmed and ready
  lampLit: false,         // the lamp burns and the ship answers
  gameWon: false,         // the ending screen is showing
  // The inventory holds at most two objects, in the order they are found.
  inventory: [],          // entries: 'key' | 'letter'
  selectedItem: null,     // the inventory item the player is holding to use
  // The current objective line, shown under the scene.
  objective: 'Click Maren to talk to her.',
};

function hasItem(id) {
  return GameState.inventory.indexOf(id) !== -1;
}

function addItem(id) {
  if (!hasItem(id)) GameState.inventory.push(id);
}

function resetState() {
  GameState.talkedToMaren = false;
  GameState.lookedThroughScope = false;
  GameState.keyFound = false;
  GameState.chestOpen = false;
  GameState.letterTaken = false;
  GameState.letterRead = false;
  GameState.wickTrimmed = false;
  GameState.lampLit = false;
  GameState.gameWon = false;
  GameState.inventory = [];
  GameState.selectedItem = null;
  GameState.objective = 'Click Maren to talk to her.';
}
