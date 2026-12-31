// Drawings for the detective moments. Light comes from the top left.
(function () {
  'use strict';
  function svg(body) { return '<svg viewBox="0 0 120 120" aria-hidden="true">' + body + '</svg>'; }
  function glass(liquid, extra) {
    return svg('<path d="M34 22h52l-6 80q-1 6-7 6H47q-6 0-7-6z" fill="#e6f4f6"/>' +
      '<path d="M37 46h46l-4 54q-1 5-6 5H47q-5 0-6-5z" fill="' + liquid + '"/>' +
      '<path d="M66 46h17l-4 54q-1 5-6 5h-9z" fill="#000" opacity=".1"/>' +
      '<path d="M42 28l4 66" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>' + (extra || ''));
  }
  function mug(liquid) {
    return svg('<path d="M82 48h12q14 0 14 17t-14 19H82" fill="none" stroke="#a9b4b8" stroke-width="9"/>' +
      '<rect x="24" y="34" width="62" height="74" rx="9" fill="#c9d2d5"/><path d="M62 34h15q9 0 9 9v56q0 9-9 9H62z" fill="#a9b4b8"/>' +
      '<rect x="31" y="44" width="8" height="54" rx="4" fill="#eef2f3"/>' +
      '<path d="M22 38q-2-16 14-15 6-12 20-7 14-5 19 6 16 1 12 16-7 8-14 1-7 9-15 1-8 8-16 0-12 8-20-2z" fill="' + liquid + '"/>');
  }

  window.ART = {
    cider: glass('#d99a2b', '<circle cx="86" cy="96" r="19" fill="#c8322b"/><path d="M94 79a19 19 0 0 1-12 36 24 24 0 0 0 12-36z" fill="#8f1f22"/><path d="M86 79q0-9 6-12" stroke="#5b3a1d" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="89" rx="4" ry="6" fill="#ef8a7c"/>'),
    seawater: glass('#2f8fa8', '<path d="M37 48q6-7 12 0t12 0 12 0 10 0v8q-5 5-10 0t-12 0-12 0-11 0z" fill="#8fd0dc"/>'),
    vinegar: svg('<path d="M50 24h20v18q14 7 14 24v36q0 8-8 8H44q-8 0-8-8V66q0-17 14-24z" fill="#8d3b2a"/>' +
      '<path d="M62 24h8v18q14 7 14 24v36q0 8-8 8H66q6-40-4-68z" fill="#6a2820"/><rect x="48" y="10" width="24" height="17" rx="4" fill="#d5a567"/>' +
      '<rect x="36" y="68" width="48" height="26" fill="#f4ead2"/><path d="M44 77h32M44 85h22" stroke="#8a6d4a" stroke-width="3" stroke-linecap="round"/><path d="M44 58q1-6 6-9" stroke="#d98a72" stroke-width="5" stroke-linecap="round" fill="none"/>'),
    citrus: svg('<circle cx="44" cy="48" r="32" fill="#f28c1b"/><path d="M60 20a32 32 0 0 1-30 57 40 40 0 0 0 30-57z" fill="#d06f0c"/>' +
      '<path d="M44 17q8-13 24-9-6 13-24 9z" fill="#3f8a3a"/><ellipse cx="33" cy="36" rx="7" ry="9" fill="#ffb95c"/>' +
      '<path d="M50 86q-4-6 3-9 14-18 36-13 16 4 19 16 6 2 4 8-2 4-7 4-13 17-34 13-16-4-21-19z" fill="#f7d32b"/>' +
      '<path d="M108 80q6 2 4 8-2 4-7 4-13 17-34 13-10-2-15-9 32 6 52-16z" fill="#dcae12"/><path d="M66 76q8-7 18-5" stroke="#fff3a6" stroke-width="5" stroke-linecap="round" fill="none"/>'),
    biscuit: svg('<path d="M60 14q8 5 16 5 8 2 12 10 8 5 11 13 5 8 4 18 1 10-4 18-3 9-11 13-4 8-13 10-7 5-15 5t-15-5q-9-2-13-10-8-4-11-13-5-8-4-18-1-10 4-18 3-8 11-13 4-8 12-10 8 0 16-5z" fill="#d9ab68"/>' +
      '<path d="M88 29q8 5 11 13 5 8 4 18 1 10-4 18-3 9-11 13-4 8-13 10-7 5-15 5t-15-5q-6-1-9-5 62 2 52-67z" fill="#b98644"/>' +
      [[42, 42], [60, 38], [78, 42], [38, 60], [60, 60], [82, 60], [42, 78], [60, 82], [78, 78]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="#7e5526"/>'; }).join('')),
    strawberry: svg('<path d="M60 110Q20 84 22 52q3-20 22-20 9 0 16 6 7-6 16-6 19 0 22 20 2 32-38 58z" fill="#d92b3a"/>' +
      '<path d="M76 32q19 0 22 20 2 32-38 58 30-38 16-78z" fill="#a81a2d"/>' +
      '<path d="M60 40Q46 48 32 36q12-2 16-8-8-6-8-14 14 2 20 12 6-10 20-12 0 8-8 14 4 6 16 8-14 12-28 4z" fill="#3f8a3a"/>' +
      [[38, 58], [54, 56], [70, 58], [46, 72], [62, 74], [78, 70], [54, 88], [68, 88]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.2" ry="3.4" fill="#ffd98a"/>'; }).join('')),
    broccoli: svg('<path d="M50 62h22l-3 14q8-2 14-10l8 6q-10 14-22 18v14q0 6-9 6t-9-6V92q-12-3-22-16l8-7q6 8 14 9z" fill="#a9c86a"/><path d="M62 62h10l-3 14q8-2 14-10l8 6q-10 14-22 18v14q0 6-9 6 6-20 2-48z" fill="#82a546"/>' +
      '<circle cx="34" cy="54" r="20" fill="#3b8b3f"/><circle cx="60" cy="36" r="25" fill="#48a04c"/><circle cx="87" cy="54" r="20" fill="#2d7033"/><path d="M36 64q26 12 48 0v8q-24 8-48 0z" fill="#2d7033"/>' +
      '<circle cx="50" cy="28" r="7" fill="#74c274"/><circle cx="66" cy="22" r="5" fill="#74c274"/><circle cx="27" cy="47" r="5" fill="#74c274"/><circle cx="62" cy="42" r="4" fill="#74c274"/>'),
    pepper: svg('<path d="M60 36Q46 24 33 32q-15 9-9 36 5 30 20 38 8 3 16-3 8 6 16 3 15-8 20-38 6-27-9-36-13-8-27 4z" fill="#d5281f"/>' +
      '<path d="M87 32q15 9 9 36-5 30-20 38-8 3-16-3 20-22 18-73 5-1 9 2z" fill="#a01a18"/><path d="M60 38q-7 30 0 64" stroke="#a01a18" stroke-width="3" fill="none"/>' +
      '<path d="M56 34q2-14-6-20l9-5q8 9 8 25z" fill="#3f8a3a"/><path d="M36 44q-6 10-1 30" stroke="#ff8f7d" stroke-width="7" stroke-linecap="round" fill="none"/>'),
    meat: svg('<path d="M20 66q-6-34 30-42 40-6 50 24 6 34-32 46-40 6-48-28z" fill="#8f3a35"/><path d="M100 48q6 34-32 46-40 6-48-28 10 16 38 12 36-6 42-30z" fill="#6b2525"/>' +
      '<path d="M32 58q-2-20 22-24 28-4 34 12 0 16-26 22-26 4-30-10z" fill="#c2625a"/><circle cx="52" cy="50" r="10" fill="#f3e6d2"/><circle cx="52" cy="50" r="4.5" fill="#c9a98a"/>' +
      '<path d="M68 42l8 4M66 54l12-2" stroke="#f0cfc4" stroke-width="4" stroke-linecap="round"/>'),
    hat: svg('<path d="M22 80q0-50 38-50t38 50z" fill="#3d6fa8"/><path d="M66 30q32 4 32 50H74q4-30-8-50z" fill="#2b5080"/><rect x="14" y="76" width="92" height="22" rx="11" fill="#f0c24b"/><path d="M80 76h15q11 0 11 11t-11 11H72z" fill="#cf9c25"/>' +
      '<circle cx="60" cy="24" r="13" fill="#f0c24b"/><path d="M34 70q2-22 14-28" stroke="#7fa9d8" stroke-width="6" stroke-linecap="round" fill="none"/>'),
    nose: svg('<circle cx="60" cy="58" r="42" fill="#e8b184"/><path d="M78 20a42 42 0 0 1-40 74 52 52 0 0 0 40-74z" fill="#cf9264"/><path d="M20 48q2-36 40-36t40 36q-14-16-40-16T20 48z" fill="#5a3825"/>' +
      '<path d="M36 52l12 5-12 5M84 52l-12 5 12 5" stroke="#3a2418" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="60" cy="68" rx="7" ry="9" fill="#d98d62"/>' +
      '<path d="M50 84q10-6 20 0" stroke="#7d3a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 112q-4-20 2-38 3-6 8-2l-1 16 5-1 2-14q5-3 7 3 2 20-5 36z" fill="#f3c59d" stroke="#b9794c" stroke-width="2"/>'),
    mug: mug('#fff8e4'),
    stone: svg('<path d="M12 76q2-34 40-42 44-4 54 34 4 28-24 32H34Q12 100 12 76z" fill="#8b9499"/><path d="M78 38q24 8 28 30 4 28-24 32H48q44-12 30-62z" fill="#666f75"/><path d="M30 66q6-14 22-17" stroke="#c3cacd" stroke-width="8" stroke-linecap="round" fill="none"/>'),
    cannonOff: svg('<path d="M22 44l70-14q14 2 14 18t-14 18L26 76Q10 74 10 60t12-16z" fill="#d9a92f"/><path d="M12 66l92-14q-2 12-12 14L26 76q-10 0-14-10z" fill="#a97d18"/><circle cx="44" cy="88" r="20" fill="#5a3621"/><circle cx="44" cy="88" r="7" fill="#d9a92f"/><circle cx="94" cy="92" r="22" fill="#c8322b"/><path d="M83 92h22" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'),
    wind: svg('<path d="M10 46h62q18 0 18-14t-14-14M10 66h84q16 0 16 15t-15 15M10 86h42q12 0 12 11t-10 11" fill="none" stroke="#2b5080" stroke-width="10" stroke-linecap="round"/>'),
    restart: svg('<path d="M28 44a40 40 0 1 1-6 32" fill="none" stroke="#1b2427" stroke-width="11" stroke-linecap="round"/><path d="M24 16v32h32" fill="none" stroke="#1b2427" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>')
  };

  // ---------- The pump puzzle: an invented bit of town, not the real map ----------
  var pumps = [[205, 150], [560, 285], [815, 130]];
  var dots = [
    [470, 190], [520, 190], [640, 200], [600, 190], [445, 235], [690, 240], [455, 345], [500, 375], [545, 375], [590, 378], [640, 372], [685, 350], [690, 300], [440, 300], [560, 195], [735, 350], [480, 235], [650, 235],
    [255, 235], [120, 195], [860, 225], [330, 380]
  ];
  window.ART.map = function () {
    var blocks = [[20, 20, 145, 80], [250, 20, 170, 80], [500, 20, 250, 80], [860, 20, 120, 60], [20, 200, 145, 100], [250, 205, 150, 90], [430, 165, 90, 100], [600, 165, 130, 90], [800, 200, 180, 100], [20, 350, 380, 130], [430, 330, 330, 150], [800, 350, 180, 130]];
    return '<svg class="town" viewBox="0 0 1000 500" role="group" aria-label="A town with three water pumps">' +
      '<rect width="1000" height="500" fill="#ead9bd"/>' +
      blocks.map(function (b) { return '<rect x="' + (b[0] + 6) + '" y="' + (b[1] + 8) + '" width="' + b[2] + '" height="' + b[3] + '" rx="6" fill="#cdb68f"/><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="6" fill="#b98d6b"/><path d="M' + (b[0] + 10) + ' ' + (b[1] + b[3] / 2) + 'h' + (b[2] - 20) + '" stroke="#a37755" stroke-width="4"/>'; }).join('') +
      dots.map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="12" fill="#d6202a" stroke="#fff" stroke-width="3"/>'; }).join('') +
      pumps.map(function (p, i) {
        return '<g class="pump" role="button" tabindex="0" data-pump="' + i + '" aria-label="Pump ' + (i + 1) + '" transform="translate(' + p[0] + ' ' + p[1] + ')">' +
          '<circle r="62" fill="transparent"/><circle class="halo" r="46" fill="#fff"/><path d="M-10-26h20v52h-20z" fill="#1769aa"/><path d="M2-26h8v52H2z" fill="#0e4a7c"/><path d="M-14-32h28v9h-28zM-18 24h36v8h-36z" fill="#0e4a7c"/>' +
          '<path d="M10-12q15-2 15 12" stroke="#1769aa" stroke-width="7" fill="none"/><path d="M-10-16q-17 0-19 26" stroke="#0e4a7c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M25 8q6 9 0 12-6-3 0-12z" fill="#4db4e6"/></g>';
      }).join('') + '</svg>';
  };
  window.ART.badPump = 1;

  // ---------- The ship toy ----------
  window.ART.ship = function (stones, cannons) {
    var s = '', c = '', i;
    for (i = 0; i < stones; i++) s += '<g transform="translate(' + (424 + i * 38) + ' ' + (352 - (i % 2) * 5) + ')"><ellipse rx="21" ry="15" fill="#8b9499"/><path d="M8-14a21 15 0 0 1-20 26 26 20 0 0 0 20-26z" fill="#666f75"/><ellipse cx="-7" cy="-6" rx="6" ry="3" fill="#b9c1c5"/></g>';
    for (i = 0; i < cannons; i++) c += '<g transform="translate(' + (348 + i * 58) + ' 224)"><rect x="-17" y="-15" width="34" height="30" rx="3" fill="#3a2114"/><circle r="11" fill="#e0b13c"/><circle r="6" fill="#2a1a10"/><path d="M-8-6a11 11 0 0 1 8-5" stroke="#fff0b8" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    return '<svg class="harbor" viewBox="0 0 1000 470" aria-hidden="true">' +
      '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7cc4dd"/><stop offset="1" stop-color="#d8eef0"/></linearGradient></defs>' +
      '<rect width="1000" height="470" fill="url(#sky)"/><path d="M0 268q120-52 240-26t260-6 250 4 250-14v80H0z" fill="#9dbfae"/><path d="M0 285q160-30 320-10t330-6 350-4v60H0z" fill="#7aa694"/>' +
      '<path d="M0 306h1000v164H0z" fill="#2b8299"/>' +
      '<g class="hull">' +
        '<path d="M394 196V52M500 196V22M606 196V52" stroke="#5a3621" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M352 70h84q16 44 0 84h-84q14-42 0-84zM448 40h104q20 56 0 112H448q18-56 0-112zM564 70h84q16 44 0 84h-84q14-42 0-84z" fill="#fbf5e6"/>' +
        '<path d="M414 70h22q16 44 0 84h-22q12-42 0-84zM526 40h26q20 56 0 112h-26q16-56 0-112zM626 70h22q16 44 0 84h-22q12-42 0-84z" fill="#dccfb2"/>' +
        '<path d="M500 22h46l-12 10 12 10h-46z" fill="#f2c230"/>' +
        '<path d="M292 190h380l24-44h40q0 120-66 190-20 44-70 44H410q-60 0-84-60-22-60-34-130z" fill="#8a5230"/>' +
        '<path d="M356 318h290q-22 52-66 52H414q-40 0-58-52z" fill="#4b2b1a"/>' +
        '<path d="M292 190h380l24-44h40l-3 24h-25l-22 40H296z" fill="#c23a2c"/><path d="M299 254h414M312 286h386" stroke="#6b3d22" stroke-width="5"/>' +
        '<path d="M712 160v40M726 160v30" stroke="#f2c230" stroke-width="6" stroke-linecap="round"/>' + c + s +
      '</g>' +
      '<path class="water" d="M-60 334q35-18 70 0t70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0v150H-60z" fill="#1f6f8b" opacity=".62"/>' +
      '<g class="gust" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M40 90h190q34 0 34-26t-26-24"/><path d="M20 140h270"/><path d="M70 188h150q30 0 30 22t-22 22"/></g></svg>';
  };
})();
