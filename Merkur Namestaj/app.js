const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const modal=$('#modal'),model=$('#model'),variant=$('#variant'),fabric=$('#fabric'),message=$('#message')
const files=['bubble','elegance','verona-plus','fano','milano','merkur','lux','elit','verona','bolonja','lion','monako']
const shots=files.map((f,i)=>i===5?['Merkur1','merkur-otvoren','merkur-bez-duseka','merkur-uzglavlje']:[f,...([1,6,7].includes(i)?[]:[f+'-otvoren']),...([0,2,4].includes(i)?[f+'-kutija']:[])])
const descriptions=['Meko zaobljene ivice, prošiveno uzglavlje i okvir presvučen istim štofom.','Visoko uzglavlje s pravilnim poljima i ravan okvir širine 162 cm.','Uska, uspravna polja naglašavaju visinu tapaciranog uzglavlja.','Dijagonalni šavovi spajaju se u sredini uzglavlja. Ispod podnice je kutija duboka 25 cm.','Kose linije na uzglavlju prate široku površinu presvučenu štofom. Ispod dušeka je kutija duboka 25 cm.','Duboko prošiveno uzglavlje visine 138 cm.','Dva široka polja na uzglavlju visokom 140 cm uokvirena su užim vertikalnim panelima. Na fotografiji je model sa dušekom Hibrid Lux visine 33 cm.','Model uzglavlja Helena. Dijamantski prošiveno uzglavlje i kutija u istom uzorku, na hromiranim nogama.']
const img=f=>f+'.jpg',swatch=i=>(17+i)+'.webp',icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const cost=o=>o[1]?o[1]+' €':'Na upit',base=i=>(data[i].opts.length>1?'Od ':'')+cost(data[i].opts[0])
const names=beds.map(b=>b[0]),order=[0,3,1,4,6,5,7,8,2,9,10,11],choices=data.map(()=>0)
const dims=i=>{let d=data[i];return d.size?[d.size+' cm','160 × 200 cm',(d.height||70)+' cm',d.head+' cm',(d.box||25)+' cm']:Array(5).fill('Na upit')}
const labels=['Spoljne mere','Dimenzije dušeka','Visina kreveta','Visina uzglavlja','Dubina kutije']
shots[0]=['Bubble_1','bubble-otvoren','bubble-bez-duseka','bubble-uzglavlje','bubble-detalj','bubble-kutija']
descriptions.push('Šest širokih polja na uzglavlju, vitke crne nogice i dve odvojene kutije za posteljinu.')
Object.assign(shots,{"1":["elegance-1","elegance-otvoren","elegance-uzglavlje","elegance-detalj","elegance-mehanizam"],"2":["verona-plus-1","verona-plus-otvoren","verona-plus-bez-duseka","verona-plus-uzglavlje","verona-plus-detalj","verona-plus-mehanizam"],"8":["verona-1","verona-otvoren","verona-bez-duseka","verona-detalj","verona-mehanizam"]})
descriptions.push('Zaobljeni vrhovi uzglavlja prate uska vertikalna polja. Nogice i ručice su u zlatnoj boji.','Uzglavlje sa tri reda prošivenih polja i dve odvojene kutije za posteljinu.','Mekani tapacirani okvir sa širokim poljima i uzglavlje sa uspravnim šavovima.')
Object.assign(shots,{"3":["fano-1","fano-otvoren","fano-bez-duseka","fano-uzglavlje","fano-detalj","fano-mehanizam"],"9":["bolonja-1","bolonja-otvoren","bolonja-detalj","bolonja-mehanizam"],"10":["lion-v31-1","lion-otvoren","lion-bez-duseka","lion-uzglavlje","lion-detalj","lion-mehanizam"],"11":["monako-1","monako-otvoren"]})
shots[6]=['lux-1','lux-otvoren','lux-bez-duseka','lux-uzglavlje','lux-detalj','lux-bok','lux-mehanizam']
const newFrames=[0,1,2,3,5,6,8,9,10,11]
const shotLabel=f=>f.endsWith('-1')?'u spavaćoj sobi':f.endsWith('-otvoren')?'otvorene kutije za posteljinu':f.endsWith('-bez-duseka')?'okvir bez dušeka':f.endsWith('-uzglavlje')?'tapacirano uzglavlje':f.endsWith('-detalj')?'detalj štofa i dušeka':'kutija i mehanizam za podizanje'
const caption=(i,j)=>i===6?'Euro Box Lux – '+['dušek Hibrid Lux u modernoj spavaćoj sobi','otvorene kutije i podnica presvučena crnim platnom','okvir bez dušeka','tapacirano uzglavlje','dušek Hibrid Lux i dve ručice za podizanje','bočna strana dušeka Hibrid Lux','mehanizam za podizanje i crno platno'][j]:[1,2,3,8,9,10,11].includes(i)?names[i]+' – '+shotLabel(shots[i][j]):i===0?['Bubble u modernoj spavaćoj sobi','Podignuta podnica sa dušekom','Latoflex letvice bez dušeka','Tapacirano uzglavlje','Detalj štofa i dušeka','Kutija i mehanizam za podizanje'][j]:i===5?['Merkur u modernoj spavaćoj sobi','Otvorene kutije za posteljinu','Okvir bez dušeka','Detalj uzglavlja'][j]:['Ležaj','Podignuta podnica','Kutija za posteljinu'][j]
function menu(b){$('#menu').setAttribute('aria-expanded',b);$('#links').classList.toggle('open',b)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu'))menu(false)
 const bed=e.target.closest('[data-bed]')
 if(bed)openBed(+bed.dataset.bed,!!bed.closest('#grid'))
 if(e.target.closest('[data-compare]'))compare()
})
document.onkeydown=e=>{if(e.key==='Escape')menu(false)}
function swipe(el,change){
 let start=null
 el.draggable=false
 el.onpointerdown=e=>{
  if(!e.isPrimary){start=null;return}
  if(e.button!==0)return
  start={id:e.pointerId,x:e.clientX,y:e.clientY}
  el.setPointerCapture(e.pointerId)
 }
 el.onpointercancel=el.onlostpointercapture=e=>{
  if(start?.id===e.pointerId)start=null
 }
 el.onpointerup=e=>{
  if(start?.id!==e.pointerId)return
  const dx=start.x-e.clientX,dy=start.y-e.clientY
  start=null
  if(Math.abs(dx)<Math.max(24,Math.min(42,el.clientWidth*.08)) || Math.abs(dx)<Math.abs(dy)*1.25)return
  const step=Math.sign(dx)
  change(step)
  if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   el.animate([{transform:'translateX('+step*6+'%)',opacity:.65},{transform:'translateX(0)',opacity:1}],{duration:180,easing:'ease-out'})
  }
 }
}
all('[data-filter]').forEach(a=>a.onclick=()=>all('#filters button')[a.dataset.filter].click())
let filter=0
function cards(){
 let ids=order.filter(i=>[true,i!==0,data[i].custom,shots[i].length>1][filter])
 const sort=+$('#sort').value
 if(sort)ids.sort((a,b)=>!data[a].size||!data[b].size?Number(!!data[b].size)-Number(!!data[a].size):sort*(data[a].opts[0][1]-data[b].opts[0][1]))
 $('#grid').innerHTML=ids.map(i=>{
  const src=img(filter===3?shots[i][1]:newFrames.includes(i)?shots[i][0]:'ambijent-'+files[i])
  const alt=names[i]+(filter===3?' - otvorena kutija':' u ambijentu')
  return '<button class="card" data-bed="'+i+'"><span class="photo"><span class="scene" style="--room:url('+src+')">'+
   '<img class="productShot" loading="lazy" src="'+src+'" alt="'+alt+'"></span>'+icon('up')+'</span>'+
   '<span class="cardInfo"><span class="row"><span class="title">'+names[i]+'</span><b>'+base(i)+'</b></span><span class="row muted"><span>'+(data[i].size?dims(i)[0]:'Mere na upit')+'</span><span>'+(i===0?'Sa dušekom':!data[i].size?'':'Bez dušeka')+'</span></span></span></button>'
 }).join('')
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
'M239.5 850 L240 780 Q240 774 245 774 L438 767 Q447 766 447 775 L446 944 Q446 949 442 951 L444 951 L444 862 Q426 858 239.5 850 Z M27.5 918 Q28 914 33 914 L278 950 Q285 952 293 949 L444 899 L444 905 L444 949 L289 1036.5 Q286 1037.5 282 1036.5 L32 978 Q27.5 977 27.5 971 Z M64 924 L83 927 V936 L64 933 Z M189 943 L216 947 V959 L189 954 Z',
'M52 750 Q52 743 60 745 L248 762 Q262 767 252 801 Q259 822 250 839 L248 867 L429 926 Q434 927 433 935 L428 982 L162 1042 L155 1041 L54 918 Z M77 879 L157 874 L287 941 L171 958 Z M180 873 L244 868 L409 923 L316 937 Z M233 965 L262 961 V970 L233 975 Z M371 942 L394 939 V947 L371 951 Z',
'M110 1208 L110 1114 Q110 1109 115 1109 L365 1109 Q370 1109 370 1114 L370 1209 Q365 1204 352 1203 L127 1203 Q117 1204 110 1209 Z M51 1334 Q51 1328 58 1328 L422 1328 Q429.5 1328 429.5 1336 V1386 Q429 1389 424 1389 L56 1389 Q51 1389 51 1385 Z M135 1333 H166 V1341 H135 Z M313 1333 H344 V1341 H313 Z',
'M248 1148 Q251 1141 256 1141 L260 1141 L280 1138 L300 1135 L320 1132 L350 1129 L380 1124 L400 1122 L415 1119 L423 1119 L426 1120 L429 1122 L431 1128 L431 1140 L429 1170 L427 1205 L426 1230 L425 1250 L424 1268 L422 1282 L416 1287.2 L408 1291.6 L392 1299.2 L360 1316.4 L336 1329.2 L312 1342.8 L288 1356.4 L280 1359.6 L272 1365.6 L260 1371.6 L252 1376.8 L248 1379.2 L240 1382.8 L232 1387 L230 1389 L228.4 1390.4 L225.6 1391.6 L222.4 1392 L220 1391.6 L218.4 1390 L214.4 1388.4 L209.6 1385.6 L206 1383.2 L200 1381 L192 1377.2 L184 1372 L176 1368.8 L168 1365.2 L160 1360.6 L152 1357.6 L144 1352.8 L120 1342.2 L112 1338.4 L96 1329.2 L88 1325.2 L72 1318 L64 1314.8 L56 1309.6 L52.8 1308 L50 1305 L49 1280 L49 1258 L54 1257 L54 1227 L207 1247 Q219 1249 228 1247 L419 1210 L350 1207 L248 1207 L248 1180 Z M73 1268 L86.5 1271.5 L86.5 1278.8 L73 1275 Z M158.6 1292 L179.5 1297.6 L179.5 1306.7 L158.6 1300 Z M297 1255 Q297 1251.5 299.5 1251.5 Q302 1251.5 302 1255 Q302 1259 299.5 1259 Q297 1259 297 1255 Z M387 1234 Q387 1231 389.5 1231 Q392 1231 392 1234 Q392 1237 389.5 1237 Q387 1237 387 1234 Z'
]
const fabricCuts=[[.25,.22],[.35,.3],[.08,.22],[.36,.25],[.21,.31],[.07,.08],[.32,.31],[.31,.33],[.35,.33],[.33,.3],[.28,.32],[.24,.22],[.29,.56],[.25,.15]]
// Bočne presvlake dušeka. Otvori za ventilaciju i bela gornja površina ostaju originalni.
const mattressSides=[
 'M45 158 Q48 160 54 161 L197 188 Q210 190 219 188 L422 152 L423 183 L207 231 L45 189 Z M276 194 h6 v7 h-6 Z M385 172 h5 v7 h-5 Z',
 'M34 161 L238 180 Q254 181 265 179 L440 150 V184 L264 229 Q254 231 245 229 L34 200 Z',
 'M38 548 L39 517 Q39 513 42 513 L179 533 Q222 537 245 535 L431 511 L432 542 L240 583 Q229 585 220 584 Z',
 'M43 549 V518 L190 547 Q203 550 216 547 L425 507 V537 L210 589 Q200 592 190 589 Z',
 'M29.5 917 V869.5 L272 889.5 Q282 891 293 888.5 L444 861 V901 L294 951 Q285 954 276 952 Z',
 '',
 'M110 1207 L116 1207 Q83 1239 59 1272 L52 1272 Q77 1240 110 1207 Z M365 1207 L370 1207 Q405 1243 428 1272 L420 1272 Q398 1240 365 1207 Z M53 1327 V1275 Q53 1268 59 1269 L422 1268 Q427 1268 427 1275 V1330 Z',
 '',
]
const roomCovers=[
  "M194 136 Q188 124 194 106 Q186 75 203 71 L363 65 Q378 64 378 78 L378 220 L368 222 L368 224 L170 291 L33 240 Q12 228 22 192 Q25 182 34 181 L35 157 L160 183 Q175 186 192 182 L356 153 L355 151 Z M232 187h6v7h-6Z M323 170h5v6h-5Z",
  "M189 126 V51 Q189 47 196 47 L364 41 Q371 41 371 47 L372 219 L211 283 L26 241 L26 184 L28 183 L28 147 L202 163 Q210 164 220 162 L367 138 L366 135 Q290 128 189 126 Z M54 190 L70 192 V198 L54 196 Z M146 204 L166 207 V213 L146 210 Z",
  "M204 148 V87 Q204 83 208 83 L361 76 Q368 76 368 82 L368 229 L191 293 L30 242 L30 199 L32 198 L31 164 L177 182 Q193 183 207 181 L361 162 L360 159 Z M53 202 L66 205 V212 L53 209 Z M129 220 L147 224 V231 L129 227 Z",
  "M194 151 V86 Q194 83 198 83 L362 77 Q370 77 370 86 V237 L168 307 L22 254 V211 L25 208 L24 177 L159 202 Q172 204 183 201 L359 167 L357 165 Z M40 215 L53 218 V226 L40 222 Z M111 234 L128 238 V247 L111 242 Z",
  "M191.5 155 V92 Q191.5 88 197 88 L366 82.8 Q371 83 371 89 L371 238.5 L236 303 L24 265.5 L24 217 L26 214 L25 175.5 L219 190 Q234 191.5 248 188.5 L367 162.5 L363 162 Z M54 220 L70 223 V230 L54 228 Z M157 234 L179 237 V246 L157 243 Z",
  "M38 41 Q38 35 44 35 L213 50 Q228 52 220 88 Q225 103 218 122 V148 L371 200 L371 248 L133 299 L38 189 Z M60 158 L132 153 L245 212 L143 226 Z M154 152 L212 149 L350 196 L272 208 Z M196 233 L220 230 V237 L196 241 Z M318 214 L336 211 V217 L318 220 Z",
  "M85.5 140 V49 Q85.5 44 91 44 H309 Q314.5 44 314.5 49 V141 Q311 134 300 134 H102 Q90 134 85.5 141 Z M86 138 L89 138 Q60 169 43 191 L40.5 191 Q60 166 86 138 Z M309.5 138 L312 138 Q339 166 360 191 L357 191 Q337 166 309.5 138 Z M40.5 190 L360 190 V240 L362.5 243 L362 293 L39 293 L38.5 243 L40.5 240 Z M111 245 H138 V251.5 H111 Z M263 245 H290 V251.5 H263 Z",
  "M200 141 V82 Q200 77 208 76 L359 57 Q368 56 368 65 L362 211.33 L346.67 219.33 L326.67 229 L306.67 239.67 L280 253.67 L260 264.33 L240 275.17 L226.67 283 L220 286.33 L213.33 290.67 L206.67 294.33 L200 297.67 L193.33 301 L191.33 302.67 L188.33 304.33 L186 304.67 L182.33 303.67 L175 300.33 L171.67 298.17 L160 293.17 L140 283.67 L126.67 277 L113.33 270.33 L100 263.83 L86.67 258 L66.67 248 L53.33 241.67 L46.67 238.67 L42 236 L32 221 L30 187 L36 186 L35 160 L174 179 Q184 181 196 178 L357 146 L354 146 Z M53.3 196.3 L65 199.5 V205.7 L53.3 202.2 Z M128 217.8 L145.7 222.8 V230 L128 224.7 Z M250 183h5v7h-5Z M331 164h4v5h-4Z"
]
const roomPhoto=i=>newFrames.includes(i)?img(shots[i][0]):img("ambijent-"+files[i])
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
   const js=document.createElement('script');js.src='lokalno.js?v=6';js.onload=resolve;js.onerror=reject;document.head.append(js)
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
// Upholstery and mattress side in Bubble_1, in original image coordinates.
const bubbleFabric='M157 628 L159 555 Q550 630 604 618 L611 649 754 697 821 681 807 590 1158 530 1158 613 1157 531 1073 524 1136 424 944 418 876 494 896 424 731 415 665 503 682 501 Q651 458 674 394 Q641 362 678 307 Q690 293 717 293 L1209 270 Q1239 267 1236 309 L1232 748 1214 757 1199 753 Q855 884 595 964 Q559 962 536 952 Q360 892 143 790 Q90 773 97 700 Q104 624 157 628 Z'
// Contour skips pillows, throw and white mattress top.
const merkurFabric=[
'M211 635 L187 166 Q186 137 210 138 L746 149 Q789 147 786 220 Q785 257 774 269 Q794 292 788 356 Q786 382 778 393 L719 396 Q702 368 696 295 Q618 312 535 300 L560 408 530 409 Q507 368 507 304 Q402 323 322 308 Q344 374 344 421 Q225 429 225 438 L231 523 230 534 231 648 Z',
'M224 436 Q570 604 627 620 Q651 626 680 620 L810 599 1331 500 1328 605 Q1326 607 1310 610 L669 772 Q632 783 590 758 L229 535 Z M275 506 L282 508 285 520 280 525 275 521 Z M469 604 Q479 605 477 624 Q470 637 465 622 Q462 607 469 604 Z',
'M226 530 L584 752 Q632 779 672 769 L1326 602 1329 624 1325 747 Q1324 752 1310 756 L657 977 Q645 981 633 971 L390 771 L229 643 Z M822 743 L892 725 891 750 822 769 Z M1177 651 L1227 638 1227 659 1177 674 Z'
]
const evMid={6:24,1:152,2:95,8:124}
const evMask={
6:["M695 432V243Q695 235 704 235L1192 205Q1217 202 1217 215L1216 708 1200 713 1198 463Q1152 445 695 432Z","M151 471 Q370 498 677 510 L715 510 1192 461 Q1201 467 1201 502 L758 568 Q702 579 655 573 L147 517 Q145 479 151 471Z","M147 563 Q382 601 647 635 Q700 642 753 632 L1200 544 1201 588 708 712 665 712 149 614 Z","M131 622 Q131 615 150 615 L665 704 Q686 708 713 702 L1199 583 1214 592 1215 708 704 918 132 767Z M217 639L260 646 260 668 217 660Z M490 688L548 698 547 723 490 712Z"],
1:['M719 481L720 289Q721 280 729 279L1237 233Q1262 231 1261 246L1266 728 1251 729 1244 510Q1170 499 719 481Z',
'M112 528Q300 560 697 583L1247 514 1247 604 704 741 679 740 113 632Z M904 606L915 605 917 626 904 630Z M1160 561L1169 560 1168 579 1160 578Z',
'M105 641L115 631 690 739 708 739 1249 601 1256 607 1260 730 694 989 400 895 105 795Z M189 661L230 669 230 692 189 683Z M464 717L526 729 525 759 464 746Z'],
2:['M660 530L660 368Q660 353 672 353L1148 338 1171 344 1174 762 1159 765 1147 561Q855 534 660 530Z',
'M105 564Q390 603 550 608L639 611 1149 566 1154 647 644 753 611 753 106 669Z',
'M103 668L109 665 610 751 647 750 1155 644 1163 765 632 954 103 807Z M185 687L222 693 222 711 185 705Z M440 734L492 743 492 764 440 755Z'],
8:['M665 487L665 306Q666 297 678 297L1182 278Q1209 278 1209 294L1208 726 1196 729 1186 516Q1109 500 665 487Z',
'M119 533Q600 581 708 577L1189 520 1193 607 712 710 689 709 119 634Z M874 605L887 604 887 626 874 626Z M1101 568L1110 567 1110 585 1101 585Z',
'M109 641L120 631 701 708 714 708 1192 604 1198 730 703 902 109 781Z M205 657L246 663 246 681 205 675Z M492 697L547 704 547 725 492 717Z']
}

Object.assign(evMid,{3:138,9:183,10:175,11:123})
Object.assign(evMask,{
3:['M690 434V250Q690 240 698 240L1221 219Q1249 218 1249 232L1249 688 1232 696 1232 572 1218 563 1215 467Q1200 457 690 434Z',
'M129 479Q630 548 694 539L1217 464Q1223 509 1219 567L690 704 649 701 132 594Q124 529 130 490Z M579 546L608 549 602 576 572 573Z',
'M120 596L131 591 673 702 690 701 1221 564 1233 572 1233 697 694 932 120 747Z M205 619L244 627 244 647 205 638Z M477 677L535 689 535 712 477 699Z'],
9:['M760 409V191Q761 144 807 168Q827 145 854 170Q877 139 902 166Q924 138 950 161Q975 134 1000 161Q1025 130 1054 155Q1080 125 1108 152Q1135 120 1164 149Q1196 116 1223 146Q1251 115 1282 145Q1320 103 1352 153L1362 161 1361 669 1351 674 1351 544 1332 535 1335 446Q1312 430 760 409Z',
'M96 463Q640 524 711 528L1336 446Q1340 496 1335 539L725 675 695 674 98 574Z M985 532H999V557H985Z M1254 490H1263V510H1254Z',
'M88 579L98 571 712 673 730 672 1336 536 1351 546 1351 677 720 910 89 738Z M183 596L228 603 228 628 183 620Z M493 650L557 661 557 689 493 678Z'],
10:['M701 386V190Q701 180 713 179L1260 158Q1284 157 1284 171L1284 631 1273 641 1272 515 1266 508 1267 420Q1266 415 1234 412L708 386Z',
'M102 489Q748 577 784 571Q807 571 836 562L1267 424 1266 499Q1265 502 1258 505L799 711Q786 719 747 714L105 598Q99 598 101 554Z M973 569C964 569 962 597 972 597C982 597 984 569 973 569Z M1198 481C1192 481 1191 503 1197 503C1203 503 1205 481 1198 481Z',
'M105 606L747 725Q780 732 805 721L1266 508Q1274 509 1273 532L1274 640 790 978 95 780 94 622Q94 610 105 606Z M208 638L270 649 270 675 208 664Z M509 697L587 711 588 741 508 726Z'],
11:['M658 429V290Q658 280 668 280L1188 267 1197 274 1196 569 1183 560 1186 452Q1174 440 658 429Z',
'M139 486Q655 545 887 548Q1035 512 1186 448L1183 542 897 706 857 705 138 609Q128 518 139 492Z M1000 569H1011V592H1000Z M1143 505H1150V520H1143Z',
'M130 617L143 606 881 705 900 703 1183 539 1197 564 1198 659 903 942 882 943 112 769Q102 716 108 651L119 640 130 640Z M245 638L295 645 295 665 245 658Z M603 692L674 702 674 724 603 714Z']
})

// Dopuni samo spoljnu ivicu gde se boja presvlake nastavlja izvan maske.
// Pretraga od spolja ostavlja unutrašnje otvore za ručke i ventile netaknute.
function refineEdges(mask,p,w,h){
 function edge(start,step,count){
  let n=start,k=0
  while(k<count && mask[n+3]>127){n+=step;k++}
  if(k<5 || k+2>=count || mask[n+2*step+3]>32)return
  const ref=n+2*step
  const outside=n-5*step
  const distance=(a,b)=>Math.max(Math.abs(p[a]-p[b]),Math.abs(p[a+1]-p[b+1]),Math.abs(p[a+2]-p[b+2]))
  if(distance(ref,outside)<42)return
  for(let d=0;d<=3;d++,n-=step){
   const diff=distance(n,ref)
   if(diff>=36 || diff>=distance(n,outside))break
   const coverage=Math.min(1,(36-diff)/14)*(d===3 ? .5 : 1)
   mask[n+3]=Math.min(mask[n+3],255*(1-coverage))
  }
 }
 for(let x=0;x<w;x++){
  edge(x*4,w*4,h)
  edge(((h-1)*w+x)*4,-w*4,h)
 }
 // Zatvori tanke procepe na spojevima, bez popunjavanja ručki i ventila.
 for(let y=0;y<h;y++){
  let last=-6
  for(let x=0,n=y*w*4+3;x<w;x++,n+=4){
   if(mask[n]>16)continue
   if(x-last<=5)for(let d=1;d<x-last;d++)mask[n-d*4]=0
   last=x
  }
  edge(y*w*4,4,w)
  edge(((y+1)*w-1)*4,-4,w)
 }
}

async function renderFabric(i,j,ambient=false){
 const id=(ambient?'room-':'studio-')+i+'-'+j
 if(results.has(id))return results.get(id)
 await ensureLocal()
 const [source,{px,avg}]=await Promise.all([bitmap(sourceURL(ambient?roomPhoto(i):img(shots[i][0]))),textureFor(j)])
 const c=document.createElement('canvas');c.width=1200;const fullFrame=newFrames.includes(i);c.height=ambient&&!fullFrame?1200:900
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(source,0,0,1200,c.height)
 const out=ctx.getImageData(0,0,1200,c.height),p=out.data
 for(const path of (evMask[i]?evMask[i]:i===0?[bubbleFabric]:i===5?merkurFabric:ambient?[roomCovers[i]]:[covers[i],mattressSides[i]])){
  if(!path)continue
  ctx.save();if(fullFrame)ctx.scale(1200/1448,900/1086);else if(ambient)ctx.scale(3,3);else ctx.scale(2.5,2.5);if(!ambient&&!fullFrame)ctx.translate(0,-360*Math.floor(i/2))
  ctx.clip(new Path2D(path),'evenodd');ctx.clearRect(0,0,fullFrame?1448:480,1440);ctx.restore()
 }
 const mask=ctx.getImageData(0,0,1200,c.height).data
 refineEdges(mask,p,c.width,c.height)
 const mid=evMid[i]|| (i===0?157:i===5?170:ambient?[178,28,104,111,113,193,19,130][i]:[185,24,114,115,126,198,19,128][i])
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
   if(mid<40 && l>110)continue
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
 const d=data[i],name=names[i]
 const images=shots[i].length===1?[shots[i][0],'ambijent-'+files[i]]:shots[i]
 const photoLabel=k=>images[k].startsWith('ambijent-')?name+' u ambijentu':caption(i,k)
 let j=choices[i],photo=0
 $('#inside').innerHTML='<div class="product"><div class="gallery"><div class="photoStage"><img id="mainPhoto" alt=""><span id="photoCount" aria-live="polite" aria-atomic="true"></span></div><div id="thumbs">'+(images.length>1?images.map((f,k)=>'<button><img src="'+img(f)+'" alt="'+photoLabel(k)+'"></button>').join(''):'')+'</div></div><div class="spec"><div class="over">'+('Francuski ležaj')+'</div><h2 id="modalTitle">'+name+'</h2><p>'+descriptions[i]+'</p><dl>'+(d.size?dims(i).map((v,k)=>'<div><dt>'+labels[k]+'</dt><dd>'+v+'</dd></div>').join(''):'')+(d.thick?'<div><dt>Visina dušeka</dt><dd>'+d.thick+' cm</dd></div>':'')+'</dl><fieldset><legend>Varijanta i cena</legend>'+d.opts.map((o,k)=>'<label><input type="radio" name="ver" value="'+k+'">'+o[0]+'<b>'+cost(o)+'</b></label>').join('')+'</fieldset><p id="composition" aria-live="polite"></p><button class="btn" id="choose">Izaberite za upit '+icon('arr')+'</button><p>'+(d.text||'')+(d.custom?' Za izradu po meri zatražite posebnu cenu.':'')+'</p></div></div>'
 let selected=fabric.selectedIndex-1
 $('.gallery').insertAdjacentHTML('beforeend','<div class="fabricBox"><div class="row"><strong id="fabricName" aria-live="polite"></strong><button id="original">Original</button></div><div id="swatches" class="swatches"></div><small class="previewNote">Prikaz je približan. Dostupnost i nijansu proverite na uzorku.</small></div>')
 createSwatches($('#swatches'),k=>{selected=k;display(0)})
 $('#original').onclick=()=>{selected=-1;display(0)}
 function display(n){
 photo=(n+images.length)%images.length
 const target=$('#mainPhoto')
 $('#photoCount').textContent=(photo+1)+' / '+images.length
 if(photo===0)showFabric(target,i,selected)
 else{target.dataset.view='original';target.removeAttribute('aria-busy');target.src=img(images[photo]);target.alt=name+' — '+photoLabel(photo)}
 $('#fabricName').textContent=selected<0?'Izaberite štof':fabrics[selected]
 markSwatches($('#swatches'),selected)
 $('.fabricBox .previewNote').textContent=photo?'Originalni kadar. Izaberite štof za prikaz na celom ležaju.':'Približan prikaz presvlake. Nijansu proverite na fizičkom uzorku.'
 all('#thumbs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===photo))
 }
 all('#thumbs button').forEach((b,k)=>b.onclick=()=>display(k));display(filter===3&&shots[i].length>1&&fromGrid?1:0);swipe($('#mainPhoto'),k=>display(photo+k))
 function choose(k){j=k;all('fieldset input')[j].checked=true;$('#composition').textContent=d.opts[j][2]}
 all('fieldset input').forEach((r,k)=>r.onchange=()=>choose(k));choose(j)
 $('#choose').onclick=()=>{choices[i]=j;model.selectedIndex=i;fabric.selectedIndex=selected+1;populate();update();modal.close();location.hash='upit';$('#upit').scrollIntoView();model.focus({preventScroll:true})}
 showModal()
}
let pair=[0,1]
function compare(){
 $('#inside').innerHTML='<div class="comparison"><h2 id="modalTitle">Uporedite ležajeve</h2><div id="pair"></div></div>'
 function render(){
 $('#pair').innerHTML=pair.map((i,k)=>'<div><select aria-label="Ležaj '+(k+1)+'">'+names.map((n,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+' '+(j===pair[1-k]?'disabled':'')+'>'+n+'</option>').join('')+'</select><img src="'+roomPhoto(i)+'" alt="'+names[i]+'">'+[...labels,'Bez dušeka','Sa dušekom','Po meri'].map((l,n)=>'<div><small>'+l+'</small><strong>'+[...dims(i),i===0?'Nije navedeno':!data[i].size?'Na upit':cost(data[i].opts[0]),(data[i].opts.length>2?'Od ':'')+cost(data[i].opts[data[i].opts.length===1?0:1]),data[i].custom?'Da':'Proveriti'][n]+'</strong></div>').join('')+'<button class="line" data-bed="'+i+'">Detalji '+icon('up')+'</button></div>').join('')
 all('#pair select').forEach((s,k)=>s.onchange=()=>{pair[k]=+s.value;render();all('#pair select')[k].focus({preventScroll:true})})
 }
 render();showModal()
}
const parts=[['bubble-otvoren','Razmak između Latoflex letvica omogućava strujanje vazduha ispod dušeka. Podignite podnicu da biste došli do posteljine.'],['bubble-kutija','Kutija duboka 27 cm ima odvojene pregrade za jorgane, jastuke i posteljinu.'],['bubble-uzglavlje','Uzglavlje visine 145 cm ima isti zaobljeni profil kao okvir. Ceo ležaj zauzima 185 × 225 cm.']]
all('#parts button').forEach((b,i)=>b.onclick=()=>{all('#parts button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#detailPhoto').src=img(parts[i][0]);$('#detailPhoto').alt='Bubble — '+b.textContent;$('#partText').textContent=parts[i][1]})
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


const backToTop = document.getElementById('backToTop')
function updateBackToTop(){
 backToTop.classList.toggle('visible',window.scrollY > 400)
}
window.addEventListener('scroll',updateBackToTop,{passive:true})
window.addEventListener('pageshow',updateBackToTop)
updateBackToTop()

if(location.hash==="#lux") openBed(6)

if(location.hash==="#lion") openBed(10)
