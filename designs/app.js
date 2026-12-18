'use strict';
const designs = [['therapie','Thérapie'], ['milan','Milan'], ['laserum','Láserum']];
const param = name=>new URLSearchParams(location.search).get(name);
const view = designs.find(([key])=>key===param('design'))?.[0] ?? 'therapie';
const page = (design, place) => `index.html?design=${design}${place?'&city='+place.slug:''}`;
document.body.className = view;
const app = document.querySelector('#app');
const dialog = document.querySelector('dialog');
const cities = window.CITIES;
const currentCity = () => cities.find(c=>c.slug===param('city'));
let city = currentCity();
let service, unavailableName;
function restoreChoice() {
  if (!city) return;
  const state = history.state;
  service = state?.missing ? null : city.prices[state?.index] || city.prices[0];
  unavailableName = cities.flatMap(c=>c.prices).find(s=>s.name===state?.missing)?.name;
}
restoreChoice();
let group = 'Зоны';
let expanded = false;
const discount = 'Скидка 50% на первую процедуру';
const condition = 'Если первая процедура не понравится, стоимость составит 0&nbsp;₽ без объяснения причин';
const paths = {
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  right:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7-7-7 7 7 7', out:'M5 19 19 5M5 5h14v14',
  down:'m6 9 6 6 6-6', next:'m9 6 6 6-6 6', prev:'m15 6-6 6 6 6',
  check:'m4 12 5 5L20 6', close:'M5 5l14 14M19 5 5 19', plus:'M3 12h18M12 3v18',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 15l3 3 6-5',
  phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 2C10 21 3 14 2 6q0-3 2-3Z',
  menu:'M2 6h20M2 12h20M2 18h20',
  tg:'m2 11 20-8-4 18-7-5-3 3-1-6-5-2Zm5 2 10-6-8 8-1 4m1-4 2 1',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C11-4 0 6 8 8h8c8-2-3-12-4 0Z',
  star:'M12 1q1 10 11 11-10 1-11 11Q11 13 1 12 11 11 12 1Z'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const price = s => `${s.price.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/, '$1 $2')} ₽`;
const link = (url,text,cls='link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}${icon('out')}</a>`;
const logo = `<a class="brand" href="${page(view)}" aria-label="LaserMax — главная сети"><img alt="LaserMax" src="assets/logo.png"></a>`;
const nav = '<nav><a href="#prices">Цены</a><a href="#visit">Первый визит</a><a href="#location">Студии</a><a href="#reviews">Отзывы</a><a href="#faq">Вопросы</a></nav>';
const book = (title='Записаться',cls='') => `<button type="button" class="btn ${cls}" data-action="book">${title}</button>`;
const pricesLink = (title='Смотреть цены') => `<a href="#prices" class="btn alt">${title}${icon('right')}</a>`;
const pick = () => `<button class="pick" data-action="cities">${icon('pin')}${city?.name || 'Ваш город'}${icon('down')}</button>`;
const call = (place = city) => `<a class="phone" href="tel:${place.phone}">${icon('phone')}${place.phoneLabel}</a>`;
const menu = `<button class="menu" aria-label="Открыть меню" data-action="menu">${icon('menu')}</button>`;
const connect = `<button class="btn connect" data-action="connect">${icon('phone')}Связаться</button>`;
function header() {
  const tabs = designs.map(([key,label],i)=>`<a href="${page(key,city)}" ${key===view?'aria-current="page"':''}><span>0${i+1}</span> ${label}</a>`).join('');
  return `<nav class="designs" aria-label="Варианты дизайна">${tabs}</nav>
    <div class="head wrap">${logo}${pick()}${city?nav+book()+menu:connect}</div>
    ${city?`<a class="strip" href="#visit">${icon('gift')}${discount}${icon('right')}</a>`:''}`;
}
function contactGroups() {
  return [...new Set(cities.map(c=>c.phone))].sort().map(number=>{
    const group = cities.filter(c=>c.phone===number);
    const first = group[0];
    return `<section><h3>${group.map(c=>c.name).join(', ')}</h3>${call(first)}
      <div>${link(first.telegram,'Telegram')} ${link(first.max,'MAX')}</div></section>`;
  }).join('');
}
function choices() {
  return cities.map(c=>`<a href="${page(view,c)}" data-id="${c.slug}" ${city===c?'aria-current="page"':''}>${c.name}${icon(city===c?'check':'right')}</a>`).join('');
}
function network() {
  const copy = `<div class="kicker">Сеть студий LaserMax</div>
    <h1>Лазерная эпиляция <span>в 9 городах России</span></h1>
    <p class="deal">${discount}</p><p>${condition}</p>`;
  const choose = `<a class="btn" href="#cities">Выбрать студию ${icon('right')}</a>`;
  const content = {
    therapie: `<div>${copy}<div class="actions">${choose}</div></div>`,
    milan: `<div class="model"></div><div class="offer">${copy}<div class="actions">${choose}</div></div>`,
    laserum: `<div class="intro">${copy}<div class="actions">${choose}</div></div><div class="chooser"><h2>Ваш город</h2>${choices()}</div>`
  };
  const cards = cities.map(c=>`<a class="destination" href="${page(view,c)}">
    <img loading="lazy" src="${view==='milan'?'assets/city-'+c.slug+'.webp':c.photo}" alt="">
    <div><h3>${c.name} ${icon('right')}</h3><p>${c.address.replace(/^г\. [^,]+, /,'')}</p></div>
    </a>`).join('');
  const prevNext = `<div class="steer"><button class="circle" data-action="prev" aria-label="Предыдущая студия">${icon('prev')}</button>
    <button class="circle" data-action="next" aria-label="Следующая студия">${icon('next')}</button></div>`;
  return `<section class="hero ${view==='milan'?'':'wrap'}">${content[view]}</section>
    <section id="cities" class="${view==='therapie'?'gallery':'pad wrap'}">
      <div class="spread ${view==='therapie'?'wrap':''}"><div><div class="kicker">Адреса и цены</div><h2>Студии LaserMax</h2></div>${view==='therapie'?prevNext:''}</div>
      <div class="${view==='therapie'?'rail':'grid'}">${cards}</div>
    </section>`;
}
function fields() {
  return `<label>Город<select name="city">${cities.map(c => `<option value="${c.slug}" ${c===city?'selected':''}>${c.name}</option>`).join('')}</select>${icon('down')}</label>
    <label>Зона или комплекс<select name="service" required>${service?'':'<option disabled selected value="">Выберите услугу</option>'}${['Зоны','Комплексы'].map(g => `<optgroup label="${g}">${city.prices.map((s,i)=>s.group===g?`<option value="${i}" ${s===service?'selected':''}>${s.name}</option>`:'').join('')}</optgroup>`).join('')}</select>${icon('down')}</label>`;
}
function form(modal=false) {
  const url = new URL(city.telegram);
  if(service) url.searchParams.set('text',`Здравствуйте! Хочу записаться в LaserMax. Студия — ${city.address}. Услуга — ${service.name}. Подскажите, пожалуйста, доступное время и итоговую стоимость.`);
  const missing = unavailableName && !city.prices.some(s => s.name === unavailableName);
  return `<section class="booking">
    <h2 ${modal?'id="dialog-title"':''}>Запись в студию</h2>
    ${fields()}
    ${service?.name.length > 22?`<div class="composition">${service.name}</div>`:''}
    ${service?`<div class="amount" aria-live="polite">Сеанс без скидки <strong>${price(service)}</strong></div>`
      :`<div class="notice" role="alert">${missing?`Услуги «${unavailableName}» нет в прайсе студии ${city.in_city}. `:''}После смены города выберите зону или комплекс для записи.</div>`}
    <p class="where">${icon('pin')}${city.address}</p>
    ${service?link(url.href,icon('tg')+'Открыть Telegram','btn telegram')
      +'<small>Отправьте сообщение в Telegram и дождитесь подтверждения времени от студии.</small>'
      :`<button type="button" class="btn telegram" disabled>${icon('tg')}Открыть Telegram</button>`}
    ${call()}
  </section>`;
}
function hero() {
  const h = 'Лазерная<br>эпиляция';
  if (view==='therapie') return `<section class="hero wrap">
      <div><div class="kicker">Студия LaserMax · ${city.name}</div>
      <h1>${h}</h1><p>${condition}</p>
      <div class="actions">${book()}${pricesLink('Зоны и цены')}</div></div>
    </section>`;
  if (view==='milan') return `<section class="hero">
    <div class="model"></div><div class="offer">
    <div class="kicker">Лазерная эпиляция ${city.in_city}</div>
    <h1>Первый визит<br>в LaserMax</h1>
    <p>${condition}</p>
    <div class="actions">${book()}${pricesLink()}</div></div>
    </section>
    <div class="facts wrap"><button data-action="cities">${icon('pin')}${cities.length} городов</button><a href="#prices">${icon('calendar')}Подмышки · ${price(city.prices[0])}</a><a href="#location">${icon('clock')}${city.hours}</a></div>`;
  if (view==='laserum') return `<section class="hero wrap">
      <div class="intro"><h1>${h}<br><span>${city.in_city}</span></h1>
      <p>${condition}</p><div class="actions">${book()}${pricesLink('Цены на эпиляцию')}</div></div>
      ${form()}
    </section>
    <aside>${book(icon('calendar')+'Запись')}<a href="#location">${icon('pin')}Студии</a></aside>`;
}
function table() {
  const rows = city.prices.filter(s=>s.group===group);
  const limit = 6;
  const short = !expanded && rows.length>limit;
  return `<div class="list">
    <div class="switch"><div>${['Зоны','Комплексы'].map(g=>`<button data-action="group" aria-pressed="${group===g}">${g}</button>`).join('')}</div>
    <small>За сеанс без скидки</small></div>
    ${rows.slice(0,short?limit:rows.length).map(s=>`<button class="row" data-action="service" data-id="${city.prices.indexOf(s)}" aria-label="Записаться — ${s.name}, ${price(s)}"><span>${s.name}</span><b>${price(s)}</b>${icon('out')}</button>`).join('')}
    <div class="more">${rows.length>limit?`<button class="link" data-action="more" aria-expanded="${expanded}">${short?'Показать все ('+rows.length+')':'Свернуть'}${icon('down')}</button>`:''}
    ${link(city.priceUrl,'Прайс студии')}</div>
  </div>`;
}
function gallery() {
  const combos = city.prices.filter(s => s.group==='Комплексы');
  const cards = [city.prices[0],city.prices[2],city.prices[1],...combos];
  const imgs = ['arms','legs','bikini','girls','laser','procedure','belly','face','device'];
  return `<section id="prices" class="gallery">
    <div class="spread wrap"><div><div class="kicker">${city.name} · Сеанс без скидки</div><h2>Зоны и комплексы</h2></div>
    <div class="steer"><a href="#all" class="link">Все цены${icon('right')}</a>
    <button class="circle" data-action="prev" aria-label="Предыдущая услуга">${icon('prev')}</button>
    <button class="circle" data-action="next" aria-label="Следующая услуга">${icon('next')}</button></div></div>
    <div class="rail">${cards.map((s,i)=>`<button data-action="service" data-id="${city.prices.indexOf(s)}" class="card">
      <img loading="lazy" src="assets/${imgs[i%imgs.length]}.webp" alt=""><span>${s.name}</span>
      <b>${price(s)} ${icon('out')}</b></button>`).join('')}</div></section>`;
}
function tariffs() {
  const id = view==='therapie'?'all':'prices';
  const headline = `<div class="spread"><h2>${view==='therapie'?'Все цены':'Цены на эпиляцию'}</h2>${pick()}</div>`;
  const panel = `<div>${headline}${table()}</div>`;
  if (view==='milan') return `<section id="prices" class="split">${panel}<div class="photo"></div></section>`;
  if (view==='laserum') return `<section id="prices" class="pad wrap">
    ${headline}<div class="tiles">${[0,1,2].map((n)=>`<button data-action="service" data-id="${n}"><img src="assets/${['arms','bikini','legs'][n]}.webp" alt="" loading="lazy">
    <span>${city.prices[n].name}${icon('out')}</span><b>${price(city.prices[n])}</b> за сеанс без скидки</button>`).join('')}</div>
    ${table()}</section>`;
  return gallery()+`<section id="${id}" class="wrap pad tariffs">${panel}<div class="photo"></div></section>`;
}
function visit() {
  const steps = [
    ['До визита','Выберите зону и согласуйте время со студией. Уточните, как подготовить кожу и когда сбрить волосы.'],
    ['В кабинете','Обсудите со специалистом противопоказания, ощущения во время процедуры и итоговую стоимость.'],
    ['После процедуры','Уточните правила ухода за кожей и обсудите, когда стоит прийти снова.']
  ];
  const intro = `<h2>Как проходит первый визит</h2><p><strong>${discount}</strong></p><p>${condition}</p>`;
  const list = `<ol>${steps.map(([title,copy],i)=>`<li><span>${view==='laserum'?icon(['calendar','star','clock'][i]):'0'+(i+1)}</span><div><h3>${title}</h3>${copy}</div></li>`).join('')}</ol>`;
  if (view==='milan') return `<section class="split" id="visit"><div class="photo"></div><div>${intro}${list}${book()}</div></section>`;
  if (view==='therapie') return `<section class="visit wrap pad" id="visit"><div>${intro}${book()}</div>${list}</section>`;
  return `<section id="visit" class="visit pad wrap"><div>${intro}${book()}</div>${list}</section>`;
}
function locationBlock() {
  const staff = `<figure><img loading="lazy" alt="${city.staffName}, специалист LaserMax ${city.in_city}" src="${city.staffPhoto}"><figcaption>${city.staffName}<small>Специалист студии</small></figcaption></figure>`;
  const contacts = `<div class="contacts"><div class="kicker">Студия LaserMax</div>${pick()}
    <p>${city.address}</p><div>${city.hours}</div>${call()}
    <div class="actions">${book()}${link(city.mapUrl,'На карте')}</div>
    <div id="reviews">${link(city.reviewUrl,'Читать отзывы о студии')}</div></div>`;
  const interior = `<img class="interior" src="${city.photo}" loading="lazy" alt="${city.photoAlt}">`;
  return `<section class="wrap pad" id="location">${view==='laserum'?contacts+interior+staff:interior+contacts+staff}</section>`;
}
function faq() {
  const questions = [
    ['Как узнать стоимость первого визита?',`В разделе <a href="#prices">«Цены»</a> указана стоимость одного сеанса без скидки. ${discount}. Итоговую сумму уточните в студии до визита.`],
    ['Что делать, если процедура не понравится?',`Сообщите об этом специалисту. ${condition}.`],
    ['Можно ли выбрать специалиста?',`При записи укажите имя специалиста в сообщении или назовите его администратору по телефону. Согласуйте свободное время со студией.`],
    ['Как подтвердить запись?','Нажмите «Записаться», проверьте адрес и услугу. Откройте Telegram, отправьте сообщение и дождитесь ответа студии. Время можно согласовать и по телефону.'],
    ['Как перенести визит?',`Свяжитесь со студией по телефону ${call()} и согласуйте другую дату.`]
  ];
  if (city.slug !== 'vladimir') {
    questions.splice(1,0,['Сколько стоит консультация?', 'Перед процедурой специалист проводит бесплатную консультацию.']);
  }
  return `<section class="wrap pad" id="faq"><h2>Вопросы и ответы</h2><div>${questions.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>`;
}
function render() {
  document.title = `LaserMax — лазерная эпиляция ${city?.in_city || 'в 9 городах России'}`;
  document.body.classList.toggle('network',!city);
  const contacts = logo+pick()+(city?call():connect);
  const links = (city?link(city.site,'Сайт студии'):'')+link('https://epilyaziya.ru/privat-policy/','Конфиденциальность');
  const bottom = view==='therapie' ? contacts+links : `<div>${contacts}${city?book():''}</div><div>${links}</div>`;
  app.innerHTML = `<header id="top">${header()}</header>
    <main>${city?hero()+tariffs()+visit()+locationBlock()+faq():network()}</main>
    <footer class="wrap">${bottom}</footer>`;
}
function popup(mode) {
  const content = {
    book: () => form(true),
    menu: () => `<h2 id="dialog-title">Меню</h2>${nav}${pick()}${call()}${book()}`,
    connect: () => `<h2 id="dialog-title">Связаться со студией</h2>${contactGroups()}`,
    cities: () => `<h2 id="dialog-title">Выберите город</h2>${choices()}`
  };
  dialog.className = mode;
  dialog.innerHTML = `<button class="close" data-action="close" aria-label="Закрыть">${icon('close')}</button>${content[mode]()}`;
  if (!dialog.open) dialog.showModal();
  else dialog.querySelector('.close').focus({preventScroll:true});
}
function changeCity(slug) {
  const target = cities.find(c=>c.slug===slug);
  if(!target || target===city) return;
  city = target;
  if(service) {
    unavailableName = service.name;
    service = city.prices.find(s=>s.name===unavailableName) || null;
  }
  const state = service ? {index:city.prices.indexOf(service)} : {missing:unavailableName};
  try {
    history.pushState(state,'',page(view,city));
  } catch {
    // Some browsers restrict history updates for local files.
    location.assign(page(view,city)+(service?'':'#choose-service'));
    return;
  }
  render();
}
window.addEventListener('popstate',()=>{
  const next = currentCity();
  if(next===city) return;
  dialog.close();
  city = next;
  restoreChoice();
  render();
});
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
    case 'connect':case 'menu':case 'cities':case 'book': popup(action); break;
    case 'close': dialog.close();break;
    case 'prev':case 'next': {
      const rail=app.querySelector('.rail');
      const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
      const end=rail.scrollWidth-rail.clientWidth;
      const forward=action==='next';
      rail.scrollTo({left:forward?(rail.scrollLeft>=end-2?0:rail.scrollLeft+step):(rail.scrollLeft<2?end:rail.scrollLeft-step)});
      break;
    }
    case 'group':case 'more': {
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
      service=city.prices[Number(id)];
      rememberChoice();
      if(view==='laserum') app.querySelector('.booking').outerHTML=form();
      popup('book'); break;
  }
});
document.addEventListener('change',event=>{
  const {name,value}=event.target;
  if(name==='city') changeCity(value);
  else if(name==='service') {
    service=city.prices[Number(value)];
    rememberChoice();
    if(view==='laserum') app.querySelector('.booking').outerHTML=form();
  } else return;
  if(dialog.open) popup('book');
  (dialog.open?dialog:app).querySelector(`select[name="${name}"]`)?.focus({preventScroll:true});
});
function rememberChoice() {
  if(service) history.replaceState({index:city.prices.indexOf(service)},'');
}
if(city && location.hash==='#choose-service') service=null;
render();
