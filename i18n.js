(function(){
const M={
en:{
 lang:'Language',close:'Close',ayat:'{n} ayat',ayat1:'{n} ayah',surahsN:'{n} surahs',surahsN1:'{n} surah',
 noRoot:'No root matches "{v}". Try Browse roots.',rootWord:'Root word',rootPh:'e.g. ب ح ر, bHr or sea',rootClr:'Clear root word',rootBrowse:'Browse roots',
 rDlgT:'Browse root words',rSearch:'Search roots by Arabic letters, Latin code (bHr) or English meaning (sea)',rNone:'No root matches that search.',
 // list page
 lTitle:'Mutashabihat by juzuk',lH1:'Mutashabihat ayat by juzuk',
 lIntro:'Every ayah that shares a repeated phrase with another ayah, grouped by juzuk and surah. The shared words are highlighted; the chips underneath jump to the other places the phrase appears.',
 fAyat:'ayat of 6,236',fPhr:'repeated phrases',fSur:'surahs',fJuz:'juzuk',openGraph:'Open the surah graph',
 lNote:'Preview. Phrase and topic data: <a href="https://qul.tarteel.ai/resources/mutashabihat/mutashabihat-ul-quran">QUL</a> (mutashabihat licence not yet confirmed by Tarteel; the export is partial). Arabic text and juzuk boundaries: Quran.com. Word positions were checked against the Arabic text; a handful of source errors were corrected. English translation: Saheeh International, via Quran.com. Root meanings: Quran.com word-by-word English.',
 grp:'Topic group',grpAll:'All topic groups',grpAllOf:'All of {b} ({n})',topic:'Topic',topicPh:'All topics, e.g. Moses',topicPhIn:'Any topic in {g}',topicClr:'Clear topic',topicBrowse:'Browse topics',
 goTo:'Go to ayah',loading:'Loading the list…',juzuk:'Juzuk {j}',alsoIn:'also in',juzEmpty:'No ayat in this juzuk match the filters.',
 hidden:'{k} is hidden by the current filters.',notIn:'{k} is not in the list with the current filters.',
 tDlgT:'Browse topics',tSearch:'Search topics',tSearchPh:'e.g. prayer, Moses, rain',nTopics:'{n} topics',useGrp:'Use whole group',useAll:'Use all of {b}',tNone:'No topic matches that search.',
 rNote:'Each root shows how many of the listed ayat contain a word built from it, and its most common English meanings in the Quran.com word-by-word translation.',
 // graph page
 gTitle:'Surah connection graph',gH1:'Surah connection graph',gSub:'Two surahs are linked when they share a repeated phrase. Thicker links share more. The graph follows the filters set on the list page.',
 findSurah:'Find surah',findPh:'Yusuf or 12',back:'Change filters on the list',
 Makki:'Makki',Madani:'Madani',gCount:'{s} surahs, {l} links',
 gHelp:'Hover a surah to see its neighbours. Click one to list the surahs it shares phrases with, then pick a link to read the shared phrases. Drag to move, scroll or pinch to zoom. Circle size is the number of mutashabihat ayat in the surah.',
 gMin:'With no filter set, only surahs sharing 3 or more phrases are linked.',
 gPartial:'From the partial QUL export, so some links are missing.',
 gNode:'{n} mutashabihat ayat, linked to {m} surahs.',gPair:'{a} and {b}: {n} shared phrases',gPair1:'{a} and {b}: 1 shared phrase',elsewhere:'+{n} elsewhere',noSurah:'No linked surah matches "{v}".',
 allAyat:'Also show ayat with no repeated phrase',allOff:'Choose a topic or root word to use this. A phrase search always covers the whole Quran.',
 jzJ:'Juzuk',jzN:'No. of ayat',jzNq:'No. of ayat it appears in',
 tRoot:'Words from the root {r} ({g}) are outlined in gold.',
 phrase:'Phrase',phrasePh:'e.g. وجوه يومئذ',phraseClr:'Clear phrase',
 qFound:'“{q}” is in {n} of the Quran, outlined in gold.',qNone:'“{q}” was not found in the Quran. Check the spelling, or try fewer words.',qPart:'Try the shorter “{q}” ({n})',qArabic:'Type the phrase in Arabic letters.',
 gqFound:'“{q}” is in {n} of the Quran. The surahs that contain it are linked.',gqWith:'{n} left after filtering by {f}.',gqHelp:'Click a surah to read its ayat with this phrase. The number is how many ayat it has.',gqAlso:'Also in:',
 xLoading:'Loading the rest of the Quran text…',xFail:'Could not load the rest of the Quran text. Check your connection, then choose the filter again.',
 fInfo:'Only ayat matching {f}: {a} mutashabihat ayat in {s} surahs, {l} links. Surahs with no link float on their own.'
}};
let L='en';
const hooks=[];
document.documentElement.lang=L;
function T(k,v){let s=M[L][k];if(s===undefined)s=M.en[k];if(s===undefined)s=k;if(v)s=s.replace(/\{(\w+)\}/g,(_,x)=>v[x]===undefined?'':v[x]);return s}
function N(k,n,v){return T(n===1&&M[L][k+'1']!==undefined?k+'1':k,Object.assign({n:typeof n==='number'?n.toLocaleString():n},v||{}))}
function G(s){return s}
function apply(){
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));
 document.querySelectorAll('[data-th]').forEach(e=>e.innerHTML=T(e.dataset.th));
 document.querySelectorAll('[data-tp]').forEach(e=>e.placeholder=T(e.dataset.tp));
 document.querySelectorAll('[data-ta]').forEach(e=>e.setAttribute('aria-label',T(e.dataset.ta)));
 const tt=document.querySelector('meta[name="claude:i18n-title"]');if(tt)document.title=T(tt.content);
}
// Short in-page notice, used where a pop-up would be blocked
let tm;function say(msg){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el)}el.textContent=msg;el.className='show';clearTimeout(tm);tm=setTimeout(()=>{el.className=''},3500)}
const css=document.createElement('style');css.textContent='#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:calc(100vw - 32px);background:#12172b;color:#fff;border:1px solid #d4a21a;border-radius:10px;padding:12px 16px;font:15px/1.4 Inter,system-ui,sans-serif;z-index:50;opacity:0;pointer-events:none;transition:opacity .2s}#toast.show{opacity:1}@media(prefers-reduced-motion:reduce){#toast{transition:none}}';document.head.appendChild(css);
window.I18N={L,T,N,G,apply,say,onChange:f=>hooks.push(f)};
apply();
})();
