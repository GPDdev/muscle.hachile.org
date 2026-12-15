import {mountUniGun} from './unigun.js';
import {templates, icon, defaults, campuses, pages} from './ui.js';

const $ = s => document.querySelector(s);
const data = JSON.parse($('#data').textContent);
const {t,venues,articles,activities,locale,qq} = data;
const items = new Map([...venues,...articles].map(item=>[item.id,item]));
const view = templates(data);
const main = $('main');
const dialog = $('dialog');
const languages = $('#languages');
const menu = $('#mobile');
const account = $('#account');
const storageKey = 'muscle-saved-v1';
let saved = new Set(), user = null, page, filters, slide = 0;

function syncLinks() {
  const params = new URLSearchParams();
  if(page==='venues'||page==='home') {
    for(const key of Object.keys(filters)) {
      if(filters[key] && (key==='campus'||page==='venues')) params.set(key,filters[key]);
    }
  }
  const query = params.size?'?'+params:'';
  if(location.search !== query) history.replaceState(null,'',location.pathname + query + location.hash);
  document.querySelectorAll('a[data-path]').forEach(a=>a.href=a.dataset.path+query+location.hash);
}
function navigate() {
  if(dialog.open) dialog.close();
  const hash = location.hash.slice(1);
  page = pages.includes(hash) ? hash : 'home';
  const params = new URLSearchParams(location.search);
  const campus = params.get('campus'), sport = params.get('sport'), space = params.get('space');
  filters = {
    campus:campuses.includes(campus)?campus:'',
    sport:Object.hasOwn(activities,sport)?sport:'',
    space:['indoor','outdoor'].includes(space)?space:'',
    now:params.get('now')==='true'
  };
  document.querySelectorAll('header a[href^="#"]').forEach(a=>{
    if(a.hash==='#'+page) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.title = (page==='home'?t.site:t[page])+' | '+(page==='home'?t.official:t.site);
  main.innerHTML = view.page(page,filters,saved,user,slide);
  syncLinks();
  window.scrollTo(0,0);
}
function refreshGrid() {
  document.querySelectorAll('[data-campus]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.campus===filters.campus));
  $('.fields').innerHTML = view.results(filters,saved,page==='home');
  syncLinks();
}
function updateBookmarks(next,active) {
  saved=next;
  user=active;
  $('.saved-link').classList.toggle('has-saves',!!saved.size);
  account.title = user ? user.name : 'UniGun';
  if(page==='saved') main.innerHTML = view.page(page,filters,saved,user);
  document.querySelectorAll('[data-save]').forEach(el=>{
    const key=el.dataset.save;
    const active=saved.has(key);
    const label=active?t.remove:t.save;
    el.setAttribute('aria-pressed',active);
    el.setAttribute('aria-label',label+' '+items.get(key).title);
    if(el.closest('dialog')) el.innerHTML=icon('Bookmark')+label;
  });
}
function menus(open) {
  menu.setAttribute('aria-expanded',open==='menu');
  $('nav').classList.toggle('show',open==='menu');
  account.setAttribute('aria-expanded',open==='account');
  if(open!=='lang') languages.open=false;
}
function show(item) {
  $('#content').innerHTML=view.detail(item,saved);
  dialog.showModal();
  dialog.scrollTop=0;
}
async function copyGroup(button) {
  try {
    await navigator.clipboard.writeText(qq);
    button.innerHTML=icon('Check')+'<span aria-live="polite">'+t.copied+'</span>';
  } catch {
    const range=document.createRange();
    range.selectNodeContents($('.qq strong'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    button.textContent=t.manual;
  }
}
navigate();
const ug = mountUniGun({
  site:'muscle', root:$('#unigun'), lang:locale,
  read:()=>JSON.parse(localStorage.getItem(storageKey)||'[]'),
  write:list=>localStorage.setItem(storageKey,JSON.stringify(list)),
  valid:key=>items.has(key), onChange:updateBookmarks
});
window.addEventListener('hashchange',navigate);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') menus(); });
dialog.addEventListener('click',e=>{
  if(e.target===dialog) {
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  }
});
document.addEventListener('click', e=>{
  const button=e.target.closest('button');
  if(button===menu) return menus(menu.ariaExpanded==='true'?'':'menu');
  if(button===account) return menus(account.ariaExpanded==='true'?'':'account');
  if(e.target.closest('summary')) return menus('lang');
  if(!e.target.closest('#unigun')) menus();
  if(e.target.closest('a[href="#'+page+'"]')) window.scrollTo(0,0);
  if(!button) return;
  const d=button.dataset;
  if(button.classList.contains('close')) dialog.close();
  if('club' in d) show(null);
  if('copy' in d) copyGroup(button);
  if('open' in d) show(items.get(d.open));
  if('save' in d) ug.toggle(d.save);
  if('slide' in d) {
    slide=Number(d.slide);
    const selector=button.closest('.ticks')?'[data-slide="'+slide+'"]':'.arrows [aria-label="'+button.ariaLabel+'"]';
    $('.hero').outerHTML=view.hero(slide);
    $(selector).focus({preventScroll:true});
  }
  if('campus' in d) { filters.campus=d.campus; refreshGrid(); }
  if('clear' in d) {
    filters={...defaults};
    main.innerHTML=view.page(page,filters,saved,user);
    syncLinks();
  }
});
main.addEventListener('change',({target})=>{
  if(!target.closest('.filterbar')) return;
  filters[target.name]=target.type==='checkbox'?target.checked:target.value;
  refreshGrid();
});
setInterval(()=>{ if(page==='venues'&&filters.now&&!document.hidden&&!dialog.open) refreshGrid(); },60000);
