(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const M=window.BX_MANIFEST, P=window.BX_PALETTE, H=window.BXHelix;
const LOGO=(k,c)=>'kit/01-Logos/svg/biolifex-'+k+'-'+c+'.svg';
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1400)};
const copy=t=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied '+t)).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();toast('Copied '+t)})};
const svgURI=s=>'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)+'")';
// hero helix
(function(){const t=H.tile({style:'lattice',fg:'#3F8A7E',scale:1.25});const el=$('#heroHelix');el.style.backgroundImage=svgURI(t.svg);el.style.setProperty('--th',t.h+'px');el.style.backgroundSize=t.w+'px '+t.h+'px'})();
// nav active
const secs=$$('section[id]');const links=$$('.nav-links a');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s));
links.forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
// reveal
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
// logo stage
const SURF={light:'full-color',obsidian:'reversed',teal:'all-white',frost:'full-color'};
function setSurface(s){const c=SURF[s];const st=$('#logoStage');st.className='logo-stage surface-'+s;
 $('#lsMain').innerHTML='<img src="'+LOGO('horizontal-lockup',c)+'" alt="BiolifeX Labs horizontal lockup" style="width:100%">';
 $('#lsStacked').innerHTML='<img src="'+LOGO('stacked-lockup',c)+'" alt="Stacked lockup" style="height:104px">';
 $('#lsMark').innerHTML='<img src="'+LOGO('x-helix-mark',c)+'" alt="X-Helix mark" style="height:84px">';
 $('#lsWord').innerHTML='<img src="'+LOGO('wordmark',c)+'" alt="Wordmark" style="width:88%">';
 const kinds=[['horizontal-lockup','Lockup'],['stacked-lockup','Stacked'],['x-helix-mark','Mark'],['wordmark','Wordmark']];
 $('#lsDl').innerHTML=kinds.map(k=>'<a href="'+LOGO(k[0],c)+'" download>'+k[1]+' · SVG</a><a href="'+LOGO(k[0],c).replace('/svg/','/png/').replace('.svg','.png')+'" download>PNG</a>').join('');
 $$('.surface-tabs .chip').forEach(b=>b.classList.toggle('on',b.dataset.surface===s));}
$$('.surface-tabs .chip').forEach(b=>b.onclick=()=>setSurface(b.dataset.surface));setSurface('light');
// do & don't
const DD=[
 ['yes','#F6F8F7','<img src="'+LOGO('horizontal-lockup','full-color')+'">','Full color on Clinical White.'],
 ['yes','#12191C','<img src="'+LOGO('horizontal-lockup','reversed')+'">','Reversed on Obsidian.'],
 ['yes','#2C645E','<img src="'+LOGO('horizontal-lockup','all-white')+'">','All white on Teal.'],
 ['yes','#E3ECEA','<img src="'+LOGO('x-helix-mark','full-color')+'" style="width:34%;margin:0 auto;display:block">','Mark alone when space is tight.'],
 ['no','#F6F8F7','<img src="'+LOGO('horizontal-lockup','full-color')+'" style="transform:scaleX(1.45) scaleY(.8)">','Don\'t stretch or squash.'],
 ['no','#F6F8F7','<img src="'+LOGO('horizontal-lockup','full-color')+'" style="transform:rotate(-14deg)">','Don\'t rotate the logo.'],
 ['no','#F6F8F7','<img src="'+LOGO('horizontal-lockup','full-color')+'" style="filter:hue-rotate(150deg) saturate(3)">','Don\'t recolor outside the palette.'],
 ['no','#12191C','<img src="'+LOGO('horizontal-lockup','full-color')+'">','Don\'t use full color on dark. Contrast fails.'],
];
$('#dodont').innerHTML=DD.map(d=>'<div class="dd '+d[0]+'"><div class="dd-art" style="background:'+d[1]+'"><div>'+d[2]+'</div></div><div class="dd-cap"><i>'+(d[0]==='yes'?'DO':'DON\'T')+'</i><span>'+d[3]+'</span></div></div>').join('');
$$('.dd-art img').forEach(i=>{if(!i.style.width)i.style.width='100%'});
// evolve
const markSVG=(f)=>'<svg viewBox="0 0 532 414"><path d="'+H.MARK+'" fill="'+f+'" fill-rule="evenodd"/></svg>';
$('#ev1').innerHTML='<div style="width:46%">'+markSVG('#2C645E')+'</div>';
$('#ev2').innerHTML='<div style="width:26%;display:flex;flex-direction:column;gap:10px">'+[0,1,2].map(i=>'<div style="opacity:'+(1-i*0.2)+'">'+markSVG('#2C645E')+'</div>').join('')+'</div>';
(function(){const t=H.tile({style:'spine',fg:'#2C645E',scale:.62});const e=$('#ev3');e.style.backgroundImage=svgURI(t.svg);e.style.backgroundSize=t.w+'px '+t.h+'px';e.style.setProperty('--th',t.h+'px')})();
// pattern cards
const SDESC={spine:'Vial labels, packaging spines, sidebars, banners',lattice:'Box interiors, tissue paper, web heroes, merch',weave:'Subtle architectural texture for dark or light surfaces',ribbon:'Security seals, shipping tape, UI dividers'};
$('#patCards').innerHTML=Object.keys(H.STYLES).map(s=>'<div class="pc" data-s="'+s+'"><div class="pc-art">'+H.build({style:s,colorway:s==='weave'?'teal-on-obsidian':(s==='ribbon'?'white-on-teal':'teal-on-light'),width:300,height:220,scale:s==='spine'?1.05:(s==='ribbon'?1.6:.55)}).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')+'</div><div class="pc-b"><b>'+H.STYLES[s].label+'</b><span>'+SDESC[s]+'</span></div></div>').join('');
$$('.pc').forEach(c=>c.onclick=()=>{lab.style=c.dataset.s;if(c.dataset.s==='ribbon'){lab.w=6000;lab.h=600}else if(c.dataset.s==='spine'){lab.w=1000;lab.h=4000}else{lab.w=3000;lab.h=3000}renderLab();$('#lab').scrollIntoView({behavior:'smooth',block:'start'})});
// pattern lab
const lab={style:'lattice',colorway:'teal-on-light',scale:1,opacity:1,gap:0,w:3000,h:3000};
$('#labStyle').innerHTML=Object.keys(H.STYLES).map(s=>'<button data-s="'+s+'">'+H.STYLES[s].label.replace(/^\d+ · /,'').replace('Vertical DNA Helix ','').replace('Full DNA ','').replace('Diagonal Helix ','').replace('Micro-Helix ','')+'</button>').join('');
$('#labCw').innerHTML=Object.entries(H.COLORWAYS).map(([k,c])=>'<button class="cw'+(c.bg?'':' checker')+'" data-c="'+k+'" style="background-color:'+(c.bg||'')+';color:'+(c.fg==='#FFFFFF'||c.bg==='#0E1417'||c.bg==='#2C645E'||!c.bg?'#fff':'#12191C')+'"><span style="position:absolute;right:6px;top:6px;width:16px;height:16px;border-radius:50%;background:'+c.fg+';border:1px solid rgba(128,128,128,.4)"></span>'+c.label.replace(' · ','<br>')+'</button>').join('');
function eff(){const m=Math.min(lab.w,lab.h);if(lab.style==='ribbon')return lab.scale*(lab.h<lab.w/4?lab.h/100:m/500);if(lab.style==='spine')return lab.scale*lab.w/400;return lab.scale*m/900}
function labSVG(){return H.build({style:lab.style,colorway:lab.colorway,width:lab.w,height:lab.h,scale:eff(),opacity:lab.opacity,gap:lab.gap,tape:lab.style==='ribbon'&&lab.h<lab.w/4,uid:'lab'})}
function renderLab(){
 $('#labPreview').innerHTML=labSVG().replace('<svg ','<svg preserveAspectRatio="xMidYMid meet" ');
 $$('#labStyle button').forEach(b=>b.classList.toggle('on',b.dataset.s===lab.style));
 $$('#labCw .cw').forEach(b=>b.classList.toggle('on',b.dataset.c===lab.colorway));
 $$('#labSize button').forEach(b=>b.classList.toggle('on',+b.dataset.w===lab.w&&+b.dataset.h===lab.h));
 $('#oScale').textContent=lab.scale.toFixed(2)+'×';$('#oOp').textContent=Math.round(lab.opacity*100)+'%';$('#oGap').textContent=Math.round(lab.gap*100)+'%';
 $('#labScale').value=lab.scale;$('#labOp').value=lab.opacity;$('#labGap').value=lab.gap;
 $('#labDim').textContent=H.STYLES[lab.style].label+' · '+H.COLORWAYS[lab.colorway].label+' · '+lab.w+'×'+lab.h+'px';
}
$('#labStyle').onclick=e=>{const b=e.target.closest('button');if(b){lab.style=b.dataset.s;renderLab()}};
$('#labCw').onclick=e=>{const b=e.target.closest('button');if(b){lab.colorway=b.dataset.c;renderLab()}};
$('#labSize').onclick=e=>{const b=e.target.closest('button');if(b){lab.w=+b.dataset.w;lab.h=+b.dataset.h;renderLab()}};
$('#labScale').oninput=e=>{lab.scale=+e.target.value;renderLab()};$('#labOp').oninput=e=>{lab.opacity=+e.target.value;renderLab()};$('#labGap').oninput=e=>{lab.gap=+e.target.value;renderLab()};
$('#labReset').onclick=()=>{Object.assign(lab,{style:'lattice',colorway:'teal-on-light',scale:1,opacity:1,gap:0,w:3000,h:3000});renderLab()};
const fname=()=>'biolifex-'+lab.style+'-'+lab.colorway+'-'+lab.w+'x'+lab.h;
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
$('#dlSvg').onclick=()=>{save(new Blob([labSVG()],{type:'image/svg+xml'}),fname()+'.svg');toast('SVG downloaded')};
$('#dlPng').onclick=()=>{const s=labSVG();const img=new Image();const u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));img.onload=()=>{const c=document.createElement('canvas');c.width=lab.w;c.height=lab.h;c.getContext('2d').drawImage(img,0,0,lab.w,lab.h);c.toBlob(b=>{save(b,fname()+'.png');toast('PNG downloaded')},'image/png');URL.revokeObjectURL(u)};img.src=u};
renderLab();
// color
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return Math.round(h)+'° '+Math.round(s*100)+'% '+Math.round(l*100)+'%'};
const cmyk=([r,g,b])=>{r/=255;g/=255;b/=255;const k=1-Math.max(r,g,b);if(k===1)return '0 0 0 100';return [(1-r-k)/(1-k),(1-g-k)/(1-k),(1-b-k)/(1-k),k].map(v=>Math.round(v*100)).join(' ')};
const lum=h=>{const c=hx(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const ink=h=>lum(h)>.35?'#12191C':'#FFFFFF';
$('#swatches').innerHTML=P.map(p=>{const rgb=hx(p.hex);const vals=[['HEX',p.hex],['RGB',rgb.join(', ')],['HSL',hsl(rgb)],['CMYK',cmyk(rgb)]];return '<div class="sw"><div class="sw-c" style="background:'+p.hex+';color:'+ink(p.hex)+'"><span>'+p.src+'</span><b>'+p.name+'</b></div><div class="sw-v">'+vals.map(v=>'<button data-v="'+v[1]+'"><em>'+v[0]+'</em>'+v[1]+'</button>').join('')+'</div><div class="sw-r">'+p.role+'</div></div>'}).join('');
$$('.sw-v button').forEach(b=>b.onclick=()=>copy(b.dataset.v));
const opts=P.map(p=>'<option value="'+p.hex+'">'+p.name+' '+p.hex+'</option>').join('')+'<option value="#FFFFFF">Pure White #FFFFFF</option>';
$('#ccFg').innerHTML=opts;$('#ccBg').innerHTML=opts;$('#ccFg').value='#2C645E';$('#ccBg').value='#F6F8F7';
const badges=r=>[['AA',4.5],['AAA',7],['AA Large',3]].map(([n,t])=>'<span class="badge '+(r>=t?'p':'f')+'">'+(r>=t?'✓ ':'✕ ')+n+'</span>').join('');
function cc(){const f=$('#ccFg').value,b=$('#ccBg').value,r=cr(f,b);$('#ccDemo').style.background=b;$('#ccDemo').style.color=f;$('#ccRes').innerHTML='<span class="ratio">'+r.toFixed(2)+':1</span>'+badges(r)}
$('#ccFg').onchange=cc;$('#ccBg').onchange=cc;cc();
const PAIRS=[['#12191C','#F6F8F7','Obsidian on Clinical White','Body text, headlines'],['#2C645E','#F6F8F7','Teal on Clinical White','Links, buttons, mark'],['#FFFFFF','#2C645E','White on Teal','Buttons, covers'],['#5FB3A3','#0E1417','Helix Mint on Deep Lab','Dark UI accents'],['#F6F8F7','#12191C','Clinical White on Obsidian','Dark sections'],['#5B6676','#F6F8F7','Steel on Clinical White','Captions, legal lines']];
$('#pairs').innerHTML=PAIRS.map(p=>{const r=cr(p[0],p[1]);return '<div class="pair"><div class="pv" style="background:'+p[1]+';color:'+p[0]+';border:1px solid var(--line)">Aa</div><div class="pn">'+p[2]+'<small>'+r.toFixed(2)+':1 · '+p[3]+'</small></div>'+'<span class="badge '+(r>=4.5?'p':'f')+'">'+(r>=7?'AAA':r>=4.5?'AA':'AA Lg')+'</span></div>'}).join('');
// type scale
const SC=[['Display · 72 / 800 / −0.04em',72,800,'-.045em','BiolifeX Labs'],['H1 · 48 / 700 / −0.035em',48,700,'-.035em','Research peptides, made simple.'],['H2 · 32 / 700 / −0.025em',32,700,'-.025em','Clear labels and fair prices.'],['H3 · 22 / 600',22,600,'-.015em','Order in two taps.'],['Body · 16 / 400 / 1.55',16,400,'0','Every listing shows the product name, amount and form in plain words.'],['Label · Mono 11 / caps / +0.2em',11,500,'.2em','FOR LAB RESEARCH USE ONLY']];
$('#scale').innerHTML=SC.map((s,i)=>'<div class="sc"><div class="mono">'+s[0]+'</div><div style="font-size:'+s[1]+'px;font-weight:'+s[2]+';letter-spacing:'+s[3]+';'+(i===5?'font-family:var(--mono);color:var(--teal)':'')+';line-height:1.15">'+s[4]+'</div></div>').join('');
// tester
function tt(){const o=$('#ttOut');o.textContent=$('#ttText').value||' ';o.style.fontFamily=$('#ttFont').value;o.style.fontWeight=$('#ttW').value;o.style.fontSize=$('#ttSize').value+'px';$('#ttSizeO').textContent=$('#ttSize').value+'px';o.style.letterSpacing=$('#ttFont').value==='Inter'?(+$('#ttSize').value>40?'-.04em':'-.01em'):'0'}
['ttText','ttFont','ttW','ttSize'].forEach(id=>$('#'+id).addEventListener('input',tt));
$('#ttBg').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#ttBg button').forEach(x=>x.classList.toggle('on',x===b));$('#ttOut').style.background=b.dataset.bg;$('#ttOut').style.color=b.dataset.fg};tt();
// apps
const APPS=[['biolifex-vial-and-carton','Vial label &amp; matte carton','Embossed lattice · spine label','a-wide'],['biolifex-obsidian-cap','Obsidian cap','Teal X-Helix embroidery','a-tall'],['biolifex-coa-and-insert','COA template &amp; insert card','Template layout · blank fields','a-half'],['biolifex-shipper-helix-tape','Shipper with helix tape','Micro-helix security tape','a-half'],['biolifex-obsidian-hoodie','Obsidian hoodie','Tonal teal chest mark','a-third'],['biolifex-digital-store-concept','Digital store concept','Concept UI · illustrative','a-wide']];
$('#apps').innerHTML=APPS.map(a=>'<div class="app '+a[3]+'" data-src="assets/img/'+a[0]+'.jpg" data-cap="'+a[1]+'"><img loading="lazy" src="assets/img/'+a[0]+'.jpg" alt="'+a[1]+'"><div class="cap"><div><b>'+a[1]+'</b><span>'+a[2]+'</span></div><a href="kit/05-Brand-Applications/'+a[0]+'.png" download onclick="event.stopPropagation()">PNG ↓</a></div></div>').join('');
$$('.app').forEach(a=>a.onclick=()=>{const l=$('#lightbox');l.querySelector('img').src=a.dataset.src;l.querySelector('.lb-cap').innerHTML=a.dataset.cap;l.classList.add('on')});
// downloads
const CATS=['All','Logos','Patterns','Tokens','Social','Applications','Guidelines'];
let cat='All';
function renderDL(){const items=M.items.filter(i=>cat==='All'||i.cat===cat);
 $('#dlFilters').innerHTML=CATS.map(c=>'<button class="'+(c===cat?'on':'')+'" data-c="'+c+'">'+c+'<em>'+(c==='All'?M.items.length:M.items.filter(i=>i.cat===c).length)+'</em></button>').join('');
 $('#dlGrid').innerHTML=items.map(i=>'<div class="dl"><div class="dl-th'+(i.cover?' cover':'')+(i.checker?' checker':'')+'" style="background-color:'+(i.bg||'#F6F8F7')+'">'+(i.thumb?'<img loading="lazy" src="'+i.thumb+'" alt="">':'<span class="mono" style="font-size:28px;color:var(--teal)">'+i.glyph+'</span>')+'</div><div class="dl-b"><b>'+i.name+'</b><small>'+i.meta+'</small><div class="dl-links">'+i.files.map(f=>'<a href="'+f.href+'" download title="'+f.size+'">'+f.label+' ↓</a>').join('')+'</div></div></div>').join('');}
$('#dlFilters').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;renderDL()}};renderDL();
$('#zipSize').textContent=M.zipSize;$('#pdfSize').textContent=M.pdfSize;
(function(){const t=H.tile({style:'lattice',fg:'#ffffff',scale:.7});$$('.dl-big').forEach(d=>{const b=document.createElement('div');b.className='bgp';b.style.backgroundImage=svgURI(t.svg);b.style.backgroundSize=t.w+'px '+t.h+'px';d.prepend(b)})})();
$$('.sec .wrap > *, .card').forEach(e=>{e.classList.add('reveal');rv.observe(e)});
})();