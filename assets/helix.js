/* BiolifeX Labs · DNA Helix X-Chain pattern engine (shared by the hub + exports) */
(function(root){
const MARK="M 0 0 L 122 0 L 228 134 C 254 82 287 34 342 8 C 362 1 382 0 402 0 L 524 0 L 328 254 C 412 254 462 272 532 414 L 410 414 L 306 282 C 280 334 248 382 204 404 C 186 412 166 414 142 414 L 10 414 L 208 160 C 92 156 52 92 0 0 Z M 412 46 L 366 46 C 346 46 332 58 318 80 L 126 368 L 174 368 C 192 368 204 358 216 340 Z"; const MW=532, MH=414;
const COLORWAYS={
 'teal-on-light':{fg:'#2C645E',bg:'#F4F7F6',label:'Primary Teal on Light'},
 'white-on-teal':{fg:'#FFFFFF',bg:'#2C645E',label:'White on Teal'},
 'teal-on-obsidian':{fg:'#3F8A7E',bg:'#0E1417',label:'Teal on Obsidian'},
 'lab-watermark':{fg:'#2C645E',bg:'#FFFFFF',op:0.09,label:'Subtle Lab Watermark'},
 'transparent-teal':{fg:'#2C645E',bg:null,label:'Transparent · Teal'},
 'transparent-white':{fg:'#FFFFFF',bg:null,label:'Transparent · White'}
};
const STYLES={
 spine:{label:'01 · Vertical DNA Helix Spine'},
 lattice:{label:'02 · Full DNA Lattice Grid'},
 weave:{label:'03 · Diagonal Helix Weave'},
 ribbon:{label:'04 · Micro-Helix Ribbon / Tape'}
};
let UID='';function mk(x,y,s,rot){return '<use href="#bx'+UID+'" transform="translate('+x.toFixed(2)+' '+y.toFixed(2)+')'+(rot?' rotate('+rot+')':'')+' scale('+s.toFixed(4)+')"/>';}
// one X link is MW x MH (532x414). Stacked flush, link n's bottom bars meet link n+1's top bars -> two strands zig-zag = double helix.
function build(o){
 o=Object.assign({style:'lattice',colorway:'teal-on-light',scale:1,opacity:1,gap:0,width:1200,height:1200},o||{});
 UID=o.uid||('u'+Math.random().toString(36).slice(2,7));
 const c=COLORWAYS[o.colorway]||COLORWAYS['teal-on-light'];
 const op=(c.op!=null?c.op:1)*o.opacity;
 const W=o.width,H=o.height; let tile='',tw,th,pt='';
 const s=0.16*o.scale; const lw=MW*s, lh=MH*s, g=o.gap*lh; const pitch=lh+g;
 if(o.style==='spine'){
   // single centred column, full height
   tw=W; th=pitch; const x=(W-lw)/2; tile=mk(x,g/2,s);
   if(o.single!==false){ tw=W; }
 } else if(o.style==='lattice'||o.style==='weave'){
   const col=lw*1.45; tw=col*2; th=pitch;
   tile=mk((col-lw)/2,g/2,s)+mk(col+(col-lw)/2,g/2+pitch/2,s)+mk(col+(col-lw)/2,g/2-pitch/2,s);
   if(o.style==='weave') pt=' patternTransform="rotate(45)"';
 } else { // ribbon: chain laid horizontally
   const rs=s*0.55; const rlw=MW*rs, rlh=MH*rs, rg=o.gap*rlh; tw=rlh+rg; th=rlw;
   tile='<use href="#bx'+UID+'" transform="translate('+(rg/2).toFixed(2)+' '+rlw.toFixed(2)+') rotate(-90) scale('+rs.toFixed(4)+')"/>';
 }
 let body='';
 if(o.style==='ribbon'){
   const bandH=th*1.9; const n=Math.max(1,Math.floor(H/(bandH)));
   const rows=o.tape?1:n; const y0=o.tape?(H-th)/2:(H-rows*bandH)/2+(bandH-th)/2;
   for(let i=0;i<rows;i++) body+='<rect x="0" y="'+(y0+i*bandH).toFixed(2)+'" width="'+W+'" height="'+th.toFixed(2)+'" fill="url(#p'+UID+')"/>';
 } else if(o.style==='spine'){
   body='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="url(#p'+UID+')"/>';
 } else body='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="url(#p'+UID+')"/>';
 const bg=c.bg?'<rect width="'+W+'" height="'+H+'" fill="'+c.bg+'"/>':'';
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+
  '<title>BiolifeX Labs '+STYLES[o.style].label+' · '+c.label+'</title><defs><path id="bx'+UID+'" d="'+MARK+'" fill-rule="evenodd"/>'+
  '<pattern id="p'+UID+'" patternUnits="userSpaceOnUse" width="'+tw.toFixed(3)+'" height="'+th.toFixed(3)+'"'+pt+(o.style==='spine'?' x="0" y="0"':'')+'><g fill="'+c.fg+'">'+tile+'</g></pattern></defs>'+
  bg+'<g opacity="'+op.toFixed(3)+'">'+body+'</g></svg>';
}
function tile(o){ // single seamless tile for CSS backgrounds
 o=Object.assign({style:'lattice',fg:'#2C645E',scale:1,gap:0},o||{}); UID='t'+Math.random().toString(36).slice(2,6);
 const s=0.16*o.scale, lw=MW*s, lh=MH*s, g=o.gap*lh, pitch=lh+g; let w,hh,b;
 if(o.style==='spine'){w=lw*1.6;hh=pitch;b=mk((w-lw)/2,g/2,s);}
 else {const col=lw*1.45; w=col*2; hh=pitch; b=mk((col-lw)/2,g/2,s)+mk(col+(col-lw)/2,g/2+pitch/2,s)+mk(col+(col-lw)/2,g/2-pitch/2,s);}
 return {w:w,h:hh,svg:'<svg xmlns="http://www.w3.org/2000/svg" width="'+w.toFixed(2)+'" height="'+hh.toFixed(2)+'" viewBox="0 0 '+w.toFixed(2)+' '+hh.toFixed(2)+'"><defs><path id="bx'+UID+'" d="'+MARK+'" fill-rule="evenodd"/></defs><g fill="'+o.fg+'">'+b+'</g></svg>'};
}
root.BXHelix={build,tile,COLORWAYS,STYLES,MARK,MW,MH};
})(typeof window!=='undefined'?window:globalThis);
