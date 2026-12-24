const {useState,useEffect,useRef}=React, html=htm.bind(React.createElement), C=window.CONFIG;

const Gift=({open,onClick,label,color='#E9A6C1'})=>html`<button class=${'gift '+(open?'open':'')} onClick=${onClick} aria-label=${label}>
<svg viewBox="0 0 200 190"><rect x="30" y="80" width="140" height="105" rx="6" fill=${color}/><rect x="88" y="80" width="24" height="105" fill="#FFF8F5"/>
<g class="lid"><rect x="20" y="55" width="160" height="32" rx="6" fill="#B96F8D"/><rect x="88" y="55" width="24" height="32" fill="#FFF8F5"/>
<path d="M100 55C60 0 30 45 100 55C170 45 140 0 100 55" fill="#FFF8F5" stroke="#B96F8D" stroke-width="3"/></g></svg></button>`;

const Lily=({pink,style,cls=''})=>{const [on,set]=useState(false);
useEffect(()=>{const t=setTimeout(()=>set(true),400);return()=>clearTimeout(t)},[]);
const fill=pink?'#f3a9c6':'#ffffff';
return html`<svg viewBox="0 0 200 200" class=${cls+(on?' bloom':'')} style=${style}>
${[0,120,240,60,180,300].map((a,i)=>html`<g key=${a} class="petal" style=${{'--a':a+'deg','--d':(i*.18)+'s'}}>
<path d="M100 100C62 78 62 40 100 4C138 40 138 78 100 100Z" fill=${fill} stroke="#d987a9" stroke-width="1.5"/>
<path d="M100 98Q96 55 100 16" stroke=${pink?'#c95f8b':'#f0b7cd'} stroke-width="3" fill="none"/>
<circle cx="91" cy="66" r="2" fill="#b9557f"/><circle cx="109" cy="72" r="1.6" fill="#b9557f"/><circle cx="106" cy="55" r="1.4" fill="#b9557f"/></g>`)}
<g class="heart">${[-50,-25,0,25,50].map(a=>html`<g key=${a} transform=${`rotate(${a} 100 100)`}><path d="M100 100Q106 75 100 55" stroke="#9aaa6a" stroke-width="2.5" fill="none"/><ellipse cx="100" cy="55" rx="3.5" ry="7" fill="#c9783f"/></g>`)}</g></svg>`};

const Fall=()=>html`<div aria-hidden="true">${Array.from({length:18},(_,i)=>html`<span key=${i} class="fall" style=${{left:(i*37%100)+'%',animationDuration:(7+i%6)+'s',animationDelay:-(i*1.3)+'s'}}>${['♡','✦','❀','•'][i%4]}</span>`)}</div>`;
const Pol=({src,text,r=0,cls='',style={}})=>html`<figure class=${'pol '+cls} style=${{'--r':r+'deg',...style}}><img src=${src} alt=${text||'Us'} loading="lazy"/><figcaption>${text}</figcaption></figure>`;
const Next=({go,children='Continue ♡'})=>html`<button class="btn" onClick=${go}>${children}</button>`;

function Pick({go}){const [open,set]=useState(false);
return html`<h2>Pick one to open</h2><${Gift} open=${open} label="Open the gift" onClick=${()=>{if(!open){set(true);setTimeout(go,1300)}}}/><p>${open?'✨ For you ✨':'tap the box'}</p>`}

function Flowers({go}){const [full,set]=useState(false);
useEffect(()=>{const t=setTimeout(()=>set(true),3800);return()=>clearTimeout(t)},[]);
const spots=[[0,8],[82,6],[4,30],[80,32],[-4,55],[84,57],[2,80],[78,81],[22,2],[60,1],[25,87],[55,88]];
return html`${full&&html`<div class="field">${spots.map(([x,y],i)=>html`<${Lily} key=${i} cls="late" pink=${i%2} style=${{left:x+'%',top:y+'%',animationDelay:i*.3+'s'}}/>`)}</div>`}
<h2 style=${{zIndex:1}}>Flowers for you, my love.</h2>
<div class="lilies"><${Lily} pink=${true}/><${Lily} style=${{width:'58%',marginBottom:40,zIndex:1}}/><${Lily} pink=${true}/></div>
<svg width="160" height="90" viewBox="0 0 160 90" style=${{marginTop:-30}}><path d="M20 0L80 80M80 0V80M140 0L80 80" stroke="#8a9a62" stroke-width="5"/><path d="M80 55C40 25 35 80 80 58C125 80 120 25 80 55L60 90M80 55l22 35" fill="#E9A6C1" stroke="#B96F8D" stroke-width="3"/></svg>
<p style=${{zIndex:1}}>If I could send you flowers every day, I would.</p><${Next} go=${go}/>`}

function Surprises({go}){const [sel,set]=useState(null),[seen,see]=useState([]);const g=C.gifts[sel];
return html`<h2>Pick one to open</h2><p>${seen.length} of ${C.gifts.length} opened</p>
<div class="row gifts">${C.gifts.map((x,i)=>html`<${Gift} key=${i} label=${'Gift '+(i+1)} color=${['#F4C2D7','#E9A6C1','#FFF0f5','#d790ae'][i%4]} open=${seen.includes(i)} onClick=${()=>{set(i);see([...new Set([...seen,i])])}}/>`)}</div>
<${Next} go=${go}/>
${g&&html`<div class="modal" onClick=${()=>set(null)}><div class="card" role="dialog" onClick=${e=>e.stopPropagation()}><h2>${g.title}</h2>${g.photo&&html`<img src=${g.photo} alt=""/>`}<p>${g.text}</p><button class="btn" onClick=${()=>set(null)}>Close ♡</button></div></div>`}`}

function Songs({go}){const [on,set]=useState(null),a=useRef(null);
useEffect(()=>()=>a.current&&a.current.pause(),[]);
const play=(s,i)=>{if(a.current)a.current.pause();if(on===i){set(null);return}
a.current=new Audio(s.src);a.current.onended=()=>set(null);a.current.play().then(()=>set(i)).catch(()=>alert('Could not play '+s.src))};
return html`<h2>A Song Dedicated to You</h2><div class="row">${C.songs.map((s,i)=>html`<div key=${i} class=${'song '+(on===i?'on':'')}><img src=${s.cover} alt=""/><b>${s.title}</b><div>${s.artist}</div>
<div class="viz">${[0,1,2,3,4,5,6].map(n=>html`<i key=${n} style=${{animationDelay:n*.13+'s'}}/>`)}</div>
${s.link?html`<a href=${s.link} target="_blank" rel="noopener">Open song ♫</a>`:html`<button class="btn" onClick=${()=>play(s,i)}>${on===i?'Pause':'Play'}</button>`}</div>`)}</div><${Next} go=${go}/>`}

function App(){const [n,set]=useState(0);const go=()=>{set((n+1)%8);scrollTo(0,0)};const m=C.memories;
const at=i=>m[i%m.length][0];
const scenes=[
()=>html`${[['🎅',8,4],['🍬',10,86],['⭐',45,3],['🔔',48,91],['🎀',86,48],['🎄',87,5]].map(([e,t,l])=>html`<span key=${e} class="deco" style=${{top:t+'%',left:l+'%'}}>${e}</span>`)}
<${Pol} cls="side" src=${at(0)} r=${-9} style=${{top:50,left:'5%'}}/><${Pol} cls="side" src=${at(1)} r=${8} style=${{top:50,right:'5%'}}/>
<${Pol} cls="side" src=${at(3)} r=${6} style=${{bottom:30,left:'13%'}}/><${Pol} cls="side" src=${at(4)} r=${-7} style=${{bottom:30,right:'13%'}}/>
<h1>Merry Christmas,<br/>My Love!</h1><p>To the most special person in my little world.</p><${Next} go=${go}>Start My Surprise ♡<//>`,
()=>html`<${Pick} go=${go}/>`,
()=>html`<h2>My letter to you 💌</h2><div class="paper">${C.letter}</div><div class="row">${[2,5,6].map((i,k)=>html`<${Pol} key=${i} src=${at(i)} r=${k*5-5}/>`)}</div><${Next} go=${go}/>`,
()=>html`<${Flowers} go=${go}/>`,
()=>html`<${Surprises} go=${go}/>`,
()=>html`<h2>A Little Collection of Us</h2><p>Some moments I wish I could live over and over again.</p><div class="row">${m.map(([s,t],i)=>html`<${Pol} key=${i} src=${s} text=${t+' ♡'} r=${[-4,3,-2,5][i%4]} style=${{animationDelay:i*.2+'s'}}/>`)}</div><${Next} go=${go}/>`,
()=>html`<${Songs} go=${go}/>`,
()=>html`<${Pol} src=${at(0)} r=${-3} style=${{width:'min(300px,80vw)'}}/><h2>I love you. Always. ♡</h2>
<p style=${{maxWidth:480}}>That's all for my little Christmas surprise.<br/>I hope this made you smile, even just a little.<br/>Thank you for being you.<br/>Here's to more memories, more laughter, and more Christmases together.</p><${Next} go=${go}>Replay Our Little Story<//>`];
return html`<main key=${n} class=${'scene '+(n===0?'welcome ':'')+(n===3||n===7?'glow':'')}><div class="lights">${Array.from({length:14},(_,i)=>html`<i key=${i}/>`)}</div><${Fall}/>${scenes[n]()}</main>`}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
