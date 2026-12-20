// Each step owns a continuous range of the original program. Clicking any line
// opens its matching explanation. Shorter Java statements may share a line.
let pageSteps=[], activeStep=0, readingAll=false, chosenLine=0, switchAt=null

function introduction(q,ds,py){
  if(!ds) return 'Java groups this example inside a class named Main. '+
    (q.j.startsWith('import')?'The import makes the library tools available by their short names. ':'')+
    (q.j.slice(0,q.j.indexOf('public static void main')).split('\n').length<=3?
      'The main method is where execution starts. The opening brace starts its block of instructions.':
      'Java starts at main. It can call the methods defined earlier in this class.')
  const linked=q.i>=73&&q.i<=79, tree=(q.i>=87&&q.i<=93)||q.i===110
  const preface=linked?'Each Node has a value v and a link called next. Follow the links to read the list. ':
    tree?'Each Tree object holds one value v and two links, l for left and r for right. The sample starts at node 4. ':''
  const extras={70:'out collects completed strings.',71:'path holds a partial choice and out saves complete answers.',72:'out collects finished arrangements.',89:'out will hold the visited values.',90:'pre and post collect visits at different moments.',93:'best starts at zero edges.',106:'path keeps chosen columns and out saves finished boards.',110:'The best score starts at the root value in case all values are negative.'}
  let signature=q.py.match(/def solve\(([^)]*)\)/)[1]
  if(py)return preface+'def names the function solve. The names in parentheses ('+signature+') receive the example input when solve is called below. The indented instructions do the work. '+(extras[q.i]||'')
  return preface+'The class Main contains this program. Java starts at main near the bottom. It passes the example to solve, which receives '+signature+'. '+(q.j.indexOf(' solve(')>q.j.search(/static \w+ (visit|fib|walk|height|valid|gain)\(/)&&/static \w+ (visit|fib|walk|height|valid|gain)\(/.test(q.j)?'The helper above solve handles the smaller calls.':'The type before solve tells us what kind of result to expect.')
}
function mappedSteps(q,ds,language){
  const py=language==='py', lines=(py?q.py:q.j).split('\n'), g=guides[ds?'dsa':'course'][q.i]
  let outputLine=lines.length+1
  if(ds)outputLine=1+lines.findIndex((s,i)=>py?i>=g.steps.at(-1).py&&/^[^\s]/.test(s):s.includes('void main('))
  const steps=g.steps.map((s,i)=>{
    const start=s[language], end=Math.max(start,(g.steps[i+1]?.[language]??outputLine)-1)
    let title,body
    if(ds){ title=stepTitles[q.i][i];body=py?s.p:s.j }
    else {
      const separator=s.p.indexOf('::')
      title=s.p.slice(0,separator)
      body=py||s.j===s.p?s.p.slice(separator+2):s.j
    }
    return {start,end,title,body}
  })
  if(ds){
    const chain=[73,74,76,77,78,79].includes(q.i)
    const call=py?'The last part of the script supplies the input to solve.':'Java begins at main. It calls solve with the example input.'
    const display=chain?'The variable p starts at the returned node. Print its value, follow next and repeat until there is no node left. Each value gets its own line.':
      q.i===88?'The result is a tree. Read the new left child first and then the new right child.':
      'The display command waits for solve to return. It shows the returned value once, even if the search finishes early.'
    steps.push({start:outputLine,end:lines.length,title:'Run the example',body:call+' '+display})
  }
  let setup=steps[0].start>1?{start:1,end:steps[0].start-1,title:'How the program starts',body:introduction(q,ds,py)}:null
  return {steps,setup,lines}
}
function lineLabel(s){
  return (s.start===s.end?'Line '+s.start:'Lines '+s.start+'–'+s.end)
}
function syntaxView(step,focus=0){
  const lines=pageSteps.lines
  const src=focus?[lines[focus-1]]:lines.slice(step.start-1,step.end)
  const hints=syntaxFor(src.join('\n'),lang)
  if(!hints.length)return ''
  const word=([sym,help])=>'<div class="definition"><code>'+E(sym)+'</code> '+E(help)+'</div>'
  return '<div class="notations"><b>'+(focus?'Syntax on line '+focus:'Read the syntax')+'</b>'+word(hints[0])+
   (hints.length>1?'<details><summary>More syntax ('+(hints.length-1)+')</summary>'+hints.slice(1).map(word).join('')+'</details>':'')+'</div>'
}
function setLanguageControls(){
  return ['py','java'].map(l=>'<button type="button" class="'+(lang===l?'on':'')+'" aria-pressed="'+(l===lang)+'" data-lang="'+l+'">'+names[l]+'</button>').join('')
}
function walkthrough(){
  const {steps,setup,lines}=pageSteps
  return `<div class="title reader-title"><h2>Code walkthrough</h2><div class="tabs" aria-label="Example language">${setLanguageControls()}</div></div>
    <div class="reader-tools"><div class="viewtabs"><button id="one" aria-pressed="${!readingAll}">Step by step</button><button id="every" aria-pressed="${readingAll}">Read all</button></div>
    <div class="row"><button class="link" id="copy">Copy code</button><button class="link" id="download">Download</button></div></div>
    <div id="focusMode" class="reader-grid" ${readingAll?'hidden':''}>
    <div class="code"><div class="title"><span>${lang==='py'?'main.py':'Main.java'}</span><span>Tap a line to explain it</span></div>
    <pre id="source" aria-label="Source code">${lines.map((s,i)=>'<span class="line" data-line="'+(i+1)+'"'+(s.trim()?' role="button" tabindex="0" aria-label="'+E('Explain line '+(i+1)+' '+s.trim())+'"':'')+'><i>'+(i+1)+'</i><span>'+highlight(s)+'</span></span>').join('')}</pre></div>
    <div class="reader-note">
      <div class="guide-nav" aria-label="Choose a step">${setup?'<button class="setup" data-step="-1">Setup</button>':''}${steps.map((s,i)=>'<button data-step="'+i+'" aria-label="'+E('Step '+(i+1)+' '+s.title)+'">'+(i+1)+'</button>').join('')}</div>
      <div id="explanation" aria-live="polite" aria-atomic="true"></div>
      <div class="reader-actions"><button id="earlier" class="btn ghost">Back</button><button id="later" class="btn">Next step</button></div>
    </div></div>
    <div id="allMode" ${!readingAll?'hidden':''}></div>
    <div id="clip"></div>
    <details class="setup-help"><summary>How to run this on your computer</summary><p>Download the example. Open a terminal in its folder and run <code>${lang==='py'?'python3 main.py':'java Main.java'}</code> using ${lang==='py'?'Python 3.11 or newer':'JDK 21'}. Change a sample value in the file, predict the new result, then run it again.</p></details>`
}
function readAll(){
  const {lines,steps,setup}=pageSteps
  const html=s=>lines.slice(s.start-1,s.end).map((l,i)=>'<span class="line"><i>'+(s.start+i)+'</i><span>'+highlight(l)+'</span></span>').join('')
  $('allMode').innerHTML=[...(setup?[setup]:[]),...steps].map(s=>{
    const i=steps.indexOf(s),same=i>0&&s.start===steps[i-1].start
    const snippet=same?'<small>Continue on the same line.</small>':'<pre>'+html(s)+'</pre>'
    return '<section class="all-step"><div class="eyebrow">'+(i<0?'Setup':'Step '+(i+1))+' · '+lineLabel(s)+'</div><h3>'+E(s.title)+'</h3>'+snippet+'<p>'+E(s.body)+'</p>'+(same?'':syntaxView(s))+'</section>'
  }).join('')+'<details class="answer-card"><summary>Check the output</summary><pre class="output">'+E(answer())+'</pre></details>'
}
// The recorded states are read-only. Describe the next event without running user input.
function explainEvent(q,index){
  const [line,before,ret]=q.t[index]
  const lines=q.py.split('\n'), src=lines[line-1].trim()
  const next=q.t[index+1]
  if(ret){
    if(q.i===66&&before.n!=='0'){
      const previous=q.t[index-1]?.[2]
      if(previous)return 'The smaller call gave '+previous+'. Multiply '+before.n+' × '+previous+' and return '+ret+'.'
    }
    return 'This call has finished. Give '+ret+' back to the line that called it.'
  }
  if(!next)return 'The example is complete. Compare the output below with your prediction.'
  const [to,after]=next
  const indent=n=>lines[n-1].search(/\S/)
  const enters=to===line+1&&indent(to)>indent(line)
  const scalar=value=>typeof value==='string'&&/^(?:-?\d+(?:\.\d+)?|True|False|None)$/.test(value)
  const replaceValues=expr=>expr.replace(/\b[A-Za-z_]\w*\b/g,(word,offset)=>expr[offset-1]!=='.'&&scalar(before[word])?before[word]:word)
  const test=src.match(/^(if|elif|while) (.+):$/)
  if(test){
    const label=replaceValues(test[2])
    const action=enters?'Run the indented lines.':test[1]==='while'?'Leave this loop.':
      to!==line&&indent(to)>indent(line)&&lines.slice(line,to-1).some(s=>s.trim()==='else:')?'Take the else branch.':'Skip this block.'
    if(q.i===12&&test[2]==='need in seen'){
      return 'Does '+before.need+' appear as a key in '+before.seen+'? '+(enters?'Yes. Use the saved position for the pair.':'No. Save the current number for a later turn.')
    }
    return 'The test “'+label+'” is '+(enters?'true. ':'false. ')+action
  }
  const loop=src.match(/^for (.+) in .+:$/)
  if(loop){
    if(!enters)return 'No items remain in this loop. Continue after its last instruction.'
    const pair=loop[1].replace(/[()]/g,'').split(',').map(s=>s.trim()).filter(x=>x!=='_'&&Object.hasOwn(after,x))
    return pair.length?'On this turn, use '+pair.map(k=>k+' = '+after[k]).join(' and ')+'.':'Take the next item and run the indented lines once.'
  }
  if(src.startsWith('def '))return 'Remember the instructions for '+src.split('(')[0].slice(4)+'. The function body runs when it is called.'
  if(src.startsWith('class '))return 'Define '+src.slice(6,-1)+' so the program can create objects of this kind.'
  if(src.startsWith('from '))return 'Load the named tools so the following instructions can use them.'
  if(src.startsWith('print'))return src.includes('solve(')?'First call solve with the sample input. Printing waits until the answer comes back.':'Display the value inside the parentheses.'
  if(src==='break')return 'Leave the nearest loop immediately.'
  if(src==='continue')return 'Skip to the next turn of this loop.'
  if(src==='else:')return 'The earlier test failed, so take the alternative path.'
  if(q.i===66&&src.includes('solve(n - 1)'))return 'Keep '+before.n+' for later. First ask for the factorial of '+(Number(before.n)-1)+'.'
  const call=src.match(/\b(solve|visit|walk|gain|height|fib|valid)\(/)
  if(call&&to<=line&&to!==line)return 'Pause this line while '+call[1]+' works on its input. The caller will continue when that call finishes.'
  if(src.startsWith('return'))return next[2]&&to===line?'This expression gives '+next[2]+'. Send it back to the caller.':'Work out the expression, then return the result to the caller.'
  const assignment=src.match(/^(\w+) = (.+)$/)
  if(assignment&&scalar(after[assignment[1]])&&/^\w+ (?:\+|-|\*) \w+$/.test(assignment[2])){
    const expr=replaceValues(assignment[2])
    if(/^-?\d+ [+\-*] -?\d+$/.test(expr))return expr+' = '+after[assignment[1]]+'. Store that answer in '+assignment[1]+'.'
  }
  if(Object.keys(before).every(k=>Object.hasOwn(after,k))&&!call){
    const changes=Object.entries(after).filter(([k,v])=>before[k]!==v&&src.includes(k)&&String(v).length<=75)
    if(changes.length&&changes.length<=3)return changes.map(([k,v])=>Object.hasOwn(before,k)?
      k+' changes from '+before[k]+' to '+v+'.':'Set '+k+' to '+v+'.').join(' ')
    if(assignment&&Object.hasOwn(before,assignment[1])&&before[assignment[1]]===after[assignment[1]]&&scalar(after[assignment[1]])){
      return 'After this calculation, '+assignment[1]+' still equals '+before[assignment[1]]+'.'
    }
  }
  const hint=syntaxFor(src,'py')[0]
  return hint?hint[1]:'Follow the highlighted instruction, then compare the values at the next step.'
}
function eventExample(focus){
  if(!focus||!isD()||lang!=='py')return ''
  const at=current.t.findIndex(([n])=>n===focus)
  if(at<0)return ''
  return '<div class="line-example"><b>In this example</b><p>'+E(explainEvent(current,at))+'</p><button class="link" onclick="replay('+at+');jumpToLesson(\'trace\')">Follow line '+focus+' in the replay ↓</button></div>'
}
function stepText(step,focus=0){
  const final=activeStep===pageSteps.steps.length-1
  const number=activeStep<0?'Setup':'Step '+(activeStep+1)+' of '+pageSteps.steps.length
  return '<div class="eyebrow">'+number+' · '+lineLabel(step)+'</div><h3>'+E(step.title)+'</h3><p>'+E(step.body)+'</p>'+
    eventExample(focus)+syntaxView(step,focus)+(final?'<div class="answer-card" id="guide-answer" hidden><strong>Example output</strong><pre class="output">'+E(answer())+'</pre></div>':'')
}
function showStep(n,focus=0){
  const {steps,setup}=pageSteps
  activeStep=Math.max(setup?-1:0,Math.min(n,steps.length-1))
  const s=activeStep===-1?setup:steps[activeStep]
  chosenLine=focus
  const src=$('source')
  for(const el of src.children){
    const k=+el.dataset.line,selected=k>=s.start&&k<=s.end
    el.classList.toggle('marked',selected)
    el.classList.toggle('selected',focus===k)
    if(el.hasAttribute('role'))el.setAttribute('aria-pressed',String(selected))
  }
  document.querySelectorAll('.guide-nav button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.step===activeStep)))
  $('explanation').innerHTML=stepText(s,focus)
  $('earlier').disabled=activeStep===(setup?-1:0)
  $('later').textContent=activeStep===steps.length-1?'Show result':activeStep===-1?'Begin steps':'Next step'
  if(!readingAll){
    const first=src.children[(focus||s.start)-1],last=src.children[(focus||s.end)-1]
    const a=first.offsetTop,b=last.offsetTop+last.offsetHeight
    if(a<src.scrollTop+4||b>src.scrollTop+src.clientHeight-4||n===0)src.scrollTop=Math.max(0,a-Math.max(10,(src.clientHeight-(b-a))/2))
  }
}
function mode(all){
  readingAll=all
  $('focusMode').hidden=all
  $('allMode').hidden=!all
  $('one').setAttribute('aria-pressed',!all)
  $('every').setAttribute('aria-pressed',all)
  if(all)readAll()
  else showStep(activeStep,chosenLine)
}
function initialiseReader(){
  const src=$('source')
  const explain=el=>{
    if(!el||!el.hasAttribute('role'))return
    const k=+el.dataset.line,matching=s=>s.start<=k&&s.end>=k
    const idx=activeStep>=0&&matching(pageSteps.steps[activeStep])?activeStep:pageSteps.steps.findIndex(matching)
    showStep(idx,k)
  }
  src.onclick=e=>explain(e.target.closest('.line'))
  src.onkeydown=e=>{
    const el=e.target.closest('.line')
    if(!el)return
    if(['Enter',' '].includes(e.key)){e.preventDefault();explain(el)}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault()
      const advance=e.key==='ArrowUp'?'previousElementSibling':'nextElementSibling'
      let next=el[advance]
      while(next&&!next.hasAttribute('role'))next=next[advance]
      if(next){next.focus({preventScroll:true});explain(next)}
    }
  }
  $('one').onclick=()=>mode(false)
  $('every').onclick=()=>mode(true)
  document.querySelectorAll('.reader-title .tabs button').forEach(el=>el.onclick=()=>changeLang(el.dataset.lang))
  document.querySelectorAll('.guide-nav button').forEach(el=>el.onclick=()=>showStep(+el.dataset.step))
  $('earlier').onclick=()=>showStep(activeStep-1)
  $('later').onclick=()=>{
    if(activeStep<pageSteps.steps.length-1){showStep(activeStep+1);return}
    if(!$('guide-answer').hidden){showStep(0);return}
    $('guide-answer').hidden=false
    $('guide-answer').setAttribute('aria-live','polite')
    $('later').textContent='Start again'
  }
  showStep(activeStep)
  if(readingAll)readAll()
}
