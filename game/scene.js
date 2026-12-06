// scene.js — paints the whole cottage scene on the canvas: dusk sky, sea,
// lighthouse, cottage, keeper Maren, and the three hotspots. All art is drawn
// here with Canvas 2D shapes and gradients; no image files are used.

var Scene = (function () {
  var W = 1280, H = 720;
  var beamAngle = -0.5;      // the lighthouse beam sweeps slowly
  var beamDirection = 1;
  var lampGlow = 0;          // 0 dark, 1 fully lit (eases toward target)
  var lampGlowTarget = 0;
  var twinkle = 0;           // star twinkle phase
  var bobPhase = 0;          // the ship bobs on the waves

  function sky(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, 420);
    g.addColorStop(0, '#2b1c4e');
    g.addColorStop(0.45, '#7a3f63');
    g.addColorStop(0.75, '#e07a4e');
    g.addColorStop(1, '#f7b267');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 420);
    // Sun sinking into the sea.
    var sun = ctx.createRadialGradient(980, 380, 8, 980, 380, 130);
    sun.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
    sun.addColorStop(0.35, 'rgba(255, 190, 110, 0.55)');
    sun.addColorStop(1, 'rgba(255, 160, 80, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(820, 230, 320, 300);
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(980, 382, 34, 0, Math.PI * 2); ctx.fill();
    // Early stars in the upper sky.
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    var stars = [[80, 60], [210, 110], [340, 50], [470, 90], [600, 45], [740, 95], [1120, 70], [1200, 130], [150, 170], [520, 150]];
    for (var i = 0; i < stars.length; i++) {
      var a = 0.35 + 0.4 * Math.abs(Math.sin(twinkle + i * 1.7));
      ctx.globalAlpha = a;
      ctx.fillRect(stars[i][0], stars[i][1], 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  function sea(ctx) {
    var g = ctx.createLinearGradient(0, 420, 0, 560);
    g.addColorStop(0, '#c96a4a');
    g.addColorStop(0.5, '#5a3a6e');
    g.addColorStop(1, '#2c2145');
    ctx.fillStyle = g;
    ctx.fillRect(0, 420, W, 140);
    // Shimmering wave lines catching the sunset.
    ctx.strokeStyle = 'rgba(255, 200, 120, 0.35)';
    ctx.lineWidth = 2;
    for (var row = 0; row < 5; row++) {
      var y = 445 + row * 22;
      ctx.beginPath();
      for (var x = 0; x <= W; x += 16) {
        var yy = y + Math.sin(x * 0.02 + row * 2.1 + twinkle * 0.6) * 3;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    // The ship Alder, far out in open water left of the cottage, answering
    // with its own light once the lamp burns.
    var shipX = 300 + Math.sin(bobPhase) * 4;
    var shipY = 468 + Math.sin(bobPhase * 1.3) * 2;
    ctx.fillStyle = '#1d1430';
    ctx.beginPath();
    ctx.moveTo(shipX - 46, shipY); ctx.lineTo(shipX + 46, shipY);
    ctx.lineTo(shipX + 32, shipY + 14); ctx.lineTo(shipX - 32, shipY + 14);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(shipX - 8, shipY - 26, 5, 26);
    ctx.fillRect(shipX + 2, shipY - 18, 4, 18);
    ctx.fillStyle = '#3a2c5c';
    ctx.beginPath(); ctx.moveTo(shipX - 8, shipY - 26); ctx.lineTo(shipX + 22, shipY - 8); ctx.lineTo(shipX - 8, shipY - 8); ctx.closePath(); ctx.fill();
    if (GameState.lampLit) {
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath(); ctx.arc(shipX + 4, shipY - 30, 5 + Math.sin(twinkle * 3) * 1.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  function lighthouse(ctx) {
    // Rocky point on the left, lighthouse rising from it.
    ctx.fillStyle = '#241a38';
    ctx.beginPath();
    ctx.moveTo(0, 560); ctx.lineTo(0, 430); ctx.lineTo(70, 400);
    ctx.lineTo(150, 440); ctx.lineTo(210, 560); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.moveTo(52, 430); ctx.lineTo(74, 430); ctx.lineTo(70, 250); ctx.lineTo(56, 250);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a34a3f';
    ctx.fillRect(58, 330, 16, 26);
    ctx.fillRect(60, 285, 14, 22);
    ctx.fillStyle = '#2c2145';
    ctx.fillRect(52, 228, 22, 24);
    ctx.fillStyle = lampGlow > 0.3 ? '#ffe9a8' : '#ffd97a';
    ctx.fillRect(56, 232, 14, 14);
    // The beam sweeps across the sky and sea.
    ctx.save();
    ctx.translate(63, 239);
    ctx.rotate(beamAngle);
    var beam = ctx.createLinearGradient(0, 0, 620, 0);
    beam.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(620, -34); ctx.lineTo(620, 34); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function cottage(ctx) {
    // The keeper's cottage: stone walls, thatch roof, one warm window.
    ctx.fillStyle = '#4a3a5e';
    ctx.beginPath();
    ctx.moveTo(430, 500); ctx.lineTo(430, 360); ctx.lineTo(860, 360); ctx.lineTo(860, 500);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6e4f35';
    ctx.beginPath();
    ctx.moveTo(400, 365); ctx.lineTo(645, 260); ctx.lineTo(890, 365);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
    for (var i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(430 + i * 40, 340); ctx.lineTo(470 + i * 40, 310); ctx.stroke();
    }
    // Chimney with a lazy curl of smoke.
    ctx.fillStyle = '#3a2c4e';
    ctx.fillRect(760, 270, 34, 70);
    ctx.strokeStyle = 'rgba(230, 220, 240, 0.5)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(777, 266);
    ctx.bezierCurveTo(760, 240, 795, 225, 778, 198);
    ctx.bezierCurveTo(765, 178, 788, 162, 780, 140);
    ctx.stroke();
    // Door, with the brass key hook beside it once the telescope reveals it.
    ctx.fillStyle = '#3a2418';
    ctx.fillRect(600, 410, 64, 90);
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(606, 416, 52, 84);
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(652, 460, 4, 0, Math.PI * 2); ctx.fill();
    if (GameState.lookedThroughScope && !GameState.keyFound) {
      var glint = 0.6 + 0.4 * Math.sin(twinkle * 4);
      ctx.fillStyle = 'rgba(255, 217, 122, ' + glint + ')';
      ctx.beginPath(); ctx.arc(588, 410, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c9a35c';
      ctx.fillRect(586, 406, 4, 14);
      ctx.beginPath(); ctx.arc(588, 422, 5, 0, Math.PI * 2); ctx.fill();
    }
    // Warm window.
    ctx.fillStyle = '#2c2145';
    ctx.fillRect(470, 400, 74, 60);
    ctx.fillStyle = '#ffcf7d';
    ctx.fillRect(476, 406, 62, 48);
    ctx.fillStyle = '#2c2145';
    ctx.fillRect(504, 406, 4, 48); ctx.fillRect(476, 428, 62, 4);
    var glow = ctx.createRadialGradient(507, 430, 6, 507, 430, 90);
    glow.addColorStop(0, 'rgba(255, 207, 125, 0.35)');
    glow.addColorStop(1, 'rgba(255, 207, 125, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(417, 340, 180, 180);
  }

  function telescope(ctx) {
    // Brass telescope on a wooden tripod, right of the cottage door.
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(930, 500); ctx.lineTo(912, 440); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(930, 500); ctx.lineTo(948, 440); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(930, 500); ctx.lineTo(930, 436); ctx.stroke();
    ctx.save();
    ctx.translate(930, 432); ctx.rotate(-0.5);
    ctx.fillStyle = '#8a6a2e';
    ctx.fillRect(-58, -9, 96, 18);
    ctx.fillStyle = '#c9a35c';
    ctx.fillRect(-62, -11, 22, 22);
    ctx.fillRect(30, -8, 12, 16);
    ctx.fillStyle = '#2c2145';
    ctx.fillRect(38, -6, 6, 12);
    ctx.restore();
  }

  function seaChest(ctx) {
    // The locked sea-chest by the cottage wall, open once the key turns.
    var x = 380, y = 460;
    ctx.fillStyle = '#4a2c1a';
    ctx.fillRect(x, y, 92, 40);
    ctx.fillStyle = '#6b4426';
    ctx.fillRect(x + 4, y + 4, 84, 32);
    ctx.fillStyle = '#c9a35c';
    ctx.fillRect(x + 40, y + 12, 12, 16);
    ctx.fillRect(x + 4, y + 14, 84, 5);
    if (GameState.chestOpen) {
      // Lid hinged open, leaning back against the cottage wall.
      ctx.fillStyle = '#3a2418';
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 2);
      ctx.lineTo(x - 14, y - 32);
      ctx.lineTo(x + 74, y - 32);
      ctx.lineTo(x + 90, y + 2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1d1430';
      ctx.fillRect(x + 6, y + 2, 80, 12);
      if (!GameState.letterTaken) {
        ctx.fillStyle = '#f4e8c8';
        ctx.save();
        ctx.translate(x + 46, y + 6); ctx.rotate(0.12);
        ctx.fillRect(-16, -7, 32, 14);
        ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-11, -2); ctx.lineTo(11, -2); ctx.moveTo(-11, 3); ctx.lineTo(6, 3); ctx.stroke();
        ctx.restore();
      }
    } else {
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(x, y - 4, 92, 12);
    }
  }

  function oilLamp(ctx) {
    // The oil lamp on its table, left of the door; it glows once lit.
    var x = 1060, y = 452;
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(x - 8, y + 26, 96, 10);
    ctx.fillRect(x + 34, y + 36, 12, 14);
    ctx.fillStyle = '#8a6a2e';
    ctx.beginPath(); ctx.ellipse(x + 40, y + 20, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x + 60, y + 12, 16, 8);
    ctx.fillStyle = '#2c2145';
    ctx.fillRect(x + 74, y + 6, 4, 8);
    if (GameState.lampLit) {
      var fl = ctx.createRadialGradient(x + 76, y - 2, 2, x + 76, y - 2, 60);
      fl.addColorStop(0, 'rgba(255, 220, 130, 0.9)');
      fl.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = fl;
      ctx.fillRect(x + 16, y - 62, 120, 120);
      ctx.fillStyle = '#ffdf8a';
      ctx.beginPath();
      ctx.moveTo(x + 76, y - 22);
      ctx.quadraticCurveTo(x + 86, y - 6, x + 76, y + 2);
      ctx.quadraticCurveTo(x + 66, y - 6, x + 76, y - 22);
      ctx.fill();
    } else if (GameState.wickTrimmed) {
      ctx.fillStyle = '#e8dcc0';
      ctx.fillRect(x + 74, y - 4, 4, 8);
    }
  }

  function maren(ctx) {
    // Maren, the elderly keeper: grey bun, shawl, long skirt, lantern in hand.
    var x = 700, y = 500;
    ctx.fillStyle = '#3a2c4e';
    ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x - 18, y - 62); ctx.lineTo(x + 18, y - 62); ctx.lineTo(x + 26, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a4a5e';
    ctx.beginPath(); ctx.moveTo(x - 20, y - 60); ctx.lineTo(x - 12, y - 108); ctx.lineTo(x + 12, y - 108); ctx.lineTo(x + 20, y - 60); ctx.closePath(); ctx.fill();
    // Shawl over her shoulders.
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.moveTo(x - 16, y - 104); ctx.lineTo(x, y - 86); ctx.lineTo(x + 16, y - 104); ctx.lineTo(x + 10, y - 112); ctx.lineTo(x - 10, y - 112); ctx.closePath(); ctx.fill();
    // Head and grey bun.
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath(); ctx.arc(x, y - 122, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#cfc8c0';
    ctx.beginPath(); ctx.arc(x, y - 134, 13, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 136, 5, 0, Math.PI * 2); ctx.fill();
    // Her hand lantern, unlit until the lamp burns.
    ctx.strokeStyle = '#e8c9a0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 16, y - 88); ctx.lineTo(x + 30, y - 78); ctx.stroke();
    ctx.fillStyle = '#8a6a2e';
    ctx.fillRect(x + 28, y - 82, 10, 14);
    if (GameState.lampLit) {
      ctx.fillStyle = '#ffe9a8';
      ctx.fillRect(x + 30, y - 79, 6, 8);
    } else {
      ctx.fillStyle = '#4a3a22';
      ctx.fillRect(x + 30, y - 79, 6, 8);
    }
    // A soft shadow grounds her.
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(x, y + 2, 30, 5, 0, 0, Math.PI * 2); ctx.fill();
  }

  function ground(ctx) {
    ctx.fillStyle = '#2e2140';
    ctx.fillRect(0, 500, W, 220);
    ctx.fillStyle = '#3a2c52';
    ctx.fillRect(0, 500, W, 8);
    // A worn path from the door to the cliff edge.
    ctx.fillStyle = '#4a3a5e';
    ctx.beginPath();
    ctx.moveTo(620, 500); ctx.lineTo(660, 500); ctx.lineTo(700, 590); ctx.lineTo(580, 590);
    ctx.closePath(); ctx.fill();
  }

  function hotspotRings(ctx, hotspots) {
    // A soft golden ring and label under each hotspot that can be used now.
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    for (var i = 0; i < hotspots.length; i++) {
      var h = hotspots[i];
      if (!h.available()) continue;
      var pulse = 0.5 + 0.3 * Math.sin(twinkle * 2 + i * 2);
      ctx.strokeStyle = 'rgba(255, 217, 122, ' + pulse + ')';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(h.x, h.y, h.rx, h.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(20, 14, 38, 0.75)';
      var label = h.label();
      var w = ctx.measureText(label).width + 16;
      ctx.fillRect(h.x - w / 2, h.y - h.ry - 32, w, 24);
      ctx.fillStyle = '#ffd97a';
      ctx.fillText(label, h.x, h.y - h.ry - 15);
    }
    ctx.textAlign = 'left';
  }

  function draw(ctx, hotspots, dt) {
    twinkle += dt;
    bobPhase += dt * 0.9;
    beamAngle += beamDirection * dt * 0.12;
    if (beamAngle > 0.35) beamDirection = -1;
    if (beamAngle < -0.9) beamDirection = 1;
    lampGlow += (lampGlowTarget - lampGlow) * Math.min(1, dt * 2);
    sky(ctx);
    sea(ctx);
    lighthouse(ctx);
    cottage(ctx);
    ground(ctx);
    seaChest(ctx);
    telescope(ctx);
    oilLamp(ctx);
    maren(ctx);
    hotspotRings(ctx, hotspots);
    // Title banner across the top of the scene.
    ctx.fillStyle = 'rgba(20, 14, 38, 0.55)';
    ctx.fillRect(0, 0, W, 44);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText("The Lighthouse Keeper's Last Letter", W / 2, 30);
    ctx.textAlign = 'left';
    // Objective line, just under the title banner so it is never covered.
    ctx.fillStyle = 'rgba(20, 14, 38, 0.7)';
    ctx.fillRect(16, 52, 560, 30);
    ctx.fillStyle = '#e8d9ae';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillText('✦ ' + GameState.objective, 28, 72);
  }

  function setLampGlowTarget(v) { lampGlowTarget = v; }

  return { draw: draw, setLampGlowTarget: setLampGlowTarget, W: W, H: H };
})();
