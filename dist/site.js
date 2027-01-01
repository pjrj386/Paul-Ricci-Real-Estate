'use strict';
const $=id=>document.getElementById(id);
const config={phone:'+13865850104',email:'pauliesellsflorida@gmail.com'};
const shapes={
 play:'M7 4.5v15L19 12Z',
 pause:'M7 5h3v14H7ZM14 5h3v14h-3Z',down:'m4 9 8 8 8-8',
 arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7 7-7-7 7-7',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
 menu:'M2 5h20M2 12h20M2 19h20',close:'m5 5 14 14M5 19 19 5',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 mic:'M9 5a3 3 0 1 1 6 0v7a3 3 0 1 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const motion=$('motion');
const landing=$('home');
const lines=landing.querySelector('.landing-lines');
function updateMotion(paused){
 landing.classList.toggle('paused',paused);
 motion.setAttribute('aria-label',paused?'Resume background motion':'Pause background motion');
 motion.innerHTML=icon(paused?'play':'pause');
}
motion.onclick=()=>updateMotion(!landing.classList.contains('paused'));
motion.hidden=false;
landing.classList.add('moving');
setInterval(()=>{
 if(!document.hidden && !landing.classList.contains('paused') && landing.getBoundingClientRect().bottom>0){
  lines.classList.toggle('show-area');
 }
},7500);
const usd=(n,digits=0)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:digits,minimumFractionDigits:digits});
function show(id){$('dialog').close();$(id).scrollIntoView({block:'start'})}
function modal(label,title,html){
 $('body').innerHTML='<p class="kicker">'+label+'</p><h2 id="title">'+title+'</h2>'+html;
 if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()};
function requestListings(place, newBuild=false){
 const price=Number($('price').value);
 const beds=Number($('beds').value);
 const details=[
  place && 'Area: '+place,
  price && 'Maximum price: '+usd(price),
  beds && 'Bedrooms: '+beds+'+'
 ].filter(Boolean);
 const intro=newBuild ? 'Could you check current new construction homes, move-in dates and incentives for me?' : 'Could you send me current MLS listings'+(details.length?' that match these preferences?':' on the Northeast Florida coast?');
 contact(newBuild?'build':'buy',[intro,...details].join('\n'));
}
function contact(intent='contact',msg=''){
 const seller=intent==='sell',build=intent==='build',buyer=intent==='buy'||build;
 const subject=build?'New construction request':seller?'Home valuation request':buyer?'MLS listing request':'Real estate inquiry';
 modal('Kokomo Realty LLC',build?'New construction':seller?'What’s my home worth?':buyer?'Request listings':'Contact Paul', (buyer?'<p>Review your preferences and add any must-haves. Send your request by text or email and I’ll reply with matching homes.</p>':seller?'<p>Share your property address and recent updates. I’ll look at comparable sales and follow up with a price range and estimated net proceeds.</p>':'<p>Tell me where you’re looking and what you have in mind.</p>')+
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

 if(d.action==='contact'||d.action==='sell')contact(d.action);
 if(d.action==='privacy')modal('Kokomo Realty LLC','Privacy & site details','<p>Listing requests and inquiries go directly to Paul Ricci when you send the draft in your text or email app. The inquiry tools do not save your contact details, preferences or mortgage estimates.</p><p>If you sign up for The Coastal Brief, your email and any name you provide go to Paul’s RealtyJuggler Prospects list for this newsletter. You can unsubscribe anytime. Your browser remembers newsletter signups and dismissals so the invitation stays out of your way.</p><p>The microphone starts only when selected. Your browser may process speech through its own online service. You can also type your preferences.</p><p>Neighborhood and home images are illustrative. Video links open on Instagram. Area guides cover nearby communities as well as city limits. Builders and social platforms have their own privacy policies.</p>');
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
 if(/^(communities|neighborhoods)$/i.test(q)){location.hash='communities';return show('communities')}
 if(/^(builders|new construction|new homes)$/i.test(q))return show('builders');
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


if(location.hash==='#valuation')contact('sell');
if(location.hash==='#contact')contact();
