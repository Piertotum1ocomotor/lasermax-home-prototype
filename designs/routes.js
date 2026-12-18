(function(){
const paths={home:'',about:'index/o-kompanii',services:'uslugi',prices:'ceny',team:'specialisty',contacts:'contacts',reviews:'reviews',blog:'blog',equipment:'oborudovanie',visit:'pervyy-vizit',faq:'voprosy',jobs:'vakansii',franchise:'franchise',privacy:'privat-policy',
 prepare:'podgotovka-k-lazernoj-epilyatsii',safety:'protivopokazaniya-k-lazernoj-epilyatsii',session:'kak-prohodit-lazernaya-epilyatsiya',result:'rezultat-lazernoj-epilyatsii',care:'uhod-posle-lazernoj-epilyatsii',types:'vidy-lazerov-dlya-epilyatsii',pain:'bolno-li-delat-lazernuyu-epilyatsiyu',methods:'lazernaya-epilyatsiya-ili-drugie-metody',pregnancy:'mozhno-li-pri-beremennosti-delat-lazernuyu-epilyatsiyu',shave:'mozhno-li-britsya-posle-lazernoj-epilyatsii',lasting:'na-skolko-hvataet-lazernoj-epilyatsii',interval:'kak-chasto-nuzhno-delat-lazernuyu-epilyatsiyu'};
Object.assign(paths,{"firstbikini": "pervyj-seans-lazernoj-epilyatsii-bikini", "age": "s-kakogo-vozrasta-lazernaya-epilyatsiya", "skin": "reaktsii-kozhi-posle-lazernoj-epilyatsii", "comparison": "klassicheskoe-i-glubokoe-bikini", "bikinicare": "uhod-posle-lazernoj-epilyatsii-bikini", "period": "lazernaya-epilyatsiya-vo-vremya-mesyachnyh", "tan": "lazernaya-epilyatsiya-zagar-i-solyarij", "light": "lazernaya-epilyatsiya-svetlyh-i-sedyh-volos", "homeipl": "domashnij-fotoepilyator-i-lazernaya-epilyatsiya", "ingrown": "lazernaya-epilyatsiya-i-vrosshie-volosy", "diode": "diodnyj-ili-aleksandritovyj-lazer", "electro": "lazernaya-ili-elektroepilyatsiya", "duration": "skolko-dlitsya-seans-lazernoj-epilyatsii", "tattoos": "lazernaya-epilyatsiya-rodinki-i-tatuirovki", "offers": "aktsii", "results": "lazernaya-epilyatsiya-do-i-posle"});
const specials={"ivanovo": {"passes": "abonementy-na-lazernuyu-epilyatsiyu", "gift": "podarochnyj-sertifikat"}, "yaroslavl": {"men": "lazernaya-epilyatsiya-dlya-muzhchin"}, "petrozavodsk": {"men": "muzhskaya-lazernaya-epilyatsiya"}, "vologda": {"bundles": "kompleksy-lazernoj-epilyatsii"}, "cherepovets": {"bundles": "kompleksy-lazernoj-epilyatsii"}, "kostroma": {"chest": "lazernaya-epilyatsiya-dekolte"}, "arhangelsk": {"body": "lazernaya-epilyatsiya-vsego-tela"}};
window.specials=specials;
const names={belly:'zhivota',bikini:'bikini',deep:'glubokogo-bikini',underarms:'podmyshek',face:'litsa',legs:'nog'};
const loc={arhangelsk:'arhangelske',ivanovo:'ivanovo',vladimir:'vladimire',vologda:'vologde',kostroma:'kostrome',rybinsk:'rybinske',yaroslavl:'yaroslavle',cherepovets:'cherepovtse',petrozavodsk:'petrozavodske'};
const local=['home','prices','services','about','contacts','reviews','team',...Object.keys(names)];
window.routeKeys=Object.keys(paths).concat(Object.keys(names));
window.localKeys=c=>[...Object.keys(specials[c.slug]||{}),...local].filter(k=>!(k==='deep'&&c.slug==='vladimir'));
window.pathFor=function(section,c) {
 if(c&&specials[c.slug]?.[section])return c.slug+'/'+specials[c.slug][section]+'/';
 if(Object.values(specials).some(items=>items[section]))return c?c.slug+'/':'';
 if(c && !local.includes(section))c=null;
 if(!c&&section==='services')return 'zony-lazernoj-epilyatsii/';
 if(c?.slug==='vladimir'&&section==='deep')section='bikini';
 let p=paths[section];
 if(names[section])p='lazernaya-epilyatsiya-'+names[section]+(c?(c.slug==='vladimir'?'-vo-':'-v-')+loc[c.slug]:'');
 if(c&&section==='about')p=c.slug==='rybinsk'?'o-kompanii-rybinsk':'company';
 if(c?.slug==='rybinsk'&&section==='reviews')p='otzyvy-o-lazernoj-epilyatsii-v-rybinske';
 if(p===undefined)throw Error('Unknown route '+section);
 return (c?c.slug+'/':'')+(p?p+'/':'')
};
window.urlFor=(section,c,n=window.ROUTE.design)=>(window.PRODUCTION?'':n+'/')+window.pathFor(section,c);
})();
