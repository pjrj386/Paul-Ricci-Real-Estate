// City of Palm Coast IT/GIS, Neighborhood Letter Sections (27), Section field.
// EPSG:2236 survey feet. Simplified at 180 ft and rounded to a 100 ft grid.
// x = (easting - 560000) / 100, y = (1934000 - northing) / 100.
// Roads and shoreline are generalized orientation cues from the city street map.
(() => {
  const layer = 'https://gis.palmcoast.gov/hosting/rest/services/External/stormwater_data_read_only/MapServer/27';
  const streets = 'https://docs.palmcoastgov.com/departments/gis/maps/streetmap.pdf';

  // Section code → fill, light-background flag, label position, outline.
  const zones = {
    L:  ['e3b766',1,112,150,'M132,119 137,122 167,187 163,200 118,188 86,183 79,184 75,164 70,154 68,126 86,122 90,117 107,112 119,118Z'],
    B:  ['177468',0,190,288,'M159,199 173,196 232,302 251,342 243,353 224,359 212,354 208,357 194,354 191,358 191,364 180,364 180,361 147,361 147,343 171,309 152,284 147,257 143,248 121,221 115,206 116,197 118,188Z'],
    F:  ['8562a7',0,242,253,'M234,189 239,191 245,189 267,254 273,259 285,257 299,287 303,305 304,325 311,347 289,359 282,351 262,346 235,285 230,287 227,282 222,279 209,254 211,251 208,247 212,238 200,216 220,199 220,192 215,183 218,181Z'],
    C:  ['3b7aaa',0,306,260,'M328,239 328,241 322,245 329,250 339,271 350,270 357,290 350,299 352,316 346,328 342,332 311,347 304,325 303,305 296,280 285,257 273,259 267,254 247,194 283,181 287,173 301,179 309,176Z'],
    W:  ['9bc46b',1,177,430,'M157,372 173,372 203,378 209,383 203,393 213,400 221,391 233,405 244,432 244,470 248,492 233,496 218,496 160,476 128,475 126,449 129,437 122,407 125,377 122,368 147,367Z'],
    P1: ['b74c31',0,271,434,'M221,391 229,386 244,387 249,382 263,379 279,387 305,435 312,456 311,467 288,473 248,492 244,470 244,428 236,410Z'],
    BL: ['b34c64',0,317,378,'M325,354 335,354 339,365 347,370 368,365 354,373 343,370 343,374 338,376 340,380 336,380 341,391 337,393 340,396 342,395 325,402 303,398 293,404 289,398 298,390 299,383 301,388 304,387 297,374 295,380 287,373 284,371 288,364 290,368 294,367 293,360 300,358 305,367 309,363 306,359 311,357 311,355Z'],
    R:  ['27517d',0,185,530,'M128,475 160,476 218,496 233,496 248,492 262,531 262,567 121,568Z'],
    P2: ['71c1a9',1,294,528,'M248,492 288,473 311,467 319,478 328,504 322,520 323,566 262,567 262,532Z'],
    E:  ['6d772e',0,219,604,'M174,576 262,575 261,587 255,601 261,623 256,647 251,647 251,634 201,636 201,623 175,623Z'],
    Z:  ['e39951',1,246,690,'M254,658 250,677 268,738 278,759 279,769 254,762 243,712 234,715 224,662 239,661 238,655 255,653Z'],
    LL: ['48aec3',1,296,747,'M268,738 304,725 324,753 302,769 283,771 279,769 278,759Z'],
    K:  ['92425e',0,231,774,'M266,824 266,832 224,800 202,763 203,743 225,738 254,762 258,794 261,795 263,801Z'],
    U:  ['b397d3',1,382,713,'M353,647 355,654 376,650 393,693 417,769 404,772 384,767 386,758 381,741 345,647Z'],
    S:  ['265d43',0,401,826,'M401,772 417,769 453,869 387,869 387,863 374,863 374,870 361,870 361,863 367,863 367,857 361,857 361,851 348,851 347,837 341,837 342,848 335,848 335,857 329,858 328,845 316,845 316,857 312,858 312,871 305,871 289,850 269,835 270,831 300,828 305,831 307,846 360,818 375,794 384,767Z']
  };

  const coast = `
    <rect x="-44" y="64" width="652" height="842" fill="#f4f1e9"/>
    <path fill="#e1e8d8" d="M-44 64H35L16 156L32 208L3 293L8 383L-20 428L-44 425Z M304 420L334 407L385 414L430 512L422 543L447 628L400 630L386 567L362 556L334 508Z M440 666L534 659L608 761V906H486Z M-44 414L-10 447L4 545L-11 566L-44 577Z"/>
    <path fill="#b5d9de" stroke="#fffaf0" stroke-width="8" d="M323 49Q369 159 418 265T520 481Q554 559 641 715V49Z"/>
    <path stroke="#99c6cf" stroke-width="8" fill="none" d="M260 49L302 130L337 207L361 293L381 341L398 383L430 431L498 579L562 707L619 808"/>
    <path stroke="#99c6cf" stroke-width="4" fill="none" d="M363 293L344 304L329 328L329 338L318 343 M492 563L468 550L456 515L472 568L481 601L503 634L515 677L542 701L567 730"/>
  `;

  const highways = 'M115 41L141 120Q149 152 174 197L235 303Q250 331 262 366L312 456L326 490L349 543Q366 588 376 649Q394 691 417 769L475 929 M82 43L49 133L31 198L35 297Q31 348 55 403L81 476Q88 504 83 531L73 598Q69 643 100 681L181 767L225 804L275 845L367 914 M-61 650L34 639L72 640L100 681L158 649L225 643L627 643';
  const roads = 'M41 371L148 364L251 365L286 356L312 352Q343 345 361 293L413 277 M31 198L85 184L118 188L163 200L185 192L202 202L218 181 M118 188L117 205L147 253L149 281L173 308L146 343L147 365 M208 365L224 395L244 433L244 470L248 492L262 531L262 575L258 630L251 677L278 759L267 836 M82 475L159 476L218 496L248 492L288 473 M121 570L261 571L323 569L357 567 M342 643L382 765L375 794L360 818L307 846L303 863 M319 54L357 154L397 255L428 326L493 451L536 560L614 710';
  const routes = `
    <g pointer-events="none" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${roads}" stroke="#a1a194" stroke-width="4"/>
      <path d="${roads}" stroke="#fff" stroke-width="2.5"/>
      <path d="${highways}" stroke="#fff" stroke-width="8"/>
      <path d="${highways}" stroke="#788a90" stroke-width="4"/>
    </g>
    <g fill="#284955" text-anchor="middle" font-size="19" font-weight="700" pointer-events="none">
      <text x="490" y="285" font-family="CG,Georgia,serif" font-size="29" font-style="italic" font-weight="400" transform="rotate(63 490 285)">Atlantic Ocean</text>
      <g paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round">
        <text x="140" y="371">Palm Coast Pkwy</text>
        <text x="438" y="650">SR 100</text>
        <text x="80" y="524">US 1</text>
        <text x="365" y="604">I-95</text>
        <text x="143" y="112">I-95</text>
        <text x="456" y="398">A1A</text>
      </g>
      <g fill="#566b6a" font-size="17" letter-spacing="1.3">
        <text x="309" y="600">TOWN</text><text x="309" y="620">CENTER</text>
        <text x="57" y="724">BUNNELL</text>
      </g>
      <text x="-6" y="111">N</text>
      <path d="M-6 116L-18 151L-6 143L6 151Z"/>
    </g>
  `;

  const style = `<style>
    .pc-sections{container-type:inline-size;min-width:0;color:#102f40}
    .pc-layout{display:grid;gap:12px;align-items:center}
    .pc-layout .pc-drawing{position:relative;background:#f4f1e9;border-radius:10px;overflow:hidden}
    .pc-layout svg{display:block;width:100%;height:auto;max-height:540px;aspect-ratio:652/842;stroke:none;fill:none;font-family:DM,sans-serif}
    .pc-layout [data-zone]{cursor:pointer}
    .pc-layout .pc-fill{stroke:#fff;stroke-width:2;fill-opacity:.84}
    .pc-layout .pc-hot .pc-fill,.pc-layout .pc-chosen .pc-fill{fill-opacity:1;stroke:#102f40;stroke-width:5}
    .pc-layout .pc-chosen circle,.pc-layout .pc-hot circle{stroke:#102f40;stroke-width:5}
    .pc-layout .pc-key{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 6px}
    .pc-key button{display:flex;align-items:center;gap:7px;line-height:1.25;font:normal .85rem/1.22 DM,Arial,sans-serif;text-align:left;padding:5px 4px;min-height:43px;border:1px solid transparent;border-radius:7px}
    .pc-key b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;flex:none;font-size:.82rem}
    .pc-key button.pc-hot{background:#ecf2f1}
    .pc-key button[aria-pressed=true]{border-color:#27505b;background:#ecf2f1;font-weight:700}
    .pc-key button:focus-visible{outline:2px solid #144751;outline-offset:-2px}
    .pc-drawing output{position:absolute;right:7px;top:7px;max-width:49%;background:#102f40;color:white;font:700 .78rem/1.25 DM,Arial,sans-serif;padding:6px 9px;border-radius:6px;text-align:center;pointer-events:none}
    .pc-drawing output:empty{display:none}
    .pc-sections .pc-hint{font:normal .91rem/1.45 DM,Arial,sans-serif;margin:0 0 12px}
    .pc-sections small{display:block;color:#50636a;font:normal .78rem/1.5 DM,Arial,sans-serif;margin-top:9px}
    .pc-sections small a{text-decoration:underline;text-underline-offset:2px}
    @container (min-width:455px) and (max-width:629px){
      .pc-layout .pc-key{grid-template-columns:repeat(3,minmax(0,1fr))}
    }
    @container (min-width:630px){
      .pc-layout{grid-template-columns:minmax(0,1.1fr) minmax(290px,1fr);gap:18px}
      .pc-layout .pc-key{gap:5px}
    }
    @container (min-width:805px){
      .pc-key button{font-size:.94rem;padding:8px;gap:10px;min-height:50px}
      .pc-key b{width:34px;height:34px}
    }
  </style>`;

  window.mountPalmMap = (container, onPick) => {
    const sections = window.palmAreas.filter(area => area.code && zones[area.code]);
    const entries = sections.map(({code, name, group}) => {
      const [fill, light, x, y, path] = zones[code];
      const title = name.replace(/ \([A-Z]+\)$/, '');
      const ink = light ? '#10242e' : '#fff';
      return {
        shape: `<g data-zone="${code}"><title>${title} · ${group}</title>
          <path class="pc-fill" fill="#${fill}" d="${path}"/></g>`,
        marker: `<g data-zone="${code}" transform="translate(${x} ${y})"><title>${title} · ${group}</title>
          <circle r="26" fill="#${fill}" stroke="white" stroke-width="3"/>
          <text text-anchor="middle" y="10" fill="${ink}" font-size="${code.length > 1 ? 26 : 30}" font-weight="700">${code}</text></g>`,
        key: `<button type="button" data-zone="${code}" aria-label="${group}, ${title}" aria-pressed="false">
          <b style="background:#${fill};color:${ink}">${code}</b>${title}</button>`
      };
    });
    container.innerHTML = `<div class="pc-sections">${style}
      <p class="pc-hint">Choose one or more sections by color or letter. Many street names begin with their section letter.</p>
      <div class="pc-layout">
        <div class="pc-drawing">
          <svg viewBox="-44 64 652 842" aria-hidden="true" focusable="false">
            ${coast}${entries.map(e => e.shape).join('')}${routes}${entries.map(e => e.marker).join('')}
          </svg>
          <output></output>
        </div>
        <div class="pc-key" role="group" aria-label="Palm Coast sections">${entries.map(e => e.key).join('')}</div>
      </div>
      <small>Approximate section boundaries and roads. <a href="${layer}" target="_blank" rel="noopener">City of Palm Coast GIS</a> · <a href="${streets}" target="_blank" rel="noopener">City street map (PDF)</a></small>
    </div>`;
    const map = container.querySelector('.pc-layout');
    const nodes = map.querySelectorAll('[data-zone]');
    const output = map.querySelector('output');
    let selected = [];
    function mark(code) {
      const area = sections.find(a => a.code === code) || (selected.length === 1 && selected[0]);
      for (const el of nodes) {
        el.classList.toggle('pc-hot', el.dataset.zone === code);
        const active = selected.some(a => a.code === el.dataset.zone);
        el.classList.toggle('pc-chosen', active);
        if (el.tagName === 'BUTTON') el.setAttribute('aria-pressed', String(active));
      }
      output.textContent = area ? area.name.replace(/ \([A-Z]+\)$/, '') + ' · ' + area.code
        : selected.length ? selected.length + ' sections selected' : '';
    }
    function select(names) {
      const chosen = new Set(Array.isArray(names) ? names : [names]);
      selected = sections.filter(area => chosen.has(area.name));
      mark();
    }
    function preview(event) {
      mark(event.target.closest('[data-zone]')?.dataset.zone);
    }
    map.addEventListener('pointerover', preview);
    map.addEventListener('pointerleave', () => mark());
    map.addEventListener('focusin', preview);
    map.addEventListener('focusout', () => mark());
    map.addEventListener('click', event => {
      const code = event.target.closest('[data-zone]')?.dataset.zone;
      const area = sections.find(a => a.code === code);
      if (!area) return;
      onPick(area.name);
    });
    return select;
  };
})();
