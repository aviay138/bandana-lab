'use strict';
/* איורים ואייקונים מקוריים: בנדנות עם פנים, הדפסי בד וסט אייקונים */
window.art=(()=>{
const INK='#1b1f4b';
const themes={
 'הקשבה':{c:'#3b6cf6',soft:'#dde7ff',print:'waves',mood:'listen'},
 'היכרות':{c:'#ff5a4e',soft:'#ffe0dd',print:'dots',mood:'happy'},
 'תקשורת':{c:'#8b55e6',soft:'#ece0ff',print:'paisley',mood:'talk'},
 'עבודת צוות':{c:'#12a271',soft:'#d5f4e6',print:'checks',mood:'wink'},
 'משחקי צד':{c:'#ffb21c',soft:'#ffedc2',print:'stars',mood:'blind'}
};
let uid=0;
function print(kind,id){
 const p={dots:'<circle cx="5" cy="5" r="2.4"/><circle cx="15" cy="15" r="2.4"/>',
  waves:'<path d="M0 6q5-6 10 0t10 0M0 16q5-6 10 0t10 0" fill="none" stroke="#fff" stroke-width="1.8"/>',
  checks:'<path d="M0 0h10v10H0zM10 10h10v10H10z" opacity=".55"/>',
  stars:'<path d="M5 1l1.3 2.8L9 5 6.3 6.2 5 9 3.7 6.2 1 5l2.7-1.2zM15 11l1.3 2.8L19 15l-2.7 1.2L15 19l-1.3-2.8L11 15l2.7-1.2z"/>',
  paisley:'<path d="M5 3c5 0 6 6 1 9-4 1-5-4-2-5 2 0 2 2 1 3M15 13c4 0 5 5 1 7" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15" cy="5" r="1.6"/>'}[kind];
 return `<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse" fill="#fff" fill-opacity=".5">${p}</pattern>`;
}
function face(m){
 const eye=x=>`<circle cx="${x}" cy="52" r="5" fill="${INK}"/><circle cx="${x+1.6}" cy="50.2" r="1.7" fill="#fff"/>`;
 const arc=x=>`<path d="M${x-6} 52q6 6 12 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`;
 const cheeks='<ellipse cx="33" cy="63" rx="5" ry="3" fill="#ff7b93" opacity=".75"/><ellipse cx="87" cy="63" rx="5" ry="3" fill="#ff7b93" opacity=".75"/>';
 const smile=`<path d="M52 63q8 9 16 0" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
 if(m==='blind')return `<path d="M22 44q38 9 76 0l-3 16q-35 8-70 0z" fill="${INK}"/><path d="M50 72q10 9 20 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`;
 if(m==='listen')return arc(46)+arc(74)+cheeks+smile;
 if(m==='talk')return eye(46)+eye(74)+cheeks+`<ellipse cx="60" cy="68" rx="7" ry="8" fill="${INK}"/><ellipse cx="60" cy="72" rx="4" ry="3" fill="#ff7b93"/>`;
 if(m==='wink')return eye(46)+arc(74)+cheeks+smile;
 return eye(46)+eye(74)+cheeks+smile;
}
/* בנדנה קשורה עם פנים */
function buddy(theme,mood){
 const t=themes[theme]||themes['היכרות'],id='p'+(++uid);
 const body='M14 30Q60 42 106 30Q110 36 104 44L68 100Q60 110 52 100L16 44Q10 36 14 30Z';
 return `<svg class="buddy" viewBox="0 0 120 112" aria-hidden="true"><defs>${print(t.print,id)}</defs><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M16 32Q0 22 4 10Q18 14 22 30ZM104 32Q120 22 116 10Q102 14 98 30Z" fill="${t.c}"/><path d="${body}" fill="${t.c}"/></g><path d="${body}" fill="url(#${id})" opacity=".65"/><path d="M22 39q38 10 76 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/>${face(mood||t.mood)}</svg>`;
}
const I={
 home:'<path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
 play:'<path d="M7 7h10a5 5 0 0 1 4.6 7l-.9 2.400a2.600 2.600 0 0 1-4.500.7L15 15H9l-1.2 2.1a2.600 2.600 0 0 1-4.500-.7L2.400 14A5 5 0 0 1 7 7zM7 10v4M5 12h4M16 11h.01M18 13h.01"/>',
 tools:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 plan:'<path d="M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 3h6v4H9zM8.500 12h7M8.500 16h5"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 people:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5a3 3 0 0 1 0 6M18 14.500a6 6 0 0 1 3.500 5.500"/>',
 age:'<path d="M4 20h16M6 20v-6h12v6M12 14v-4M12 7c-1.5-1.5 0-3 0-4 1.500 1 1.500 2.500 0 4zM6 17q3 2 6 0t6 0"/>',
 eyeoff:'<path d="M3 9q9 9 18 0M5.500 12.500L4 15M10 15l-.6 3M14 15l.6 3M18.500 12.500L20 15"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.500l4.500 4.500L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01"/>',
 go:'<path d="M8 5l11 7-11 7z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 up:'<path d="M6 14l6-6 6 6"/>',down:'<path d="M6 10l6 6 6-6"/>',heart:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>'
};
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
return {themes,buddy,icon,INK};
})();
