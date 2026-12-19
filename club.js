const el=id=>document.getElementById(id)
const player={name:'لاعب',avatar:'🦊',xp:0,spent:0,skins:[0],skin:0,badges:[],days:{},sound:true}
try{Object.assign(player,JSON.parse(localStorage.getItem('club1')))}catch{}
const dateKey=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
const daily=()=>Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)%48
const xp=()=>won.size*10+player.xp
function save(){
  try{localStorage.setItem('club1',JSON.stringify(player))}catch{el('storageNote').hidden=false}
  document.body.dataset.skin=player.skin
  points.textContent=xp()-player.spent
  el('nickname').textContent=player.avatar+' '+player.name
  el('ranking').textContent='المستوى '+(1+Math.floor(xp()/100))+' · '+xp()+' XP'
  el('xpbar').value=xp()%100
  el('trophies').textContent=(won.size?'⭐ ':'')+(won.size>=12?'🏆 ':'')+player.badges.join(' ')||'حلّ أول لغز لتربح نجمة'
  el('today').textContent=player.days[dateKey()]?.daily?'تحدّي اليوم ✓':'تحدّي اليوم +٢٠'
  const values=Array.from({length:7},(_,i)=>player.days[dateKey(i-6)]?.score||0)
  el('chart').innerHTML=values.map((v,i)=>'<div>'+v+'<b style="height:'+(4+62*v/Math.max(1,...values))+'px"></b>'+dateKey(i-6).split('-')[2]+'</div>').join('')
  el('shop').querySelectorAll('button').forEach((b,i)=>{b.disabled=i===player.skin;b.textContent=['🟪','🟩','🟫'][i]+' '+(i===player.skin?'مفعّل':player.skins.includes(i)?'تفعيل':i*30+' ✦')})
}
let audioCtx
function tone(hz=470){
  if(!player.sound)return
  try{audioCtx ||= new AudioContext()
    const osc=audioCtx.createOscillator(),gain=audioCtx.createGain()
    osc.frequency.value=hz;gain.gain.value=.07
    gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.18)
    osc.connect(gain).connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.2)
  }catch{}
}
function reward(amount,badge='',puzzle=false){
  const d=player.days[dateKey()] ||= {score:0}
  if(puzzle&&indexes[mode]*2+mode===daily()&&!d.daily){d.daily=true;amount+=20}
  if(!amount&&!puzzle)return
  if(badge&&!player.badges.includes(badge))player.badges.push(badge)
  player.xp+=amount-(puzzle&&freshPuzzle?10:0)
  d.score+=amount
  save();tone(780)
  el('toast').textContent=amount?'✦ +'+amount+' XP':'✓'
  el('toast').animate?.([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-80px)'}],1700)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<22;i++){
    const star=document.createElement('i');star.className='spark';star.textContent=['★','✦','●'][i%3]
    star.style.left=Math.random()*98+'vw';document.body.append(star)
    setTimeout(()=>star.remove(),1500)
  }
}
let freshPuzzle
function puzzlePrize(){
  freshPuzzle=!won.has(mode+'-'+indexes[mode])
  won.add(mode+'-'+indexes[mode]);reward(freshPuzzle?10:0,'',true)
}
function initClub(){
  el('alias').value=player.name;el('avatar').value=player.avatar;el('sound').checked=player.sound
  el('sound').onchange=e=>{player.sound=e.target.checked;save();tone()}
  el('alias').onchange=e=>{player.name=e.target.value.trim()||'لاعب';save()}
  el('avatar').onchange=e=>{player.avatar=e.target.value;save()}
  el('today').onclick=()=>{const n=daily();indexes[n%2]=Math.floor(n/2);selectGame(n%2)}
  el('shop').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    el('shopMsg').textContent=''
    if(!player.skins.includes(i)){
      if(xp()-player.spent<i*30){el('shopMsg').textContent='الرصيد غير كافٍ';return}
      player.spent+=i*30;player.skins.push(i)
    }
    player.skin=i;save()
  })
  save()
}
const piecesIcon={w:'♙♘♗♖♕♔',b:'♟♞♝♜♛♚'}
const values={p:1,n:3,b:3,r:5,q:9,k:0}
const positions=['','','','','7k/8/5KQ1/8/8/8/8/8 w - - 0 1','7k/8/5K2/8/2Q5/8/8/8 w - - 0 1']
let game,kind,chosen,finished,thinking,botTimer
function beginChess(){
  clearTimeout(botTimer)
  kind=+el('opponent').value
  game=positions[kind]?new Chess(positions[kind]):new Chess()
  chosen=null;finished=false;thinking=false
  paint()
}
function bestMove(c,difficulty){
  const legal=c.moves({verbose:true})
  if(difficulty===0)return legal[Math.floor(Math.random()*legal.length)]
  let best=-Infinity,move
  for(const m of legal){
    let score=values[m.captured]||0
    if(m.promotion)score+=values[m.promotion]-1
    if(m.san.includes('+'))score+=.35
    if(m.san.includes('#'))return m
    if(difficulty===2){
      c.move(m)
      const replies=c.moves({verbose:true})
      score-=Math.max(0,...replies.map(r=>r.san.includes('#')?100:(values[r.captured]||0)+(r.promotion?8:0)))
      if(!replies.length)score=-10
      if('de'.includes(m.to[0])&&'45'.includes(m.to[1]))score+=.22
      c.undo()
    }
    score+=Math.random()*.15
    if(score>best){best=score;move=m}
  }
  return move
}
function paint(){
  const grid=el('gridChess'),info=el('turn')
  grid.replaceChildren()
  const options=chosen?game.moves({square:chosen,verbose:true}):[]
  game.board().flat().forEach((piece,i)=>{
    const b=document.createElement('button'),sq='abcdefgh'[i%8]+(8-(i>>3))
    if(piece)b.textContent=piecesIcon[piece.color]['pnbrqk'.indexOf(piece.type)]
    b.setAttribute('aria-label',sq+' '+b.textContent)
    b.className=((i+(i>>3))%2?'dark ':'')+(chosen===sq?'selected':options.some(m=>m.to===sq)?'possible':'')
    b.onclick=()=>{
      if(finished||thinking)return
      const m=options.find(m=>m.to===sq&&(!m.promotion||m.promotion===el('promo').value))
      if(!m){chosen=piece?.color===game.turn()&&chosen!==sq?sq:null;paint();return}
      game.move(m);chosen=null;tone(320);paint()
      if(!finished&&kind!==3){
        thinking=true
        botTimer=setTimeout(()=>{
          const replies=game.moves()
          const response=kind>=4?replies.find(r=>{
            game.move(r);const escape=!game.moves().some(x=>x.includes('#'));game.undo();return escape
          })||replies[0]:bestMove(game,kind)
          game.move(response);thinking=false;paint()
        },350)
      }
    }
    grid.append(b)
  })
  const hist=game.history()
  el('movesList').textContent=hist.join('  ')
  info.textContent=(game.turn()==='w'?'دور الأبيض':'دور الأسود')+(game.in_check()?' · كش':'')
  if(game.in_checkmate()){
    finished=true
    info.textContent=game.turn()==='b'?'كش مات · فاز الأبيض':'كش مات · فاز الأسود'
    if(game.turn()==='b'&&kind!==3)reward(20,'♛')
  }else if(game.in_draw()){finished=true;info.textContent='تعادل'}
  else if(kind>=4&&hist.length>=(kind===4?1:3)){finished=true;info.textContent='انتهت النقلات. جرّب مجددًا.'}
}

function sudoku(){
  const board=el('sudoku')
  board.replaceChildren()
  const seed='530070000600195000098000060800060003400803001700020006060000280000419005000080079'
  const digits=Array.from('123456789')
  for(let i=8;i>0;i--){const k=Math.floor(Math.random()*(i+1));[digits[i],digits[k]]=[digits[k],digits[i]]}
  const cells=Array.from(seed,(x,i)=>{
    const field=document.createElement('input')
    field.inputMode='numeric';field.maxLength=1;field.setAttribute('aria-label',Math.floor(i/9)+1+' / '+(i%9+1))
    if(x!=='0'){field.value=digits[x-1];field.readOnly=true}
    field.oninput=()=>{
      field.value=field.value.replace(/[١-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[^1-9]/g,'')
      let complete=true
      cells.forEach((a,j)=>{
        const conflict=cells.some((b,k)=>j!==k&&a.value&&a.value===b.value&&
          (j%9===k%9||Math.floor(j/9)===Math.floor(k/9)||(Math.floor(j/27)===Math.floor(k/27)&&Math.floor(j%9/3)===Math.floor(k%9/3))))
        a.classList.toggle('conflict',conflict)
        if(conflict||!a.value)complete=false
      })
      if(complete){cells.forEach(a=>a.readOnly=true);reward(50,'🧩')}
    }
    board.append(field);return field
  })
}
let secret,attempt
function newNumber(){
  secret=1+Math.floor(Math.random()*100);attempt=0
  el('guess').value='';el('guess').disabled=false;el('clue').textContent='اختر عددًا من ١ إلى ١٠٠. لديك ٧ محاولات.'
}
function tryNumber(e){
  e.preventDefault()
  const input=el('guess'),n=+input.value
  if(input.disabled)return
  attempt++
  el('clue').textContent=n===secret?'أصبت!':attempt===7?'العدد هو '+secret:(n<secret?'أكبر من ':'أصغر من ')+n+' · '+(7-attempt)
  if(n===secret){input.disabled=true;reward(10,'🎯')}
  else if(attempt===7)input.disabled=true
  else input.select()
}
const riddles=[
['تجاوزت المتسابق الثاني. ما ترتيبك؟',['الأول','الثاني','الثالث'],1],
['كل وردة زهرة. هل كل زهرة وردة؟',['نعم','لا'],1],
['أبوان وابنان تقاسموا ثلاث تفاحات. لكل واحد تفاحة. كم شخصًا؟',['ثلاثة','أربعة','خمسة'],0],
['أمس كان الأحد. ما اليوم بعد غد؟',['الثلاثاء','الخميس','الأربعاء'],2],
['إذا استغرقت خمس آلات خمس دقائق لصنع خمس قطع، فكم دقيقة تحتاج مئة آلة لصنع مئة قطعة؟',['مئة','خمس','عشر'],1],
['سلمى أطول من ريم وريم أطول من ليلى. من الأقصر؟',['ليلى','سلمى','ريم'],0]]
let riddle=0
function logic(){
  const [q,answers,right]=riddles[riddle]
  el('riddle').textContent=q
  const box=el('choices');box.replaceChildren()
  answers.forEach((a,i)=>{
    const b=document.createElement('button');b.textContent=a
    b.onclick=()=>{
      if(i!==right){b.disabled=true;b.style.opacity=.4;return}
      box.replaceChildren();reward(5,'💡')
      const next=document.createElement('button')
      next.textContent='✓　التالي ←';next.onclick=()=>{riddle=(riddle+1)%riddles.length;logic()};box.append(next)
    }
    box.append(b)
  })
}

