// main.js — boots the game: the render loop, the WebAudio tones, the ending
// screen, and the wiring between the other files. No game logic lives here
// beyond starting, drawing and finishing.

var Sounds = (function () {
  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol) {
    var ac = audio();
    if (!ac) return;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol || 0.08, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }
  return {
    click: function () { tone(660, 0.07, 'triangle', 0.05); },
    pickup: function () { tone(520, 0.1, 'sine', 0.08); setTimeout(function () { tone(780, 0.14, 'sine', 0.08); }, 90); },
    unlock: function () { tone(392, 0.12, 'triangle', 0.08); setTimeout(function () { tone(523, 0.18, 'triangle', 0.08); }, 120); },
    paper: function () { tone(1200, 0.05, 'sine', 0.03); },
    scope: function () { tone(880, 0.2, 'sine', 0.06); setTimeout(function () { tone(1108, 0.25, 'sine', 0.06); }, 140); },
    trim: function () { tone(740, 0.08, 'triangle', 0.06); },
    light: function () {
      tone(523, 0.3, 'sine', 0.09);
      setTimeout(function () { tone(659, 0.3, 'sine', 0.09); }, 160);
      setTimeout(function () { tone(784, 0.5, 'sine', 0.09); }, 320);
    },
  };
})();

var Main = (function () {
  var canvas, ctx;
  var lastTime = 0;
  var endingEl, endingTextEl, againBtn;

  function boot() {
    canvas = document.getElementById('game');
    ctx = canvas.getContext('2d');
    endingEl = document.getElementById('ending');
    endingTextEl = document.getElementById('ending-text');
    againBtn = document.getElementById('again');
    Dialogue.init();
    Inventory.init();
    Hotspots.init(canvas);
    againBtn.addEventListener('click', function () {
      resetState();
      endingEl.classList.add('hidden');
      Scene.setLampGlowTarget(0);
      Inventory.render();
    });
    Shots.apply();
    requestAnimationFrame(frame);
  }

  function frame(time) {
    var dt = Math.min(0.05, (time - lastTime) / 1000 || 0.016);
    lastTime = time;
    Scene.draw(ctx, Hotspots.list, dt);
    if (GameState.gameWon && endingEl.classList.contains('hidden')) {
      showEnding();
    }
    requestAnimationFrame(frame);
  }

  function showEnding() {
    endingTextEl.textContent = 'Maren sets her lantern down and watches the Alder come in, her light answered at last. The last letter is read, the lamp is lit, and the keeper\'s long night is over.';
    endingEl.classList.remove('hidden');
    Dialogue.hide();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  return { boot: boot };
})();
