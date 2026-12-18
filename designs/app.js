(function(){
'use strict';
const {design, section} = window.ROUTE;
const view = {'1':'therapie','2':'milan','3':'laserum'}[design];
const cities = window.CITIES;
const routeCity = cities.find(c=>c.slug===window.ROUTE.city) || null;
// Only store the branch slug in this tab. The city in the actual URL always wins.
const cityKey = window.STATIC_BUILD ? '' : 'LaserMax:city:'+new URL(document.baseURI).pathname;
function rememberBranch(c) {
  if (c && cityKey) try { sessionStorage.setItem(cityKey,c.slug); } catch {}
}
function lastBranch() {
  if (cityKey) try {
    const slug = sessionStorage.getItem(cityKey);
    return cities.find(c=>c.slug===slug) || null;
  } catch {}
  return null;
}
const networkHome=!routeCity && section==='home';
function clearBranch(){if(cityKey)try{sessionStorage.removeItem(cityKey)}catch{}}
if(networkHome)clearBranch();
const visitBranch=section==='visit' && cityKey && cities.find(t=>t.slug===new URL(location.href).searchParams.get('city'));
if(visitBranch)history.replaceState(history.state,'',location.pathname+location.hash);
rememberBranch(routeCity||visitBranch);
const city=networkHome?null:routeCity||visitBranch||lastBranch();

const url = (destination, place=city, number=window.ROUTE.design) => window.urlFor(destination,place,number) || './';
const local = id => url('home')+'#'+id;
let service = city?.prices[window.ROUTE.serviceIndex ?? 0];
let unavailableName;
let group = 'Зоны';
let expanded = false;
const discount = 'Скидка 50% на первую процедуру';
const condition = 'Если первая процедура не понравится, стоимость составит 0&nbsp;₽ без объяснения причин';
const paths = {
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  down:'m6 9 6 6 6-6',
  check:'m4 12 5 5L20 6', close:'M5 5l14 14M19 5 5 19', plus:'M3 12h18M12 3v18', minus:'M3 12h18',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 15l3 3 6-5',
  phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 2C10 21 3 14 2 6q0-3 2-3Z',
  menu:'M2 6h20M2 12h20M2 18h20',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C11-4 0 6 8 8h8c8-2-3-12-4 0Z',
  star:'M12 1q1 10 11 11-10 1-11 11Q11 13 1 12 11 11 12 1Z'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const price = s => `${s.price.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/, '$1 $2')} ₽`;
const link = (url,text,cls='link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const logo = `<a class="brand" href="${url('home', null)}" aria-label="LaserMax — главная сети"><img alt="LaserMax" src="assets/logo.png"></a>`;
const book = (title='Записаться',cls='') => `<button type="button" class="btn ${cls}" data-action="book">${title}</button>`;
const pricesLink = (title='Смотреть цены') => `<a href="${local('prices')}" class="btn alt">${title}</a>`;
const pick = () => `<button class="pick" data-action="cities">${icon('pin')}${city?.name || 'Ваш город'}${icon('down')}</button>`;
const call = (place = city) => `<a class="phone" href="tel:${place.phone}">${icon('phone')}${place.phoneLabel}</a>`;
const menu = `<button class="menu" aria-label="Открыть меню" data-action="menu">${icon('menu')}</button>`;
const connect = `<button class="btn connect" data-action="connect" aria-label="Связаться">${icon('phone')}<span>Связаться</span></button>`;
const sections = {
  home:city?'Студия '+city.in_city:'Главная сети', prices:'Цены', services:'Услуги', visit:'Первый визит',
  equipment:'Оборудование', faq:'Вопросы и ответы', about:'О сети', team:'Специалисты',
  reviews:'Отзывы', contacts:'Контакты', blog:'Блог', jobs:'Вакансии', franchise:'Франшиза', offers:'Акции', results:'До и после'
};
const routeLink = (key, label=sections[key], cls='') =>
  `<a href="${url(key)}" class="${cls}" ${section===key?'aria-current="page"':''}>${label}</a>`;
const navGroups = [
  ['Эпиляция',['services','prices','visit','equipment','faq']],
  ['Студии',['home','about','team','reviews','contacts']],
  ['LaserMax',['offers','results','blog','jobs','franchise']]
];
const sitemap = () => navGroups.map(([title,keys])=>`<nav aria-label="${title}"><strong>${title}</strong>${keys.map(key=>routeLink(key)).join('')}</nav>`).join('');
function header() {
  const tabs = window.PRODUCTION ? '' : ['1','2','3'].map(key=>`<a href="${url(section,routeCity,key)}" ${key===design?'aria-current="page"':''}>${key}</a>`).join('');
  const nav = `<nav aria-label="Основное меню">${['services','prices','visit','reviews','contacts'].map(key=>routeLink(key)).join('')}</nav>`;
  return `${window.PRODUCTION?'':`<nav class="designs" aria-label="Варианты дизайна">${tabs}</nav>`}
    <div class="head wrap">${logo}${pick()}${nav}${city?book():connect}${menu}</div>
    ${routeCity && section==='home' && view!=='milan'?`<a class="strip" href="${url('visit')}">${icon('gift')}${discount}</a>`:''}`;
}
function footer() {
  return `<footer class="wrap">
    <div class="foot-main"><div>${logo}${pick()}${city?call():connect}</div>${sitemap()}</div>
    <div class="foot-legal"><span>© LaserMax</span>${link(url('privacy',null),'Политика конфиденциальности')}</div>
  </footer>`;
}
function contactGroups() {
  return [...new Set(cities.map(c=>c.phone))].sort().map(number=>{
    const group = cities.filter(c=>c.phone===number);
    const first = group[0];
    return `<section><h3>${group.map(c=>c.name).join(', ')}</h3>${call(first)}
      <div>${link(first.telegram,'Telegram')} ${link(first.max,'MAX')}</div></section>`;
  }).join('');
}
const cityImage = c => `<img loading="lazy" src="assets/city-${c.slug}.webp" alt="">`;
function cityPage(c) {
  if(city && window.specials[city.slug]?.[section] && !window.specials[c.slug]?.[section])return url('home',c);
  if(section==='visit')return url('visit',null)+'?city='+c.slug+'#visit-cost';
  const target = url(section,c);
  return target === url(section,null) ? url('home',c) : target;
}
function choices(booking=false) {
  return cities.map(c=>`<a href="${booking ? (section==='visit'?url('visit',null)+'?city='+c.slug:url('home',c))+'#book-reset' : cityPage(c)}"  data-id="${c.slug}" ${city===c?'aria-current="page"':''}>${cityImage(c)}${c.name}${city===c?icon('check'):''}</a>`).join('');
}
function destinations() {
  const cards = cities.map(c=>`<a class="destination" href="${url('home',c)}">
    ${cityImage(c)}
    <div><h3>${c.name}</h3><p>${c.address.replace(/^г\. [^,]+, /,'')}</p></div>
    </a>`).join('');
  return `<section id="cities" class="wrap ${view==='therapie'?'gallery':'pad'}">
    <div class="kicker">Выберите город</div><h2>Студии LaserMax</h2>
    ${view==='therapie'?'<p class="branch-note">Ежедневно с 09:00 до 21:00.</p>':''}
    <div class="grid">${cards}</div>
  </section>`;
}
function network() {
  const copy = `<div class="kicker">Сеть студий LaserMax</div>
    <h1>Лазерная эпиляция <span>в 9 городах России</span></h1>
    <p class="deal">${discount}</p><p>${condition}</p>`;
  const actions = `<div class="actions"><a class="btn" href="${local('cities')}">Выбрать студию</a>${routeLink('prices','Смотреть цены','btn alt')}</div>`;
  const content = {
    therapie: `<div>${copy}${actions}</div>`,
    milan: `<div class="model"></div><div class="offer">${copy}${actions}</div>`,
    laserum: `<div class="intro">${copy}${actions}</div><div class="chooser"><h2>Ваш город</h2>${choices()}</div>`
  };
  const banner = `<section class="hero ${view==='milan'?'':'wrap'}">${content[view]}</section>`;
  if (view==='laserum') return banner+whyBar()+networkCarousel()+whySection()+destinations()+visit()+faq();
  if (view==='milan') return banner+whyBar()+destinations()+whySection()+catalog()+people()+faq();
  return banner+whyBar()+destinations()+whySection()+catalog()+visit()+people()+guides()+faq();
}
function networkCarousel() {
  const pages = new Map([
    ['Подмышки','underarms'], ['Бикини классическое','bikini'],
    ['Ноги полностью','legs'], ['Бикини глубокое','deep'],
    ['Лицо полностью','face'], ['Живот полностью','belly']
  ]);
  const localPages = new Map([['Всё тело','body'], ['Грудь (декольте)','chest']]);
  const images = {
    'Подмышки':'arms', 'Бикини классическое':'bikini', 'Бикини глубокое':'girls',
    'Ноги полностью':'legs', 'Лицо полностью':'face', 'Живот полностью':'belly',
    'Руки полностью':'arms', 'Линия живота':'belly', 'Бёдра':'procedure',
    'Голени':'laser', 'Лицо':'face', 'Щёки':'face', 'Верхняя губа':'procedure-ivanovo',
    'Подбородок':'face', 'Шея':'procedure-ivanovo', 'Бакенбарды':'face',
    'Паховые складки':'bikini', 'Ягодицы':'girl_service', 'Стопы':'legs',
    'Руки до локтя':'arms', 'Всё тело':'girl_service', 'Подмышки + Бикини':'girls',
    'Подмышки + Голени':'laser', 'Бикини + Голени':'procedure',
    'Подмышки + Бикини + Голени':'arms', 'Подмышки + Бикини + Голени + Бёдра':'legs'
  };
  const general = ['device','procedure-ivanovo','choice','lobby'];
  const unique = new Map();
  for (const branch of cities) {
    for (const item of branch.prices) {
      if (!unique.has(item.name)) unique.set(item.name,item);
    }
  }
  // Put the six network pages first and keep every other price-list item once.
  const order = new Set([...pages.keys(), ...unique.keys()]);
  const names = [...order].filter(name=>unique.has(name));
  const html = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const slides = names.map((name,i)=>{
    const item = unique.get(name);
    const amounts = cities.flatMap(c=>c.prices.filter(s=>s.name===name).map(s=>s.price));
    const amount = [...new Set([Math.min(...amounts),Math.max(...amounts)])].map(n=>price({price:n})).join(' – ');
    const localPage = localPages.get(name);
    const key = pages.get(name) || (city && window.specials?.[city.slug]?.[localPage] && localPage);
    const branch = city?.prices.some(s=>s.name===name) ? city : null;
    const image = images[name] || general[i % general.length];
    const groupLabel = item.group==='Комплексы' ? 'Комплекс' : item.group==='Зоны' ? 'Зона' : item.group;
    const content = `<img src="assets/${image}.webp" loading="lazy" alt="">
      <small>${html(groupLabel)}</small><strong>${html(name)}</strong>
      <b>${amount}</b>
      <span>${key?'Подробнее':'Выбрать студию'}</span>`;
    if(key) return `<a class="service-slide" href="${url(key,branch)}">${content}</a>`;
    return `<button type="button" class="service-slide" data-action="branch-service" data-name="${html(name)}" aria-haspopup="dialog">${content}</button>`;
  }).join('');
  return `<section id="prices" class="wrap pad service-catalog" aria-labelledby="services-title" aria-roledescription="карусель">
    <div class="spread"><h2 id="services-title">Услуги</h2>${routeLink('prices','Все цены','link')}</div>
    <p>Цены за один сеанс без скидки</p>
    <div id="service-list" tabindex="0" class="carousel-track" role="group" aria-label="Зоны и комплексы">${slides}</div>
    <div class="team-controls" hidden><button type="button" aria-controls="service-list">Назад</button><span role="status"></span><button type="button" aria-controls="service-list">Далее</button></div>
  </section>`;
}

function catalog() {
  const preview = ['Подмышки','Бикини классическое','Ноги полностью'];
  const cards = preview.map((name,i)=>{
    const rates = cities.map(c=>c.prices.find(s=>s.name===name)).filter(Boolean);
    const range = [Math.min(...rates.map(s=>s.price)),Math.max(...rates.map(s=>s.price))];
    const label = [...new Set(range)].map(n=>price({price:n})).join(' – ');
    const target = ['underarms','bikini','legs'][i];
    return `<a href="${url(target)}"><img loading="lazy" alt="" src="assets/${['arms','bikini','legs'][i]}.webp">
      <span>${name}</span><b>${label}</b></a>`;
  }).join('');
  return `<section class="wrap pad network-prices" id="prices">
    <div class="kicker">Стоимость сеанса без скидки</div>
    <div class="spread"><h2>Зоны и цены</h2>${routeLink('prices','Все цены','link')}</div>
    <div class="tiles">${cards}</div>
    <div class="actions">${routeLink('services','Зоны и комплексы','btn')}</div>
  </section>`;
}
function guides() {
  const cards = [
    ['prepare','procedure','Подготовка к процедуре'],
    ['session','laser','Как проходит сеанс'],
    ['care','choice','Уход за кожей']
  ];
  return `<section class="wrap pad guides"><h2>До и после сеанса</h2>
    <div class="tiles">${cards.map(([key,img,label])=>`<a href="${url(key)}"><img loading="lazy" alt="" src="assets/${img}.webp"><span>${label}</span></a>`).join('')}</div>
  </section>`;
}
function reviewGallery(branch,standalone=false){
  const all=branch?[branch]:cities;
  const selected=all.flatMap(t=>t.highlights.slice(0,branch?4:1).map(([author,date,excerpt,rating])=>({author,date,excerpt,rating,t})))
    .sort((a,b)=>b.date.localeCompare(a.date));
  const slides=selected.map(({author,date,excerpt,rating,t})=>{
    const [year,month,day]=date.split('-');
    const stamp=Number(day)+' '+['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][Number(month)-1]+' '+year;
    return `<blockquote class="review-card"><div><span>${t.name}</span><span class="stars" aria-label="Оценка ${rating} из 5">${'★'.repeat(rating)}</span></div>
      <p>«${excerpt}»</p><cite>${author} <time datetime="${date}">${stamp}</time></cite></blockquote>`;
  }).join('');
  const external=branch?`<div class="review-links">${link(branch.reviewUrl,'Отзывы на Яндекс Картах')}${link(branch.gis,branch.gis.includes('/firm/')?'Отзывы в 2ГИС':'Найти адрес в 2ГИС')}${standalone?routeLink('reviews','О студии и отзывах','link'):''}</div>`:'';
  return `<section class="review-section${standalone?' wrap pad':''}" aria-labelledby="review-heading" aria-roledescription="Карусель">
    <h2 id="review-heading">${branch?(standalone?'Отзывы '+branch.in_city:'Впечатления клиентов'):'Отзывы из разных городов'}</h2>
    <p class="review-caption">Выдержки из отзывов на Яндекс Картах</p>
    <div id="review-list" tabindex="0" role="group" aria-label="Отзывы клиентов">${slides}</div>
    <div class="team-controls" hidden><button type="button" aria-controls="review-list" disabled>Назад</button><span role="status" aria-atomic="true"></span><button type="button" aria-controls="review-list">Далее</button></div>
    ${external}</section>`;
}
window.reviewGallery=reviewGallery;
function visitPricing(t) {
  const sample=t||cities.find(c=>c.introPrices);
  const names=sample.introPrices?Object.keys(sample.introPrices):['Бикини классическое','Подмышки','Верхняя губа','Подмышки + Бикини'];
  const intro=sample.introPrices;
  const rows=names.map(name=>{
    const service=sample.prices.find(p=>p.name===name);
    const amount=intro?'<strong>'+price({price:intro[name]})+'</strong>':'';
    const cells=`<span>${name}</span><span>${price(service)}</span>${amount}`;
    return t?`<button type="button" class="visit-row" data-action="service" data-id="${sample.prices.indexOf(service)}" aria-label="Записаться, ${name}, обычная цена ${price(service)}${intro?', первый визит '+price({price:intro[name]}):''}">${cells}</button>`:`<div class="visit-row">${cells}</div>`;
  }).join('');
  return `<div class="visit-pricing${intro?'':' standard-only'}">
    <div class="visit-select"><label>Ваша студия<select name="visitBranch" autocomplete="off"><option value="" disabled ${t?'':'selected'}>Выберите город</option>${cities.map(c=>`<option value="${c.slug}" ${t===c?'selected':''}>${c.name}</option>`).join('')}</select>${icon('down')}</label>
      ${t?`<div><b>${t.address}</b><small>${t.hours}</small>${call(t)}</div>`:''}
    </div>
    ${!intro?'<p>Во Владимире действует скидка 50% на первую процедуру. Ниже обычные цены. Уточните у администратора, на какие зоны и комплексы распространяется скидка.</p>':''}
    <div class="visit-row visit-columns"><span>Зона или комплекс</span><span>Обычная цена</span>${intro?'<span>Первый визит</span>':''}</div>${rows}
    <div class="in-actions">${t?book('Записаться'):'<button type="button" class="btn" data-action="pick-visit">Выбрать город</button>'}
      <a href="${url('prices',t)}" class="textlink">${t?'Все цены '+t.in_city:'Все цены'}</a>
      <a href="${url('contacts',t)}" class="textlink">Контакты</a>
    </div></div>`;
}
window.visitPricing=visitPricing;

function teamCarousel() {
  // Show the first specialist from each branch before repeating a city.
  const members = cities.flatMap(c=>c.team.map((person,order)=>({c,person,order})))
    .sort((a,b)=>a.order-b.order);
  const cards = members.map(({c,person:p})=>`<a class="member" href="${url('team',c)}">
      <figure><img loading="lazy" src="${p.img}" alt="">
      <figcaption><strong>${p.name}</strong><small>Стаж ${p.exp}</small>
      <span>Студия ${c.in_city}</span></figcaption></figure></a>`).join('');
  return `<section class="wrap pad people team-showcase" id="specialists" aria-labelledby="team-title" aria-roledescription="Карусель">
    <div><h2 id="team-title">Специалисты студий</h2>
      <p>При записи можно указать имя специалиста. Нажмите на фото, чтобы посмотреть команду студии.</p>
      <div class="actions">${routeLink('team','Все специалисты','btn')}${routeLink('reviews','Отзывы','link')}</div>
    </div>
    <div class="team-gallery">
      <div id="team-list" tabindex="0" role="group" aria-label="Специалисты по городам">${cards}</div>
      <div class="team-controls" hidden>
        <button type="button" aria-controls="team-list" disabled>Назад</button>
        <span role="status" aria-atomic="true"></span>
        <button type="button" aria-controls="team-list">Далее</button>
      </div>
    </div></section>`;
}
function people() {
  if(view==='therapie') return teamCarousel();
  const members = cities.slice(0,3).map(c=>`<figure>
    <a href="${url('team',c)}"><img loading="lazy" src="${c.staffPhoto}" alt="${c.staffName}, специалист LaserMax"></a>
    <figcaption>${c.staffName}<small>Стаж ${c.team[0].exp}</small><small>Студия ${c.in_city}</small></figcaption>
  </figure>`).join('');
  return `<section class="wrap pad people"><div><h2>Специалисты студий</h2>
    <p>Узнайте, кто проводит процедуры в вашем городе. При записи можно указать имя специалиста.</p>
    <div class="actions">${routeLink('team','Все специалисты','btn')}${routeLink('reviews','Отзывы','link')}</div></div>${members}</section>`;
}
function fields() {
  return `<label>Город<select name="city" autocomplete="off">${cities.map(c => `<option value="${c.slug}" ${c===city?'selected':''}>${c.name}</option>`).join('')}</select>${icon('down')}</label>
    <label>Зона или комплекс<select name="service" autocomplete="off" required>${service?'':'<option disabled selected value="">Выберите услугу</option>'}${['Зоны','Комплексы'].map(g => `<optgroup label="${g}">${city.prices.map((s,i)=>s.group===g?`<option value="${i}" ${s===service?'selected':''}>${s.name}</option>`:'').join('')}</optgroup>`).join('')}</select>${icon('down')}</label>`;
}
function form(modal=false) {
  let telegram = city.telegram;
  if(service) telegram += '?text=' + encodeURIComponent(`Здравствуйте! Хочу записаться в LaserMax.${section==='visit'?' Это мой первый визит.':''} Студия — ${city.address}. Услуга — ${service.name}. Подскажите, пожалуйста, доступное время и итоговую стоимость.`);
  const special=section==='visit'&&service&&city.introPrices?.[service.name];
  const missing = unavailableName && !city.prices.some(s => s.name === unavailableName);
  return `<section class="booking">
    <h2 ${modal?'id="dialog-title"':''}>Запись в студию</h2>
    ${fields()}
    ${service?.name.length > 22?`<div class="composition">${service.name}</div>`:''}
    ${service?`<div class="amount" aria-live="polite">Сеанс без скидки <strong>${price(service)}</strong></div>`+(special?`<div class="amount first-price">Первый визит <strong>${price({price:special})}</strong></div>`:'')
      :`<div class="notice" role="alert">${missing?`Услуги «${unavailableName}» нет в прайсе студии ${city.in_city}. `:''}Выберите зону или комплекс для записи.</div>`}
    <p class="where">${icon('pin')}${city.address}</p>
    ${service?link(telegram,'Открыть Telegram','btn telegram')
      +'<small>Отправьте сообщение в Telegram и дождитесь подтверждения времени от студии.</small>'
      :`<button type="button" class="btn telegram" disabled>Открыть Telegram</button>`}
    ${call()}
  </section>`;
}
function hero() {
  const title = `<h1>Лазерная эпиляция <span>${city.in_city}</span></h1>`;
  if (view==='therapie') return `<section class="hero wrap">
      <div><div class="kicker">Студия LaserMax</div>
      ${title}<p>${condition}</p>
      <div class="actions">${book()}${pricesLink('Зоны и цены')}</div></div>
    </section>`;
  if (view==='milan') return `<section class="hero">
    <div class="model"></div><div class="offer">
    <div class="kicker">Студия LaserMax</div>
    ${title}<a class="mobile-offer" href="${url('visit')}">${discount}</a><p>${condition}</p>
    <div class="actions">${book()}${pricesLink()}</div></div>
    </section>
    <div class="facts wrap"><button data-action="cities">${icon('pin')}${cities.length} городов</button><a href="${url('visit')}">${icon('gift')}${discount}</a><a href="${url('contacts')}">${icon('clock')}${city.hours}</a></div>`;
  return `<section class="hero wrap">
      <div class="intro">${title}
      <p>${condition}</p><div class="actions">${book()}${pricesLink('Цены на эпиляцию')}</div></div>
      ${form()}
    </section>`;
}
function table() {
  const rows = city.prices.filter(s=>s.group===group);
  const limit = 6;
  const short = !expanded && rows.length>limit;
  return `<div class="list">
    <div class="switch"><div>${['Зоны','Комплексы'].map(g=>`<button data-action="group" aria-pressed="${group===g}">${g}</button>`).join('')}</div>
    <small>За сеанс без скидки</small></div>
    ${rows.slice(0,short?limit:rows.length).map(s=>`<button class="row" data-action="service" data-id="${city.prices.indexOf(s)}" aria-label="Записаться — ${s.name}, ${price(s)}"><span>${s.name}</span><b>${price(s)}</b></button>`).join('')}
    <div class="more">${rows.length>limit?`<button class="link" data-action="more" aria-expanded="${expanded}">${short?'Показать все ('+rows.length+')':'Свернуть'}${icon(short?'plus':'minus')}</button>`:''}
    ${routeLink('prices','Полный прайс','link')}</div>
  </div>`;
}
function gallery() {
  const combo = city.prices.find(s=>s.group==='Комплексы');
  const cards = [city.prices[0],city.prices[2],city.prices[1],combo].filter(Boolean);
  const imgs = ['arms','legs','bikini','girls'];
  return `<section id="prices" class="gallery wrap">
    <div class="spread"><div><div class="kicker">${city.name} · Сеанс без скидки</div><h2>Зоны и комплексы</h2></div>
    ${routeLink('prices','Все цены','link')}</div>
    <div class="service-grid">${cards.map((s,i)=>`<button data-action="service" data-id="${city.prices.indexOf(s)}" class="card">
      <img loading="lazy" src="assets/${imgs[i]}.webp" alt=""><span>${s.name}</span>
      <b>${price(s)}</b></button>`).join('')}</div></section>`;
}
function tariffs() {
  const id = view==='therapie'?'all':'prices';
  const headline = `<div class="spread"><h2>${view==='therapie'?'Все цены':'Цены на эпиляцию'}</h2>${pick()}</div>`;
  const panel = `<div>${headline}${table()}</div>`;
  if (view==='milan') return `<section id="prices" class="split">${panel}<div class="photo"></div></section>`;
  if (view==='laserum') return `<section id="prices" class="pad wrap">
    ${headline}<div class="tiles">${[0,1,2].map((n)=>`<button data-action="service" data-id="${n}"><img src="assets/${['arms','bikini','legs'][n]}.webp" alt="" loading="lazy">
    <span>${city.prices[n].name}</span><b>${price(city.prices[n])}</b> за сеанс без скидки</button>`).join('')}</div>
    ${table()}</section>`;
  return gallery()+`<section id="${id}" class="wrap pad tariffs">${panel}<div class="photo"></div></section>`;
}
function visit() {
  const steps = [
    ['До визита','Выберите зону и согласуйте время со студией. Уточните, как подготовить кожу и когда сбрить волосы.'],
    ['В кабинете','Обсудите со специалистом противопоказания, ощущения во время процедуры и итоговую стоимость.'],
    ['После процедуры','Уточните правила ухода за кожей и обсудите, когда стоит прийти снова.']
  ];
  const intro = '<h2>Как проходит первый визит</h2>' +
    (view==='milan'?'':`<p><strong>${discount}</strong></p><p>${condition}</p>`);
  const list = `<ol>${steps.map(([title,copy],i)=>`<li><span>${view==='laserum'?icon(['calendar','star','clock'][i]):'0'+(i+1)}</span><div><h3>${title}</h3>${copy}</div></li>`).join('')}</ol>`;
  const details = routeLink('visit','Как подготовиться','btn');
  if (view==='milan') return `<section class="split" id="visit"><div class="photo"></div><div>${intro}${list}${details}</div></section>`;
  if (view==='therapie') return `<section class="visit wrap pad" id="visit"><div>${intro}${details}</div>${list}</section>`;
  return `<section id="visit" class="visit pad wrap"><div>${intro}${details}</div>${list}</section>`;
}
function locationBlock() {
  const staff = `<figure><img loading="lazy" alt="${city.staffName}, специалист LaserMax ${city.in_city}" src="${city.staffPhoto}"><figcaption>${city.staffName}<small>Специалист студии</small>${routeLink('team','Специалисты','link')}</figcaption></figure>`;
  const contacts = `<div class="contacts"><div class="kicker">Студия LaserMax</div>${pick()}
    <p>${city.address}</p><div>${city.hours}</div>${call()}
    <div class="actions">${book()}${link(city.mapUrl,'На карте')}</div>
    <div id="reviews">${routeLink('reviews','Отзывы','link')}${routeLink('contacts','Контакты студии','link')}</div></div>`;
  const interior = `<img class="interior" src="${city.photo}" loading="lazy" alt="${city.photoAlt}">`;
  return `<section class="wrap pad" id="location">${view==='laserum'?contacts+interior+staff:interior+contacts+staff}</section>`;
}
function whyData() {
  const vladimir = city?.slug==='vladimir';
  const tip = !city || city.slug==='arhangelsk' ? 'Наконечник' : 'Сапфировый наконечник';
  const headline = 'Почему выбирают лазерную эпиляцию';
  const lead = 'Пигмент волоса поглощает свет лазера. Тепло воздействует на волосяной фолликул, и рост волос замедляется. Для заметного результата нужен курс процедур.';
  const benefits = [
    ['Реже бриться', 'Если после бритвы кожа краснеет или остаются порезы, более долгие перерывы между бритьём дают ей время восстановиться.'],
    ['Не отращивать волосы', 'Перед воском или шугарингом волоски нужно отрастить. Перед лазером зону обычно бреют. Между сеансами тоже можно бриться.'],
    ['Подойдёт ли мне лазер?', 'Лучше всего на лазер реагируют тёмные волосы. На очень светлых, рыжих и седых волосах эффект может быть слабым или отсутствовать.']
  ];
  const proofTitle = city ? 'Почему LaserMax '+city.in_city : 'Почему LaserMax';
  const proof = vladimir ? [
    ['Ваш специалист', 'Во Владимире принимает Ксения. Её стаж — 2 года. Перед сеансом она расскажет, как проходит процедура на выбранной зоне.'],
    ['Настройки и ощущения', 'Для выбора мощности важны оттенок кожи и цвет волос. Обсудите с Ксенией, как охлаждают кожу и что вы почувствуете во время вспышки.'],
    ['Без обязательной покупки курса', 'Начните с разового сеанса. Можно прийти и в выходные, студия открыта ежедневно с 09:00 до 21:00.']
  ] : [
    ['Как работает охлаждение', tip+' охлаждает кожу во время вспышки и помогает уменьшить жжение. Мощность подбираем под вашу кожу и волосы.'],
    ['Подготовка специалистов', 'Специалисты с медицинским образованием проходят обучение на нашем лазере и каждый месяц подтверждают квалификацию.'],
    ['Гигиена и обслуживание', 'Каждый месяц проводим техобслуживание лазера. Перед каждым сеансом обрабатываем оборудование антисептиком и используем одноразовые материалы.']
  ];
  const links = [routeLink('results','Фото до и после','link'),routeLink(vladimir?'team':'equipment',vladimir?'Ваш специалист':'Об аппарате','link'),routeLink('safety','Противопоказания','link')].join('');
  return {headline,lead,benefits,proofTitle,proof,links,
    image:vladimir?city.photo:'assets/device.webp',
    alt:vladimir?city.photoAlt:'Аппарат для лазерной эпиляции в кабинете LaserMax'};
}
function whyBar() {
  return `<div class="why-bar wrap">
    <span>После курса волосы обычно становятся тоньше и растут реже</span>
    <a class="link" href="${local('why-laser')}">Почему выбирают лазер</a>
  </div>`;
}
function whySection() {
  const {headline,lead,benefits,proofTitle,proof,image,alt,links} = whyData();
  const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const intro = `<div class="why-intro"><h2 id="why-title">${escape(headline)}</h2><p>${escape(lead)}</p></div>`;
  const photo = `<img class="why-photo" loading="lazy" src="${escape(image)}" alt="${escape(alt)}">`;
  function points(items, kind) {
    return `<ul class="why-points why-${kind}" role="list">${items.map(([title,copy],i)=>{
      let marker = '';
      if (view==='therapie' && kind==='benefits') marker = `<span aria-hidden="true">0${i+1}</span>`;
      if (view==='laserum') marker = icon(kind==='benefits'?'star':'check');
      return `<li>${marker}<div><h3>${escape(title)}</h3><p>${escape(copy)}</p></div></li>`;
    }).join('')}</ul>`;
  }
  const reasons = points(benefits,'benefits');
  const details = `<div class="why-details">
    <h2>${escape(proofTitle)}</h2>
    ${city?.slug==='vladimir'?'':'<p class="why-prologue">'+(city?'Консультация перед процедурой бесплатна. Можно начать с одной зоны без покупки абонемента.':'Первая студия открылась в Иванове в 2018 году. Сегодня в каждом из девяти городов можно начать с одного сеанса без покупки абонемента.')+'</p>'}
    ${points(proof,'proof')}
    <div class="why-skin"><h3>Безопасность во время сеанса</h3>
    <p>Чтобы снизить риск ожога, заранее расскажите специалисту о загаре и лекарствах. Во время вспышек нужны защитные очки. Если чувствуете сильное жжение, сразу попросите сделать паузу.</p></div>
    <div class="why-links">${links}</div>
  </div>`;
  let content;
  if (view==='therapie') content = `${intro}${reasons}<div class="why-feature">${photo}${details}</div>`;
  if (view==='milan') content = `<div>${intro}${photo}</div><div>${reasons}${details}</div>`;
  if (view==='laserum') content = `<div class="why-feature">${intro}${photo}</div>${reasons}${details}`;
  return `<section id="why-laser" class="why-laser wrap pad" aria-labelledby="why-title">${content}</section>`;
}

function faq() {
  const questions = [
    ['Больно ли делать лазерную эпиляцию?', 'Во время вспышки можно почувствовать тепло или короткий щелчок, как от резинки. Ощущения зависят от зоны и чувствительности кожи. Если больно, сразу скажите специалисту и попросите сделать паузу. '+routeLink('pain','Об ощущениях','link')],
    ['Безопасна ли процедура для кожи?', 'Чтобы снизить риск ожога, специалисту важно знать о загаре, лекарствах и реакции кожи на прошлые сеансы. Во время процедуры нужны защитные очки. После сеанса возможны кратковременное покраснение и отёк. При появлении волдырей обратитесь к врачу. '+routeLink('skin','О реакции кожи','link')],
    ['Когда стоит отложить сеанс?', 'Если кожа обгорела на солнце или в зоне обработки есть воспаление, отложите процедуру и проконсультируйтесь с врачом. О недавнем загаре сообщите до записи. '+routeLink('safety','Противопоказания','link')],
    ['Когда я увижу результат и зачем нужен курс?', 'Обработанные волосы выпадают постепенно, в течение нескольких дней или недель. Лазер лучше действует на волосы в фазе роста. Они растут не одновременно, поэтому нужны повторные сеансы. Позже могут понадобиться поддерживающие процедуры. '+routeLink('result','Как меняется рост волос','link')],
    ['Можно ли вернуться к делам сразу после сеанса?', 'Обычно да. Открытые участки кожи важно защищать от солнца. Если кожа покраснела, не трите её и отложите скрабы до восстановления. '+routeLink('care','Уход после процедуры','link')],
    ['Нужно ли сразу покупать курс?', 'Можно оплатить один сеанс. В прайсе указана обычная цена. '+discount+'. '+condition+'. Уточните итоговую сумму у администратора до визита. '+routeLink('visit','Условия первого визита','link')],
    ['Как подтвердить запись?',city?'Выберите услугу и отправьте сообщение в Telegram или позвоните в студию. Администратор подтвердит время визита.':'Выберите студию и услугу. Отправьте сообщение в Telegram или позвоните в студию. Администратор подтвердит время визита.'],
    ['Как перенести визит?',city?`Свяжитесь со студией по телефону ${call()} и согласуйте другую дату.`:`Выберите <a href="${url('contacts')}">контакты студии</a> в своём городе и согласуйте другую дату.`]
  ];
  if(city && city.slug!=='vladimir') questions.splice(5,0,['Сколько стоит консультация?', 'Перед процедурой специалист проводит бесплатную консультацию.']);
  if(!city || city.team.length>1) questions.splice(-2,0,['Можно ли выбрать специалиста?', 'Назовите имя специалиста при записи. Администратор предложит свободное время. '+routeLink('team','Специалисты','link')]);
  return `<section class="wrap pad" id="faq"><h2>Вопросы и ответы</h2><div>${questions.map(([q,a])=>`<details><summary>${q}<span>${icon('plus')}${icon('minus')}</span></summary><p>${a}</p></details>`).join('')}${routeLink('faq','Все вопросы','link')}</div></section>`;
}
function cityHome() {
  const pages = `<section class="wrap zone-links"><h2>Эпиляция по зонам</h2>
    <div>${routeLink('bikini','Бикини','link')}
      ${city.slug!=='vladimir'?routeLink('deep','Глубокое бикини','link'):''}
      ${routeLink('belly','Живот','link')}${routeLink('legs','Ноги','link')}
      ${routeLink('face','Лицо','link')}${routeLink('underarms','Подмышки','link')}${routeLink('services','Все зоны и комплексы','link')}</div>
  </section>`;
  const intro = hero()+whyBar();
  const localReviews=reviewGallery(city,true);
  if(view==='therapie') return intro+tariffs()+pages+whySection()+visit()+guides()+locationBlock()+localReviews+faq();
  if(view==='milan') return intro+tariffs()+whySection()+visit()+pages+locationBlock()+localReviews+faq();
  return intro+tariffs()+pages+whySection()+locationBlock()+localReviews+visit()+faq();
}
function dock() {
  if(view!=='laserum') return '';
  return `<aside class="dock">${book(icon('calendar')+'Запись')}<a href="${url('contacts')}">${icon('pin')}Студии</a></aside>`;
}
window.renderSite = function renderSite() {
  const main = section!=='home' ? window.sectionHTML(section,city) : city ? cityHome() : network();
  return `<header id="top">${header()}</header><main>${main}</main>${footer()}${dock()}`;
};
if(window.STATIC_BUILD) return;

const app = document.querySelector('#app');
const dialog = document.querySelector('dialog');
document.body.classList.add(view,section==='home'?'home':'inner');
document.body.classList.toggle('network',!routeCity);

function popup(mode) {
  const chooseForBooking=!city && mode==='book';
  if(chooseForBooking) mode='cities';
  const content = {
    book: () => form(true),
    menu: () => `<h2 id="dialog-title">Меню</h2>
      <div class="menu-tools">${pick()}${city?call():connect}</div>
      ${sitemap()}${city?book():''}`,
    connect: () => `<h2 id="dialog-title">Связаться со студией</h2>${contactGroups()}`,
    cities: () => `<h2 id="dialog-title">Выберите город</h2>${choices(chooseForBooking)}`
  };
  dialog.className = mode;
  dialog.innerHTML = `<button class="close" data-action="close" aria-label="Закрыть">${icon('close')}</button>${content[mode]()}`;
  if (!dialog.open) dialog.showModal();
  else dialog.querySelector('.close').focus({preventScroll:true});
  dialog.scrollTop = 0;
}
function changeCity(slug,inline) {
  const target = cities.find(c=>c.slug===slug);
  if(!target || target===city) return;
  // A fragment keeps the choice out of server logs. Only known IDs are read back.
  const from = service ? city : cities.find(c=>c.prices.some(s=>s.name===unavailableName));
  const index = from?.prices.findIndex(s=>s.name===(service?.name || unavailableName));
  const mode = service ? 'keep' : 'reset';
  const hash = from && index>=0 ? `#book-${mode}-${from.slug}-${index}` : '#book-reset';
  for(const select of document.querySelectorAll('.booking [name=city]'))select.value=city.slug;
  const dest=section==='visit'?url('visit',null)+'?city='+target.slug:routeCity ? url(section,target) : url('home',target);
  location.assign(new URL(dest+(inline?hash.replace('#book-','#inline-'):hash),document.baseURI));
}
function restoreBooking() {
  if(!city) return false;
  const match = /^#(?:book|inline)-(keep|reset)(?:-([a-z]+)-(\d+))?$/.exec(location.hash);
  if(!match) return false;
  const from = cities.find(c=>c.slug===match[2]);
  unavailableName = from?.prices[Number(match[3])]?.name;
  service = match[1]==='keep' ? city.prices.find(s=>s.name===unavailableName) : null;
  return true;
}
function refreshBooking() {
  const panel=app.querySelector('.hero .booking');
  if(panel) panel.outerHTML=form();
}
document.addEventListener('click',event=>{
  if(event.target===dialog) {
    const {left,right,top,bottom}=dialog.getBoundingClientRect();
    if(event.clientX<left||event.clientX>right||event.clientY<top||event.clientY>bottom) dialog.close();
  }
  if(event.target.closest('dialog nav a,dialog.cities a')) dialog.close();
  const btn=event.target.closest('button[data-action]');
  if(!btn) return;
  const {action,id}=btn.dataset;
  switch(action) {
    case 'pick-visit':popup('cities');break;
    case 'branch-service':{
      popup('cities');
      for(const a of dialog.querySelectorAll('[data-id]')){
        const branch=cities.find(t=>t.slug===a.dataset.id);
        const index=branch?.prices.findIndex(t=>t.name===btn.dataset.name);
        if(index<0 || !branch){a.remove();continue;}
        a.setAttribute('href',url('prices',branch)+'#book-keep-'+branch.slug+'-'+index);
      }
      dialog.querySelector('h2').textContent=btn.dataset.name+' · выберите город';break;
    }
    case 'connect':case 'menu':case 'cities':case 'book': popup(action); break;
    case 'close': dialog.close();break;
    case 'group':case 'more': {
      if(!btn.closest('.list')) return;
      if(action==='group'){
        group=btn.textContent;
        expanded=false;
      } else expanded=!expanded;
      app.querySelector('.list').outerHTML=table();
      const target=app.querySelector(action==='group'?'.switch [aria-pressed="true"]':'.more button');
      target.focus({preventScroll:true});
      if(action==='more'&&!expanded) app.querySelector('.list').scrollIntoView({block:'nearest'});
      break;
    }
    case 'service':
      if(!city || !city.prices[Number(id)]) return popup('cities');
      service=city.prices[Number(id)];
      refreshBooking();
      popup('book'); break;
  }
});
document.addEventListener('change',event=>{
  const {name,value}=event.target;
  if(name==='visitBranch' && cities.some(t=>t.slug===value)){
    location.assign(new URL(url('visit',null)+'?city='+value+'#visit-cost',document.baseURI));return;
  }
  if(!city) return;
  if(name==='city') return changeCity(value,!!event.target.closest('.hero'));
  if(name!=='service' || !city.prices[Number(value)]) return;
  service=city.prices[Number(value)];
  refreshBooking();
  if(dialog.open) popup('book');
  (dialog.open?dialog:app).querySelector('select[name="service"]')?.focus({preventScroll:true});
});
if (!app.querySelector('main')) app.innerHTML = window.renderSite();
function personalizeNetworkPage(){
  if (!city || routeCity) return;
  app.querySelector('header').innerHTML=header();
  app.querySelector('footer').outerHTML=footer();
  if(view==='laserum') app.querySelector('.dock').outerHTML=dock();
  // Keep network directories, global navigation and search canonical URLs intact.
  const branchLinks=new Map(['prices','contacts','services','reviews','team'].map(k=>[url(k,null),k]));
  for(const a of app.querySelectorAll('main .reading-panel a,main .in-actions a,main .page-intro a,main .actions a,main .spread a,main #faq a,main .answers a')){
    const key=branchLinks.get(a.getAttribute('href'));
    if(!key)continue;
    a.setAttribute('href',url(key,city));
    const labels={'Адреса и телефоны':'Контакты '+city.in_city,'Цены по городам':'Цены '+city.in_city,'Контакты студий':'Контакты '+city.in_city,'Выбрать студию':'Студия '+city.in_city,'Все специалисты':'Специалисты '+city.in_city};
    if(Object.hasOwn(labels,a.textContent))a.textContent=labels[a.textContent];
  }
  if(section==='visit')document.getElementById('visit-data').innerHTML=visitPricing(city);
}
personalizeNetworkPage();
window.addEventListener('pageshow',e=>{
  // Browser history may restore select values after pageshow (including a full load).
  requestAnimationFrame(()=>{
    const picker=document.querySelector('[name=visitBranch]');if(picker)picker.value=city?.slug||'';
    for(const panel of document.querySelectorAll('.booking')){
      panel.querySelector('[name=city]').value=city.slug;
      panel.querySelector('[name=service]').value=service ? String(city.prices.indexOf(service)) : '';
    }
  });
  if (!e.persisted) return;
  if(networkHome){clearBranch();return;}
  if (!routeCity && city!==lastBranch()) {location.reload();return;}
  rememberBranch(routeCity);
  refreshBooking();
  if(dialog.open && dialog.classList.contains('book')) popup('book');
});
function setupFinder() {
  const finder=app.querySelector('.finder');
  if(!finder)return;
  const panels=[...app.querySelectorAll('.price-panel')];
  const buttons=[...finder.querySelectorAll('[data-panel]')];
  const input=finder.querySelector('input');
  const clean=value=>value.trim().toLocaleLowerCase('ru').replaceAll('ё','е');
  let selected=0;
  function display(){
    const q=clean(input.value);
    let any=false;
    panels.forEach((panel,i)=>{
      let matched=false;
      for(const row of panel.querySelectorAll('.rates>div,tbody tr')){
        row.hidden=!!q&&!clean(row.firstElementChild.textContent).includes(q);
        if(!row.hidden)matched=true;
      }
      panel.hidden=q?!matched:i!==selected;
      if(!panel.hidden)any=true;
      buttons[i].setAttribute('aria-pressed',String(!q&&i===selected));
    });
    finder.classList.toggle('searching',!!q);
    finder.querySelector('[role=status]').hidden=any;
  }
  buttons.forEach((button,i)=>button.onclick=()=>{selected=i;input.value='';display()});
  input.oninput=display;
  window.addEventListener('pageshow',display);
  display();
}
setupFinder();

function initMobileDock(){
  const cta=app.querySelector('.page-intro [data-action="book"]');
  const dock=app.querySelector('.dock');
  if(!cta || !dock || !('IntersectionObserver' in window))return;
  new IntersectionObserver(([entry])=>{
    dock.classList.toggle('waiting',entry.boundingClientRect.bottom>0);
  }).observe(cta);
}
initMobileDock();
function initCarousel(track) {
  if (!track) return;
  const controls = track.nextElementSibling;
  const [back, forward] = controls.querySelectorAll('button');
  const status = controls.querySelector('[role="status"]');
  const items = [...track.children];
  if(items.length<2)return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function measure() {
    const step = items[1].offsetLeft - items[0].offsetLeft;
    const visible = Math.max(1, Math.round(track.clientWidth / step));
    const last = Math.max(0,items.length - visible);
    const start = Math.max(0,Math.min(last,Math.round(track.scrollLeft/step)));
    return {step,visible,last,start};
  }
  function update() {
    const {start,visible,last} = measure();
    controls.hidden = !last;
    back.disabled = start===0;
    forward.disabled = start===last;
    items.forEach((item,i)=>item.classList.toggle('in-view',i>=start&&i<start+visible));
    const label = (visible===1 ? String(start+1) : (start+1)+'–'+(start+visible))+' из '+items.length;
    if(status.textContent!==label) status.textContent=label;
  }
  function move(direction) {
    const {step,visible,last,start} = measure();
    const dest = Math.max(0,Math.min(last,start+direction*visible));
    track.scrollTo({left: dest===last ? track.scrollWidth : dest*step,behavior:motion.matches?'instant':'smooth'});
  }
  back.onclick = ()=>move(-1);
  forward.onclick = ()=>move(1);
  track.addEventListener('scroll',update,{passive:true});
  track.addEventListener('keydown',e=>{
    if(e.target!==track || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move(e.key==='ArrowLeft'?-1:1);
  });
  new ResizeObserver(update).observe(track);
  update();
}
document.querySelectorAll('#team-list,#review-list,#service-list').forEach(initCarousel);
function resumeBooking() {
  if(!restoreBooking()) return;
  const inline=location.hash.startsWith('#inline-');
  history.replaceState(history.state, '', location.href.split('#')[0]);
  refreshBooking();
  const panel=app.querySelector('.hero .booking');
  if(inline && panel?.offsetWidth)panel.scrollIntoView({block:'nearest'});
  else popup('book');
}
const oldTarget={price:'prices',staff:'location',centre:'location',start:'top',benefit:'visit','benefits-laser':'why-laser',service:'prices','more-detailed':'visit'}[location.hash.slice(1)];
if(section==='home'&&typeof oldTarget==='string')document.getElementById(oldTarget)?.scrollIntoView();
resumeBooking();
window.addEventListener('hashchange', resumeBooking);
})();
