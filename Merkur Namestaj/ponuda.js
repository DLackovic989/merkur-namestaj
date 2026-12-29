const beds=['Bubble','Elegance','Verona Plus','Fano','Milano','Merkur','Lux','Elit','Verona','Bolonja','Lion','Monako'].map((n,i)=>[i?'Euro Box '+n:n]), fabrics=['Amsterdam 110','Alice Yellow','Amsterdam 112','Aragon 20','Aragon 99','Bari 102','Bukle Napoli 3','Coral 101','Monte 11','Napoli 3','Napoli 5','Napoli 9','Whisper 19','Whisper 2']
const frame='Dupli ram za dušek, dva para makaza i četiri amortizera olakšavaju podizanje podnice. Neklizajuće platno drži dušek na mestu.'
const foam='S-25 pena debljine 3 cm sa obe strane'
const options=(base,a,b,c,felt)=>[['Bez dušeka',base,''],['Elegant',a,'Žičano jezgro, '+foam+' i filc od 1.000 g.'],['Eko',b,'Džepičasto jezgro, '+foam+' i filc od 1.000 g.'],['SPA',c,'Džepičasto jezgro, '+foam+', 3 cm memorijske pene sa jedne strane i filc od '+felt+' g.']]
const shared=' Dvostrani dušek ima mekšu i tvrđu stranu, ortopedsku strukturu, prozračne antialergijske materijale, PU penu i navlaku od 100% pamuka. Materijali su poreklom iz EU.'
const standard=[['Bez dušeka',360,''],['Merkur',600,'Džepičaste opruge nezavisno reaguju na pritisak tela. Memorijska pena prati oblik tela i ublažava prenos pokreta.'+shared+' Garancija na dušek je 24 meseca.']]
const data=[
 {size:'185 × 225',height:65,head:145,box:27,text:'Latoflex letvice omogućavaju strujanje vazduha ispod dušeka i raspoređuju opterećenje. U kutiju duboku 27 cm možete odložiti jorgane i jastuke. Lična isporuka na vašu adresu.',opts:[['Premium',750,'Dušek kombinuje džepičasto jezgro, memorijsku i HR penu. Opruge reaguju pojedinačno na pritisak.']]},
 {size:'162 × 210',head:130,thick:25,custom:true,text:frame,opts:options(360,470,520,560,'100')},
 {text:'Za spoljne mere, dušek i cenu zatražite ponudu.',opts:[['Ponuda po upitu',null,'']]},
 {size:'162 × 212',head:130,thick:25,custom:true,opts:standard},
 {size:'162 × 212',head:130,thick:25,opts:standard},
 {size:'162 × 215',head:138,text:frame,opts:options(480,590,620,650,'1.000')},
 {size:'162 × 210',head:140,custom:true,text:frame,opts:[['Bez dušeka',360,''],['Hibrid Lux',760,'Visina dušeka Hibrid Lux je 33 cm. Džepičasto jezgro raspoređuje opterećenje, a termoaktivna memorijska pena postepeno omekšava na toploti tela.'+shared+' Garancija na dušek je 38 meseci.']]},
 {size:'166 × 212',height:70,head:130,thick:25,box:25,custom:true,text:'Model uzglavlja Helena. Uzglavlje i kutija presvučeni su dubokim dijamantskim šavovima. Izrađujemo u svim dimenzijama. Lična dostava na vašu adresu.',opts:[['Bez dušeka',320,''],['Elegant',440,'Žičano jezgro, S-25 sunđer i filc od 1.000 g.'],['SPA',540,'Džepičasto jezgro, S-25 sunđer, filc od 1.000 g. i memorijska pena.']]}
]

data.push({text:'Za tačne mere, izbor dušeka i cenu zatražite ponudu.',opts:[['Ponuda po upitu',null,'']]})

for(const model of ['Bolonja','Lion','Monako']){
 data.push({text:'Zatražite ponudu za željene dimenzije, sa dušekom ili bez njega.',opts:[['Ponuda po upitu',null,'']]})
}
