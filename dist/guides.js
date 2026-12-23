'use strict';
(() => {
  const stories = {
    flagler: ['Beachside, Ocean Palm, Venice Park', 'Start with your route to the beach. Walk from the house to the nearest public access, then compare a beachside block with a canal home or a mainland neighborhood.'],
    palm: ['Pine Lakes, W section, Grand Haven', 'Use the color map to find a letter section or browse the full list for canals, condos and planned communities. If you’re bringing a boat, I can check the route from a dock to the Intracoastal.'],
    ormond: ['The Trails, Plantation Bay, beachside', 'Compare beachside streets with the oak-lined neighborhoods west of the Halifax River. Try the drive across the Granada Bridge at the time you usually commute.'],
    bunnell: ['Grand Reserve, Mondex, Bimini', 'Explore in-town homes, golf communities and larger lots in western Flagler County. For a parcel outside town, start with road access, utilities and space for your floor plan.'],
    augustine: ['Lincolnville, Davis Shores, Palencia', 'Start in the historic center, cross to Anastasia Island or browse new communities farther inland. For a home downtown, check parking and renovation plans early.'],
    daytona: ['Beachside, LPGA, Pelican Bay', 'Compare oceanfront condos, streets near the Halifax River and new builds west of I-95. For a condo, I’ll help you review dues, reserves and planned assessments.']
  };
  const groups = { ...window.coastalAreas, palm: window.palmAreas };
  const cities = Array.from(document.querySelectorAll('#areas a'), link => {
    const id = link.dataset.city;
    const name = link.textContent.trim();
    const city = {id, name, hash:link.hash, places:groups[id]};
    $('city-switch').add(new Option(name, id));
    $('build-area').add(new Option(name, id));
    return city;
  });
  const cityById = id => cities.find(c => c.id === id);
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/\bsaint\b/g,'st').replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const matches = (query, value) => {
    const key = normalize(value);
    return normalize(query).split(' ').every(word => key.includes(word));
  };
  const uniqueSorted = items => [...new Set(items)].sort((a,b) => a.localeCompare(b));
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const external = (name, url) => {
    const a = element('a', name, 'text');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', name+' (opens in a new tab)');
    return a;
  };
  // Disambiguate common subdivision names when visitors use the home page search.
  for (const city of cities) {
    $('locations').append(new Option('', city.name));
    for (const place of city.places) {
      const label = place.code ? displaySection(place) : place.name;
      $('locations').append(new Option('', label+', '+city.name));
    }
  }
  let current;
  let highlight;
  const selected = new Set();
  const maxPlaces = 6;
  function displaySection(p) { return p.name.replace(/ \([A-Z]+\)$/, '')+' · '+p.group; }

  function updateChoices() {
    const choices = $('choices');
    choices.replaceChildren();
    for (const name of selected) {
      const place=current.places.find(p=>p.name===name);
      const remove = element('button', (place.code ? displaySection(place) : name)+' ×', 'choice');
      remove.setAttribute('aria-label','Remove '+name);
      remove.onclick = () => {
        toggle(name);
        (choices.firstElementChild || $('city-request')).focus({preventScroll:true});
      };
      choices.append(remove);
    }
    $('choice-heading').textContent = selected.size
      ? (selected.size===maxPlaces ? 'Six selected. Remove one to add another.' : selected.size+' selected in '+current.name)
      : 'Choose up to six places or request the whole area.';
    $('city-request').textContent = selected.size ? 'Request listings' : 'Request '+current.name+' listings';
    $('clear-choices').hidden = !selected.size;
    for (const btn of $('neighborhood-list').querySelectorAll('button[data-place]')) {
      btn.setAttribute('aria-pressed', String(selected.has(btn.dataset.place)));
    }
    if (highlight) highlight([...selected]);
  }
  function toggle(name) {
    if (selected.has(name)) selected.delete(name);
    else if (selected.size < maxPlaces) selected.add(name);
    else {
      $('choice-heading').textContent = 'Remove one of your six selections to add '+name+'.';
      if (highlight) highlight([...selected]);
      return;
    }
    updateChoices();
  }
  $('choice-heading').setAttribute('role','status');
  $('clear-choices').onclick = () => {selected.clear(); updateChoices()};
  $('city-request').onclick = () => {
    const places = current.places.filter(p=>selected.has(p.name)).map(p=>p.code ? displaySection(p) : p.name);
    requestListings(current.name + (places.length ? ' area — '+places.join(', ') : ' area'));
  };

  function renderDirectory() {
    const term = $('neighborhood').value.trim();
    const filter = $('district').value;
    const items = current.places.filter(p => {
      if (filter && (p.code ? 'Letter sections' : p.group) !== filter) return false;
      const code = normalize(term).replace(/\bsection\b/g,'').trim();
      if (current.id==='palm' && /^(b|bl|c|e|f|k|l|ll|p|p1|p2|r|s|u|w|z)$/.test(code)) {
        return p.code && (code==='p' ? p.code.startsWith('P') : p.code===code.toUpperCase());
      }
      return matches(term,[p.name, p.group, p.aliases || ''].join(' '));
    });
    const list = $('neighborhood-list');
    list.replaceChildren();
    list.scrollTop = 0;
    $('place-count').textContent = items.length+' '+(items.length===1?'place':'places');
    $('clear-place').hidden = !term && !filter;
    for (const item of items) {
      const btn = element('button','', 'place');
      btn.dataset.place = item.name;
      btn.setAttribute('aria-pressed', String(selected.has(item.name)));
      btn.append(element('span',item.name), element('small',item.group));
      btn.onclick = () => toggle(item.name);
      list.append(btn);
    }
    if (!items.length) {
      const empty = element('div','No matches for those filters. Try another name or ask Paul about this location.', 'empty');
      const ask = element('button', 'Ask about this area', 'text');
      ask.onclick = () => requestListings(current.name + (term?' area — '+term:' area'));
      empty.append(ask);
      list.append(empty);
    }
  }
  function resetDirectory() {
    $('neighborhood').value = '';
    $('district').value = '';
    renderDirectory();
  }
  $('neighborhood').oninput = $('district').onchange = renderDirectory;
  $('clear-place').onclick = () => {resetDirectory(); $('neighborhood').focus()};
  $('city-switch').onchange = e => {location.hash=cityById(e.target.value).hash};
  function openCity(city, map) {
    $('overview').hidden=true;
    $('guide').hidden=false;
    if (current !== city) {
      current=city;
      selected.clear();
      highlight=null;
      $('palm-map').replaceChildren();
      $('city-switch').value=city.id;
      $('city-title').textContent=city.name;
      $('city-story').textContent=stories[city.id][1];
      $('neighborhood').placeholder=stories[city.id][0];
      $('district').replaceChildren(new Option('All areas',''));
      const names=uniqueSorted(city.places.filter(p=>!p.code).map(p=>p.group));
      if (city.id==='palm') names.unshift('Letter sections');
      names.forEach(group => $('district').add(new Option(group, group)));
      $('local-maps').replaceChildren(...(window.areaSources[city.id] || []).map(src => external(src.label,src.url)));
      resetDirectory();
    }
    $('palm-tabs').hidden=city.id!=='palm';
    $('list-tab').setAttribute('aria-current',String(!map));
    $('map-tab').setAttribute('aria-current',String(map));
    $('palm-map').hidden=!map;
    $('directory').hidden=map;
    if (map && !highlight) highlight=window.mountPalmMap($('palm-map'),toggle);
    updateChoices();
    $('city-title').focus({preventScroll:true});
    $('communities').scrollIntoView({block:'start'});
  }
  function route() {
    const map=location.hash==='#palm-coast-map';
    const city=map ? cityById('palm') : cities.find(c=>location.hash===c.hash);
    if (city) return openCity(city,map);
    if (location.hash==='#communities' || !location.hash || location.hash==='#home') {
      const returning=!$('guide').hidden;
      $('guide').hidden=true;
      $('overview').hidden=false;
      if (returning && location.hash==='#communities') {
        document.querySelector('[data-city="'+current.id+'"]').focus({preventScroll:true});
        $('communities').scrollIntoView({block:'start'});
      }
    }
  }
  window.addEventListener('hashchange',route);
  route();

  // Start with one option per area, then keep the directory's local ordering.
  const builds=[...window.newBuilds].sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
  const area=$('build-area'), company=$('build-company'), keyword=$('build-search');
  const inArea=b=>!area.value || b.area===area.value || b.alsoIn?.includes(area.value);
  const pageSize=6;
  let limit=pageSize;
  function companies() {
    const old=company.value;
    const options=uniqueSorted(builds.filter(inArea).map(b=>b.builder));
    company.replaceChildren(new Option('All builders',''));
    options.forEach(name=>company.add(new Option(name,name)));
    if (options.includes(old)) company.value=old;
  }
  function question(build) {
    if (build) return build.location+'\nCommunity: '+build.community+'\nBuilder: '+build.builder;
    const place=area.value ? cityById(area.value).name+' area' : 'Northeast Florida';
    return place+(company.value?'\nBuilder: '+company.value:'')+(keyword.value.trim()?'\nLooking for: '+keyword.value.trim():'');
  }
  $('compare-builders').onclick=()=>requestListings(question(),true);
  function renderBuilds() {
    const filtered=builds.filter(b =>
      inArea(b) && (!company.value || b.builder===company.value)
      && matches(keyword.value,[b.builder,b.community,b.location,b.type,b.status,cityById(b.area).name].join(' ')));
    const results=$('build-results');
    results.replaceChildren();
    const total=filtered.length;
    const count=new Set(filtered.map(b=>b.builder)).size;
    const shown=limit<total ? 'Showing '+limit+' of ' : '';
    $('build-count').textContent=shown+total+' '+(total===1?'option':'options')+' · '+count+' '+(count===1?'builder':'builders');
    $('build-reset').hidden=!(area.value||company.value||keyword.value);
    for (const b of filtered.slice(0,limit)) {
      const row=element('article','', 'build-row');
      const place=element('div','');
      place.append(element('h3',b.community), element('small',b.location));
      const builder=element('div','');
      builder.append(element('strong',b.builder), element('small',b.type));
      if (b.status) builder.append(element('small',b.status,'build-status'));
      const actions=element('div','', 'build-actions');
      const ask=element('button','Ask Paul for homes','btn outline');
      ask.setAttribute('aria-label','Ask Paul for homes at '+b.community+' by '+b.builder);
      ask.onclick=()=>requestListings(question(b),true);
      const plans=external('Builder site ↗',b.url);
      plans.setAttribute('aria-label',b.builder+' · '+b.community+' (opens in a new tab)');
      actions.append(ask,plans);
      row.append(place,builder,actions);
      results.append(row);
    }
    if (!total) {
      const empty=element('div','No matching communities. Try another area or ask me to check for new homes.', 'empty');
      const ask=element('button','Ask Paul', 'text');
      ask.onclick=$('compare-builders').onclick;
      empty.append(ask);
      results.append(empty);
    }
    $('next-builds').hidden=limit>=total;
    if (limit<total) $('next-builds').textContent='Show '+Math.min(pageSize,total-limit)+' more';
    $('more-builds').hidden=total<=pageSize || (limit<total && total-limit<=pageSize);
    $('more-builds').textContent=limit<total ? 'Show all '+total+' options' : 'Show fewer options';
  }
  function filterBuilds(){limit=pageSize; renderBuilds()}
  function setArea(id) {
    area.value=id;
    company.value='';
    keyword.value='';
    companies();
    filterBuilds();
  }
  area.onchange=()=>{companies();filterBuilds()};
  company.onchange=keyword.oninput=filterBuilds;
  $('build-reset').onclick=()=>{setArea('');area.focus({preventScroll:true})};
  $('city-builds').onclick=()=>setArea(current.id);
  function showBuilds(newLimit) {
    const firstNew=limit;
    limit=newLimit;
    renderBuilds();
    const row=$('build-results').children[firstNew];
    if (row) {
      row.querySelector('button').focus({preventScroll:true});
      row.scrollIntoView({block:'start'});
    } else {
      area.focus({preventScroll:true});
      area.closest('.build-filters').scrollIntoView({block:'start'});
    }
  }
  $('next-builds').onclick=()=>showBuilds(limit+pageSize);
  $('more-builds').onclick=()=>showBuilds($('next-builds').hidden ? pageSize : builds.length);
  companies();
  renderBuilds();
})();
