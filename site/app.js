'use strict';
const {games,cats,sources,themeNames}=window.library, A=window.art;
const lang={HE:'עברית',EN:'אנגלית',ES:'ספרדית',DE:'גרמנית',FR:'צרפתית',IT:'איטלקית',JA:'יפנית'};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bn:'+k))??d;}catch{return d;}},set(k,v){try{localStorage.setItem('bn:'+k,JSON.stringify(v));}catch{}}};
const byId=id=>games.find(g=>g.id===id);
const main=games, nmine=main.filter(g=>g.mine).length;
const pic=g=>g.art?window.scene.draw(g.art,g.name):A.buddy(g.theme,g.cover?'blind':undefined);
const isPlan=g=>g.cat===4||g.cat===6;
const readyText='מכסים עיניים רק בהסכמה, בבד אישי ונקי, ואפשר להסיר בכל רגע.';
let plan=store.get('plan',[]).filter(byId), favs=new Set(store.get('favs',[]));

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200);}

/* ---------- שלד ---------- */
const themeKeys=Object.keys(themeNames);
const SECTIONS=[['בתנועה, בחושך ובטבע',['e','t','n','b']],['חושים',['s','l','k']],['גיבוש והיכרות',['o','c','z','g']],['משחקי ילדות ישראליים',['i']],['על השולחן ובישיבה',['u','v']],['מחוברת המשחקים',['y','m','r','q','h']],['פעילויות גדולות',['w']]];
const BLURB={e:'לרוץ, להתגנב ולמצוא דרך בעיניים מכוסות',t:'להוביל ולהיות מובילים, צעד אחרי צעד',n:'בחוץ, ליד המדורה ובין העצים',b:'דגלים, זנבות וקשרים עם הבד עצמו',s:'ריח, טעם, מגע וקול',l:'להאזין, לזכור ולזהות צלילים',k:'לזהות בד, צורה וחפץ רק במגע',o:'להכיר שמות, לצחוק ולהתחמם',c:'משימות שדורשות שיתוף פעולה',z:'לסכם, להקשיב ולהיפרד',g:'מפגשים שלמים עם לוח זמנים',u:'בנייה, קיפול וסידור על השולחן, וגם משחקי בד',v:'לתת הוראות, לשאול ולהבין זה את זה',y:'מתודות למעגל ישיבה',m:'עמידה, כינוס פתיחה ומשחקי חדר',r:'כל סוגי התופסת',q:'מרוצים ליחידים ולקבוצות',h:'משחקים לפעולת חנוכה',w:'פעילויות לערב שלם',i:'גומי, קלאס, מחניים, גולות וארץ עיר'};
const countOf=k=>games.filter(g=>g.key===k).length;
const hang=['e','t','s','n','b'].map(k=>[themeNames[k],20+themeKeys.indexOf(k),{e:'בחושך',t:'אמון',s:'חושים',n:'טבע ואש',b:'בנדנות'}[k]]);
const tabs=[['home','home','כל המשחקים'],['play','play','על המסך'],['tools','tools','כלים'],['plan','plan','המערך שלי']];
$('#bandana').innerHTML=`<a class="skip" href="#library">דילוג לפעילויות</a>
<header class="bar"><a class="brand" href="#home">${A.buddy('היכרות')}<span>בנדנה!</span></a>
<nav class="tabs" aria-label="ניווט ראשי">${tabs.map(([v,i,l])=>`<a href="#${v}" data-tab="${v}">${A.icon(i)}<span>${l}</span>${v==='plan'?'<b class="badge" hidden></b>':''}</a>`).join('')}</nav>
<button type="button" class="ghost" id="install">הוספה לטלפון</button></header>

<div class="view" id="view-home">
<section class="hero" aria-labelledby="hero-title">
 <div class="hero-text"><h1 id="hero-title">בנדנה אחת.<br>קבוצה קרובה יותר.</h1>
 <p>${main.length} משחקים מאוירים שפותחים את החושים: לרוץ בחושך, להקשיב, לגעת, להריח ולסמוך זה על זה.</p>
 <div class="actions"><button type="button" class="btn main" id="random">${A.icon('dice')}הפתיעו אותי</button><button type="button" class="btn" id="start-mine">${nmine} המשחקים שלנו</button></div></div>
 <div class="line" role="group" aria-label="בחירה לפי סוג. גע בבנדנה">
  <svg class="rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q500 66 1000 8" fill="none" stroke="#1b1f4b" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
  ${hang.map(([t,c,l],i)=>`<button type="button" class="hang" style="--i:${i}" data-jump="${c}"><i class="peg"></i>${A.buddy(t)}<span>${l}</span></button>`).join('')}
 </div>
</section>

<div id="scrim" hidden></div>
<aside id="drawer" aria-label="אינדקס קטגוריות" aria-hidden="true">
 <header><b>קטגוריות</b><small>${themeKeys.length} קטגוריות · ${main.length} משחקים</small><button type="button" class="dclose" data-drawer="0" aria-label="סגירה">✕</button></header>
 <div class="dbody">
 ${SECTIONS.map(([t,ks])=>`<div class="irow"><h3>${t}</h3><div class="ipills">${ks.map(k=>{const th=A.themes[themeNames[k]];return `<button type="button" class="ipill" data-jump="${20+themeKeys.indexOf(k)}" title="${E(BLURB[k])}" style="--c:${th.c};--soft:${th.soft}">${themeNames[k]}<em>${countOf(k)}</em></button>`;}).join('')}</div></div>`).join('')}
 <details class="ifull"><summary>כל המשחקים לפי קטגוריה</summary>
 ${SECTIONS.map(([t,ks])=>ks.map(k=>`<h4 style="--c:${A.themes[themeNames[k]].c}">${themeNames[k]} <span>${countOf(k)}</span></h4><ul class="ilist">${games.filter(g=>g.key===k).map(g=>`<li><button type="button" class="link" data-open="${g.id}">${E(g.name)}</button></li>`).join('')}</ul>`).join('')).join('')}
 </details>

 </div>
</aside>

<section id="library" class="section" aria-labelledby="library-title">
 <h2 id="library-title">מה משחקים היום?</h2>
 <div class="search">${A.icon('search')}<label class="sr" for="query">חיפוש</label><input id="query" type="search" placeholder="חפשו: ריח, דגל, זיכרון..."></div>
 <div class="chips" id="chips" aria-label="סוג פעילות"><button type="button" class="menubtn" data-drawer="1">☰ קטגוריות</button>${[[-1,'הכול'],[17,'שלנו'],[7,'עם כיסוי עיניים'],[8,'בלי כיסוי'],...themeKeys.map((k,i)=>[20+i,themeNames[k]]),[18,'המועדפים שלי']].map(([i,c])=>`<button type="button" data-cat="${i}" aria-pressed="${i===-1}">${c}</button>`).join('')}</div>
 <div class="filter">
  <label>${A.icon('age')}<span>הגיל שלכם</span><select id="age"><option value="">כל גיל</option>${[6,7,8,9,10,11,12,13,14,15,16,18].map(a=>`<option value="${a}">${a}</option>`).join('')}</select></label>
  <label>${A.icon('people')}<span>כמה אתם</span><input type="number" min="1" max="60" inputmode="numeric" id="people" placeholder="12"></label>
  <label><span>מקום</span><select id="place"><option value="">בפנים או בחוץ</option><option value="in">בפנים / בחדר</option><option value="out">בחוץ / בשטח</option></select></label>
  <label><span>ציוד</span><select id="gear"><option value="">כל ציוד</option><option value="no">בלי ציוד מיוחד</option></select></label>
  <label>${A.icon('clock')}<span>זמן פנוי</span><select id="time"><option value="">כל משך</option>${[10,15,20,30,45,60].map(t=>`<option value="${t}">עד ${t} דק׳</option>`).join('')}</select></label>
 </div>
 <div class="toolbar"><b id="count" aria-live="polite"></b><button type="button" class="pickbtn" id="pick">🎲 הציעו לי 5</button><button type="button" class="link" id="reset">איפוס</button></div>
 <p class="hint" id="hint" hidden></p>
 <div class="grid" id="cards"></div>
 <button type="button" class="btn more" id="more">עוד פעילויות</button>
</section>

<section class="safe section">${A.buddy('משחקי צד')}<div><h2>משחקים בתנועה, ובטוח</h2><p>${readyText}</p><p>אפשר לשחק בישיבה, בהליכה, בזחילה או בריצה. כשזזים בלי לראות: מפנים את השטח, מסמנים גבולות, מעמידים תופסים בקצוות ומסכימים על מילת עצירה.</p><p>מי שלא רוצה לכסות עיניים עוצם אותן או בוחר תפקיד אחר, בלי להסביר למה.</p></div></section>

<details class="section sources"><summary>מקורות והשראה (${Object.values(sources).filter(s=>s.url).length})</summary><p>חלק מהמשחקים שלנו, חלק עובדו מחדש ממקורות הדרכה מהעולם, וחלק נכתבו עבור המאגר. הקרדיט מפנה למקור ההשראה, לא להוראות שכאן.</p><ul>${Object.values(sources).filter(s=>s.url).map(s=>`<li>${lang[s.lang]||''}: <a href="${E(s.url)}" target="_blank" rel="noreferrer"><bdi>${E(s.title)}</bdi></a>, ${E(s.use)}</li>`).join('')}</ul></details>
</div>

<div class="view" id="view-play" hidden></div>
<div class="view" id="view-tools" hidden></div>
<div class="view" id="view-plan" hidden></div>

<dialog class="sheet" id="detail"></dialog>
<dialog class="sheet run" id="run"></dialog>
<dialog class="sheet" id="install-guide" aria-labelledby="install-title"><button type="button" class="x" data-close aria-label="סגירה">${A.icon('x')}</button><h2 id="install-title">בנדנה במסך הבית</h2><h3>iPhone, ב־Safari</h3><p>לוחצים על שיתוף, בוחרים ״הוסף למסך הבית״ ואז ״הוסף״.</p><h3>Android, ב־Chrome</h3><p>פותחים את תפריט שלוש הנקודות ובוחרים ״הוספה למסך הבית״ או ״התקנת אפליקציה״. אם פתחתם מתוך אפליקציה אחרת, פתחו קודם בדפדפן.</p><button type="button" id="native-install" class="btn main" hidden>התקנה עכשיו</button><p class="note">אחרי טעינה מלאה האתר עובד גם בלי רשת.</p></dialog>
<div id="toast" role="status"></div>`;

/* ---------- ספרייה ---------- */
let cat=-1,page=12;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[֑-ֽֿ-ׇ]/g,'').replace(/["״׳']/g,'');
const match={[-1]:g=>true,7:g=>g.cover,8:g=>!g.cover,17:g=>g.mine,18:g=>favs.has(g.id)};
themeKeys.forEach((k,i)=>match[20+i]=g=>g.key===k);
const ageFloor=a=>a>=16?10:a>=13?9:Math.max(0,a-4);
const noGear=g=>{const x=String(g.gear||'');return !x||/^(בלי ציוד|אין|ללא)/.test(x)||!x.replace(/בנדנ\S*|כיסוי\S*|שתי|שני|לכל|זוג|משתתף|צבעוניות|[,\s]/g,'');};
let lim=24,seed=0;
const rnd=n=>{let x=n*9301+49297;return()=>((x=(x*9301+49297)%233280)/233280);};
function result(){const words=norm($('#query').value).trim().split(/\s+/).filter(Boolean),age=+$('#age').value,size=+$('#people').value,t=+$('#time').value,pl=$('#place').value,ge=$('#gear').value;
 return games.filter(g=>match[cat](g)&&(!pl||(pl==='in')===/^room/.test(g.art||''))&&(!ge||noGear(g))&&(!age||(g.age<=age&&g.age>=ageFloor(age)))&&(!size||(size>=g.lo&&size<=g.hi))&&(!t||g.time<=t)&&words.every(w=>norm([g.name,g.goal,g.theme,cats[g.cat],g.gear,g.prep,...g.steps,g.question,g.safe,g.mine?'שלנו':''].join(' ')).includes(w)));}
const meta=g=>`<span class="metas"><span>${A.icon('clock')}${g.time} דק׳</span><span>${A.icon('age')}מגיל ${g.age}</span><span>${A.icon('people')}${g.lo}–${g.hi}</span></span>`;
function card(g){const t=A.themes[g.theme];return `<article class="card" style="--c:${t.c};--soft:${t.soft}">
 <button type="button" class="open" data-open="${g.id}"><span class="art${g.art?' has-scene':''}">${pic(g)}</span>
 <span class="tagrow"><span class="pill">${E(g.theme)}</span>${isPlan(g)?'<span class="pill alt">מערך</span>':''}${g.mine?'<span class="pill new">שלנו</span>':''}${g.cover?'<span class="pill alt">בכיסוי</span>':''}</span>
 <h3>${E(g.name)}</h3><p>${E(g.goal)}</p>${meta(g)}</button>
 <button type="button" class="add" data-add="${g.id}" aria-pressed="${plan.includes(g.id)}" aria-label="הוספה למערך: ${E(g.name)}">${A.icon(plan.includes(g.id)?'check':'plus')}</button></article>`;}
function render(){let found=result();const total=found.length;
 if(seed){const r=rnd(seed);found=found.map(g=>[r(),g]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);}else found=found.slice().sort((a,b)=>b.mine-a.mine);
 const shown=found.slice(0,lim);
 $('#count').textContent=total>shown.length?`${total} משחקים מתאימים · מוצגים ${shown.length}`:`${total} משחקים`;
 const more=$('#more');more.hidden=total<=shown.length;more.textContent=`עוד ${Math.min(24,total-shown.length)} משחקים`;let all=$('#all');if(!all){all=document.createElement('button');all.id='all';all.type='button';all.className='btn more';all.onclick=()=>{lim=Infinity;render();};more.after(all);}all.hidden=total<=shown.length;all.textContent=`הצג את כל ${total}`;
 const h=$('#hint');h.hidden=total<=24;h.textContent='יש הרבה? צמצמו לפי גיל, כמות משתתפים, זמן, מקום וציוד, או לחצו על ״הציעו לי 5״.';
 $('#cards').innerHTML=shown.length?shown.map(card).join(''):`<div class="empty">${A.buddy('הקשבה')}<p>${cat===18&&!favs.size?'עוד אין מועדפים. פתחו פעילות ולחצו על הלב.':'לא מצאנו פעילות כזו. נסו להסיר סינון או לקצר את החיפוש.'}</p></div>`;}
function selectCat(k){cat=k;lim=24;seed=0;$$('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.cat===k)));render();}
function reset(k=-1){for(const i of ['query','age','people','time','place','gear'])$('#'+i).value='';selectCat(k);}
const drawer=o=>{const d=$('#drawer'),sc=$('#scrim');d.classList.toggle('on',!!o);d.setAttribute('aria-hidden',!o);sc.hidden=!o;document.body.classList.toggle('noscroll',!!o);};
const jump=k=>{reset(k);drawer(0);$('#library').scrollIntoView();};

/* ---------- כרטיס פעילות ---------- */
function detail(id){const g=byId(id);if(!g)return;const t=A.themes[g.theme],src=sources[g.source],d=$('#detail');
 d.style.setProperty('--c',t.c);d.style.setProperty('--soft',t.soft);
 d.innerHTML=`<button type="button" class="x" data-close aria-label="סגירה">${A.icon('x')}</button>
 ${g.art?`<div class="dscene">${pic(g)}</div>`:''}
 <header class="dhead">${g.art?'':pic(g)}<div><h2>${E(g.name)}</h2>${meta(g)}</div></header>
 <p class="goal">${E(g.goal)}</p>
 <div class="dacts"><button type="button" class="btn main" data-run="${g.id}">${A.icon('go')}להנחות עכשיו</button><button type="button" class="btn" data-add="${g.id}">${plan.includes(g.id)?'במערך שלי':'הוספה למערך'}</button><button type="button" class="btn icon" data-fav="${g.id}" aria-pressed="${favs.has(g.id)}" aria-label="מועדפים">${A.icon('heart')}</button><button type="button" class="btn" data-share="${g.id}">שיתוף</button></div>
 <h3>ציוד</h3><p>${E(g.gear)}</p>${g.prep?`<h3>לפני שמתחילים</h3><p>${E(g.prep)}</p>`:''}
 ${g.cover?`<div class="cover">${A.icon('eyeoff')}<p>${g.coveredRole?`<b>מכסים עיניים: ${E(g.coveredRole)}.</b> `:''}${readyText}</p></div>`:''}
 <h3>${isPlan(g)?'לוח זמנים':'איך משחקים'}</h3><ol class="steps">${g.steps.map(s=>`<li>${E(s)}</li>`).join('')}</ol>
 <h3>מתי מסיימים</h3><p>${E(g.end)}</p>
 ${g.safe?`<p class="safety"><b>בטיחות:</b> ${E(g.safe)}</p>`:''}
 ${g.question?`<p class="question"><b>שאלה לסיום:</b> ${E(g.question)}</p>`:''}
 ${g.mine?'<p class="note">אחד המשחקים שלנו.</p>':src?.url?`<p class="note">בהשראת <a href="${E(src.url)}" target="_blank" rel="noreferrer"><bdi>${E(src.title)}</bdi></a></p>`:src?`<p class="note">מקור: ${E(src.title)}</p>`:''}`;
 if(!d.open)d.showModal();d.scrollTop=0;}

/* ---------- מצב הנחיה ---------- */
let timer,left,lock,audio;
function beep(freq=660,dur=.25,pan=0,type='sine',when=0){audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+when;o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let out=g;if(audio.createStereoPanner){const p=audio.createStereoPanner();p.pan.value=pan;g.connect(p);out=p;}o.connect(g);out.connect(audio.destination);o.start(t);o.stop(t+dur+.05);}
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function run(ids){const list=ids.map(byId).filter(Boolean);if(!list.length)return;let a=0,s=-1;const d=$('#run');
 const stop=()=>{clearInterval(timer);timer=null;};
 function start(){stop();left=list[a].time*60;}
 function draw(){const g=list[a],t=A.themes[g.theme],n=g.steps.length;d.style.setProperty('--c',t.c);d.style.setProperty('--soft',t.soft);
  const text=s<0?(g.prep||[`ציוד: ${g.gear}.`,g.safe].filter(Boolean).join(' ')):s<n?g.steps[s]:(g.question||g.end), head=s<0?'מתכוננים':s<n?`שלב ${s+1} מתוך ${n}`:g.question?'שאלה לסיום':'מתי מסיימים';
  d.innerHTML=`<button type="button" class="x" data-close aria-label="סגירה">${A.icon('x')}</button>
  <p class="note">${list.length>1?`פעילות ${a+1} מתוך ${list.length}: `:''}${E(g.name)}</p>
  <button type="button" class="clock" id="clock" aria-label="הפעלה או עצירה של הטיימר"><b>${mmss(left)}</b><span>${timer?'לחצו לעצירה':'לחצו להפעלה'}</span></button>
  ${g.art?`<div class="dscene">${pic(g)}</div>`:A.buddy(g.theme,g.cover&&s>=0&&s<n?'blind':undefined)}<h2>${head}</h2><p class="big">${E(text)}</p>
  <div class="progress" style="--p:${(s+1)/(n+1)*100}%"><i></i></div>
  <div class="dacts"><button type="button" class="btn" id="prev" ${s<0&&!a?'disabled':''}>הקודם</button><button type="button" class="btn main" id="next">${s<n?'הבא':a<list.length-1?'לפעילות הבאה':'סיימנו'}</button></div>`;
  $('#clock').onclick=()=>{if(timer)stop();else{beep(1,.01);timer=setInterval(()=>{left=Math.max(0,left-1);const b=$('#clock b');if(b)b.textContent=mmss(left);if(!left){stop();[0,.3,.6].forEach(w=>beep(880,.25,0,'sine',w));draw();}},1000);}draw();};
  $('#prev').onclick=()=>{if(s>-1)s--;else{a--;s=-1;start();}draw();};
  $('#next').onclick=()=>{if(s<n)s++;else if(a<list.length-1){a++;s=-1;start();}else{d.close();toast('כל הכבוד, סיימתם!');return;}draw();};
 }
 start();draw();d.showModal();d.onclose=()=>{stop();lock?.release?.();lock=null;};
 navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});}

/* ---------- המערך שלי ---------- */
function savePlan(){store.set('plan',plan);const b=$('.badge');b.textContent=plan.length;b.hidden=!plan.length;}
function togglePlan(id){const i=plan.indexOf(id);if(i<0){plan.push(id);toast('נוסף למערך שלי');}else{plan.splice(i,1);toast('הוסר מהמערך');}savePlan();
 $$(`[data-add="${id}"]`).forEach(b=>{const on=i<0;b.setAttribute('aria-pressed',on);b.innerHTML=b.classList.contains('add')?A.icon(on?'check':'plus'):on?'במערך שלי':'הוספה למערך';});
 if(location.hash==='#plan')renderPlan();}
const planText=()=>`המערך שלנו (${plan.reduce((s,i)=>s+byId(i).time,0)} דקות)\n`+plan.map((i,n)=>{const g=byId(i);return `${n+1}. ${g.name}, ${g.time} דק׳\nציוד: ${g.gear}`;}).join('\n');
async function share(title,text){try{if(navigator.share){await navigator.share({title,text});return;}await navigator.clipboard.writeText(text);toast('הועתק');}catch(e){if(e.name!=='AbortError')toast('לא הצלחנו לשתף');}}
function renderPlan(){const v=$('#view-plan'),total=plan.reduce((s,i)=>s+byId(i).time,0);
 v.innerHTML=`<section class="section"><h2>המערך שלי</h2>${plan.length?`<p class="total">${plan.length} פעילויות, ${total} דקות</p>
 <div class="ribbon" aria-hidden="true">${plan.map(i=>{const g=byId(i);return `<i style="flex:${g.time};background:${A.themes[g.theme].c}"></i>`;}).join('')}</div>
 <ul class="planlist">${plan.map((i,n)=>{const g=byId(i);return `<li style="--c:${A.themes[g.theme].c}">${A.buddy(g.theme)}<button type="button" class="link name" data-open="${i}">${E(g.name)}<small>${g.time} דק׳</small></button>
 <button type="button" class="mini" data-move="${n},-1" ${n?'':'disabled'} aria-label="למעלה">${A.icon('up')}</button><button type="button" class="mini" data-move="${n},1" ${n<plan.length-1?'':'disabled'} aria-label="למטה">${A.icon('down')}</button><button type="button" class="mini" data-add="${i}" aria-label="הסרה">${A.icon('x')}</button></li>`;}).join('')}</ul>
 <div class="dacts"><button type="button" class="btn main" data-run="plan">${A.icon('go')}להנחות את המערך</button><button type="button" class="btn" data-share="plan">שיתוף בוואטסאפ או העתקה</button><button type="button" class="btn" id="print">הדפסה</button></div>`
 :`<div class="empty">${A.buddy('עבודת צוות')}<p>בונים מערך בשלוש לחיצות: בוחרים פעילויות, לוחצים על + ומנחים ברצף.</p><a class="btn main" href="#home">לבחירת פעילויות</a></div>`}</section>`;
 const p=$('#print');if(p)p.onclick=()=>print();}

/* ---------- ניתוב ואירועים ---------- */
const views={home:null,play:()=>window.renderPlay(),tools:()=>window.renderTools(),plan:renderPlan};
let current='';
function route(){const h=location.hash.slice(1),m=h.match(/^game-(\d+)$/),v=m?'home':(h in views?h:'home');
 if(v!==current){current=v;window.stopPlay?.();for(const k in views)$('#view-'+k).hidden=k!==v;$$('[data-tab]').forEach(a=>a.setAttribute('aria-current',a.dataset.tab===v?'page':'false'));views[v]?.();if(h!=='library')scrollTo(0,0);}
 if(m)detail(+m[1]);}
document.addEventListener('click',e=>{if(e.target.id==='scrim')return drawer(0);const b=e.target.closest('button,[data-close]');if(!b)return;const d=b.dataset;
 if('drawer' in d)drawer(+d.drawer);
 else if('close' in d)b.closest('dialog').close();
 else if(d.open){drawer(0);detail(+d.open);}
 else if(d.add)togglePlan(+d.add);
 else if(d.cat)selectCat(+d.cat);
 else if(d.jump)jump(+d.jump);
 else if(d.run){$('#detail').close();run(d.run==='plan'?plan:[+d.run]);}
 else if(d.fav){const id=+d.fav;favs.has(id)?favs.delete(id):favs.add(id);store.set('favs',[...favs]);b.setAttribute('aria-pressed',favs.has(id));if(cat===18)render();}
 else if(d.share){if(d.share==='plan')share('המערך שלי',planText());else{const g=byId(+d.share);share(g.name,`${g.name}: ${g.goal}\n${location.origin}${location.pathname}#game-${g.id}`);}}
 else if(d.move){const [n,s]=d.move.split(',').map(Number);[plan[n],plan[n+s]]=[plan[n+s],plan[n]];savePlan();renderPlan();}
});
$('#detail').addEventListener('close',()=>{if(location.hash.startsWith('#game-'))history.replaceState(null,'','#home');});
for(const i of ['query','age','people','time','place','gear'])$('#'+i).addEventListener('input',()=>{lim=24;seed=0;render();});
$('#more').onclick=()=>{lim+=24;render();};$('#pick').onclick=()=>{seed=Math.floor(Math.random()*1e6)+1;lim=5;render();$('#cards').scrollIntoView({block:'start'});};$('#reset').onclick=()=>reset();
$('#start-mine').onclick=()=>jump(17);
$('#random').onclick=()=>{let l=result();if(!l.length){reset();l=result();}detail(l[Math.floor(Math.random()*l.length)].id);};
let pending;
$('#install').onclick=()=>$('#install-guide').showModal();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e;$('#native-install').hidden=false;});
$('#native-install').onclick=async()=>{if(!pending)return;await pending.prompt();pending=null;$('#native-install').hidden=true;};
addEventListener('hashchange',route);
addEventListener('DOMContentLoaded',()=>{render();savePlan();route();});
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline registration not available',e.name));
