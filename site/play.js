'use strict';
/* משחקים על המסך וכלים למדריך */
(()=>{
const COLORS=[['#ff5a4e','אדום'],['#3b6cf6','כחול'],['#ffb21c','צהוב'],['#12a271','ירוק']];
let timers=[],clockStart=0;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
window.stopPlay=()=>{timers.forEach(clearTimeout);timers=[];clockStart=0;};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const PLAY=[['memory','זיכרון בנדנות','תורות בצוותים. מוצאים זוגות.','תקשורת'],['echo','הד הצבעים','מקשיבים לרצף ומשחזרים אותו.','הקשבה'],['inner','השעון שבפנים','עוצמים עיניים ולוחצים כשעברו 10 שניות.','עבודת צוות'],['where','מאיפה הצליל?','שמאל, אמצע או ימין. עדיף באוזניות.','היכרות']];

window.renderPlay=()=>{stopPlay();$('#view-play').innerHTML=`<section class="section"><h2>משחקים על המסך</h2><p class="lead">טלפון אחד, כל הקבוצה. אפשר לחבר לרמקול.</p><div class="tiles">${PLAY.map(([k,n,d,t])=>`<button type="button" class="tile" data-game="${k}" style="--c:${A.themes[t].c};--soft:${A.themes[t].soft}">${A.buddy(t,k==='inner'?'blind':undefined)}<b>${n}</b><span>${d}</span></button>`).join('')}</div><div id="stage"></div></section>`;
 $$('[data-game]').forEach(b=>b.onclick=()=>{stopPlay();$$('[data-game]').forEach(x=>x.setAttribute('aria-pressed',x===b));G[b.dataset.game]($('#stage'));$('#stage').scrollIntoView({behavior:'smooth'});});};

const G={
memory(st){const faces=shuffle(Object.keys(A.themes).flatMap(t=>[[t,'happy'],[t,'blind']])).slice(0,8);
 const deck=shuffle([...faces,...faces].map(([t,m])=>({t,m,k:t+m})));let open=[],found=0,team=0,score=[0,0],busy=false;
 st.innerHTML=`<div class="stage"><div class="score"></div><div class="mem">${deck.map((c,i)=>`<button type="button" class="flip" data-i="${i}" aria-label="קלף ${i+1}"><span class="back"></span><span class="front" style="background:${A.themes[c.t].soft}">${A.buddy(c.t,c.m)}</span></button>`).join('')}</div><button type="button" class="btn" id="again">משחק חדש</button></div>`;
 const sc=()=>$('.score',st).innerHTML=score.map((s,i)=>`<span class="${i===team&&found<8?'turn':''}">צוות ${i+1}: ${s}</span>`).join('');sc();
 $('#again',st).onclick=()=>G.memory(st);
 $$('.flip',st).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(busy||b.classList.contains('up'))return;b.classList.add('up');b.setAttribute('aria-label',deck[i].t);open.push(i);if(open.length<2)return;
  const [x,y]=open;if(deck[x].k===deck[y].k){score[team]++;found++;beep(880,.2);open=[];sc();if(found===8)toast(score[0]===score[1]?'תיקו! שני הצוותים אלופים':`צוות ${score[0]>score[1]?1:2} מנצח!`);}
  else{busy=true;later(()=>{$$('.flip',st).forEach((c,n)=>{if(n===x||n===y)c.classList.remove('up');});open=[];team=1-team;busy=false;sc();},1100);}});},
echo(st){let seq=[],pos=0,listening=false;const F=[330,415,494,622];
 st.innerHTML=`<div class="stage"><p class="status" aria-live="polite">אחד מקשיב בעיניים עצומות ואומר את הצבעים, השאר לוחצים.</p><div class="pads">${COLORS.map(([c,n],i)=>`<button type="button" class="pad" style="--c:${c}" data-p="${i}">${n}</button>`).join('')}</div><button type="button" class="btn main" id="go">התחלה</button></div>`;
 const say=t=>$('.status',st).textContent=t, pads=$$('.pad',st);
 const light=i=>{beep(F[i],.35,0,'triangle');pads[i].classList.add('lit');later(()=>pads[i].classList.remove('lit'),350);};
 function round(){listening=false;pos=0;seq.push(Math.floor(Math.random()*4));say(`סבב ${seq.length}: מקשיבים...`);seq.forEach((c,n)=>later(()=>light(c),600+n*620));later(()=>{listening=true;say('עכשיו אתם');},600+seq.length*620);}
 $('#go',st).onclick=()=>{stopPlay();pads.forEach(p=>p.classList.remove('lit'));seq=[];beep(1,.01);round();};
 pads.forEach(p=>p.onclick=()=>{const i=+p.dataset.p;light(i);if(!listening)return;if(i!==seq[pos]){listening=false;say(`הגעתם לרצף של ${seq.length-1}. לחצו על התחלה לנסות שוב.`);later(()=>beep(150,.5,0,'sawtooth'),300);return;}if(++pos===seq.length){listening=false;later(round,700);}});},
inner(st){const res=[];st.innerHTML=`<div class="stage"><label class="who">שם<input id="who" maxlength="20" placeholder="מי משחק?"></label><button type="button" class="bigbtn" id="tap">התחלה</button><p class="status" aria-live="polite">לוחצים, עוצמים עיניים, ולוחצים שוב כשעברו 10 שניות.</p><ol class="board"></ol></div>`;
 const tap=$('#tap',st);tap.onclick=()=>{if(!clockStart){clockStart=performance.now();tap.textContent='עכשיו!';tap.classList.add('on');$('.status',st).textContent='ששש... מרגישים את הזמן';return;}
  const t=(performance.now()-clockStart)/1000;clockStart=0;tap.textContent='עוד פעם';tap.classList.remove('on');res.push({n:$('#who',st).value.trim()||`משתתף ${res.length+1}`,t});beep(700,.2);
  $('.status',st).textContent=`${t.toFixed(1)} שניות, פער של ${Math.abs(t-10).toFixed(1)}`;
  $('.board',st).innerHTML=[...res].sort((a,b)=>Math.abs(a.t-10)-Math.abs(b.t-10)).map(r=>`<li><bdi>${E(r.n)}</bdi><b>${r.t.toFixed(1)}</b></li>`).join('');};},
where(st){let side=null,score=0,n=0;const S=[[-1,'שמאל'],[0,'אמצע'],[1,'ימין']];
 st.innerHTML=`<div class="stage"><button type="button" class="btn main" id="sound">השמיעו צליל</button><div class="sides" dir="ltr">${S.map(([v,l])=>`<button type="button" class="btn" data-s="${v}">${l}</button>`).join('')}</div><p class="status" aria-live="polite">עוצמים עיניים, מקשיבים ובוחרים. צריך אוזניות או רמקול סטריאו.</p></div>`;
 $('#sound',st).onclick=()=>{if(side===null)side=S[Math.floor(Math.random()*3)][0];beep(520+Math.random()*80,.5,side);};
 $$('[data-s]',st).forEach(b=>b.onclick=()=>{if(side===null){$('.status',st).textContent='קודם משמיעים צליל.';return;}const ok=+b.dataset.s===side;n++;score+=ok;$('.status',st).textContent=`${ok?'נכון':'זה היה '+S.find(s=>s[0]===side)[1]}. ${score} מתוך ${n}`;beep(ok?880:180,.2);side=null;});}
};

/* ---------- כלים ---------- */
const CARDS={
 'פתיחה':['איזה צליל מזכיר לך את הבית?','איזה ריח היית שם בבקבוק ושומר?','אם היית צבע של בנדנה היום, איזה היית ולמה?','מה הדבר הכי נעים לגעת בו?','איזה חוש היית רוצה לחדד?','מה אתה מזהה גם בעיניים עצומות?','מי בקבוצה אתה רוצה להכיר קצת יותר?','איזה שיר תמיד משנה לך את מצב הרוח?','איזה טעם לוקח אותך לילדות?','מה עשית השבוע בפעם הראשונה?'],
 'אחרי המשחק':['מתי הרגשת שמקשיבים לך?','מה היה קשה יותר, להוביל או להיות מובל?','איזו מילה של חבר עזרה לך?','מה גילית כשלא יכולת לראות?','מתי כמעט ויתרת, ומה עזר?','מה היית עושים אחרת בסבב הבא?','מי הפתיע אותך ובמה?','מתי היה שקט טוב?','איך ביקשתם עזרה?','מה הקבוצה עשתה טוב היום?'],
 'לקחת הביתה':['איפה בחיים קשה לך לסמוך על אחרים?','מי רואה בשבילך כשאתה לא רואה?','למה כדאי להקשיב השבוע יותר?','מה אנשים לא רואים בך במבט ראשון?','איך אפשר לבקש לעצור בלי להתבייש?','דבר אחד קטן שתעשה אחרת מחר?','על מה אתה אומר תודה לקבוצה?','מה למדת על איך שאתה מסביר?','מתי שווה להאט?','איזה רגע מהיום תרצה לזכור?']};
window.renderTools=()=>{const names=store.get('names','');
 $('#view-tools').innerHTML=`<section class="section"><h2>חלוקה לקבוצות ותפקידים</h2><div class="panel"><label for="names">שמות, אחד בכל שורה או מופרדים בפסיק</label><textarea id="names" rows="5" placeholder="נועה, איתי, מאיה, יונתן">${E(names)}</textarea>
 <div class="row"><label>כמה קבוצות<select id="n">${[2,3,4,5,6].map(i=>`<option>${i}</option>`).join('')}</select></label><label class="check"><input type="checkbox" id="roles" checked> לחלק תפקידים</label><button type="button" class="btn main" id="split">ערבבו</button></div><p class="note">השמות נשמרים רק במכשיר הזה. תפקיד כיסוי העיניים הוא הצעה, ותמיד אפשר להחליף.</p><div id="teams" class="teams" aria-live="polite"></div></div></section>
 <section class="section"><h2>קלפי שיחה</h2><p class="lead">לפתיחה, לתחקיר ולסגירה. משתפים רק מי שרוצה.</p><div class="chips">${Object.keys(CARDS).map((k,i)=>`<button type="button" data-deck="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div><button type="button" class="talk" id="talk">${A.buddy('תקשורת')}<span>לחצו לשליפת קלף</span></button></section>`;
 let deck='פתיחה',pile=[];
 $$('[data-deck]').forEach(b=>b.onclick=()=>{deck=b.dataset.deck;pile=[];$$('[data-deck]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#talk span').textContent='לחצו לשליפת קלף';});
 $('#talk').onclick=()=>{if(!pile.length)pile=shuffle([...CARDS[deck]]);const t=$('#talk');t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop');$('span',t).textContent=pile.pop();};
 $('#split').onclick=()=>{const raw=$('#names').value;store.set('names',raw);const list=shuffle(raw.split(/[\n,]+/).map(s=>s.trim()).filter(Boolean)),n=+$('#n').value;
  if(list.length<n){toast(`צריך לפחות ${n} שמות`);return;}
  const roles=['מכסה עיניים','מנחה','מתעד'],ths=Object.keys(A.themes);
  $('#teams').innerHTML=Array.from({length:n},(_,i)=>`<div class="team" style="--c:${A.themes[ths[i%5]].c};--soft:${A.themes[ths[i%5]].soft}">${A.buddy(ths[i%5])}<h3>קבוצה ${i+1}</h3><ul>${list.filter((_,k)=>k%n===i).map((p,k)=>`<li><bdi>${E(p)}</bdi>${$('#roles').checked&&k<3?`<small>${roles[k]}</small>`:''}</li>`).join('')}</ul></div>`).join('');};};
})();
