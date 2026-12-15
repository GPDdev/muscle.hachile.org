// Templates are rendered at build time and reused during in-page navigation.
// Only static translations and validated filter values may reach the templates.
export const icon = name => `<svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#${name}"></use></svg>`;
export const campuses = ['sp','jd','hx','hb'];
export const pages = ['home','venues','courses','tips','saved'];
export const brand = t => `<a class="brand" href="#home"><img src="/assets/mark.svg" width="48" height="36" alt="">${t.site}</a>`;
export const defaults = {campus:'', sport:'', space:'', now:false};
export function shanghai(date = new Date()) {
  const local = new Date(date.getTime() + 8 * 3600000);
  return {weekend:[0,6].includes(local.getUTCDay()), clock:local.toISOString().slice(11,16).replace(':','')};
}
export function available(venue, time) {
  const hours = time.weekend ? venue.weekend : venue.week;
  return !!hours && hours.slice(0,4) <= time.clock && time.clock < hours.slice(-4);
}
export function matching(venues, f, time = shanghai()) {
  return venues.filter(v =>
    (!f.campus || v.campus === f.campus) &&
    (!f.sport || v.types.includes(f.sport)) &&
    (!f.space || v.indoor === (f.space === 'indoor')) &&
    (!f.now || available(v,time)));
}
function asTime(value) { return value.slice(0,2) + ':' + value.slice(2); }
function hours(value) { return value.split('-').map(asTime).join('–'); }

export function templates(data) {
  const {t,venues,articles,activities,links,qq} = data;
  const slides = [
    ['run','Tongji Lean Muscle Club',t.hero,t.lead],
    ['course','Physical Education',t.courseHero,t.courseLead],
    ['strength','Strength Training',t.tipHero,t.tipLead]
  ];
  function link(key) {
    const name = t[key] || {mayo:'Mayo Clinic',nhs:'NHS',cdc:'CDC'}[key];
    return `<a href="${links[key]}" target="_blank" rel="noopener noreferrer">${name}${icon('ArrowUpRight')}</a>`;
  }
  function sources(keys) {return `<div class="sources">${keys.map(link).join('')}</div>`;}
  const join = `<button class="btn lime" data-club>${icon('UsersRound')}${t.join}</button>`;
  const go = (key, label, style = '') => `<a class="btn ${style}" href="#${key}">${label}${icon('ArrowRight')}</a>`;
  function hero(index) {
    const [img,tag,title,subtitle] = slides[index];
    const [a,b] = title.split('/');
    return `<section class="hero slide-${index}" aria-label="${t.site}">
      <img class="hero-img" fetchpriority="high" src="/assets/${img}.webp" alt="">
      <div class="wrap hero-body">
        <div class="copy" aria-live="polite">
          <div class="eyebrow" lang="en"><i class="stripes"></i>${tag}</div>
          <h1>${a}<wbr><em>${b}</em></h1>
          <p>${subtitle}</p>
          <div class="actions">${index === 0 ? join + go('venues',t.explore,'outline') :
            (index === 1 ? go('courses',t.courses,'lime') : go('tips',t.tips,'lime'))}</div>
        </div>
        <div class="slide-nav">
          <div class="ticks">${slides.map((s,n)=>`<button aria-label="${s[2].replace('/',' ')}" data-slide="${n}" aria-pressed="${n===index}"></button>`).join('')}</div>
          <div class="arrows"><button aria-label="${t.previous}" data-slide="${(index+2)%3}">${icon('ChevronLeft')}</button>
          <button aria-label="${t.next}" data-slide="${(index+1)%3}">${icon('ChevronRight')}</button></div>
        </div>
      </div>
    </section>`;
  }
  function tabs(campus) {
    return `<div class="tabs" role="group" aria-label="${t.campuses}">${['',...campuses].map(key =>
      `<button data-campus="${key}" aria-pressed="${key === campus}">${t[key || 'campuses']}</button>`).join('')}</div>`;
  }
  function select(name, label, dict, value) {
    const opts = Object.entries(dict).map(([key,text]) => `<option value="${key}" ${key === value?'selected':''}>${text}</option>`);
    return `<label class="select"><select aria-label="${label}" name="${name}"><option value="">${label}</option>${opts.join('')}</select>${icon('ChevronDown')}</label>`;
  }
  function filters(f) {
    return `<div class="filterbar">${tabs(f.campus)}
      ${select('sport',t.disciplines,activities,f.sport)}
      ${select('space',t.spaces,{indoor:t.indoor,outdoor:t.outdoor},f.space)}
      <label class="check"><input name="now" type="checkbox" ${f.now?'checked':''}>${t.now}</label>
      <button class="reset" data-clear>${t.clear}</button></div>`;
  }
  function save(item, saved, full = false) {
    const isSaved = saved.has(item.id);
    const action = isSaved ? t.remove : t.save;
    return `<button class="bookmark ${full?'btn':''}" data-save="${item.id}" aria-pressed="${isSaved}" aria-label="${action} ${item.title}">${icon('Bookmark')}${full?action:''}</button>`;
  }
  function venueCard(v,saved) {
    const text = !v.week ? t.weekend + ' ' + hours(v.weekend) : v.week === v.weekend ? hours(v.week) :
      t.weekday + ' ' + hours(v.week) + ' / ' + t.weekend + ' ' + hours(v.weekend);
    return `<article class="card venue">
      <div class="photo"><img src="/assets/${v.types[0]}.webp" alt="" loading="lazy" width="508" height="336">
        <span class="campus">${icon('MapPin')}${t[v.campus]}</span></div>
      <div class="details"><h3><button data-open="${v.id}">${v.title}</button></h3>
        <p>${icon('Clock3')}<span>${text}</span></p></div>${save(v,saved)}
    </article>`;
  }
  function articleCard(a,saved) {
    return `<article class="card guide"><span class="square">${icon(a.icon)}</span>
      <h3><button data-open="${a.id}">${a.title}${icon('ArrowUpRight')}</button></h3>
      <p>${a.summary}</p>${save(a,saved)}</article>`;
  }
  function heading(key,home,sub = '') {
    const tag = home ? 'h2' : 'h1';
    return `<div class="section-head"><${tag} class="headline">${t[key]}</${tag}>
      ${sub}${home?`<a class="all" href="#${key}">${t.all}${icon('ArrowRight')}</a>`:''}</div>`;
  }
  function grid(rows,saved) {
    if (!rows.length) return `<div class="empty"><p>${t.none}</p><button class="btn" data-clear>${t.clear}</button></div>`;
    return rows.map(v=>venueCard(v,saved)).join('');
  }
  function results(f,saved,home) {
    const rows = matching(venues, home?{campus:f.campus}:f);
    return grid(home?rows.slice(0,4):rows,saved);
  }
  function sports(f,saved,home) {
    return `<section class="wrap block">${heading('venues',home,home?tabs(f.campus):'')}
      ${home?'':`<p class="hint">${t.note}</p>${sources(['hours','map','how','booking','notices'])}${filters(f)}`}
      <div class="grid fields" aria-live="polite">${results(f,saved,home)}</div>
    </section>`;
  }
  function guides(key,saved,home) {
    const rows = articles.filter(a=>a.id.startsWith(key.slice(0,-1)+'-'));
    return `<section class="wrap block ${key}">${heading(key,home)}
      ${!home && key === 'courses'?sources(['guide','timetable','notices','map','contact']):''}
      <div class="grid guides">${(home?rows.slice(0,3):rows).map(a=>articleCard(a,saved)).join('')}</div>
    </section>`;
  }
  function favorites(saved,user) {
    const rows = venues.filter(v=>saved.has(v.id));
    return `<section class="wrap block">${heading('saved',false)}<p class="hint">${user?t.synced:t.guest}</p>
      ${!saved.size?`<div class="empty">${icon('Bookmark')}<p>${t.empty}</p>${go('venues',t.explore,'lime')}</div>`:''}
      ${rows.length?`<h2>${t.venues}</h2><div class="grid fields">${grid(rows,saved)}</div>`:''}
      ${['courses','tips'].map(key=>{
        const list = articles.filter(a=>saved.has(a.id)&&a.id.startsWith(key.slice(0,-1)+'-'));
        return list.length?`<h2>${t[key]}</h2><div class="grid guides">${list.map(a=>articleCard(a,saved)).join('')}</div>`:'';
      }).join('')}</section>`;
  }
  function page(key,f = defaults,saved = new Set(),user = null,index = 0) {
    if(key==='venues') return sports(f,saved,false);
    if(key==='courses'||key==='tips') return guides(key,saved,false);
    if(key==='saved') return favorites(saved,user);
    return hero(index) + sports(f,saved,true) + guides('courses',saved,true) + guides('tips',saved,true);
  }
  function detail(item,saved) {
    if(!item) return `<div class="dialog-body club">
      <span class="square">${icon('UsersRound')}</span><h2 id="dialog-title">${t.club}</h2><p>${t.clubBody}</p>
      <div class="qq"><div><small>${t.group}</small><strong>${qq}</strong></div>
      <button data-copy class="btn lime">${icon('Copy')}<span aria-live="polite">${t.copy}</span></button></div></div>`;
    if (item.campus) {
      const summary = item.types.map(k=>activities[k]).join(' / ');
      const timed = item.week === item.weekend ? [[t.daily,item.week]] : [[t.weekday,item.week],[t.weekend,item.weekend]];
      return `<img class="cover" src="/assets/${item.types[0]}.webp" alt=""><div class="dialog-body">
        <small>${t[item.campus]} / ${t[item.indoor?'indoor':'outdoor']} / ${summary}</small>
        <h2 id="dialog-title">${item.title}</h2>
        <dl>${timed.map(([day,span])=>`<div><dt>${day}</dt><dd>${span?hours(span):t.closed}</dd></div>`).join('')}</dl>
        <p>${t.reserve}</p><p class="hint">${t.note}</p>
        ${sources(['booking','map','hours','how','notices'])}${save(item,saved,true)}</div>`;
    }
    return `<div class="dialog-body"><span class="square">${icon(item.icon)}</span>
      <h2 id="dialog-title">${item.title}</h2><p>${item.summary}</p><p>${item.body}</p>
      ${item.id==='course-tests'?`<p>${t.tests} <a href="mailto:tytzcs@tongji.edu.cn">tytzcs@tongji.edu.cn</a><br>${t.courses} <a href="mailto:tyjxgl@tongji.edu.cn">tyjxgl@tongji.edu.cn</a></p>`:''}
      ${sources(item.sources)}${save(item,saved,true)}</div>`;
  }
  return {hero,page,detail,results};
}
