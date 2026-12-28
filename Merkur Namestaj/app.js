const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const modal=$('#modal'),model=$('#model'),variant=$('#variant'),fabric=$('#fabric'),message=$('#message')
const files=['bubble','elegance','verona-plus','fano','milano','merkur','lux','elit']
const shots=files.map((f,i)=>i===5?['merkur-bez-duseka','merkur-otvoren','merkur-uzglavlje']:[f,...([1,6,7].includes(i)?[]:[f+'-otvoren']),...([0,2,4].includes(i)?[f+'-kutija']:[])])
const descriptions=['Meko zaobljene ivice, prošiveno uzglavlje i okvir presvučen istim štofom.','Visoko uzglavlje s pravilnim poljima i ravan okvir širine 162 cm.','Uska, uspravna polja naglašavaju visinu tapaciranog uzglavlja.','Dijagonalni šavovi spajaju se u sredini uzglavlja. Ispod podnice je kutija duboka 25 cm.','Kose linije na uzglavlju prate široku površinu presvučenu štofom. Ispod dušeka je kutija duboka 25 cm.','Duboko prošiveno uzglavlje visine 138 cm. Fotografija prikazuje okvir bez dušeka.','Uzglavlje visoko 140 cm prošiveno je u uskim vertikalnim poljima.','Model uzglavlja Helena. Dijamantski prošiveno uzglavlje i kutija u istom uzorku, na hromiranim nogama.']
const img=f=>f+'.jpg',swatch=i=>(17+i)+'.webp',icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const cost=o=>o[1]?o[1]+' €':'Na upit',base=i=>(data[i].opts.length>1?'Od ':'')+cost(data[i].opts[0])
const names=beds.map(b=>b[0]),order=[0,3,1,4,6,5,7,2],choices=data.map(()=>0)
const dims=i=>{let d=data[i];return d.size?[d.size+' cm','160 × 200 cm',(d.height||70)+' cm',d.head+' cm',(d.box||25)+' cm']:Array(5).fill('Na upit')}
const labels=['Spoljne mere','Dimenzije dušeka','Visina kreveta','Visina uzglavlja','Dubina kutije']
const caption=(i,j)=>i===5?['Okvir bez dušeka','Otvorena kutija','Uzglavlje'][j]:['Ležaj','Podignuta podnica','Kutija za posteljinu'][j]
function menu(b){$('#menu').setAttribute('aria-expanded',b);$('#links').classList.toggle('open',b)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu'))menu(false)
 const bed=e.target.closest('[data-bed]')
 if(bed)openBed(+bed.dataset.bed,!!bed.closest('#grid'))
 if(e.target.closest('[data-compare]'))compare()
})
document.onkeydown=e=>{if(e.key==='Escape')menu(false)}
function swipe(el,fn){let x,y;el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};el.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>56&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY))fn(Math.sign(d))}}
all('[data-filter]').forEach(a=>a.onclick=()=>all('#filters button')[a.dataset.filter].click())
let filter=0
function cards(){
 let ids=order.filter(i=>[true,i!==0,data[i].custom,shots[i].length>1][filter])
 const sort=+$('#sort').value
 if(sort)ids.sort((a,b)=>a===2?1:b===2?-1:sort*(data[a].opts[0][1]-data[b].opts[0][1]))
 $('#grid').innerHTML=ids.map(i=>'<button class="card" data-bed="'+i+'"><span class="photo"><img loading="lazy" width="1448" height="1086" src="'+img('ambijent-'+(filter===3?shots[i][1]:files[i]))+'" alt="'+names[i]+(filter===3?' - otvorena kutija u ambijentu':' u ambijentu')+'">'+icon('up')+'</span><span class="row"><span class="title">'+names[i]+'</span><b>'+base(i)+'</b></span><span class="row muted"><span>'+(data[i].size?dims(i)[0]:'Mere na upit')+'</span><span>'+(i===0?'Sa dušekom':i===2?'':'Bez dušeka')+'</span></span></button>').join('')
}
all('#filters button').forEach((b,i)=>b.onclick=()=>{filter=i;all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards()})
$('#sort').onchange=cards;cards()
const showModal=()=>{if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus({preventScroll:true})}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}

// Granice tapaciranih delova na osnovnom kadru 480 x 360.
const covers=[
'M240 134 Q231 115 241 99 Q230 85 242 65 Q245 60 254 60 L431 53 Q447 53 448 66 L448 227 Q447 234 436 236 L210 322 Q202 325 193 321 L42 253 Q21 242 28 204 Q31 188 43 187 L77 196 L200 229 Q205 231 211 229 L423 182 L422 150 Z',
'M230 135 V50 Q230 44 236 44 L435 36 Q445 36 445 42 L445 248 L440 250 V149 Q407 142 237 135 Z M32 205 L247 233 Q257 234 264 232 L441 186 V249 L264 323 Q254 325 245 323 L32 273 Z M65 214 L84 216 V223 L65 221 Z M175 230 L199 233 V241 L175 237 Z',
'M251 494 V427 Q251 421 257 421 L431 415 Q438 415 438 422 L438 590 L433 592 L432 510 Q407 504 251 494 Z M37 551 L211 587 Q228 591 242 587 L433 544 L434 591 L229 666 L37 604 Z M64 558 L79 561 L80 571 L64 567 Z M155 578 L177 584 V594 L155 588 Z',
'M247 489 L247 420 Q247 415 254 415 L428 411 Q435 411 435 417 V585 L429 587 L425 505 Q398 500 247 489 Z M42 554 L192 595 Q201 597 212 594 L427 540 L429 588 L201 670 L42 605 Z M59 561 L74 566 V575 L59 570 Z M133 584 L153 590 L153 601 L133 595 Z',
'M241 850 V780 Q241 775 246 775 L441 768 Q446 769 446 775 L445 948 L441 951 V863 Q417 857 241 850 Z M28 916 L278 951 Q285 952 293 950 L441 901 L441 952 L286 1036 L29 976 Z M64 924 L83 927 V936 L64 933 Z M189 943 L216 947 V959 L189 954 Z',
'M52 750 Q52 743 60 745 L248 762 Q262 767 252 801 Q259 822 250 839 L248 867 L429 926 Q434 927 433 935 L428 982 L162 1042 L155 1041 L54 918 Z M77 879 L157 874 L287 941 L171 958 Z M180 873 L244 868 L409 923 L316 937 Z M233 965 L262 961 V970 L233 975 Z M371 942 L394 939 V947 L371 951 Z',
'M111 1208 L111 1114 Q111 1110 115 1110 L365 1110 Q369 1110 369 1114 L369 1208 Q365 1201 352 1201 L127 1201 Q117 1201 111 1208 Z M52 1332 Q53 1329 58 1329 L422 1329 Q428 1329 428 1336 V1386 Q428 1389 424 1389 L56 1389 Q52 1389 52 1385 Z M134 1332 H167 V1342 H134 Z M312 1332 H345 V1342 H312 Z',
'M248 1148 L260 1141 L280 1138 L300 1135 L320 1132 L350 1129 L380 1124 L400 1122 L415 1119 L423 1119 L426 1120 L429 1122 L431 1128 L431 1140 L429 1170 L427 1205 L426 1230 L425 1250 L424 1268 L422 1282 L415 1289 L410 1294 L390 1301 L350 1322 L300 1349 L260 1372 L240 1383 L232 1384 L200 1380 L180 1370 L150 1356 L120 1341 L90 1326 L60 1313 L53 1310 L50 1305 L49 1280 L49 1258 L60 1262 L90 1269 L120 1276 L160 1285 L200 1293 L227 1298 L250 1293 L300 1279 L350 1265 L400 1252 L419 1249 L419 1210 L350 1209 L248 1210 L248 1180 Z M101 1273 L119 1273 L119 1281 L101 1281 Z'
]
const fabricCuts=[[.25,.22],[.35,.3],[.08,.22],[.36,.25],[.21,.31],[.07,.08],[.32,.31],[.31,.33],[.35,.33],[.33,.3],[.28,.32],[.24,.22],[.29,.56],[.25,.15]]
// Bočne presvlake dušeka. Otvori za ventilaciju i bela gornja površina ostaju originalni.
const mattressSides=[
 'M45 158 Q48 160 54 161 L197 188 Q210 190 219 188 L422 152 L423 183 L207 231 L45 189 Z M276 194 h6 v7 h-6 Z M385 172 h5 v7 h-5 Z',
 'M34 161 L238 180 Q254 181 265 179 L440 150 V184 L264 229 Q254 231 245 229 L34 200 Z',
 'M38 548 L39 517 Q39 513 42 513 L179 533 Q222 537 245 535 L431 511 L432 542 L240 583 Q229 585 220 584 Z',
 'M43 549 V518 L190 547 Q203 550 216 547 L425 507 V537 L210 589 Q200 592 190 589 Z',
 'M31 911 V872 L272 894 Q282 896 293 893 L442 864 V897 L294 946 Q285 948 276 946 Z',
 '',
 'M54 1327 V1275 Q54 1269 59 1270 L422 1269 Q426 1269 426 1275 V1327 Z',
 'M55 1229 L207 1250 Q219 1252 228 1250 L416 1213 V1241 L218 1300 L55 1258 Z M297 1252 h5 v7 h-5 Z M387 1231 h5 v6 h-5 Z'
]
const roomCovers=[
  "M194 136 Q188 124 194 106 Q186 75 203 71 L363 65 Q378 64 378 78 L378 220 L368 222 L368 224 L170 291 L33 240 Q12 228 22 192 Q25 182 34 181 L35 157 L160 183 Q175 186 192 182 L356 153 L355 151 Z M232 187h6v7h-6Z M323 170h5v6h-5Z",
  "M189 126 V51 Q189 47 196 47 L364 41 Q371 41 371 47 L372 219 L211 283 L26 241 L26 184 L28 183 L28 147 L202 163 Q210 164 220 162 L367 138 L366 135 Q290 128 189 126 Z M54 190 L70 192 V198 L54 196 Z M146 204 L166 207 V213 L146 210 Z",
  "M204 148 V87 Q204 83 208 83 L361 76 Q368 76 368 82 L368 229 L191 293 L30 242 L30 199 L32 198 L31 164 L177 182 Q193 183 207 181 L361 162 L360 159 Z M53 202 L66 205 V212 L53 209 Z M129 220 L147 224 V231 L129 227 Z",
  "M194 151 V86 Q194 83 198 83 L362 77 Q370 77 370 86 V237 L168 307 L22 254 V211 L25 208 L24 177 L159 202 Q172 204 183 201 L359 167 L357 165 Z M40 215 L53 218 V226 L40 222 Z M111 234 L128 238 V247 L111 242 Z",
  "M192 155 V92 Q192 89 197 89 L366 83 Q371 83 371 89 L371 237 L236 301 L24 264 L24 217 L26 214 L26 177 L219 194 Q234 196 248 193 L367 164 L363 163 Z M54 220 L70 223 V230 L54 228 Z M157 234 L179 237 V246 L157 243 Z",
  "M38 41 Q38 35 44 35 L213 50 Q228 52 220 88 Q225 103 218 122 V148 L371 200 L371 248 L133 299 L38 189 Z M60 158 L132 153 L245 212 L143 226 Z M154 152 L212 149 L350 196 L272 208 Z M196 233 L220 230 V237 L196 241 Z M318 214 L336 211 V217 L318 220 Z",
  "M88 141 V45 Q88 41 93 41 H314 Q319 41 319 46 V141 L315 143 Q311 138 300 138 L102 138 Q92 138 88 141 Z M42 191 L359 191 L359 291 L40 293 L40 243 L42 241 Z M111 245 H138 V252 H111 Z M260 245 H287 V252 H260 Z",
  "M200 141 V82 Q200 77 208 76 L359 57 Q368 56 368 65 L362 206 L185 317 L42 242 L32 221 L30 187 L36 186 L36 161 L174 182 Q184 184 196 180 L357 148 L354 146 Z M80 204 L92 207 V211 L80 208 Z M250 183h5v7h-5Z M331 164h4v5h-4Z"
]
const roomPhoto=i=>img("ambijent-"+files[i])
const bitmaps=new Map()
async function bitmap(src){
 if(!bitmaps.has(src)){
  const el=new Image()
  el.src=src
  bitmaps.set(src,el.decode().then(()=>el))
 }
 return bitmaps.get(src)
}
let localReady
async function ensureLocal(){
 if(location.protocol!=='file:'||typeof media!=='undefined')return
 if(!localReady)localReady=new Promise((resolve,reject)=>{
   const js=document.createElement('script');js.src='lokalno.js';js.onload=resolve;js.onerror=reject;document.head.append(js)
 })
 await localReady
}
const sourceURL=f=>window.localImages?.[f]||f
const fabricTile=new Map()
async function textureFor(j){
 if(fabricTile.has(j))return fabricTile.get(j)
 const source=await bitmap(sourceURL(swatch(j)))
 const c=document.createElement('canvas');c.width=c.height=48
 const ctx=c.getContext('2d'),[u,v]=fabricCuts[j]
 ctx.drawImage(source,source.width*u,source.height*v,source.width*.24,source.height*.25,0,0,48,48)
 const px=ctx.getImageData(0,0,48,48).data,avg=[0,0,0]
 for(let n=0;n<px.length;n+=4)for(let k=0;k<3;k++)avg[k]+=px[n+k]/2304
 const tile={px,avg};fabricTile.set(j,tile);return tile
}
const results=new Map()
async function renderFabric(i,j,ambient=false){
 const id=(ambient?'room-':'studio-')+i+'-'+j
 if(results.has(id))return results.get(id)
 await ensureLocal()
 const [source,{px,avg}]=await Promise.all([bitmap(sourceURL(ambient?roomPhoto(i):img(shots[i][0]))),textureFor(j)])
 const c=document.createElement('canvas');c.width=1200;c.height=ambient?1200:900
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(source,0,0,1200,c.height)
 const out=ctx.getImageData(0,0,1200,c.height),p=out.data
 for(const path of (ambient?[roomCovers[i]]:[covers[i],mattressSides[i]])){
  if(!path)continue
  ctx.save();if(ambient)ctx.scale(3,3);else ctx.scale(2.5,2.5);if(!ambient)ctx.translate(0,-360*Math.floor(i/2))
  ctx.clip(new Path2D(path),'evenodd');ctx.clearRect(0,0,480,1440);ctx.restore()
 }
 const mask=ctx.getImageData(0,0,1200,c.height).data
 const mid=ambient?[178,28,104,111,113,193,19,130][i]:[185,24,114,115,126,198,19,128][i]
 const tone=avg.map(a=>Math.max(22,a)),light=(tone[0]+tone[1]+tone[2])/3
 const shades=new Float32Array(256)
 for(let m=0;m<256;m++){
   let z=(m-mid)/mid
   shades[m]=mid<40?Math.min(.37,Math.max(-.78,z*.58)):Math.min(.42,z*1.15)
 }
 for(let y=0,n=0;y<c.height;y++){
  const row=y%96,ty=(row<48?row:95-row)*48
  for(let x=0;x<1200;x++,n+=4){
   const amount=1-mask[n+3]/255
   if(!amount)continue
   const l=(p[n]*.299+p[n+1]*.587+p[n+2]*.114)|0
   if(mid<40&&l>110)continue
   let col=x%96,idx=4*(ty+(col<48?col:95-col))
   const noise=Math.max(-22,Math.min(22,px[idx+1]-avg[1]))*.55
   const shade=shades[l]*(light*.77+40)+noise
   for(let k=0;k<3;k++)p[n+k]=p[n+k]*(1-amount)+(tone[k]+shade)*amount
  }
 }
 ctx.putImageData(out,0,0)
 const url=c.toDataURL('image/jpeg',.93)
 if(results.size>=10)results.delete(results.keys().next().value)
 results.set(id,url);return url
}
async function showFabric(target,i,j){
 const ambient=target.id!=='mainPhoto'
 const original=ambient?roomPhoto(i):img(shots[i][0])
 const key=i+'-'+j
 target.dataset.view=key
 if(j<0){target.removeAttribute("aria-busy");target.src=original;target.alt=names[i]+' — '+caption(i,0);return}
 if(!target.src)target.src=original
 target.setAttribute('aria-busy','true')
 try{
  const url=await renderFabric(i,j,ambient)
  if(target.dataset.view===key){target.src=url;target.alt=names[i]+' — približan prikaz štofa '+fabrics[j]}
 }catch{
  if(target.dataset.view===key){target.src=original;target.alt=names[i]+' — original';all('.previewNote').forEach(n=>n.textContent='Prikazana je originalna fotografija. Odabrani štof ostaje u upitu.')}
 }finally{if(target.dataset.view===key)target.removeAttribute('aria-busy')}
}
function createSwatches(el,choose){
 fabrics.forEach((name,j)=>{
 const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name)
 b.innerHTML='<img loading="lazy" src="'+swatch(j)+'" alt="">'
 b.onclick=()=>choose(j);el.append(b)
 })
}
function markSwatches(el,j){Array.from(el.children).forEach((b,n)=>b.setAttribute('aria-pressed',n===j))}


function openBed(i,fromGrid=false){
 const d=data[i],name=names[i],images=shots[i]
 let j=choices[i],photo=0
 $('#inside').innerHTML='<div class="product"><div class="gallery"><img id="mainPhoto" alt=""><div id="thumbs">'+(images.length>1?images.map((f,k)=>'<button><img src="'+img(f)+'" alt="'+caption(i,k)+'"></button>').join(''):'')+'</div></div><div class="spec"><div class="over">'+(i?'Euro Boxspring':'Francuski ležaj')+'</div><h2 id="modalTitle">'+name+'</h2><p>'+descriptions[i]+'</p><dl>'+(d.size?dims(i).map((v,k)=>'<div><dt>'+labels[k]+'</dt><dd>'+v+'</dd></div>').join(''):'')+(d.thick?'<div><dt>Visina dušeka</dt><dd>'+d.thick+' cm</dd></div>':'')+'</dl><fieldset><legend>Varijanta i cena</legend>'+d.opts.map((o,k)=>'<label><input type="radio" name="ver" value="'+k+'">'+o[0]+'<b>'+cost(o)+'</b></label>').join('')+'</fieldset><p id="composition" aria-live="polite"></p><button class="btn" id="choose">Izaberite za upit '+icon('arr')+'</button><p>'+(d.text||'')+(d.custom?' Za izradu po meri zatražite posebnu cenu.':'')+'</p></div></div>'
 let selected=fabric.selectedIndex-1
 $('.gallery').insertAdjacentHTML('beforeend','<div class="fabricBox"><div class="row"><strong id="fabricName" aria-live="polite"></strong><button id="original">Original</button></div><div id="swatches" class="swatches"></div><small class="previewNote">Prikaz je približan. Dostupnost i nijansu proverite na uzorku.</small></div>')
 createSwatches($('#swatches'),k=>{selected=k;display(0)})
 $('#original').onclick=()=>{selected=-1;display(0)}
 function display(n){
 photo=(n+images.length)%images.length
 const target=$('#mainPhoto')
 if(photo===0)showFabric(target,i,selected)
 else{target.dataset.view='original';target.removeAttribute('aria-busy');target.src=img(images[photo]);target.alt=name+' — '+caption(i,photo)}
 $('#fabricName').textContent=selected<0?'Izaberite štof':fabrics[selected]
 markSwatches($('#swatches'),selected)
 $('.fabricBox .previewNote').textContent=photo?'Originalni kadar. Izaberite štof za prikaz na celom ležaju.':'Približan prikaz presvlake. Nijansu proverite na fizičkom uzorku.'
 all('#thumbs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===photo))
 }
 all('#thumbs button').forEach((b,k)=>b.onclick=()=>display(k));display(filter===3&&images.length>1&&fromGrid?1:0);swipe($('#mainPhoto'),k=>display(photo+k))
 function choose(k){j=k;all('fieldset input')[j].checked=true;$('#composition').textContent=d.opts[j][2]}
 all('fieldset input').forEach((r,k)=>r.onchange=()=>choose(k));choose(j)
 $('#choose').onclick=()=>{choices[i]=j;model.selectedIndex=i;fabric.selectedIndex=selected+1;populate();update();modal.close();location.hash='upit';$('#upit').scrollIntoView();model.focus({preventScroll:true})}
 showModal()
}
let pair=[0,1]
function compare(){
 $('#inside').innerHTML='<div class="comparison"><h2 id="modalTitle">Uporedite ležajeve</h2><div id="pair"></div></div>'
 function render(){
 $('#pair').innerHTML=pair.map((i,k)=>'<div><select aria-label="Ležaj '+(k+1)+'">'+names.map((n,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+' '+(j===pair[1-k]?'disabled':'')+'>'+n+'</option>').join('')+'</select><img src="'+roomPhoto(i)+'" alt="'+names[i]+'">'+[...labels,'Bez dušeka','Sa dušekom','Po meri'].map((l,n)=>'<div><small>'+l+'</small><strong>'+[...dims(i),i===0?'Nije navedeno':i===2?'Na upit':cost(data[i].opts[0]),(data[i].opts.length>2?'Od ':'')+cost(data[i].opts[i===0||i===2?0:1]),data[i].custom?'Da':'Proveriti'][n]+'</strong></div>').join('')+'<button class="line" data-bed="'+i+'">Detalji '+icon('up')+'</button></div>').join('')
 all('#pair select').forEach((s,k)=>s.onchange=()=>{pair[k]=+s.value;render();all('#pair select')[k].focus({preventScroll:true})})
 }
 render();showModal()
}
const parts=[['bubble-otvoren','Razmak između Latoflex letvica omogućava strujanje vazduha ispod dušeka. Podignite podnicu da biste došli do posteljine.'],['bubble-kutija','Kutija duboka 27 cm ima odvojene pregrade za jorgane, jastuke i posteljinu.'],['bubble','Uzglavlje visine 145 cm ima isti zaobljeni profil kao okvir. Ceo ležaj zauzima 185 × 225 cm.']]
all('#parts button').forEach((b,i)=>b.onclick=()=>{all('#parts button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#detailPhoto').src=img('ambijent-'+parts[i][0]);$('#detailPhoto').classList.toggle('headboard',i===2);$('#detailPhoto').alt='Bubble — '+b.textContent;$('#partText').textContent=parts[i][1]})
names.forEach(n=>model.add(new Option(n,n)))
fabric.add(new Option('Još biram',''))
fabrics.forEach(n=>fabric.add(new Option(n,n)))
names.forEach(n=>$('#tryModel').add(new Option(n,n)))
$('#tryModel').onchange=()=>{model.selectedIndex=$('#tryModel').selectedIndex;populate();update()}
$('#resetFabric').onclick=()=>{fabric.selectedIndex=0;update()}
createSwatches($('#samples'),j=>{fabric.selectedIndex=j+1;update()})
function populate(){
 let i=model.selectedIndex
 variant.replaceChildren(...data[i].opts.map((o,j)=>new Option(o[0]+' · '+cost(o),j)))
 variant.selectedIndex=choices[i]
}
function update(){
 const i=model.selectedIndex,j=fabric.selectedIndex-1,o=data[i].opts[variant.selectedIndex]
 choices[i]=variant.selectedIndex
 markSwatches($('#samples'),j)
 $('#tryModel').selectedIndex=i
 $('#texture').hidden=j<0
 if(j>=0){$('#texture').src=swatch(j);$('#texture').alt=fabrics[j]}
 $('#tryName').textContent=fabric.value||'Originalna fotografija'
 $('#tryBed').dataset.bed=i
 $('#tryBed').textContent='Detalji · '+names[i]+' ↗'
 if($('#tryPhoto').dataset.view!==i+'-'+j)showFabric($('#tryPhoto'),i,j)
 if(!$('#receipt img'))$('#receipt').innerHTML='<img alt=""><div><strong></strong><span></span></div>'
 $('#receipt strong').textContent=names[i]+' · '+cost(o)
 $('#receipt span').textContent=o[0]+(j<0?'':' / '+fabric.value)
 if($('#receipt img').dataset.view!==i+'-'+j)showFabric($('#receipt img'),i,j)
 message.value='Dobar dan! Zanima me ležaj '+names[i]+(o[1]?', '+(o[0]==='Bez dušeka'?'bez dušeka':'sa dušekom '+o[0])+', za dimenziju ležanja 160 × 200 cm. Da li važi cena od '+cost(o)+'? ':'. Koje su dimenzije i cena sa dušekom i bez njega? ')+(fabric.value?'Da li je dostupan u štofu '+fabric.value+'? ':'')+($('#note').value.trim()||'Koji je rok isporuke?')+' Hvala!'
 $('#status').textContent='Upit šaljete SMS-om ili WhatsApp-om na broj 063 511777. Otvoriće se aplikacija sa gotovom porukom.'
}
model.onchange=()=>{populate();update()};variant.onchange=fabric.onchange=$('#note').oninput=update
fabric.selectedIndex=0;populate();update()
const smsNumber='+38163511777',waNumber='38163511777'
$('#waSend').onclick=()=>{
 $('#status').textContent='Otvaramo WhatsApp za broj 063 511777. Ako se poruka ne otvori, kopirajte je i pošaljite na 063 511777.'
 window.open('https://wa.me/'+waNumber+'?text='+encodeURIComponent(message.value),'_blank','noopener')
}
$('#copy').onclick=async()=>{
 let ok=false
 try{await navigator.clipboard.writeText(message.value);ok=true}catch{message.select();try{ok=document.execCommand('copy')}catch{}}
 $('#status').textContent=ok?'Kopirano. Nalepite poruku u SMS ili WhatsApp za broj 063 511777.':'Označite poruku iznad i kopirajte je ručno, pa je pošaljite na 063 511777.'
}
$('form').onsubmit=e=>{
 e.preventDefault()
 $('#status').textContent='Otvaramo SMS aplikaciju za broj 063 511777. Ako se poruka ne otvori, kopirajte je i pošaljite na 063 511777.'
 location.href='sms:'+smsNumber+'?body='+encodeURIComponent(message.value)
}

;(() => {
 const bar=document.getElementById('page-progress')
 let pending=false
 function refresh(){
   pending=false
   const max=document.documentElement.scrollHeight-innerHeight
   const ratio=max>0?Math.min(1,Math.max(0,scrollY/max)):0
   bar.style.transform='scaleX('+ratio+')'
 }
 function schedule(){
   if(!pending){pending=true;requestAnimationFrame(refresh)}
 }
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body)
 refresh()
})()
