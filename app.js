
const puzzles=[
['العدد المفقود','2, 6, 12, 20, ?',[28,30,32,36],30,'راقب الفرق بين كل عددين متتاليين.','الفروق هي 4 و6 و8 ثم 10، إذن 20 + 10 = 30.'],
['قيمة المجهول','3x + 7 = 31',[6,7,8,9],8,'اطرح 7 من الطرفين.','بعد طرح 7 يبقى 24، وبقسمته على 3 نحصل على 8.'],
['مربعات الرقعة','8 × 8',[49,64,56,72],64,'في كل صف ثمانية مربعات صغيرة.','ثمانية صفوف في كل منها ثمانية مربعات صغيرة.'],
['تحدّي القوى','2³ + 3²',[17,25,13,16],17,'احسب كل قوة على حدة.','مكعب 2 يساوي 8 ومربع 3 يساوي 9.'],
['أكمل المتتالية','1, 1, 2, 3, 5, 8, ?',[10,11,13,15],13,'اجمع العددين السابقين.','مجموع 5 و8 يساوي 13.']]
const routes=[]
let blocked=new Set()
function distances(goal){
  const d=[],q=[goal]
  d[goal]=0
  for(const a of q) for(const b of moves(a)){
    if(d[b]===undefined){d[b]=d[a]+1;q.push(b)}
  }
  return d
}
for(let i=0;i<24;i++){
  const start=[57,62,48,55,56,63,49,54][i%8]
  const tier=Math.floor(i/8)
  blocked=new Set()
  for(let k=0;k<tier*6;k++) blocked.add(8+(i*7+k*13)%40)
  const d=distances(start)
  const choices=d.map((n,b)=>b).filter(b=>d[b]===2+tier+(i%2))
  routes.push([start,choices[(i*3)%choices.length],blocked])
}
const more=[
['مساحة مربع','6 × 6',36,'اضرب طول الضلع في نفسه.'],
['نصف العدد','86 ÷ 2',43,'قسّم 80 و6 على اثنين.'],
['أكمل النمط','3, 6, 12, 24, ?',48,'ضاعف العدد في كل مرة.'],
['ترتيب العمليات','7 + 4 × 6',31,'ابدأ بالضرب.'],
['الجذر التربيعي','√169',13,'أي عدد إذا ضربته في نفسه يعطي 169؟'],
['أوجد المجهول','5x − 9 = 51',12,'أضف 9 ثم اقسم على 5.'],
['متتالية المربعات','4, 9, 16, 25, ?',36,'ربّع العدد التالي بعد 5.'],
['النسبة المئوية','15% × 240',36,'اجمع 10% ونصفها.'],
['مجموع الزوايا','180° − 65° − 48°',67,'اطرح مجموع الزاويتين من 180.'],
['قوة العدد','2ˣ = 128',7,'عدّ مرات ضرب 2 في نفسها.'],
['فرق مربعين','21² − 19²',80,'اضرب مجموع العددين في الفرق بينهما.'],
['مجموع متتالية','1 + 2 + … + 20',210,'كوّن عشرة أزواج مجموع كل منها 21.'],
['المضروب','6! ÷ 4!',30,'اختصر العوامل من 1 إلى 4.'],
['حل المعادلة','3(x + 4) = 2x + 29',17,'فك الأقواس واطرح 2x من الطرفين.'],
['تحدّي الجذور','√(15² + 20²)',25,'اجمع المربعين ثم استخرج الجذر.'],
['متتالية متناوبة','2, 6, 5, 15, 14, ?',42,'اضرب في 3 ثم اطرح 1 بالتناوب.'],
['احسب الباقي','137 mod 11',5,'اطرح أكبر مضاعف للعدد 11 لا يتجاوز 137.'],
['اختيار زوج','C(9, 2)',36,'اضرب 9 في 8 ثم اقسم على 2 لأن الترتيب غير مهم.'],
['الجذر الموجب','x² − 5x = 84',12,'ابحث عن عددين حاصل ضربهما 84 والفرق بينهما 5.']]
more.forEach(([t,f,n,h],i)=>{
  const opts=[n-2,n+3,n+1]
  opts.splice((i*3+2)%4,0,n)
  puzzles.push([t,f,opts,n,h,h+' الإجابة '+n+'.'])
})
function updateMap(){
  points.textContent=xp()-player.spent
  for(let m=0;m<2;m++){
    const n=[...won].filter(k=>k.startsWith(m+'-')).length
    document.getElementById('count'+m).textContent=n+' من 24 لغزًا'
    document.getElementById('bar'+m).value=n
  }
  const box=document.getElementById('picker')
  box.replaceChildren()
  for(let i=0;i<24;i++){
    if(i%8===0){
      const group=document.createElement('div')
      group.textContent=['سهل','متوسط','صعب'][i/8]
      box.append(group)
    }
    const b=document.createElement('button')
    b.textContent=i+1
    b.className=(won.has(mode+'-'+i)?'solved ':'')+(i===indexes[mode]?'current':'')
    b.onclick=()=>{indexes[mode]=i;render()}
    box.lastChild.append(b)
  }
}
function resumeGame(){
  for(let k=0;k<48;k++){
    const m=k%2,i=Math.floor(k/2)
    if(!won.has(m+'-'+i)){indexes[m]=i;selectGame(m);return}
  }
  shuffleGame()
}
function shuffleGame(){
  const m=Math.floor(Math.random()*2)
  indexes[m]=(indexes[m]+1+Math.floor(Math.random()*23))%24
  selectGame(m)
}
let mode=0,indexes=[0,0],pos,target,steps,dist,done,won=new Set();try{won=new Set(JSON.parse(localStorage.getItem("naqla48")))}catch{}
function moves(a){return Array.from({length:64},(_,i)=>i).filter(i=>!blocked.has(i)&&Math.abs(i%8-a%8)*Math.abs((i>>3)-(a>>3))===2)}
function selectGame(m){mode=m;render()}
function render(){
updateMap();done=false;message.textContent='';let i=indexes[mode]
chessTab.className=mode?'':'on';mathTab.className=mode?'on':''
board.hidden=!!mode;math.hidden=!mode
level.textContent='اللغز '+(i+1)+' من 24  ·  '+(won.has(mode+'-'+i)?'تم الحل ✓':'10 نقاط')
if(mode){
let [t,f,opts,correct,h,why]=puzzles[i]
titleText.textContent=t;formula.textContent=f;desc.textContent=i===2?'كم مربعًا صغيرًا في رقعة الشطرنج؟':'اختر الإجابة الصحيحة من الخيارات الأربعة.'
answers.replaceChildren()
for(let n of opts){let b=document.createElement('button');b.textContent=n;b.onclick=()=>{if(done)return;if(n===correct){b.className='gold';win(why)}else{b.disabled=true;b.style.opacity=.45;message.textContent='جرّب إجابة أخرى.'}};answers.append(b)}
}else{
[pos,target,blocked]=routes[i];dist=[];dist[target]=0;let queue=[target]
for(let a of queue)for(let b of moves(a))if(dist[b]===undefined){dist[b]=dist[a]+1;queue.push(b)}
steps=dist[pos];titleText.textContent='أقصر طريق للحصان';draw()
}}
function draw(mark){
desc.textContent='أوصل الحصان إلى النجمة بأقل عدد من النقلات. اضغط على المربّع الذي تريد الانتقال إليه. ' + (blocked.size?'تجنّب المربعات المعلّمة بعلامة ×. ':'')+'النقلات المتبقية '+steps
board.replaceChildren()
for(let i=0;i<64;i++){let b=document.createElement('button');b.className=i===target?'target':(i+(i>>3))%2?'dark':''
if(i===mark)b.classList.add('move')
if(blocked.has(i)){b.disabled=true;b.className='wall';b.textContent='×';board.append(b);continue} b.textContent=i===pos?'♞':i===target?'★':''
b.setAttribute('aria-label','abcdefgh'[i%8]+(8-(i>>3))+' '+b.textContent)
b.onclick=()=>{if(done||!steps)return;if(!moves(pos).includes(i)){message.textContent='يتحرك الحصان مربعين في اتجاه ثم مربعًا واحدًا بشكل عمودي عليه.';return}
tone(320);pos=i;steps--;draw();message.textContent=''
if(pos===target)win('وصل الحصان بأقصر طريق.');else if(!steps)message.textContent='انتهت النقلات. اضغط على إعادة المحاولة.'}
board.append(b)}}
function hint(){if(done)return;if(mode)message.textContent=puzzles[indexes[1]][4];else if(dist[pos]>steps)message.textContent='لن تكفي النقلات المتبقية. أعد المحاولة.';else{draw(moves(pos).find(i=>dist[i]===dist[pos]-1));message.textContent='جرّب المربّع المحدّد بالبرتقالي.'}}
function win(why){done=true;puzzlePrize();updateMap();try{localStorage.setItem("naqla48",JSON.stringify([...won]))}catch{};message.textContent='أحسنت! '+why;level.textContent=won.size===48?'أكملت جميع الألغاز!':'تم الحل ✓'}
function advance(){indexes[mode]=(indexes[mode]+1)%24;render()}
render()


const byId = id => document.getElementById(id)
const fields = ['palette','typeface','size','night'].map(byId)
function applyDesign() {
  const [palette,font,size,night] = fields
  const root = document.body
  root.dataset.palette = palette.value
  root.style.setProperty('--font',font.value)
  root.style.setProperty('--size',size.value+'px')
  root.classList.toggle('night',night.checked)
  try {
    localStorage.setItem('naqla-design',JSON.stringify([palette.value,font.value,size.value,night.checked]))
  } catch {}
}
function restoreDesign(values) {
  fields.forEach((field,i) => {
    if(field.type==='checkbox') field.checked=values[i]
    else field.value=values[i]
  })
  applyDesign()
}
byId('design').onclick=()=>byId('settings').showModal()
byId('defaults').onclick=()=>restoreDesign(['orange','Tahoma',18,false])
fields.forEach(field=>field.addEventListener('input',applyDesign))
try {
  const prefs=JSON.parse(localStorage.getItem('naqla-design'))
  if(Array.isArray(prefs)) restoreDesign(prefs)
} catch {}


let clockId, flipId
const arenaBox=byId('arena'), statusLine=byId('arcStatus')
function arcadeStart(title,kind){
  clearInterval(clockId)
  clearTimeout(flipId)
  byId('arcTitle').textContent=title
  arenaBox.className=kind
  arenaBox.replaceChildren()
}
function memoryGame(){
  arcadeStart('ذاكرة الرقعة','cards')
  const pieces=Array.from('♞♟♜♛♚♝♞♟♜♛♚♝')
  for(let i=11;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[pieces[i],pieces[j]]=[pieces[j],pieces[i]]
  }
  let first=null,locked=false,pairs=0,tries=0
  statusLine.textContent='اقلب بطاقتين في كل محاولة لتجد القطع المتطابقة.'
  pieces.forEach((piece,i)=>{
    const b=document.createElement('button')
    b.textContent='✦'
    b.setAttribute('aria-label','بطاقة '+(i+1))
    b.onclick=()=>{
      if(locked||first===b||b.disabled)return
      b.textContent=piece
      b.setAttribute('aria-label',piece)
      b.className='face'
      if(!first){first=b;return}
      tries++
      if(first.textContent===piece){
        pairs++;if(pairs===6)reward(15,"🃏")
        first.disabled=b.disabled=true
        first=null
      }else{
        locked=true
        flipId=setTimeout(()=>{
          for(const card of [first,b]){
            card.className=''
            card.textContent='✦'
            card.setAttribute('aria-label','بطاقة مغلقة')
          }
          first=null
          locked=false
        },800)
      }
      statusLine.textContent=(pairs===6?'أحسنت! اكتملت الرقعة':'الأزواج '+pairs+' / 6')+'　•　المحاولات '+tries
    }
    arenaBox.append(b)
  })
}
function speedGame(){
  arcadeStart('سباق الأعداد','race')
  statusLine.textContent='اختر الإجابة الصحيحة. لديك ٣٠ ثانية من لحظة البدء.'
  const start=document.createElement('button')
  start.textContent='ابدأ السباق ←'
  arenaBox.append(start)
  start.onclick=()=>{
    let score=0,attempts=0,feedback=''
    const end=Date.now()+30000
    function tick(){
      const seconds=Math.max(0,Math.ceil((end-Date.now())/1000))
      statusLine.textContent=seconds+' ثانية　•　الإجابات الصحيحة '+score+'　'+feedback
      if(!seconds){
        clearInterval(clockId)
        if(score)reward(Math.min(30,score),"⚡")
        statusLine.textContent='انتهى الوقت! أجبت بشكل صحيح عن '+score+' من '+attempts
        arenaBox.replaceChildren(start)
        start.textContent='العب مجددًا'
      }
      return seconds
    }
    function question(){
      if(!tick())return
      const a=2+Math.floor(Math.random()*11),b=2+Math.floor(Math.random()*10)
      const multiply=Math.random()<.5,n=multiply?a*b:a+b
      const q=document.createElement('h3')
      q.dir='ltr'
      q.textContent=a+(multiply?' × ':' + ')+b+' = ?'
      arenaBox.replaceChildren(q)
      const choices=[n-2,n+1,n+4]
      choices.splice(Math.floor(Math.random()*4),0,n)
      choices.forEach(x=>{
        const btn=document.createElement('button')
        btn.textContent=x
        btn.onclick=()=>{
          if(Date.now()>=end){tick();return}
          attempts++
          if(x===n){score++;tone(660);feedback='✓'}else feedback='الصحيح كان '+n
          question()
        }
        arenaBox.append(btn)
      })
    }
    clockId=setInterval(tick,200)
    question()
  }
}
memoryGame()


initClub();beginChess();sudoku();logic();newNumber()
function chooseArt(classic){
  el('woodPhoto').hidden=!classic;el('clayPhoto').hidden=classic
  el('classicBtn').setAttribute('aria-pressed',String(classic))
  el('modernBtn').setAttribute('aria-pressed',String(!classic))
  try{localStorage.setItem('naqlaArtworkRed',classic?'classic':'modern')}catch{}
}
el('classicBtn').onclick=()=>chooseArt(true)
el('modernBtn').onclick=()=>chooseArt(false)
let classicArt=true
try{classicArt=localStorage.getItem('naqlaArtworkRed')!=='modern'}catch{}
chooseArt(classicArt)


const extras=[
 ['الوزيرات الثماني','ضع ثماني وزيرات دون أن تتشارك أي اثنتين صفًا أو عمودًا أو قطرًا. اضغط مجددًا لإزالة القطعة.',8,40,'♕'],
 ['أطفئ الأنوار','كل ضغطة تعكس حالة المصباح وجيرانه الأفقيين والعموديين. أطفئها كلها.',4,20,'💡'],
 ['رتّب الأرقام','حرّك البلاطات المجاورة للفراغ لترتيب الأرقام من اليسار إلى اليمين، والفراغ في النهاية.',3,20,'🔢'],
 ['إكس أو','أنت X والكمبيوتر O. اصنع صفًا من ثلاث علامات أفقيًا أو عموديًا أو قطريًا.',3,10,'⭕']
]
const linesXO=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
function neighbors(i,n){
  return [i-n,i+n,i-1,i+1].filter(j=>j>=0&&j<n*n&&Math.abs(i%n-j%n)+Math.abs(Math.floor(i/n)-Math.floor(j/n))===1)
}
function attacks(a,b){
  const x=Math.abs(a%8-b%8),y=Math.abs((a>>3)-(b>>3))
  return a!==b&&(!x||!y||x===y)
}
function flipLights(cells,i){
  for(const j of [i,...neighbors(i,4)])cells[j]=1-cells[j]
}
function extraGame(k){
  const [title,rule,n,prize,icon]=extras[k]
  const room=el('extraRoom'),grid=el('extraGrid'),msg=el('extraResult')
  room.hidden=false
  el('extraName').textContent=title
  el('extraRule').textContent=rule
  el('extraReset').onclick=()=>extraGame(k)
  el('extraNext').onclick=()=>extraGame((k+1)%4)
  el('extraPrize').textContent=icon+'  +'+prize+' XP'
  msg.textContent=''
  grid.className='board'+k
  grid.style.gridTemplateColumns='repeat('+n+',1fr)'
  const cells=Array(n*n).fill(0)
  const ordered=()=>cells.every((v,i)=>v===(i+1)%9)
  const pick=a=>a[Math.floor(Math.random()*a.length)]
  const slide=i=>{const gap=cells.indexOf(0);cells[gap]=cells[i];cells[i]=0}
  if(k===1){
    do{
      cells.fill(0)
      for(let i=0;i<16;i++)if(Math.random()<.5)flipLights(cells,i)
    }while(cells.filter(Boolean).length<4)
  }
  if(k===2){
    do{
      cells.forEach((_,i)=>cells[i]=(i+1)%9)
      let last=-1
      for(let t=0;t<48;t++){
        const gap=cells.indexOf(0)
        slide(pick(neighbors(gap,3).filter(j=>j!==last)))
        last=gap
      }
    }while(ordered())
  }
  let over=false,turns=0
  const victory=x=>linesXO.find(line=>line.every(i=>cells[i]===x))
  function end(success,text){
    over=true
    msg.textContent=text
    if(success)reward(prize,icon)
  }
  function move(i){
    if(over)return
    msg.textContent=''
    if(k===0){
      if(!cells[i]&&cells.some((v,j)=>v&&attacks(i,j))){
        msg.textContent='هذا المربع تحت الهجوم'
        return
      }
      cells[i]=1-cells[i]
      if(cells.filter(Boolean).length===8)end(true,'أحسنت!')
    }else if(k===1){
      flipLights(cells,i)
      if(!cells.some(Boolean))end(true,'أحسنت!')
    }else if(k===2){
      if(!neighbors(i,3).includes(cells.indexOf(0)))return
      slide(i)
      if(ordered())end(true,'أحسنت!')
    }else{
      if(cells[i])return
      cells[i]='X'
      if(victory('X'))end(true,'أحسنت!')
      else if(!cells.includes(0))end(false,'تعادل')
      else{
        const free=cells.map((x,j)=>x?-1:j).filter(j=>j>=0)
        const closing=x=>free.find(j=>{cells[j]=x;const win=victory(x);cells[j]=0;return win})
        const bot=closing('O')??closing('X')??pick(free)
        cells[bot]='O'
        if(victory('O'))end(false,'فاز الكمبيوتر')
      }
    }
    turns++
    if(!over)tone(340)
    drawExtra()
  }
  function drawExtra(){
    grid.replaceChildren()
    const line=k===3&&(victory('X')||victory('O'))
    el('extraCount').textContent=k===0?'♕ '+cells.filter(Boolean).length+' / 8':'↻ '+turns
    cells.forEach((v,i)=>{
      const b=document.createElement('button')
      b.textContent=k===0?(v?'♛':''):k===1?(v?'✦':'·'):v||''
      b.className=k===0?((i+(i>>3))%2?'odd':'')+(v?' queen':''):k===1?(v?'lit':''):k===2?(!v?'gap':''):line?.includes(i)?'lit':v==='O'?'rival':''
      b.disabled=over||(k===3&&!!v)||(k===2&&!v)
      b.setAttribute('aria-label',(Math.floor(i/n)+1)+' / '+(i%n+1)+' '+b.textContent)
      b.onclick=()=>move(i)
      grid.append(b)
    })
  }
  drawExtra()
}
