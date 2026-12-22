'use strict';
const $=id=>document.getElementById(id);
const config={phone:'+13865850104',email:'pauliesellsflorida@gmail.com'};
const shapes={
 menu:'M2 5h20M2 12h20M2 19h20',close:'m5 5 14 14M5 19 19 5',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 mic:'M9 5a3 3 0 1 1 6 0v7a3 3 0 1 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const usd=(n,digits=0)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:digits,minimumFractionDigits:digits});
const areas=[
 ['Flagler Beach','Beachside living','Start on A1A and walk from the house to the nearest beach access. A few blocks can make a big difference in your everyday routine.','Compare elevation, roof age, storm protection and insurance quotes. For a vacant lot, ask about the buildable footprint before choosing a floor plan.'],
 ['Palm Coast','Canals and new construction','Compare an established home along the canals with a new build near the coast. If you plan to boat, check the route to the Intracoastal and the clearance under bridges.','For new construction, price the lot premium, upgrades, HOA dues and any CDD fees alongside the builder’s advertised base price.'],
 ['Ormond Beach','From the ocean to the river','Drive from the beach over the Halifax River, then make time for the oak canopy along the Ormond Scenic Loop. Try the trip again during your regular commute.','For a condo, ask for the current budget, reserve information, insurance coverage and any planned assessments.']
];
const neighborhoods=Array.from(document.querySelectorAll('[data-loc]'));
for(const place of [...areas.map(a=>a[0]), ...neighborhoods.map(b=>b.textContent)]){
 const option=document.createElement('option');
 option.value=place;
 $('locations').append(option);
}
function show(id){$('dialog').close();$(id).scrollIntoView({block:'start'})}
$('areas').innerHTML=areas.map((a,i)=>'<button class="area" data-area="'+i+'"><img loading="lazy" alt="" src="area'+i+'.webp"><span>'+a[0]+'</span></button>').join('');
function modal(label,title,html){
 $('body').innerHTML='<p class="kicker">'+label+'</p><h2 id="title">'+title+'</h2>'+html;
 if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()};
function requestListings(place){
 const price=Number($('price').value);
 const beds=Number($('beds').value);
 const details=[
  place && 'Area: '+place,
  price && 'Maximum price: '+usd(price),
  beds && 'Bedrooms: '+beds+'+'
 ].filter(Boolean);
 const intro='Could you send me current MLS listings'+(details.length?' that match these preferences?':' on the Northeast Florida coast?');
 contact('buy',[intro,...details].join('\n'));
}
function guide(i){
 const a=areas[i];
 modal('Community guide',a[0],'<img src="area'+i+'.webp" alt=""><h3>'+a[1]+'</h3><p>'+a[2]+'</p><p>'+a[3]+'</p><div class="row"><button class="btn" id="areaHomes">Request listings</button><button class="btn outline" id="askArea">Ask Paul about the area</button></div>');
 $('areaHomes').onclick=()=>requestListings(a[0]);
 $('askArea').onclick=()=>contact('contact','I’d like to know more about buying in '+a[0]+'.');
}
function contact(intent='contact',msg=''){
 const seller=intent==='sell',buyer=intent==='buy';
 const subject=seller?'Home valuation request':buyer?'MLS listing request':'Real estate inquiry';
 modal('Kokomo Realty LLC',seller?'What’s my home worth?':buyer?'Request listings':'Contact Paul', (buyer?'<p>Review your preferences and add any must-haves. Send your request by text or email and I’ll reply with matching homes.</p>':seller?'<p>Share your property address and recent updates. I’ll look at comparable sales and follow up with a price range and estimated net proceeds.</p>':'<p>Tell me where you’re looking and what you have in mind.</p>')+
 '<a class="text" href="tel:'+config.phone+'">Call (386) 585-0104</a><br><a class="text" href="mailto:'+config.email+'">'+config.email+'</a>'+
 '<label>Your name<input id="visitor" autocomplete="name" maxlength="80"></label>'+(seller?'<label>Property address<input autocomplete="street-address" id="street" maxlength="180"></label>':'')+
 '<label>Message<textarea id="message" rows="5" maxlength="800"></textarea></label><div class="row"><a class="btn" id="sms">Open in Messages</a><a class="btn outline" id="email">Open in email</a></div><p class="fine">Review the draft and send it in your text or email app. This form doesn’t store your details.</p>');
 $('message').value=msg||(seller?'Could you prepare a home valuation for me?':'I’d like to talk about buying, selling or building on the coast.');
 function draft(){
 const body=encodeURIComponent(['Hi Paul,',$('message').value,seller&&$('street').value?'Property: '+$('street').value:'',$('visitor').value].filter(Boolean).join('\n'));
 $('sms').href='sms:'+config.phone+(/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?')+'body='+body;
 $('email').href='mailto:'+config.email+'?subject='+encodeURIComponent(subject)+'&body='+body;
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
 if(d.area!==undefined)guide(+d.area);
 if(d.action==='contact'||d.action==='sell')contact(d.action);
 if(d.action==='privacy')modal('Kokomo Realty LLC','Privacy & site details','<p>Listing requests and inquiries go directly to Paul Ricci when you send the draft in your text or email app. This site does not save your contact details, preferences or mortgage estimates.</p><p>The microphone starts only when selected. Your browser may process speech through its own online service. You can also type your preferences.</p><p>The photos and concept videos on this site are illustrations.</p>');
});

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
function command(){
 const q=$('query').value.trim();
 $('voice').textContent='';
 if(/^(mortgage|mortgage calculator|calculator|monthly payment)$/i.test(q))return show('calculator');
 if(/^(contact|contact paul|call paul)$/i.test(q))return contact();
 if(/^(sell|valuation)$/i.test(q))return contact('sell');
 if(/^(communities|neighborhoods)$/i.test(q))return show('communities');
 requestListings(q);
}
$('search').onsubmit=e=>{e.preventDefault();command()};
let listening;
$('mic').onclick=()=>{
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const fallback=()=>{$('voice').textContent='Use keyboard dictation or type an area like “Palm Coast”.';$('query').focus()};
 if(listening){listening.stop();return}
 if(!Recognition)return fallback();
 try{
 const r=listening=new Recognition();r.lang='en-US';
 r.onstart=()=>{$('mic').classList.add('on');$('voice').textContent='Listening… Try “three bedrooms in Palm Coast” or “mortgage calculator”.'};
 r.onerror=fallback;
 r.onresult=e=>{$('query').value=e.results[0][0].transcript.slice(0,150);$('voice').textContent='Review your preferences before requesting listings.'};
 r.onend=()=>{listening=null;$('mic').classList.remove('on');if($('voice').textContent.startsWith('Listening'))fallback()};
 r.start();
 }catch{listening=null;fallback()}
};
neighborhoods.forEach(b=>b.onclick=()=>requestListings(b.textContent));

if(location.hash==='#valuation')contact('sell');
if(location.hash==='#contact')contact();
