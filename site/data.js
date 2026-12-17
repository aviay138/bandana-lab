'use strict';
/* מאחד את 100 המשחקים המאוירים עם המאגר הקודם */
(()=>{
const {themes100:TH,games100,catalog:old,art:A}=window;
const look={e:['#4a4fc4','#e3e4ff','stars'],t:['#e8487f','#ffe0ec','dots'],s:['#3b6cf6','#dde7ff','waves'],n:['#2f8f4e','#dcf3df','checks'],b:['#ff5a4e','#ffe0dd','paisley'],c:['#c2710c','#ffedc2','checks'],o:['#8b55e6','#ece0ff','paisley'],y:['#6d4bd1','#ebe5ff','dots'],m:['#d9480f','#ffe8d9','stars'],r:['#c2255c','#ffe0ec','checks'],q:['#0b7285','#d3f9f8','waves'],h:['#1971c2','#d0ebff','stars'],w:['#5f3dc4','#e5dbff','paisley'],z:['#0f8a9d','#d8f3f7','waves']};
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
const fresh=games100.map(g=>({...g,id:1000+g.id,theme:TH[g.theme],key:g.theme,time:g.min,cover:g.blind,bond:true,source:g.src,illustrated:true}));
window.library={games:[...fresh,...old.games.map(g=>({...g,legacy:true}))],cats:old.cats,sources,themeNames:TH};
})();
