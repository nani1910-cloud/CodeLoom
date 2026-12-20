const bridges=[
[37,'Walls and water','A shorter wall sets the water level. Blue blocks show water added above a bar.', 'The outside walls are 3 and 4. The three middle heights are 0, 2 and 0. Fill them up to 3 using 3, 1 and 3 units.'],
[39,'Double-ended queues','A deque lets you remove from either end. Keep strong candidates at the front, and remove expired positions.','The windows start with [1,3,−1] and [3,−1,−3], both led by 3. The next two are led by 5. The final window ends in 6.'],
[85,'Monotonic stacks','Keep bar positions in order of height. The next shorter bar tells you where a rectangle must stop.','Height 6 alone earns 6. When height 2 arrives, pop 6 then 5. Height 5 spans both tall bars, making area 10.'],
[45,'Variable windows','Expand until you have enough of every required symbol. Remove from the left as long as the window still works.','ADOBEC is the first complete window. Later the final C lets the left edge pass O, D and E. BANC covers all three letters in just four positions.'],
[94,'Two passes','Each child has two neighbours to consider. Solve one direction, then fix the other direction without breaking the first.','Left to right gives 1,2,3,1,1. The reverse pass raises the fourth child to 2. Add 1+2+3+2+1 to get 9.'],
[72,'Backtracking','Each row needs one queen. A safe move avoids every earlier queen’s column and diagonals. Undo a move whenever a row runs out of choices.','Starting in column 0 leads to dead ends. Try column 1 and then columns 3, 0 and 2. The reflected solution starts at 2.'],
[47,'Binary partitions','A cut splits one sorted list into a left and a right side. Choose cuts so that no value on the left exceeds any value on the right.','Cut [1,3] after 1 and [2,4] after 2. The two centre values are 2 and 3. Average them for 2.5.'],
[80,'Index stacks','The bottom entry remembers the most recent invalid boundary. Entries above it are waiting opening positions.','The first closing bracket resets the boundary to 0. The pairs ending at 2 and 4 extend the valid run to four. The last closing bracket breaks it.'],
[9,'Index placement','Use the list itself as a checklist. Each positive value that fits belongs in its own numbered home.','Move 3 to index 2 and 4 to index 3. The incoming 1 goes to index 0. The first box missing its expected value is index 1, so return 2.'],
[93,'Tree paths','A path can join two branches at one node. It cannot split again as it travels upward.','Node 2 contributes 2+3 = 5 to its parent. Node 6 contributes 6. Joining them through 4 gives 5+4+6 = 15.'],
[97,'Prefix tables','Rows count letters of text used. Columns count pattern symbols used. A one means those two beginnings match.','The pattern c* may use zero letters. The a* part covers both a letters. The final b matches directly, so the full word matches.'],
[100,'Interval tables','Use row and column numbers as boundaries. The highlighted cell records the best score inside that pair of boundaries.','Burst 1 first for 3×1×5 = 15. Burst 5 for 3×5×8 = 120. Burst 3 for 1×3×8 = 24. Finally 8 adds 8, for 167.']]
const harder=()=>bank.slice(100)
function hardPage(){
 $('app').innerHTML='<div class="intro"><div class="eyebrow">Beyond the workbook · '+harder().filter(q=>db.done["dsa/"+q.i]).length+' of 12 complete</div><h1>Hard DSA challenges</h1><p>These 12 problems are rated Hard on LeetCode. Start with the paired workbook exercise, play the 2D model, then try the challenge before reading the code.</p><a class="link" href="#dsa">← Back to the original 100</a></div><div class="hardCards">'+harder().map((x,i)=>'<section class="panel"><div class="title"><span class="eyebrow">Challenge '+pad(i+1)+'</span><span class="pill hard">'+x.topic+'</span></div><h3>'+E(x.title)+'</h3><p>'+E(x.goal)+'</p><a class="link" href="#dsa/'+bridges[i][0]+'">Warm up · '+E(bank[bridges[i][0]-1].title)+' →</a><a class="btn wide tight" href="#dsa/'+x.i+'">'+(db.done['dsa/'+x.i]?'✓ Review':'Explore in 2D')+' →</a></section>').join('')+'</div>'
}
let player=null,frame=0,pace=1400
function pauseViz(){
 clearInterval(player);player=null
 if($('playViz'))$('playViz').textContent='▶ Play'
}
function playViz(){
 if(player){pauseViz();return}
 if(frame===diagrams[num-1].length-1)drawViz(0)
 $('playViz').textContent='Ⅱ Pause'
 player=setInterval(()=>drawViz(frame+1),pace)
}
function vizPanel(){
 return `<section class="lab" aria-label="2D animated walkthrough">
 <div class="title"><div><div class="eyebrow">Visual lab · 2D</div><h2>Watch the data move</h2></div><select id="speedViz" aria-label="Playback speed" onchange="pace=+this.value;if(player){pauseViz();playViz()}">${[[2300,'Slow'],[1400,'Normal'],[720,'Fast']].map(([v,label])=>'<option value="'+v+'" '+(v===pace?'selected':'')+'>'+label+'</option>').join('')}</select></div>
 <div class="legend"><span>Focus</span><span>Active range</span><span>Other values</span></div>
 <div id="scene"></div>
 <div id="say" aria-live="polite"></div>
 <div class="row scrub"><input type="range" id="vizRange" aria-label="2D model step" min="0" max="${diagrams[num-1].length-1}" value="0" oninput="pauseViz();drawViz(+this.value)"><b id="frameNumber"></b></div>
 <div class="control"><button id="prevViz" onclick="pauseViz();drawViz(frame-1)">← Back</button><button id="playViz" onclick="playViz()">▶ Play</button><button id="nextViz" onclick="pauseViz();drawViz(frame+1)">Next →</button><button onclick="pauseViz();drawViz(0)" aria-label="Restart model">↺</button></div>
 <details><summary>How to read the model</summary><p>Positions start at zero. The diagram groups related instructions into a single move. A dot is an empty slot. The arrows show the direction of links. For sliding windows, leaving the highlighted range removes a value from consideration while the input stays intact. The code replay below shows the individual Python instructions.</p></details></section>`
}
function vizRow([label,values,hot,scope,kind],id){
 const css=i=>hot.includes(i)?'focus':scope.includes(i)?'scope':''
 const head='<div class="vlabel">'+E(label)+'</div>'
 if(kind==='tree'){
  const x=[165,86,244,45,127,203,285],y=[24,84,84,144,144,144,144]
  return head+'<svg class="vTree" viewBox="0 0 330 170" role="img" aria-label="Tree with node values '+E(values.join(' '))+'">'+values.map((v,i)=>v!==''&&i?'<path stroke="#69958a" stroke-width="2" d="M'+x[(i-1)>>1]+' '+y[(i-1)>>1]+'L'+x[i]+' '+y[i]+'"/>':'').join('')+values.map((v,i)=>v===''?'':'<g class="'+css(i)+'"><circle cx="'+x[i]+'" cy="'+y[i]+'" r="19"/><text x="'+x[i]+'" y="'+(y[i]+6)+'" text-anchor="middle">'+E(v)+'</text></g>').join('')+'</svg>'
 }
 let grid=kind==='grid'||kind==='board',bars=kind==='bars'||kind==='water',cols=grid?values[0].length:values.length
 let arr=grid?values.flat():values
 let height=bars?Math.max(...arr.map(x=>Array.isArray(x)?x[0]+x[1]:x),1):1
 let cells=arr.map((v,i)=>{
  const raw=Array.isArray(v)?v[0]:v,w=Array.isArray(v)?v[1]:0
  const index=grid?Math.floor(i/cols)+','+i%cols:i
  return '<div class="vslot '+css(i)+'" data-v="'+E(raw)+'" data-row="'+id+'">'+(bars?'<div class="pillar"><div style="height:'+w*100/height+'%" class="water"></div><div class="solid" style="height:'+raw*100/height+'%"></div></div>':'')+'<span>'+E(raw)+'</span><small>'+index+'</small></div>'
 }).join('')
 return head+'<div class="vrow '+kind+'" style="--cols:'+cols+'">'+(cells||'<i>Empty</i>')+'</div>'
}
function drawViz(i){
 const arr=diagrams[num-1],scene=$('scene')
 if(!scene)return
 let old=[...scene.querySelectorAll('.vslot')].map(node=>({node,box:node.getBoundingClientRect(),v:node.dataset.v,r:node.dataset.row}))
 const animate=Math.abs(frame-i)===1&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 frame=Math.min(arr.length-1,Math.max(0,i))
 const [msg,rows]=arr[frame]
 scene.innerHTML=rows.map(vizRow).join('')
 $('frameNumber').textContent=(frame+1)+' / '+arr.length
 $('vizRange').value=frame
 $('say').textContent=msg
 $('prevViz').disabled=!frame
 $('nextViz').disabled=frame===arr.length-1
 if($('nextViz').disabled)pauseViz()
 if(!animate||!Element.prototype.animate)return
 let timing={duration:Math.min(440,pace*.55),easing:'cubic-bezier(.22,.75,.3,1)'}
 const nodes=[...scene.querySelectorAll('.vslot')].map(el=>({el,box:el.getBoundingClientRect()}))
 for(let {el,box} of nodes){
  let j=old.findIndex(o=>o.v===el.dataset.v&&o.r===el.dataset.row)
  if(j<0)j=old.findIndex(o=>o.v===el.dataset.v)
  const from=j<0?null:old.splice(j,1)[0].box
  if(from)el.animate([{transform:'translate('+(from.left-box.left)+'px,'+(from.top-box.top)+'px)'},{transform:'none'}],timing)
  else el.animate([{opacity:0,transform:'translateY(-14px) scale(.8)'},{opacity:1,transform:'none'}],timing)
 }
 for(let o of old){
  let ghost=o.node
  Object.assign(ghost.style,{position:'fixed',left:o.box.left+'px',top:o.box.top+'px',width:o.box.width+'px',pointerEvents:'none',zIndex:5})
  scene.append(ghost)
  const a=ghost.animate([{opacity:.95},{opacity:0,transform:'translateY(20px) scale(.6)'}],timing)
  a.onfinish=()=>ghost.remove()
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseViz()})
