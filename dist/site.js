'use strict';
const $=id=>document.getElementById(id);
const config={search:'https://kokomorealtyfl.com/home-search/listings',phone:'+13865850104',email:'pauliesellsflorida@gmail.com'};
document.querySelectorAll('.mls').forEach(a=>a.href=config.search);
const shapes={
 heart:'M20.7 4.9a5.5 5.5 0 0 0-7.8 0l-.9.9-.9-.9a5.5 5.5 0 0 0-7.8 7.8L12 21l8.7-8.3a5.5 5.5 0 0 0 0-7.8Z',
 menu:'M2 5h20M2 12h20M2 19h20',close:'m5 5 14 14M5 19 19 5',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 mic:'M9 5a3 3 0 1 1 6 0v7a3 3 0 1 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',filter:'M2 7h4m4 0h12M2 17h12m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 beds:'M2 19V5M2 15h20v4M11 15V9h8q3 0 3 3v3M8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 bath:'M2 12h20M4 12v3q0 4 4 4h8q4 0 4-4v-3M7 19v2m10-2v2M5 12V5a2.5 2.5 0 0 1 5 0M8 6h4',
 size:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M3 3l18 18M3 21l18-18'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const usd=(n,digits=0)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:digits,minimumFractionDigits:digits});
const areas=[
 ['Flagler Beach','Beachside living','Start on A1A and walk from the house to the nearest beach access. A few blocks can make a big difference in your everyday routine.','Compare elevation, roof age, storm protection and insurance quotes. For a vacant lot, ask about the buildable footprint before choosing a floor plan.'],
 ['Palm Coast','Canals and new construction','Compare an established home along the canals with a new build near the coast. If you plan to boat, check the route to the Intracoastal and the clearance under bridges.','For new construction, price the lot premium, upgrades, HOA dues and any CDD fees alongside the builder’s advertised base price.'],
 ['Ormond Beach','From the ocean to the river','Drive from the beach over the Halifax River, then make time for the oak canopy along the Ormond Scenic Loop. Try the trip again during your regular commute.','For a condo, ask for the current budget, reserve information, insurance coverage and any planned assessments.']
];
const homes=[
 {id:0,area:0,zip:'32136',name:'Beachside',price:895000,beds:4,baths:3,size:2480,type:'House',tag:'Ocean view',desc:'A coastal home with two shaded porches, an open kitchen and space to rinse off after a beach day.'},
 {id:1,area:1,zip:'32164',name:'Pine Lakes',price:349900,beds:3,baths:2,size:1780,type:'House',tag:'Single family',desc:'A single-story layout with a split bedroom plan, a two-car garage and a backyard shaded by a mature oak.'},
 {id:2,area:2,zip:'32176',name:'Ormond-by-the-Sea',price:489000,beds:2,baths:2,size:1320,type:'Condo',tag:'Oceanfront',desc:'An oceanfront condo with a wide balcony, an open living space and sunrise views from the main suite.'},
 {id:3,area:1,zip:'32137',name:'Palm Harbor',price:1125000,beds:4,baths:3.5,size:3120,type:'House',tag:'Canal front',desc:'A saltwater canal home with a private dock, covered patio and pool overlooking the water.'}
];
const city=h=>areas[h.area][0];
const address=h=>h.name+' · '+city(h)+', FL '+h.zip;
const specs=h=>'<span class="specs"><span>'+icon('beds')+h.beds+' beds</span><span>'+icon('bath')+h.baths+' baths</span><span>'+icon('size')+h.size.toLocaleString('en-US')+' sqft</span></span>';
const photo=h=>'<img src="home'+h.id+'.webp" alt="Illustrative '+h.tag.toLowerCase()+' '+h.type.toLowerCase()+'">';
let favorites=new Set(),stored=true;
try{favorites=new Set(JSON.parse(localStorage.getItem('ricci-saved')||'[]').filter(id=>homes[id]))}catch{stored=false}
let criteria={},offset=0,expanded=false;
const compact=()=>matchMedia('(max-width:760px)').matches;
function filtered(){
 const f=criteria;
 return homes.filter(h=>(!f.saved||favorites.has(h.id))&&(!f.loc||[address(h),h.type,h.tag,h.desc].join(' ').toLowerCase().includes(f.loc))&&(!f.type||h.type===f.type)&&(!f.min||h.price>=f.min)&&(!f.max||h.price<=f.max)&&(!f.beds||h.beds>=f.beds)&&(!f.baths||h.baths>=f.baths)&&(!f.feature||[h.tag,h.desc].join(' ').toLowerCase().includes(f.feature)));
}
function render(){
 const rows=filtered(),f=criteria;
 const details=[f.loc,f.type,f.min&&'From '+usd(f.min),f.max&&'Up to '+usd(f.max),f.beds&&f.beds+'+ beds',f.baths&&f.baths+'+ baths',f.feature].filter(Boolean);
 const active=f.saved||details.length,limit=window.innerWidth<=990?2:3;
 $('count').textContent=favorites.size||'';
 $('heading').textContent=f.saved?'Saved homes':active?'Search results':expanded?'All homes':'Featured homes';
 $('reset').hidden=!active&&!expanded;
 $('results').textContent=(active?rows.length+' sample '+(rows.length===1?'home':'homes')+' · '+(f.saved?(stored?'Saved on this device':'Saved for this visit'):details.join(' · ')):'');
 const paging=rows.length>limit&&!compact()&&!expanded;
 document.querySelector('.arrows').hidden=!paging;
 $('all').hidden=!paging;
 const visible=paging?Array.from({length:limit},(_,i)=>rows[(offset+i)%rows.length]):rows;
 $('cards').innerHTML=visible.map(h=>'<article><button class="card" data-home="'+h.id+'"><span class="photo">'+photo(h)+'</span><span class="tag">'+h.tag+'</span><span class="money">'+usd(h.price)+'</span>'+address(h)+specs(h)+'</button><button class="round love" aria-label="Save '+h.name+' home" aria-pressed="'+favorites.has(h.id)+'" data-save="'+h.id+'">'+icon('heart')+'</button></article>').join('');
 if(!rows.length)$('cards').innerHTML='<div style="grid-column:1/-1"><p>'+(f.saved?'Tap the heart on a sample home to save it here.':'No sample homes match. Try fewer filters or check the live inventory at Kokomo Realty.')+'</p><button class="btn" data-action="clear">Show featured homes</button></div>';
}
function show(id){$('dialog').close();$(id).scrollIntoView({block:'start'})}
function apply(f){criteria=f;offset=0;expanded=!!Object.values(f).some(Boolean);render();show('homes')}
function clearSearch(){$('search').reset();$('voice').textContent='';apply({})}
$('reset').onclick=clearSearch;
$('all').onclick=()=>{expanded=true;render()};
$('prev').onclick=()=>{offset=(offset+filtered().length-1)%filtered().length;render();$('prev').focus({preventScroll:true})};
$('next').onclick=()=>{offset=(offset+1)%filtered().length;render()};
window.addEventListener('resize',render);
$('areas').innerHTML=areas.map((a,i)=>'<button class="area" data-area="'+i+'"><img loading="lazy" alt="" src="area'+i+'.webp"><span>'+a[0]+'</span></button>').join('');
function modal(label,title,html){
 $('body').innerHTML='<p class="kicker">'+label+'</p><h2 id="title">'+title+'</h2>'+html;
 if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()};
function home(h){
 modal('Sample property',usd(h.price),photo(h)+'<strong>'+address(h)+'</strong>'+specs(h)+'<p>'+h.desc+'</p><p class="fine">This fictional example is for exploring the site. For available homes, ask Paul for a similar property.</p><div class="row"><button class="btn" id="calcHome">Estimate payment</button><button class="btn outline" id="similar">Find similar homes</button></div>');
 $('calcHome').onclick=()=>{$('amount').value=h.price;calculate();show('calculator')};
 $('similar').onclick=()=>contact('buy','I’m looking for a '+h.beds+'-bedroom '+h.type.toLowerCase()+' in '+city(h)+' around '+usd(h.price)+'. Can you send me current listings?');
}
function guide(i){
 const a=areas[i];
 modal('Community guide',a[0],'<img src="area'+i+'.webp" alt=""><h3>'+a[1]+'</h3><p>'+a[2]+'</p><p>'+a[3]+'</p><div class="row"><button class="btn" id="areaHomes">See sample homes</button><button class="btn outline" id="askArea">Ask Paul about the area</button></div>');
 $('areaHomes').onclick=()=>{$('search').reset();$('query').value=a[0];apply({loc:a[0].toLowerCase()})};
 $('askArea').onclick=()=>contact('buy','I’d like to know more about buying in '+a[0]+'.');
}
function contact(intent='contact',msg=''){
 const seller=intent==='sell';
 modal('Kokomo Realty LLC',seller?'What’s my home worth?':'Contact Paul', (seller?'<p>Share your property address and recent updates. I’ll look at comparable sales and follow up with a price range and estimated net proceeds.</p>':'<p>Tell me where you’re looking and what you have in mind.</p>')+
 '<a class="text" href="tel:'+config.phone+'">Call (386) 585-0104</a><br><a class="text" href="mailto:'+config.email+'">'+config.email+'</a>'+
 '<label>Your name<input id="visitor" autocomplete="name" maxlength="80"></label>'+(seller?'<label>Property address<input autocomplete="street-address" id="street" maxlength="180"></label>':'')+
 '<label>Message<textarea id="message" rows="4" maxlength="800"></textarea></label><div class="row"><a class="btn" id="sms">Open in Messages</a><a class="btn outline" id="email">Open in email</a></div><p class="fine">Review the draft and send it in your text or email app. This form doesn’t store your details.</p>');
 $('message').value=msg||(seller?'Could you prepare a home valuation for me?':'I’d like to talk about buying, selling or building on the coast.');
 function draft(){
 const body=encodeURIComponent(['Hi Paul,',$('message').value,seller&&$('street').value?'Property: '+$('street').value:'',$('visitor').value].filter(Boolean).join('\n'));
 $('sms').href='sms:'+config.phone+(/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?')+'body='+body;
 $('email').href='mailto:'+config.email+'?subject='+encodeURIComponent(seller?'Home valuation request':'Real estate inquiry')+'&body='+body;
 }
 $('body').querySelectorAll('input,textarea').forEach(el=>el.oninput=draft);draft()
}
function menu(on){$('menu').setAttribute('aria-expanded',on);$('nav').classList.toggle('open',on)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(b!==$('menu'))menu(false);if(!b)return;
 const d=b.dataset;
 if(d.home!==undefined)home(homes[d.home]);
 if(d.area!==undefined)guide(+d.area);
 if(d.save!==undefined){
 const id=+d.save;favorites.has(id)?favorites.delete(id):favorites.add(id);
 try{localStorage.setItem('ricci-saved',JSON.stringify([...favorites]))}catch{stored=false}
 render();document.querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true})
 }
 if(d.action==='contact'||d.action==='sell')contact(d.action);
 if(d.action==='saved')apply({saved:true});
 if(d.action==='clear'||b.getAttribute('href')==='#homes')clearSearch();
 if(d.action==='privacy')modal('Kokomo Realty LLC','Privacy & site details','<p>Saved examples stay in this browser. Tap the heart again to remove one. Calculation amounts stay on this page.</p><p>The microphone starts only when selected. Your browser may process speech through its own online service. Type instead if you prefer.</p><p>Contact links open your phone, messaging or email app. The live search opens Kokomo Realty’s separate website, where its own privacy policy applies. Search filters and saved examples do not transfer.</p><p>All images are generated illustrations. Sample homes and their prices do not represent MLS listings.</p>');
});
render();

function payment(principal,annualRate,years){
 const r=annualRate/1200,n=12*years;
 return r===0?principal/n:principal*r/(-Math.expm1(-n*Math.log1p(r)));
}
function calculate(){
 const v=id=>+$(id).value;
 const box=$('summary');
 if(!$('loan').checkValidity()){box.textContent='Check the highlighted values. Enter 0 for any costs that don’t apply.';return}
 const cash=v('amount')*v('down')/100,principal=v('amount')-cash;
 const items=[['Principal & interest',payment(principal,v('rate'),v('term'))],['Property taxes',v('tax')/12],['Home & flood insurance',(v('ins')+v('flood'))/12],['HOA & CDD',v('hoa')+v('cdd')/12],['Mortgage insurance',v('pmi')]];
 const row=([name,n])=>'<div class="footrow"><span>'+name+'</span><span>'+usd(n,2)+'</span></div>';
 box.innerHTML='<p class="kicker">Estimated monthly cost</p><h2>'+usd(items.reduce((s,x)=>s+x[1],0),2)+'</h2><hr>'+items.map(row).join('')+'<hr>'+row(['Down payment',cash])+row(['Loan amount',principal])+(v('down')<20&&!v('pmi')?'<p class="fine">Mortgage insurance may apply. Ask your lender for the monthly amount.</p>':'');
}
$('loan').oninput=calculate;$('loan').onreset=()=>setTimeout(calculate,0);$('loan').onsubmit=e=>e.preventDefault();calculate();
function parse(str){
 const t=str.toLowerCase().replace(/[$,]/g,'').replace(/\.$/,'').replace(/\b(one|two|three|four|five)\b/g,x=>['','one','two','three','four','five'].indexOf(x));
 const loc=[...homes.map(h=>h.name),...areas.map(a=>a[0]),...homes.map(h=>h.zip),'ormond','flagler','canal'].map(x=>x.toLowerCase()).find(x=>t.includes(x));
 const price=t.match(/(?:under|below|up to|max(?:imum)?|less than)\s*(\d+\.?\d*)\s*(k|thousand|m(?:illion)?)?/);
 const max=price?+price[1]*({k:1000,thousand:1000,m:1000000,million:1000000}[price[2]]||1):+$('price').value;
 const beds=+(t.match(/(\d+)\+?[- ]*(?:bed|br)/)?.[1]||$('beds').value);
 const baths=+(t.match(/(\d+\.?\d*)\+?[- ]*bath/)?.[1]||0);
 const type=t.includes('condo')?'Condo':/single family|house/.test(t)?'House':'';
 const feature=['oceanfront','ocean view','waterfront','pool','canal'].find(x=>t.includes(x));
 const rest=t.replace(/(?:under|below|up to|max(?:imum)?|less than)\s*\d+\.?\d*\s*(?:k|thousand|million)?/g,'').replace(/\d+\.?\d*\+?[- ]*(?:bedrooms?|beds?|br|bathrooms?|baths?)/g,'').replace(/oceanfront|ocean view|waterfront|pool|canal|single family|condos?|houses?|\b(show|for|find|me|a|homes?|with|in|near|please|search|all|listings?|sale|fl|florida)\b/g,' ').trim();
 return {loc:loc||rest,max,beds,baths,type,feature:feature==='waterfront'?'water':feature};
}
function command(){
 const q=$('query').value.trim();
 $('voice').textContent='';
 if(/mortgage|calculator|monthly payment/i.test(q))return show('calculator');
 if(/saved|favorites/i.test(q))return apply({saved:true});
 if(/contact|call paul/i.test(q))return contact();
 if(/^(sell|valuation)/i.test(q))return contact('sell');
 if(/communities|neighborhoods/i.test(q))return show('communities');
 apply(parse(q));
}
$('search').onsubmit=e=>{e.preventDefault();command()};
let listening;
$('mic').onclick=()=>{
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const fallback=()=>{$('voice').textContent='Use keyboard dictation or type a search like “Palm Coast under $500k”.';$('query').focus()};
 if(listening){listening.stop();return}
 if(!Recognition)return fallback();
 try{
 const r=listening=new Recognition();r.lang='en-US';
 r.onstart=()=>{$('mic').classList.add('on');$('voice').textContent='Listening… Try “three bedrooms in Palm Coast” or “mortgage calculator”.'};
 r.onerror=fallback;
 r.onresult=e=>{$('query').value=e.results[0][0].transcript;command()};
 r.onend=()=>{listening=null;$('mic').classList.remove('on');if($('voice').textContent.startsWith('Listening'))fallback()};
 r.start();
 }catch{listening=null;fallback()}
};
$('filter').onclick=()=>{
 const f=criteria;
 const n=(id,label,val)=>'<label>'+label+'<input type="number" min="0" step="any" id="'+id+'" value="'+(val||'')+'" placeholder="Any"></label>';
 modal('Sample listings','Filter homes','<form id="adjust"><label>City or neighborhood<input id="where" list="locations" placeholder="All areas"></label><datalist id="locations">'+[...areas.map(a=>a[0]),...homes.map(h=>h.name)].map(a=>'<option>'+a+'</option>').join('')+'</datalist><div class="fields">'+n('lo','Min price ($)',f.min)+n('hi','Max price ($)',f.max)+n('br','Min beds',f.beds)+n('ba','Min baths',f.baths)+'</div><label>Property type<select id="kind"><option value="">Any</option><option>House</option><option>Condo</option></select></label><div class="row"><button class="btn">Apply filters</button><button type="button" class="btn outline" data-action="clear">Clear all</button></div></form>');
 $('where').value=f.loc||'';$('kind').value=f.type||'';
 $('adjust').onsubmit=e=>{
 e.preventDefault();
 const min=+$('lo').value,max=+$('hi').value,beds=+$('br').value;
 if(max&&min>max){$('hi').setCustomValidity('Enter a maximum above the minimum.');$('hi').reportValidity();$('hi').oninput=()=>$('hi').setCustomValidity('');return}
 $('search').reset();$('query').value=$('where').value.trim();
 for(const [id,value] of [['beds',beds],['price',max]])if(value){if(![...$(id).options].some(o=>o.value==value))$(id).add(new Option(id==='beds'?value+'+ beds':usd(value),value));$(id).value=value}
 apply({loc:$('query').value.toLowerCase(),min,max,beds,baths:+$('ba').value,type:$('kind').value})
 };
};
document.querySelectorAll('[data-loc]').forEach(b=>b.onclick=()=>{$('search').reset();$('query').value=b.textContent;command()});

if(location.hash==='#valuation')contact('sell');
if(location.hash==='#contact')contact();
