'use strict';
/* מאחד את 100 המשחקים המאוירים עם המאגר הקודם */
(()=>{
const {themes100:TH,games100,catalog:old,art:A}=window;
const look={e:['#4a4fc4','#e3e4ff','stars'],t:['#e8487f','#ffe0ec','dots'],s:['#3b6cf6','#dde7ff','waves'],n:['#2f8f4e','#dcf3df','checks'],b:['#ff5a4e','#ffe0dd','paisley'],c:['#c2710c','#ffedc2','checks'],o:['#8b55e6','#ece0ff','paisley'],y:['#6d4bd1','#ebe5ff','dots'],m:['#d9480f','#ffe8d9','stars'],r:['#c2255c','#ffe0ec','checks'],q:['#0b7285','#d3f9f8','waves'],h:['#1971c2','#d0ebff','stars'],w:['#5f3dc4','#e5dbff','paisley'],i:['#1c7ed6','#d0ebff','stars'],z:['#0f8a9d','#d8f3f7','waves'],l:['#3b6cf6','#dde7ff','waves'],k:['#b7791f','#fdf0c9','dots'],u:['#e8590c','#ffe8cc','checks'],v:['#7048e8','#e9e1ff','paisley'],g:['#087f5b','#d3f9e8','stars']};
for(const k in TH)A.themes[TH[k]]={c:look[k][0],soft:look[k][1],print:look[k][2],mood:'happy'};
const sources=Object.assign({},old.sources,{
 us:{title:'המשחקים שלנו, אביחי אהרוני',lang:'HE',use:'משחקים שכתבנו והעברנו, בהם חוברת משחקי הטבע מפרלסטון'},
 keys:{title:'Keeper of the Keys, Scouts UK',url:'https://adults.bescouts.org.uk/game-ideas/keeper-of-the-keys',lang:'EN',use:'שומר בכיסוי ומתגנבים'},
 soundmap:{title:'Sound Map, Sharing Nature',url:'https://www.sharingnature.com/storage/32431/01a041a6-4774-73cf-bfcc-aae451bd25db/sound_map_instructions.pdf?download=1',lang:'EN',use:'מפת צלילים מאת Joseph Cornell'},
 genjiko:{title:'Genji-ko, Liza Dalby',url:'https://www.lizadalby.com/TofM_Genjiko.html',lang:'EN',use:'טקס זיהוי ריחות יפני'},
 rag:{title:'レクリエーション, RAG Music',url:'https://www.ragnet.co.jp/elderly-blind-recreation/2',lang:'JA',use:'משחקי חושים בעיניים מכוסות'},
 fourh:{title:'4-H Science Blast: Sensory Awareness',url:'https://www.canr.msu.edu/uploads/236/74422/4-H_Science_Blast-Sensory_Awareness_AA.pdf',lang:'EN',use:'טעם, ריח ומגע'},
 boxed:{title:'Surprise Box, Genius of Play',url:'https://canadiantoyassociation.ca/genius/play-ideas-tips/play-ideas/surprise-box.aspx',lang:'EN',use:'זיהוי חפצים במישוש'},
 buff:{title:'Blind man\'s buff, Wikipedia',url:'https://en.wikipedia.org/wiki/Blind_man%27s_buff',lang:'EN',use:'הפרה העיוורת וגרסאותיה בעולם'},
 goalball:{title:'Goalball, Scouts UK',url:'https://scouts.org.uk/activities/goalball',lang:'EN',use:'משחקי כדור עם פעמון'},
 suika:{title:'סויקאוורי, משחק קיץ יפני'},
 kagome:{title:'קגומה קגומה, משחק ילדים יפני'},
 blindfoot:{title:'בהשראת כדורגל עיוורים'},
 booklet:{title:'חוברת משחקים (קובץ שהועלה)',lang:'HE',use:'משחקי כינוס, מתודה ותופסת שהותאמו לבנדנות'},
 hadracha:{title:'ספריית הדרכה, מחלקת ילדים ונוער עמק יזרעאל',url:'https://sites.google.com/view/hadrachanoareyz/%D7%91%D7%99%D7%AA',lang:'HE',use:'סיימון, בינגו אקטואליה, שניצל בורשט ומונית הכסף'},
 foxtails:{title:'Bandana Games, Creative Youth Ideas',url:'https://www.creativeyouthideas.com/resources/?p=9860',lang:'EN',use:'זנבות ודגלים'}
});
const extra={l:'הקשבה וזיכרון',k:'מישוש וגילוי',u:'על השולחן: בנייה ובנדנה',v:'תקשורת בישיבה',g:'מערכי גיבוש'};
const order='e t n b s l k c o z g i u v y m r q h w'.split(' ');
const TH2={};for(const k of order)TH2[k]=TH[k]||extra[k];
for(const k in extra)A.themes[extra[k]]={c:look[k][0],soft:look[k][1],print:look[k][2],mood:'happy'};
const fresh=games100.map(g=>({...g,id:1000+g.id,theme:TH2[g.theme],key:g.theme,time:g.min,cover:g.blind,bond:true,source:g.src,illustrated:true}));
/* המאגר הקודם: מסודר לקטגוריות ומאויר */
const keyOf=g=>g.cat===0?'l':g.cat===1?'k':g.cat===3?'v':g.cat===4||g.cat===6?'g':g.cat===2?'u':
 ({'היכרות':'o','עבודת צוות':'c','תקשורת':'v','משחקי צד':'u','הקשבה':'l'})[g.theme]||'c';
const has=(g,re)=>re.test([g.name,g.goal].join(' '));
const props=g=>{const t=[];
 if(has(g,/צליל|מחיא|תיפוף|הקש|קול|שמע|רדיו|שיר|מקצב|הקשבה/))t.push('notes:310,100');
 if(has(g,/סיפור|מילה|משפט|חרוז|הוראות|מסר|בקש|כתב|רעיונות|טקסט/))t.push('paper:170,186');
 if(has(g,/בד|מרקם|מגע|משטח|תפר|קפל/))t.push('scarf:230,186,.5');
 if(has(g,/חבל|קשר|חוט/))t.push('yarn:170,186');
 if(has(g,/קופס|תיבה|שקית|חפץ|אוצר|מזוודה|מעטפ/))t.push('box:230,186,.5');
 if(has(g,/מגדל|גשר|ערימ|קומות|דגם|גגון|תבנית/))t.push('plank:170,186,.6 cup:240,186');
 if(has(g,/דגל/))t.push('flag:300,205,.6');
 if(has(g,/כדור/))t.push('ball:200,186');
 if(has(g,/מפה|עיר|מסלול/))t.push('paper:230,186');
 return t.slice(0,3).join(' ')||'bandana:200,186,.6';};
const artOf=g=>{const k=keyOf(g),v=g.id%3,pr=props(g),b=g.cover?'b':'';
 if(k==='g')return `room paper:200,150 ring:200,196,${g.cat===4?6:7},sit${g.cover?',0.2':''} ${pr}`;
 if(k==='v')return v===0?`room table:200,214,.9 p:105,205,sit,${b}=מדבר p:295,205,sit,f say:105,92,בקשה say:295,92,הבנתי ${pr}`
  :`room p:110,205,sit p:200,205,sit,${b} p:290,205,sit,f table:200,222,.9 ${pr}`;
 if(v===0)return `room ring:200,196,6,sit${g.cover?',0':''} table:200,200,.9 ${pr}`;
 if(v===1)return `room table:200,222,1 p:110,212,sit,${b} p:290,212,sit,f ${pr}`;
 return `room table:200,222,1 p:80,212,sit p:200,230,sit,${b} p:320,212,sit,f ${pr}`;};
const oldGames=old.games.map(g=>{const key=keyOf(g);return {...g,sub:g.theme,key,theme:TH2[key],art:artOf(g),illustrated:true};});
window.library={games:[...fresh,...oldGames],cats:old.cats,sources,themeNames:TH2};
})();
