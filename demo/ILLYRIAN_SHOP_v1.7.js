/* ILLYRIAN Shop v1.7 - browser-only conceptual prototype; no real orders/payments. */
(()=>{'use strict';
 const KEY='illyrian_demo_v17_shop';
 const CATEGORIES=['Të gjitha','Produkte','Makina','Prona','Banesa me qira','Shërbime','Punë'];
 const CITIES=['Të gjitha','Tiranë','Durrës','Shkodër','Vlorë','Elbasan','Prishtinë'];
 const SEED=[
  {id:'p1',kind:'Produkte',name:'Kafe espresso 250 g',store:'Market Arbër',city:'Tiranë',price:5.5,unit:'copë',emoji:'☕',description:'Kafe e bluar për espresso. Produkt shembull.'},
  {id:'p2',kind:'Produkte',name:'Kafe espresso 250 g',store:'Shije Shqiptare',city:'Tiranë',price:5.2,unit:'copë',emoji:'☕',description:"Kafe espresso në paketim 250 g, ofertë."},
  {id:'p3',kind:'Produkte',name:'Kafe espresso 250 g',store:'Mini Market Bora',city:'Durrës',price:5.8,unit:'copë',emoji:'☕',description:'Kafe espresso për shtëpi dhe zyrë.'},
  {id:'p4',kind:'Produkte',condition:'new',name:'Atlete sportive',store:'Urban Steps',city:'Tiranë',price:48,unit:'palë',emoji:'👟',description:'Atlete për përdorim të përditshëm; madhësitë verifikohen me dyqanin.'},
  {id:'p5',kind:'Produkte',name:'Makineri kafeje espresso',store:'Elektro Albania',city:'Shkodër',price:129,unit:'copë',emoji:'🔌',description:"Pajisje shtëpiake, pa garanci tregtare reale."},
  {id:'p6',kind:'Produkte',name:'Mjaltë mali 500 g',store:'Bletaria Drini',city:'Tiranë',price:10,unit:'kavanoz',emoji:'🍯',description:"Listim ushqimor."},
  {id:'c1',kind:'Makina',condition:'used',name:'Volkswagen Golf 7 · 2017',store:'Auto Durrësi',city:'Durrës',price:9800,unit:'automjet',emoji:'🚗',description:'1.6 TDI · 142 000 km · shembull; dokumentacioni nuk është verifikuar.'},
  {id:'c2',kind:'Makina',name:'Toyota Yaris Hybrid · 2019',store:'Auto Tirana',city:'Tiranë',price:11600,unit:'automjet',emoji:'🚙',description:"Hybrid · 91 000 km · ofertë."},
  {id:'h1',kind:'Banesa me qira',name:'Apartament 2+1 me qira',store:'Banesa Tirana',city:'Tiranë',price:540,unit:'muaj',emoji:'🏠',description:'Zona Komuna e Parisit; shifrat dhe disponueshmëria janë shembuj.'},
  {id:'h2',kind:'Banesa me qira',name:'Garsoniere pranë detit',store:'Qira Durrës',city:'Durrës',price:290,unit:'muaj',emoji:'🏡',description:"Listim; nuk është rezervim real."},
  {id:'s1',kind:'Shërbime',name:'Pastrim banese',store:'Shërbime Elbasani',city:'Elbasan',price:45,unit:'shërbim',emoji:'🧹',description:'Kërko ofertë sipas sipërfaqes dhe kushteve.'},
  {id:'property1',kind:'Prona',name:'Apartament në shitje',store:'Prona Shembull',city:'Tiranë',price:95000,unit:'pronë',emoji:'🏘️',description:"Shitje prone. Nuk kryhet rezervim ose pagesë."},
  {id:'job1',kind:'Punë',workField:'restaurant',workSchedule:'full',workMode:'onsite',name:'Kërkohet barist',store:'Kafe Demo',city:'Durrës',price:0,unit:'muaj',emoji:'💼',description:'Shpallje pune fiktive. Orari dhe paga diskutohen vetëm në simulim.'},
  {id:'s2',kind:'Shërbime',workField:'tech',name:'Riparim celulari',store:'Phone Lab',city:'Prishtinë',price:20,unit:'nga',emoji:'📱',description:"Çmim orientues; ofruesi konfirmon koston."},
  {id:'mkt-laptop',kind:'Produkte',marketGroup:'Elektronikë',condition:'used',name:'Laptop Studio 14″',store:'Elektro Albania',city:'Tiranë',price:650,previousPrice:820,unit:'copë',emoji:'💻',description:'Laptop 14″ për punë dhe studime, me karikues. Bateria dhe garancia mund të diskutohen me shitësin.'},
  {id:'mkt-sofa',kind:'Produkte',marketGroup:'Shtëpi & Jetë',condition:'new',name:'Divan gri trevendësh',store:'Shtëpia Noma',city:'Durrës',price:340,unit:'copë',emoji:'🛋️',description:'Divan me tapiceri gri dhe jastëkë të lëvizshëm.'},
  {id:'mkt-sport',kind:'Produkte',marketGroup:'Sport & Hobi',condition:'new',name:'Pesha stërvitjeje dhe top',store:'Sport Arena',city:'Tiranë',price:42,unit:'set',emoji:'🏀',description:'Set për ushtrime në shtëpi, me dy pesha dhe një top basketbolli.'},
  {id:'svc-alba',kind:'Shërbime',workField:'restaurant',name:'Kafe për takime dhe evente',store:'Alba Coffee',city:'Milano',price:45,unit:'nga',emoji:'☕',description:'Kafe dhe ambient për takime në grup.'},
  {id:'svc-shije',kind:'Shërbime',workField:'restaurant',name:'Menu shqiptare për grupe',store:'Shije Shqip',city:'Romë',price:24,unit:'nga',emoji:'🍽️',description:'Menu për dreka dhe darka në grup.'}
 ];
 function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
 // Detect observed cross-tab changes without changing the separate Shop Plus storage.
 // Browser localStorage does not provide atomic compare-and-swap.
 let expectedRaw=null;try{expectedRaw=localStorage.getItem(KEY)}catch{}
 const restored=read();
 const state={open:false,view:'browse',query:'',category:'Të gjitha',city:'Të gjitha',sort:'relevance',store:'',selected:null,discovery:'offers',business:'',showFilters:false,showAll:false,onlySaved:false,
  saved:Array.isArray(restored.saved)?restored.saved.filter(id=>typeof id==='string').slice(0,100):[],
  listings:Array.isArray(restored.listings)?restored.listings.filter(v=>v&&typeof v==='object'&&typeof v.name==='string').slice(0,30):[],
  cart:restored.cart&&typeof restored.cart==='object'&&!Array.isArray(restored.cart)?restored.cart:{},
  orders:Array.isArray(restored.orders)?restored.orders.slice(0,20):[],
  requests:Array.isArray(restored.requests)?restored.requests.slice(0,30):[]};
 let opener=null, layer=null, toastTimer=null, browsePosition=null, workPreset=null, openedFromWork=false;
 const shopTrail=[];
 const directoryOffers=()=>window.IllyrianBusinessDirectory?.offers()||[];
 const all=()=>[...state.listings,...SEED,...directoryOffers()];
 const clean=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shopMessage=(key,fallback)=>window.IllyrianI18n?.t('shop:'+key)||fallback;
 const money=n=>{const v=Number(n||0),locale=window.IllyrianI18n?.language||'it';return new Intl.NumberFormat(locale,{style:'currency',currency:'EUR',minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}).format(v)};
 const categoryKey={'Të gjitha':'all','Produkte':'products','Makina':'cars','Prona':'properties','Banesa me qira':'rentals','Shërbime':'services','Punë':'jobs'};
 const categoryLabel=code=>Object.prototype.hasOwnProperty.call(categoryKey,code)?shopMessage(categoryKey[code],code):String(code??'');
 const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('sq');
 const searchText=p=>{
  const group=groupFor(p),keys=[categoryKey[p.kind||p.type],marketGroups.find(([code])=>code===group)?.[1]].filter(Boolean);
  const labels=keys.flatMap(key=>['sq','en','it'].map(lng=>window.IllyrianI18n?.t('shop:'+key,{lng})||''));
  return normalize([p.name,p.store,p.city,p.kind||p.type,p.description||p.details,group,...labels].join(' '));
 };
 // Presentation only: no catalog/state is copied between Shop and Shop Plus.
 const businessProfile=(name,rows,profile)=>{
  const known=['Market Arbër','Phone Lab'].includes(name);
  const cities=profile?[profile.city]:[...new Set(rows.map(p=>p.city).filter(city=>typeof city==='string'&&city))];
  const kinds=[...new Set(rows.map(p=>p.kind||p.type))];
  const stock=rows.filter(p=>p.type==='Produkte'&&Number.isFinite(p.quantity)&&p.quantity>0).length;
  return `<section class="ils-business-profile"><span data-i18n-direct>${clean(shopMessage('businessDemo',"Profil biznesi"))}</span><h2 data-user-content>${clean(name)}</h2>${profile?`<p data-user-content>${clean(profile.sub)}</p>`:''}<p data-i18n-direct>${clean(shopMessage('businessFictional','Të dhëna fiktive; identiteti nuk është verifikuar.'))}</p><p data-ily-business-status data-i18n-direct>${clean(window.IllyrianI18n?.t('identity:declared')||"Biznes i deklaruar")}</p><button type="button" data-ily-identity-guide data-i18n-direct>${clean(window.IllyrianI18n?.t('identity:guideLink')||'Kupto statusin e biznesit')}</button><dl><dt data-i18n-direct>${clean(shopMessage('city','Qyteti'))}</dt><dd data-user-content>${clean(cities.join(', '))}</dd><dt data-i18n-direct>${clean(shopMessage('businessHours','Orari'))}</dt><dd data-hours data-i18n-direct>${clean(shopMessage(known?'hoursExample':'hoursUnknown',known?'Hën–Sht 09:00–18:00 (shembull)':'Orari nuk është dhënë'))}</dd><dt data-i18n-direct>${clean(shopMessage('businessLocation','Vendndodhja opsionale'))}</dt><dd data-i18n-direct>${clean(shopMessage('locationPrivate','Adresa e saktë nuk është publikuar. GPS nuk kërkohet.'))}</dd></dl><p data-contact data-i18n-direct>${clean(shopMessage('contactDemo','Kontakt vetëm në simulim. Nuk dërgohet mesazh real.'))}</p><p data-i18n-direct>${kinds.map(x=>clean(categoryLabel(x))).join(' · ')}</p><p data-i18n-direct>${rows.length} ${clean(shopMessage('businessOffers',"oferta"))} · ${stock?stock+' '+clean(shopMessage('businessStock',"oferta me stok")):clean(shopMessage('availabilityUnknown','Disponueshmëria nuk është konfirmuar'))}</p></section>`;
 };
 window.IllyrianShopDiscovery=Object.freeze({searchText,businessProfile});
 const price=p=>p.directoryOffer&&p.price===null?clean(shopMessage('directoryOfferPrice','Çmim me kërkesë')):p.kind==='Punë'?(Number(p.price)>0?money(p.price)+' '+(p.salaryPeriod==='hour'?workText('workHour','/orë'):clean(shopMessage('salaryBasis','/muaj · orientuese'))):clean(shopMessage('salaryUnknown','Paga nuk është deklaruar'))):money(p.price)+(p.kind==='Banesa me qira'?'/muaj':p.unit==='nga'?' nga':'');
 const persistentData=()=>({listings:state.listings,cart:state.cart,orders:state.orders,requests:state.requests,saved:state.saved});
 const persist=()=>{try{
  if(localStorage.getItem(KEY)!==expectedRaw){
   notify(shopMessage('storageConflict','Të dhënat e Shop ndryshuan në një skedë tjetër. Kopjo draftin dhe rifresko faqen.'));
   return false;
  }
  const next=JSON.stringify(persistentData());
  localStorage.setItem(KEY,next);expectedRaw=next;return true;
 }catch{notify(shopMessage('storageFull','Nuk u ruajt: hapësira lokale është plot.'));return false}};
 // Keep the on-screen and stored Shop state consistent if persistence is denied (quota/private mode).
 const transact=change=>{const before=JSON.stringify(persistentData());change();if(persist())return true;Object.assign(state,JSON.parse(before));return false};
 const byId=id=>all().find(p=>p.id===id);
 const isSaved=id=>byId(id)?.directoryOffer?Boolean(window.IllyrianBusinessDirectory?.offerSaved(id)):state.saved.includes(id);
 function toggleSaved(id,input){
  const item=byId(id);if(!item)return false;
  if(item.directoryOffer)return window.IllyrianBusinessDirectory?.saveOffer(id,input,notify);
  return transact(()=>{
   state.saved=state.saved.includes(id)?state.saved.filter(entry=>entry!==id):[id,...state.saved].slice(0,100);
  });
 }
 const workCatalog=window.IllyrianWorkFields||[];
 const workFieldCodes=workCatalog.map(([code])=>code);
 const workText=(key,fallback)=>clean(window.IllyrianI18n?.t('discover:'+key)||fallback);

 const matches=(p)=>{
  const q=normalize(state.query).trim();
  const text=searchText(p);
  return (!q||q.split(/\s+/).every(word=>text.includes(word)))&&categoryMatches(p,state.category)&&(state.city==='Të gjitha'||p.city===state.city)&&(!state.store||p.store===state.store)&&(!state.onlySaved||isSaved(p.id));
 };
 const storeName=p=>typeof p.store==='string'?p.store:'';
 const visible=()=>{const x=all().filter(matches);if(state.sort==='price-low')x.sort((a,b)=>a.price-b.price);if(state.sort==='price-high')x.sort((a,b)=>b.price-a.price);if(state.sort==='store')x.sort((a,b)=>storeName(a).localeCompare(storeName(b),'sq')||String(a.id??'').localeCompare(String(b.id??''),'sq'));return x};
 const directoryProfiles=()=>window.IllyrianBusinessDirectory?.profiles()||[];
 const profileFor=name=>directoryProfiles().find(profile=>profile.name===name);
 function shops(rows){
  const terms=normalize(state.query).trim().split(/\s+/);
  const profiles=state.category==='Të gjitha'&&!state.onlySaved?directoryProfiles().filter(profile=>
   (!state.store||state.store===profile.name)&&(state.city==='Të gjitha'||state.city===profile.city)&&
   terms.every(term=>normalize([profile.name,profile.city,profile.sub].join(' ')).includes(term))):[];
  return [...new Set([...rows.map(storeName),...profiles.map(profile=>profile.name)].filter(Boolean))];
 }
 const cartCount=()=>Object.values(state.cart).reduce((a,b)=>a+Math.min(99,Math.max(0,Number(b)||0)),0);
 const cartItems=()=>Object.entries(state.cart).map(([id,qty])=>({p:byId(id),qty:Math.min(99,Math.max(0,Number(qty)||0))})).filter(x=>x.p&&x.p.kind==='Produkte'&&x.qty>0);
 const cartTotal=()=>cartItems().reduce((n,x)=>n+x.p.price*x.qty,0);
 const btn=(action,text,cls='ils-btn')=>`<button class="${cls}" data-ils="${action}">${text}</button>`;
 const status=()=>"<p class=\"ils-demo-note\">Listimet janë fiktive. Nuk kryhen pagesa, dërgesa ose kontakte reale.</p>";
 const marketGroups=[
  ['Të gjitha','all','grid'],['Elektronikë','marketElectronics','screen'],
  ['Veshje','marketClothing','shirt'],['Shtëpi & Jetë','marketHomeGoods','home'],
  ['Makina','marketVehicles','car'],['Sport & Hobi','marketSport','sport'],
  ['Shërbime','services','tools'],['Produkte','products','grid'],['Prona','properties','home'],
  ['Banesa me qira','rentals','home'],['Punë','jobs','briefcase']
 ];
 const productGroups=['Elektronikë','Veshje','Shtëpi & Jetë','Sport & Hobi'];
 const marketLabel=value=>shopMessage(marketGroups.find(([name])=>name===value)?.[1]||categoryKey[value],value);
 const sampleGroups=new Map([['p4','Veshje'],['p5','Elektronikë']]);
 const groupFor=p=>productGroups.includes(p.marketGroup)?p.marketGroup:(sampleGroups.get(p.id)||p.kind);
 const categoryMatches=(p,category)=>category==='Të gjitha'||p.kind===category||groupFor(p)===category;
 const marketText=(key,fallback)=>clean(shopMessage(key,fallback));
 const iconPaths={
  screen:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M2 20h20m-12-4-1 4m5-4 1 4"/>',
  shirt:'<path d="m7 4 3 2h4l3-2 5 4-3 5-3-2v9H8v-9l-3 2-3-5z"/>',
  car:'<path d="m5 12 2-6h10l2 6M3 12h18v6H3zm2 6v2m14-2v2M7 15h1m8 0h1"/>',
  sport:'<path d="M6 8v8m-3-6v4m15-6v8m3-6v4M6 12h12"/>',
  tools:'<path d="m4 20 8-8m0 0a5 5 0 0 1 5-7l-3 3 2 2 3-3a5 5 0 0 1-7 5z"/>',
  filters:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  cart:'<path d="M2 3h3l3 12h10l4-9H6m3 13h.1m8-.1h.1"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>',
  back:'<path d="m15 5-7 7 7 7"/>'
 };
 const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||'<use href="#'+name+'"></use>'}</svg>`;
 const marketImages={electronics:'electronics',clothing:'clothing',home:'home',cars:'cars',sport:'sport',services:'services'};
 const listingImages={'mkt-laptop':'electronics','mkt-sofa':'home','mkt-sport':'sport',p4:'clothing',c1:'cars',s1:'services'};
 const marketImage=name=>marketImages[name]?'./assets/market/'+marketImages[name]+'.webp':'';
 const listingImage=p=>marketImage(listingImages[p.id]);
 const condition=p=>p.condition==='new'?marketText('marketNew','I ri'):p.condition==='used'?marketText('marketUsed','Përdorur'):'';
 const articlePrices=p=>{
  const previous=Number(p.previousPrice),current=Number(p.price);
  const hasDiscount=p.kind==='Produkte'&&Number.isFinite(previous)&&current>0&&previous>current;
  return {markup:price(p)+(hasDiscount?` <del>${money(previous)}</del>`:''),discount:hasDiscount?Math.floor((previous-current)/previous*100):0};
 };
 const tile=p=>{
  const picture=listingImage(p),favorite=isSaved(p.id),prices=articlePrices(p);
  return `<article class="ils-card ils-market-card">
   <span class="ils-illustration" aria-hidden="true">${picture?`<img src="${picture}" alt="" loading="lazy">`:clean(p.emoji||'📦')}</span>
   <div class="ils-card-main"><h3><button type="button" class="ils-market-detail" data-ils="detail" data-id="${clean(p.id)}" data-user-content>${clean(p.name)}</button></h3><strong>${prices.markup}</strong>
    <span class="ils-market-city">${icon('pin',13)}<span data-user-content>${clean(p.city)}</span></span>
    ${condition(p)?`<span class="ils-condition ${p.condition}" data-i18n-direct>${condition(p)}</span>`:''}
   </div>
   ${prices.discount?`<span class="ils-discount">−${prices.discount}%</span>`:''}
   <button type="button" class="ils-favorite" data-ils="favorite" data-id="${clean(p.id)}" aria-pressed="${favorite}" data-i18n-direct aria-label="${marketText(favorite?'marketUnsave':'marketSave',favorite?'Hiq nga të ruajturat':'Ruaj listimin')} · ${clean(p.name)}">${icon('heart',20)}</button>
  </article>`;
 };
 const citySelect=()=>`<label class="ils-market-place">${icon('pin',19)}<select id="ils-city" aria-label="${marketText('city','Qyteti')}" data-i18n-direct>${[...CITIES,'Milano','Romë'].map(c=>`<option value="${clean(c)}" ${state.city===c?'selected':''}>${c==='Të gjitha'?marketText('marketAllCities','Të gjitha qytetet'):clean(c)}</option>`).join('')}</select></label>`;
 const header=()=>`<header class="ils-top"><button type="button" data-ils="back" class="ils-back" aria-label="${marketText('marketBack','Kthehu')}">${icon('back',24)}</button><div><strong data-i18n-direct>${marketText('marketTitle','Illyrian Shop')}</strong></div>${state.view==='browse'?citySelect():''}<button type="button" data-ils="cart" class="ils-cart" aria-label="${marketText('openCart','Hap shportën')}">${icon('cart',19)}<b>${cartCount()}</b></button>${state.view==='browse'?`<button type="button" data-ils="sell" class="ils-market-add" data-i18n-direct aria-label="${marketText('marketAdd','Shto shpallje')}">${icon('plus',22)}</button>`:''}</header>`;
 function marketLanding(data){
  const featured=['mkt-laptop','p4','mkt-sofa','c1','mkt-sport','p1','s1'];
  const saved=state.listings.slice(0,3);
  const latest=[...saved,...featured.map(id=>data.find(p=>p.id===id)).filter(Boolean)];
  const stores=[...new Set(['Elektro Albania',...directoryProfiles().map(profile=>profile.name),'Urban Steps','Market Arbër','Auto Durrësi',...shops(data)])].filter(name=>profileFor(name)||data.some(p=>storeName(p)===name)).slice(0,6);
  const sections=[['Elektronikë','electronics'],['Veshje','clothing'],['Shtëpi & Jetë','home'],['Makina','cars'],['Sport & Hobi','sport'],['Shërbime','services']];
  return `<section class="ils-market-hero" style="--market-hero:url('./assets/market/electronics.webp')"><h2 data-i18n-direct>${marketText('marketHero','Teknologji për çdo ditë')}</h2><button type="button" class="ils-btn" data-ils="category" data-value="Elektronikë" data-i18n-direct>${marketText('marketViewOffers','Shiko ofertat')} →</button></section>
   <section><div class="ils-section-head"><h3 data-i18n-direct>${marketText('marketLatest','Ofertat më të fundit')}</h3><button type="button" class="ils-market-link" data-ils="offers" data-i18n-direct>${marketText('marketSeeAll','Shiko të gjitha')} →</button></div>
    <div class="ils-market-rail">${latest.map(tile).join('')}</div></section>
   <section><div class="ils-section-head"><h3 data-i18n-direct>${marketText('marketStores','Dyqane të rekomanduara')}</h3><button type="button" class="ils-market-link" data-ils="businesses" data-i18n-direct>${marketText('marketSeeAll','Shiko të gjitha')} →</button></div>
    <div class="ils-market-stores">${stores.map(name=>`<button type="button" class="ils-market-store" data-ils="business" data-value="${clean(name)}"><span aria-hidden="true">${clean(name.charAt(0))}</span><strong data-user-content>${clean(name)}</strong><small data-i18n-direct>${data.filter(p=>storeName(p)===name).length} ${marketText('marketListings','listime')}</small></button>`).join('')}</div></section>
   <section><div class="ils-section-head"><h3 data-i18n-direct>${marketText('marketCategories','Kategoritë kryesore')}</h3></div>
    <div class="ils-market-groups">${sections.map(([category,image])=>`<button type="button" data-ils="category" data-value="${clean(category)}" data-i18n-direct><img src="${marketImage(image)}" alt="" loading="lazy"><span><strong>${clean(marketLabel(category))}</strong><small>${data.filter(p=>categoryMatches(p,category)).length} ${marketText('offersView','oferta').toLocaleLowerCase(window.IllyrianI18n?.language||'sq')}</small></span></button>`).join('')}</div></section>`;
 }
 function browse(){
  const data=visible(),foundShops=shops(data),promotion=state.store?'':window.IllyrianCommerce?.promotion(state.query)||'';
  const showMatchedShops=!state.store&&Boolean(state.query.trim())&&foundShops.length>0;
  const resultCount=state.discovery==='businesses'?foundShops.length:data.length+(showMatchedShops?foundShops.length:0);
  const landing=!state.showAll&&!state.query.trim()&&state.category==='Të gjitha'&&state.city==='Të gjitha'&&!state.store&&!state.onlySaved&&state.sort==='relevance'&&state.discovery==='offers';
  const controls=`<div class="ils-search-row"><label class="ils-search">${icon('search',21)}<input id="ils-search" type="search" placeholder="${marketText('marketSearch','Kërko produkte, kategori ose dyqane…')}" value="${clean(state.query)}" autocomplete="off" aria-label="${marketText('searchShop','Kërko në ILLYRIAN Shop')}" data-i18n-direct></label>
   <button type="button" id="ils-filters-toggle" class="ils-filter-toggle" data-ils="filters" aria-label="${marketText('marketFilters','Filtrat')}" aria-expanded="${state.showFilters}" aria-controls="ils-market-filters" data-i18n-direct>${icon('filters',21)}</button></div>
   <div class="ils-category" role="group" aria-label="${marketText('marketCategories','Kategoritë')}" data-i18n-direct>${marketGroups.map(([c,,symbol])=>`<button type="button" data-ils="category" data-value="${clean(c)}" class="${state.category===c?'selected':''}" aria-pressed="${state.category===c}">${icon(symbol,21)}<span>${clean(marketLabel(c))}</span></button>`).join('')}</div>
   <div id="ils-market-filters" class="ils-filter" ${state.showFilters?'':'hidden'} data-i18n-direct><label>${marketText('sortHeading','Renditja')}<select id="ils-sort">${[['relevance','relevance','Relevanca'],['price-low','priceLow','Çmimi më i ulët'],['price-high','priceHigh','Çmimi më i lartë'],['store','shopName','Emri i dyqanit']].map(([value,key,fallback])=>`<option value="${value}" ${state.sort===value?'selected':''}>${marketText(key,fallback)}</option>`).join('')}</select></label><label class="ils-only-saved"><input type="checkbox" id="ils-only-saved" ${state.onlySaved?'checked':''}> ${marketText('marketSaved','Vetëm të ruajturat')}</label></div>`;
  const businesses=foundShops.length?foundShops.map(name=>`<article class="ils-seller"><h3 data-user-content>${clean(name)}</h3><p data-user-content>${clean([...new Set([profileFor(name)?.city,...data.filter(p=>storeName(p)===name).map(p=>p.city)].filter(Boolean))].join(', '))}</p><button data-ils="business" data-value="${clean(name)}" data-i18n-direct>${marketText('viewBusiness','Shiko biznesin')}</button></article>`).join(''):`<p data-i18n-direct>${marketText('businessEmpty','Nuk u gjet biznes me këta filtra.')}</p>`;
  const results=`<nav class="ils-discovery" aria-label="${marketText('discoveryViews','Pamjet e Tregut')}" data-i18n-direct>
   <button data-ils="offers" aria-pressed="${state.discovery==='offers'}">${marketText('offersView','Ofertat')}</button><button data-ils="businesses" aria-pressed="${state.discovery==='businesses'}">${marketText('businessesView','Bizneset')}</button></nav>
   ${state.store?`<div class="ils-selected-store"><strong data-user-content>${clean(state.store)}</strong><button data-ils="clear-store" data-i18n-direct>${marketText('marketClearStore','Hiq filtrin')} ×</button></div>`:''}
   <div class="ils-section-head"><h3 data-i18n-direct>${resultCount} ${marketText('marketResults','rezultate')}</h3><button class="ils-market-link" data-ils="market-home" data-i18n-direct>${marketText('marketReset','Pastro filtrat')}</button></div>
   ${state.discovery==='businesses'?`<section id="ils-businesses">${businesses}</section>`:
    (showMatchedShops?`<section id="ils-businesses"><h3 data-i18n-direct>${marketText('businessesView','Bizneset')}</h3>${businesses}</section>`:'')+
    (data.length?`<div class="ils-results">${data.map(tile).join('')}</div>`:showMatchedShops?'':`<div class="ils-empty" data-i18n-direct>${marketText('marketEmpty','Nuk u gjet asnjë listim. Provo filtra të tjerë.')}</div>`)}`;
  return controls+(landing?marketLanding(data):results)+promotion+`<div class="ils-actions">${btn('my',marketText('marketMyListings','Listimet e mia'),'ils-btn ils-secondary')}</div>`;
 }
 function detail(){const p=byId(state.selected);if(!p)return '<div class="ils-empty">Listimi nuk ekziston.</div>';
  return `<button class="ils-text-link" data-ils="browse">← Kthehu te rezultatet</button><div class="ils-product-cover" aria-hidden="true">${listingImage(p)?`<img src="${listingImage(p)}" alt="">`:clean(p.emoji)}</div><span class="ils-kind">${clean(categoryLabel(p.kind))} · ${clean(p.city)}</span><h2 data-user-content>${clean(p.name)}</h2>${window.IllyrianGovernance?.reportButton('shop','listing',p.id,p.name)||''}<h3 class="ils-price">${articlePrices(p).markup}</h3><p class="ils-description" data-user-content>${clean(p.description)}</p><div class="ils-seller"><small>Shitësi / dyqani</small><strong data-user-content>${clean(storeName(p)||'Dyqan i papërcaktuar')}</strong><button data-ils="store" data-value="${clean(storeName(p))}">Shiko listimet e këtij dyqani →</button><button data-ils="business" data-value="${clean(storeName(p))}" data-i18n-direct>${clean(shopMessage('viewBusiness','Shiko biznesin'))}</button></div>
   ${p.kind==='Produkte'?btn('add','+ Shto në shportë'):btn('contact',clean(shopMessage('directoryOfferInquiry','Kërko informacion')))}
   ${p.directoryOffer?`<button type="button" class="ils-btn ils-secondary" data-ils="favorite" data-id="${clean(p.id)}" aria-pressed="${isSaved(p.id)}" data-i18n-direct>${clean(shopMessage(isSaved(p.id)?'directoryOfferSaved':'directoryOfferSave',isSaved(p.id)?'Ruajtur':'Ruaje ofertën'))}</button>`:''}
   ${p.owned?btn('edit','Ndrysho listimin','ils-btn ils-secondary')+btn('delete','Fshi listimin','ils-btn ils-secondary'):''}
   <div class="ils-info"><strong>Transaksion </strong><p>Nuk ka pagesë reale, shpërndarje të dhënash apo verifikim shitësi. Kontakto vetëm brenda simulimit.</p></div>`;
 }
 function business(){
  const name=state.business,rows=all().filter(p=>storeName(p)===name),profile=profileFor(name);
  const following=profile&&window.IllyrianBusinessDirectory?.follows(profile.id);
  return `<div class="ils-business-page">${businessProfile(name,rows,profile)}
   <div class="ils-business-actions"><button type="button" class="ils-btn" data-ils="business-catalog" data-i18n-direct>${clean(shopMessage('businessCatalog','Shiko ofertat e biznesit'))}</button>
    <button type="button" class="ils-btn ils-secondary" data-ils="business-contact" data-i18n-direct>${clean(shopMessage('businessContactAction','Kontakto biznesin'))}</button>
    ${profile?`<button type="button" class="ils-btn ils-secondary" data-ils="business-follow" aria-pressed="${Boolean(following)}" data-i18n-direct>${clean(shopMessage(following?'businessFollowing':'businessFollow',following?'Duke ndjekur':'Ndiq biznesin'))}</button>`:''}
   </div>${window.IllyrianBusinessPresentation?.staff('shop',name)||''}${window.IllyrianBusinessPresentation?.controls('shop',name)||''}${status()}</div>`;
 }

 function syncKind(form){
  if(!form)return;
  const kind=form.elements.kind.value,job=kind==='Punë',input=form.elements.price;
  input.required=!job;input.min=job?'0':'0.5';
  form.querySelector('[data-work-offer-fields]').hidden=!job;
  form.querySelector('[data-work-field]').hidden=!['Punë','Shërbime'].includes(kind);
  form.querySelector('[data-market-form-group]').hidden=kind!=='Produkte';
  form.querySelector('[data-market-form-condition]').hidden=!['Produkte','Makina'].includes(kind);
  const label=form.querySelector('[data-price-label]');
  if(label)label.textContent=shopMessage(job?'salaryOptional':'listingPrice',job?'Paga orientuese € (opsionale)':'Çmimi (€)');
 }
 function form(){const editing=state.view==='edit',p=editing?byId(state.selected):null;
 const option=(arr,value)=>arr.map(x=>`<option data-i18n-direct value="${clean(x)}" ${x===value?'selected':''}>${clean(CATEGORIES.includes(x)?categoryLabel(x):x)}</option>`).join('');
 const chosenKind=p?.kind||workPreset?.kind||'Produkte';
 const workOptions=(rows,value)=>rows.map(([code,key,label])=>`<option value="${clean(code)}" ${code===value?'selected':''}>${workText(key,label)}</option>`).join('');

 return `<button class="ils-text-link" data-ils="browse">← Kthehu në Shop</button><h2>${editing?'Ndrysho listimin':'Publiko një listim'}</h2><p class="ils-description">Listimet ruhen vetëm në shfletuesin tënd. Nuk shfaqen te përdorues të tjerë.</p>
 <form id="ils-sell-form" class="ils-form">
 <label>Kategoria<select name="kind" required>${option(CATEGORIES.slice(1),chosenKind)}</select></label>
 <label data-market-form-group data-i18n-direct>${marketText('marketProductGroup','Nënkategoria')}<select name="marketGroup"><option value="">${marketText('marketNone','Pa kategori shtesë')}</option>${productGroups.map(group=>`<option value="${clean(group)}" ${p?.marketGroup===group?'selected':''}>${clean(marketLabel(group))}</option>`).join('')}</select></label>
 <label data-market-form-condition data-i18n-direct>${marketText('marketCondition','Gjendja')}<select name="condition"><option value="">${marketText('marketUnspecified','E papërcaktuar')}</option><option value="new" ${p?.condition==='new'?'selected':''}>${marketText('marketNew','I ri')}</option><option value="used" ${p?.condition==='used'?'selected':''}>${marketText('marketUsed','Përdorur')}</option></select></label>
 <label data-work-field data-i18n-direct>${workText('workField','Fusha')}<select name="workField"><option value="">${marketText('marketUnspecified','E papërcaktuar')}</option>${workOptions(workCatalog,p?.workField)}</select></label>
 <div class="ils-work-fields" data-work-offer-fields data-i18n-direct>
  <label>${workText('workOfferType','Lloji i ofertës')}<select name="workType">${workOptions([['jobs','jobs','Punë'],['collaboration','workCollaboration','Bashkëpunime']],p?.workType||workPreset?.type||'jobs')}</select></label>
  <label>${workText('workMode','Mënyra e punës')}<select name="workMode">${workOptions([['','workUnspecified','E papërcaktuar'],['onsite','workOnsite','Në vend'],['remote','workRemote','Në distancë']],p?.workMode||'')}</select></label>
  <label>${workText('workSchedule','Orari')}<select name="workSchedule">${workOptions([['','workUnspecified','E papërcaktuar'],['full','workFull','Me kohë të plotë'],['part','workPart','Me kohë të pjesshme'],['contract','workContract','Me kontratë']],p?.workSchedule||'')}</select></label>
  <label>${workText('workPayPeriod','Njësia e pagës')}<select name="salaryPeriod">${workOptions([['month','workMonth','/muaj'],['hour','workHour','/orë']],p?.salaryPeriod||'month')}</select></label>
 </div>
 <label>Emri i produktit / ofertës<input name="name" maxlength="90" required minlength="4" value="${clean(p?.name||'')}" placeholder="p.sh. Kafe espresso 250 g"></label>
 <label>Dyqani ose emri i shitësit<input name="store" maxlength="70" required minlength="2" value="${clean(p?.store||'')}" placeholder="p.sh. Dyqani im"></label>
 <label>Qyteti<select name="city">${option(CITIES.slice(1),p?.city||'Tiranë')}</select></label>
 <label><span data-price-label data-i18n-direct>Çmimi (€)</span><input name="price" type="number" required min="0.5" max="10000000" step="0.01" value="${clean(p?.price||'')}" placeholder="p.sh. 25"></label>
 <label>Përshkrimi<textarea name="description" maxlength="450" rows="4" placeholder="Karakteristikat, gjendja, kushtet…">${clean(p?.description||'')}</textarea></label>
 <button class="ils-btn" type="submit">${editing?'Ruaj ndryshimet':"Publiko vetëm lokalisht"}</button></form>${status()}`;
 }
 function my(){return `<button class="ils-text-link" data-ils="browse">← Kthehu te Shop</button><h2>Listimet e mia</h2><p class="ils-description">Krijohen, redaktohen dhe fshihen vetëm lokalisht në pajisjen tënde.</p><div class="ils-results">${state.listings.length?state.listings.map(tile).join(''):'<div class="ils-empty">Ende nuk ke publikuar listime.</div>'}</div>${btn('sell','+ Shto listim')}`;}
 function cart(){const rows=cartItems(),total=cartTotal(),fee=total*0.05;
  return `<button class="ils-text-link" data-ils="browse">← Kthehu te Shop</button><h2>Shporta ime</h2>
 <p class="ils-description">Shporta pranon vetëm produkte për demonstrim. Makina dhe qiratë kanë kërkesa kontakti të ndara.</p>
   ${rows.length?rows.map(({p,qty})=>`<div class="ils-cart-row"><span>${clean(p.emoji)}</span><div><strong>${clean(p.name)}</strong><small>${clean(p.store)} · ${money(p.price)} × ${qty}</small></div><button data-ils="remove-cart" data-id="${clean(p.id)}">Hiq</button></div>`).join(''):'<div class="ils-empty">Shporta është bosh.</div>'}
   ${rows.length?`<div class="ils-checkout"><div><span>Vlera totale</span><strong>${money(total)}</strong></div><p>Shembull ilustrues me komision platforme <b>5%</b>: ${money(fee)} për platformën dhe ${money(total-fee)} për shitësit, para kostove dhe taksave. <strong>Kjo normë nuk është miratuar si tarifë reale.</strong></p>${btn('checkout','Simulo porosinë')}</div>`:''}
  ${status()}`;
 }
 function confirmation(){return `<div class="ils-success"><span>✓</span><h2>Veprimi u regjistrua vetëm lokalisht</h2><p>Nuk është kryer pagesë, rezervim ose kontakt me shitësin.</p>${btn('browse','Vazhdo të kërkosh')}</div>`;}
 const page=()=>state.view==='browse'?browse():state.view==='detail'?detail():state.view==='business'?business():state.view==='sell'||state.view==='edit'?form():state.view==='my'?my():state.view==='cart'?cart():confirmation();
 function render(refocus){if(!layer||!state.open)return;const prev=document.activeElement;const id=prev?.id;const wasIn=prev&&layer.contains(prev);layer.innerHTML=header()+`<section class="ils-body">${page()}</section>`;syncKind(layer.querySelector('#ils-sell-form'));if(refocus&&wasIn){const next=id?layer.querySelector('#'+id):null;(next||layer.querySelector('button,input,select,textarea'))?.focus({preventScroll:true})}}
 function readPosition(button){
  return {
   scroll:layer.querySelector('.ils-body')?.scrollTop||0,
   rails:['.ils-category','.ils-market-rail','.ils-market-stores'].map(selector=>[selector,layer.querySelector(selector)?.scrollLeft||0]),
   action:button?.dataset.ils,id:button?.dataset.id,value:button?.dataset.value
  };
 }
 function restorePosition(position){
  if(!position)return;
  layer.querySelector('.ils-body').scrollTop=position.scroll;
  for(const [selector,left] of position.rails){const rail=layer.querySelector(selector);if(rail)rail.scrollLeft=left}
  [...layer.querySelectorAll('[data-ils]')].find(button=>button.dataset.ils===position.action&&button.dataset.id===position.id&&button.dataset.value===position.value)?.focus({preventScroll:true});
 }
 function saveBrowsePosition(button){if(state.view==='browse')browsePosition=readPosition(button)}
 function returnToBrowse(){shopTrail.length=0;state.view='browse';render();restorePosition(browsePosition);browsePosition=null}
 function visitShopView(nextView,button,changes={}){
  const {view,business,selected,store,query,category,city,sort,discovery,showAll,showFilters,onlySaved}=state;
  const screen={view,business,selected,store,query,category,city,sort,discovery,showAll,showFilters,onlySaved};
  shopTrail.push({screen,position:readPosition(button)});
  if(shopTrail.length>16)shopTrail.shift();
  Object.assign(state,changes,{view:nextView});render();
 }
 function backInShop(){
  const page=shopTrail.pop();
  if(page){
   Object.assign(state,page.screen);
   render();restorePosition(page.position);return;
  }
  if(state.view==='browse'||openedFromWork)close();else returnToBrowse();
 }
 function notify(message){if(!layer)return;const old=layer.querySelector('.ils-toast');if(old)old.remove();const div=document.createElement('div');div.className='ils-toast';div.role='status';div.textContent=message;layer.appendChild(div);if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(()=>div.remove(),3500)}
 function show(query=''){opener=document.activeElement;state.open=true;state.view='browse';Object.assign(state,{store:'',query,category:'Të gjitha',city:'Të gjitha',sort:'relevance',discovery:'offers',showFilters:false,showAll:false,onlySaved:false});browsePosition=null;workPreset=null;openedFromWork=false;shopTrail.length=0;layer=document.createElement('section');layer.id='illyrian-shop-layer';layer.className='ils-overlay';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-owns','navbar');layer.setAttribute('aria-label','ILLYRIAN Shop');document.querySelector('#phone')?.appendChild(layer);for(const sel of ['#screen','.head']){const el=document.querySelector('#phone > '+sel);if(el)el.inert=true}render();layer.querySelector('[data-ils="back"]')?.focus({preventScroll:true});}
 function close(){state.open=false;layer?.remove();layer=null;for(const sel of ['#screen','#navbar','.head']){const el=document.querySelector('#phone > '+sel);if(el)el.inert=false}if(opener?.isConnected)opener.focus({preventScroll:true});else document.querySelector('[data-ilshop-open],#navbar button')?.focus({preventScroll:true});window.dispatchEvent(new CustomEvent('illyrian:shop:closed',{detail:{source:'shop'}}));}
 function openFromEntry(event){
  event.preventDefault();event.stopPropagation();
  if(state.open)return;
  const query=document.querySelector('#screen .explore-page:not(.work-board,.community-board) #finder')?.value.trim()||'';
  show(query);
  if(query)layer.querySelector('#ils-search')?.focus({preventScroll:true});
 }
 // Mundësi opens the same Shop catalog; no duplicate Home control.
 function openFromOpportunities(category){if(!state.open)show();const next=category==='Shërbime'?'Shërbime':'Të gjitha';if(state.category!==next||state.store){state.category=next;state.store='';render()}if(category==='Shërbime')layer?.querySelector('#ils-search')?.focus({preventScroll:true});return true;}
 function openWorkForm(type){
  if(state.open)return false;
  show();openedFromWork=true;workPreset={kind:type==='services'?'Shërbime':'Punë',type:type==='collaboration'?'collaboration':'jobs'};
  state.view='sell';render();layer.querySelector('[name="name"]')?.focus({preventScroll:true});return true;
 }
 window.IllyrianShopUI=Object.freeze({openFromOpportunities,openWorkForm,isSaved,toggleSaved,close,imageForListing:listingImage});
 function inject(){const screen=document.getElementById('screen');if(!screen||state.open)return;
   if(screen.querySelector('[data-ilshop-open]'))return;
   const explore=screen.querySelector('#finder');
   if(!explore)return;
   const entry=document.createElement('div');entry.className='ils-entry';entry.innerHTML=`<div><strong data-i18n-direct>${marketText('marketTitle','Illyrian Shop')}</strong><small data-i18n-direct>${marketText('marketSearch','Kërko produkte, kategori ose dyqane…')}</small></div><button type="button" data-ilshop-open="1" data-i18n-direct>${marketText('marketOpen','Hap Illyrian Shop')} →</button>`;
   const links=screen.querySelector('.explore-panel-links');
   if(links){links.append(entry);return}
   const heading=screen.querySelector('.section-header');(heading||explore.parentElement).insertAdjacentElement('afterend',entry)
 }
 const screen=document.getElementById('screen');if(!screen||!document.getElementById('phone'))return;
 new MutationObserver(()=>inject()).observe(screen,{childList:true,subtree:false});inject();
 document.addEventListener('click',event=>{const openerButton=event.target.closest?.('[data-ilshop-open]');if(openerButton){openFromEntry(event);return}
  if(!state.open||!layer||!layer.contains(event.target))return;
  const button=event.target.closest?.('[data-ils]');if(!button)return;
  event.preventDefault();event.stopPropagation();const action=button.dataset.ils,id=button.dataset.id;
  if(action==='back'){backInShop();return}
  if(action==='browse'){if(openedFromWork)close();else returnToBrowse();return}
  if(action==='market-home'){Object.assign(state,{query:'',category:'Të gjitha',city:'Të gjitha',sort:'relevance',store:'',discovery:'offers',showAll:false,onlySaved:false});render();return}
  if(action==='filters'){state.showFilters=!state.showFilters;render(true);return}
  if(action==='offers'||action==='businesses'){state.discovery=action;state.showAll=true;render();return}
  if(action==='business'){saveBrowsePosition(button);visitShopView('business',button,{business:button.dataset.value||''});return}
  if(action==='business-catalog'){
   const query=visible().some(p=>storeName(p)===state.business)?state.query:'';
   visitShopView('browse',button,{store:state.business,query,discovery:'offers',showAll:true});return
  }
  if(action==='business-contact'){
   if(window.IllyrianBusinessDirectory?.contact(button,notify))notify(shopMessage('businessContactSaved','Kërkesa u shënua në këtë pajisje.'));
   return;
  }
  if(action==='business-follow'){
   const profile=profileFor(state.business),position=readPosition(button);
   if(profile&&window.IllyrianBusinessDirectory?.follow(profile.id,button,notify)){render();restorePosition(position)}
   return;
  }
  if(action==='favorite'){
   if(!byId(id))return;
   const position=readPosition(button);
   if(!toggleSaved(id,button))return;
   render();restorePosition(position);return;
  }
  if(action==='cart'){if(state.view!=='cart')visitShopView('cart',button);return}
  if(action==='sell'){workPreset=null;visitShopView('sell',button,{selected:null});return}
  if(action==='my'){if(state.view!=='my')visitShopView('my',button);return}
  if(action==='category'){
   const category=button.dataset.value;
   if(!marketGroups.some(([value])=>value===category))return;
   state.category=category;state.store='';state.discovery='offers';state.showAll=category!=='Të gjitha';render();
   const selected=layer.querySelector('.ils-category [aria-pressed="true"]');
   selected?.focus({preventScroll:true});selected?.scrollIntoView({block:'nearest',inline:'nearest'});
   return;
  }
  if(action==='store'){browsePosition=null;state.store=button.dataset.value||'';state.discovery='offers';state.view='browse';render();return}
  if(action==='clear-store'){state.store='';render();return}
  if(action==='detail'){if(!byId(id))return;saveBrowsePosition(button);visitShopView('detail',button,{selected:id});return}
  if(action==='add'){const p=byId(state.selected);if(!p||p.kind!=='Produkte')return;if(!transact(()=>{state.cart[p.id]=Math.min(99,(Number(state.cart[p.id])||0)+1)}))return;render();notify(shopMessage('addedCartNotice',"Produkti u shtua në shportën."));return}
  if(action==='remove-cart'){if(!transact(()=>{delete state.cart[id]}))return;render();return}
  if(action==='checkout'){if(!cartItems().length)return;if(!transact(()=>{state.orders.unshift({created:Date.now(),total:cartTotal(),lines:cartItems().length,status:'DEMO'});state.orders=state.orders.slice(0,20);state.cart={}}))return;state.view='confirmation';render();return}
  if(action==='contact'){const p=byId(state.selected);if(!p)return;
   if(p.directoryOffer){if(window.IllyrianBusinessDirectory?.offerContact(button,notify))notify(shopMessage('businessContactSaved','Kërkesa u shënua në këtë pajisje.'));return}
   if(!transact(()=>{state.requests.unshift({id:p.id,at:Date.now()});state.requests=state.requests.slice(0,30)}))return;state.view='confirmation';render();return}
  if(action==='edit'){const p=byId(state.selected);if(!p?.owned)return;visitShopView('edit',button);return}
  if(action==='delete'){const p=byId(state.selected);if(!p?.owned||!confirm(shopMessage('confirmDelete',"Ta fshijmë këtë listim?")))return;if(!transact(()=>{state.listings=state.listings.filter(x=>x.id!==p.id);state.saved=state.saved.filter(id=>id!==p.id);delete state.cart[p.id]}))return;state.selected=null;state.view='my';render();return}
 },true);
 document.addEventListener('input',event=>{if(!state.open||event.target?.id!=='ils-search'||event.isComposing)return;const pos=event.target.selectionStart;const value=event.target.value;const scroll=layer.querySelector('.ils-body')?.scrollTop||0;state.query=value;state.showAll=false;render();const input=layer.querySelector('#ils-search');if(input){input.focus({preventScroll:true});try{input.setSelectionRange(pos,pos)}catch{}}if(layer.querySelector('.ils-body'))layer.querySelector('.ils-body').scrollTop=scroll;},true);
 document.addEventListener('change',event=>{if(!state.open)return;if(event.target?.matches?.('#ils-sell-form [name=kind]')){syncKind(event.target.form);return}if(event.target?.id==='ils-city'){state.city=event.target.value;render(true)}else if(event.target?.id==='ils-sort'){state.sort=event.target.value;state.showAll=true;render(true)}else if(event.target?.id==='ils-only-saved'){state.onlySaved=event.target.checked;state.discovery='offers';render(true)}},true);
 document.addEventListener('submit',event=>{if(!state.open||event.target?.id!=='ils-sell-form')return;event.preventDefault();event.stopPropagation();const f=new FormData(event.target);const kind=String(f.get('kind')||'');const name=String(f.get('name')||'').trim();const store=String(f.get('store')||'').trim();const city=String(f.get('city')||'');const price=Number(f.get('price'));
  if(!CATEGORIES.slice(1).includes(kind)||name.length<4||store.length<2||!CITIES.slice(1).includes(city)||!Number.isFinite(price)||price<(kind==='Punë'?0:0.5)||price>1e7){notify(shopMessage('invalidListing','Kontrollo kategorinë, emrin, dyqanin, qytetin dhe çmimin.'));return}
  const data={kind,name:name.slice(0,90),store:store.slice(0,70),city,price:Math.round(price*100)/100,description:String(f.get('description')||'').slice(0,450),emoji:kind==='Makina'?'🚗':kind==='Banesa me qira'||kind==='Prona'?'🏠':kind==='Punë'?'💼':kind==='Shërbime'?'🛠️':'📦',owned:true,unit:kind==='Banesa me qira'?'muaj':'copë'};
  const marketGroup=f.get('marketGroup'),itemCondition=f.get('condition');
  data.marketGroup=kind==='Produkte'&&productGroups.includes(marketGroup)?marketGroup:'';
  data.condition=['Produkte','Makina'].includes(kind)&&['new','used'].includes(itemCondition)?itemCondition:'';
  const field=f.get('workField'),type=f.get('workType'),mode=f.get('workMode'),schedule=f.get('workSchedule'),period=f.get('salaryPeriod');
  if(['Punë','Shërbime'].includes(kind)&&workFieldCodes.includes(field))data.workField=field;
  if(kind==='Punë'){
   data.workType=type==='collaboration'?'collaboration':'jobs';
   data.workMode=['onsite','remote'].includes(mode)?mode:'';
   data.workSchedule=['full','part','contract'].includes(schedule)?schedule:'';
   data.salaryPeriod=period==='hour'?'hour':'month';
  }
  const current=state.view==='edit'?byId(state.selected):null;if(state.view==='edit'&&!current?.owned)return;
  if(!current&&state.listings.length>=30){notify(shopMessage('maxListings',"Maksimumi 30 listime."));return}
  if(!current)data.id='user-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
  if(!transact(()=>{
   if(!current){state.listings.unshift(data);return}
   for(const key of ['workField','workType','workMode','workSchedule','salaryPeriod'])delete current[key];
   Object.assign(current,data);
  }))return;
  state.selected=data.id||state.selected;state.view='my';render();notify(shopMessage('listingSaved','Listimi u ruajt vetëm në këtë shfletues.'));
 },true);
 // Directly localized new controls also repaint without losing a draft or focus.
 window.addEventListener('illyrian:language-changed',()=>{
  if(!state.open||!layer)return;
  const form=layer.querySelector('#ils-sell-form'),fields=form?[...form.elements].filter(el=>el.name).map(el=>({name:el.name,value:el.value})):[];
  const active=document.activeElement,id=active?.id,name=active?.name,action=active?.dataset?.ils,value=active?.dataset?.value;
  render();const next=layer.querySelector('#ils-sell-form');
  if(next){fields.forEach(f=>{const el=next.elements.namedItem(f.name);if(el)el.value=f.value});syncKind(next)}
  const target=name?next?.elements.namedItem(name):id?layer.querySelector('#'+CSS.escape(id)):action?layer.querySelector('[data-ils="'+CSS.escape(action)+'"]'+(value?'[data-value="'+CSS.escape(value)+'"]':'')):null;
  if(active&&layer.contains(active))return;
  if(target)target.focus({preventScroll:true});
 });
 // Read-only social reference adapter; its data still belongs to this Shop.
 const linkRows=()=>{const data=read();return [...(Array.isArray(data.listings)?data.listings.filter(p=>p&&typeof p==='object'&&typeof p.name==='string'):[]),...SEED,...directoryOffers()]};
 window.IllyrianShopTargets=window.IllyrianShopTargets||{};
 window.IllyrianShopTargets.shop={listings:linkRows,open:(type,id,origin)=>{
  if(type==='listing'){const live=linkRows().find(p=>p.id===id);if(!live||JSON.stringify(live)!==JSON.stringify(byId(id)))return false}
  else if(type!=='business'||(!profileFor(id)&&!all().some(p=>storeName(p)===id)))return false;
  if(!state.open)show();
  if(origin==='work'||origin==='directory')openedFromWork=true;
  if(type==='business'){state.business=id;state.view='business'}else{state.selected=id;state.view='detail'}
  render();layer.querySelector('[data-ils="back"]')?.focus({preventScroll:true});return true;
 }};
 document.addEventListener('keydown',event=>{if(!state.open||!layer||document.getElementById('ig6-root'))return;
  if(event.key==='Escape'){if(document.getElementById('isp-root'))return;event.stopImmediatePropagation();event.preventDefault();close();return}
  if(event.key!=='Tab')return;
  const controls='button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])';
  const items=[...layer.querySelectorAll(controls),...document.querySelectorAll('#navbar button:not([disabled])')]
   .filter(el=>el.getClientRects().length&&!el.closest('[hidden],[inert]'));
  if(!items.length)return;
  const step=event.shiftKey?-1:1,index=items.indexOf(document.activeElement);
  event.preventDefault();
  items[index<0?(event.shiftKey?items.length-1:0):(index+step+items.length)%items.length].focus();
 },true);
})();
