'use strict';
(() => {
 const $=id=>document.getElementById(id)
 const samples=[{"example": "Repeated setting", "document": "report:\n  retries: 2\n  retries: 8\n", "old": {"result": 8, "lines": null}, "merged": {"result": null, "lines": [2, 3]}}, {"example": "Intentional override", "document": "common: &defaults\n  retries: 2\nreport:\n  <<: *defaults\n  retries: 8\n", "old": {"result": 8, "lines": null}, "merged": {"result": 8, "lines": null}}, {"example": "Two defaults", "document": "a: &a {retries: 2}\nb: &b {retries: 6}\nreport:\n  <<: [*a, *b]\n", "old": {"result": 2, "lines": null}, "merged": {"result": 2, "lines": null}}, {"example": "Same key, separate groups", "document": "report: {retries: 4}\nbackup: {retries: 7}\n", "old": {"result": 4, "lines": null}, "merged": {"result": 4, "lines": null}}, {"example": "Repeated key in defaults", "document": "common: &defaults\n  retries: 3\n  retries: 5\nreport:\n  <<: *defaults\n", "old": {"result": 5, "lines": null}, "merged": {"result": null, "lines": [2, 3]}}, {"example": "Compact duplicate", "document": "report: {retries: 4, retries: 6}\n", "old": {"result": 6, "lines": null}, "merged": {"result": null, "lines": [1, 1]}}, {"example": "Plain and quoted key", "document": "report:\n  'retries': 1\n  retries: 3\n", "old": {"result": 3, "lines": null}, "merged": {"result": null, "lines": [2, 3]}}, {"example": "Explicit key before merge", "document": "shared: &s {retries: 2}\nreport:\n  retries: 6\n  <<: *s\n", "old": {"result": 6, "lines": null}, "merged": {"result": 6, "lines": null}}]
 const times=[{"name": "Nail trim", "duration": 15, "rows": [{"start": 0, "label": "8:00 AM", "end": "8:15 AM", "until": "8:25 AM", "ok": true, "shift": false}, {"start": 15, "label": "8:15 AM", "end": "8:30 AM", "until": "8:40 AM", "ok": true, "shift": false}, {"start": 30, "label": "8:30 AM", "end": "8:45 AM", "until": "8:55 AM", "ok": true, "shift": false}, {"start": 45, "label": "8:45 AM", "end": "9:00 AM", "until": "9:10 AM", "ok": true, "shift": false}, {"start": 60, "label": "9:00 AM", "end": "9:15 AM", "until": "9:25 AM", "ok": true, "shift": false}, {"start": 75, "label": "9:15 AM", "end": "9:30 AM", "until": "9:40 AM", "ok": true, "shift": false}, {"start": 90, "label": "9:30 AM", "end": "9:45 AM", "until": "9:55 AM", "ok": true, "shift": false}, {"start": 105, "label": "9:45 AM", "end": "10:00 AM", "until": "10:10 AM", "ok": true, "shift": false}, {"start": 120, "label": "10:00 AM", "end": "10:15 AM", "until": "10:25 AM", "ok": true, "shift": false}, {"start": 135, "label": "10:15 AM", "end": "10:30 AM", "until": "10:40 AM", "ok": false, "shift": false}, {"start": 150, "label": "10:30 AM", "end": "10:45 AM", "until": "10:55 AM", "ok": false, "shift": false}, {"start": 165, "label": "10:45 AM", "end": "11:00 AM", "until": "11:10 AM", "ok": false, "shift": false}, {"start": 180, "label": "11:00 AM", "end": "11:15 AM", "until": "11:25 AM", "ok": false, "shift": false}, {"start": 195, "label": "11:15 AM", "end": "11:30 AM", "until": "11:40 AM", "ok": false, "shift": false}, {"start": 210, "label": "11:30 AM", "end": "11:45 AM", "until": "11:55 AM", "ok": false, "shift": false}, {"start": 225, "label": "11:45 AM", "end": "12:00 PM", "until": "12:10 PM", "ok": false, "shift": false}, {"start": 240, "label": "12:00 PM", "end": "12:15 PM", "until": "12:25 PM", "ok": false, "shift": false}, {"start": 255, "label": "12:15 PM", "end": "12:30 PM", "until": "12:40 PM", "ok": true, "shift": false}, {"start": 270, "label": "12:30 PM", "end": "12:45 PM", "until": "12:55 PM", "ok": true, "shift": false}, {"start": 285, "label": "12:45 PM", "end": "1:00 PM", "until": "1:10 PM", "ok": true, "shift": false}, {"start": 300, "label": "1:00 PM", "end": "1:15 PM", "until": "1:25 PM", "ok": true, "shift": false}, {"start": 315, "label": "1:15 PM", "end": "1:30 PM", "until": "1:40 PM", "ok": true, "shift": false}, {"start": 330, "label": "1:30 PM", "end": "1:45 PM", "until": "1:55 PM", "ok": true, "shift": false}, {"start": 345, "label": "1:45 PM", "end": "2:00 PM", "until": "2:10 PM", "ok": true, "shift": false}, {"start": 360, "label": "2:00 PM", "end": "2:15 PM", "until": "2:25 PM", "ok": false, "shift": true}]}, {"name": "Bath & brush", "duration": 60, "rows": [{"start": 0, "label": "8:00 AM", "end": "9:00 AM", "until": "9:10 AM", "ok": true, "shift": false}, {"start": 15, "label": "8:15 AM", "end": "9:15 AM", "until": "9:25 AM", "ok": true, "shift": false}, {"start": 30, "label": "8:30 AM", "end": "9:30 AM", "until": "9:40 AM", "ok": true, "shift": false}, {"start": 45, "label": "8:45 AM", "end": "9:45 AM", "until": "9:55 AM", "ok": true, "shift": false}, {"start": 60, "label": "9:00 AM", "end": "10:00 AM", "until": "10:10 AM", "ok": true, "shift": false}, {"start": 75, "label": "9:15 AM", "end": "10:15 AM", "until": "10:25 AM", "ok": true, "shift": false}, {"start": 90, "label": "9:30 AM", "end": "10:30 AM", "until": "10:40 AM", "ok": false, "shift": false}, {"start": 105, "label": "9:45 AM", "end": "10:45 AM", "until": "10:55 AM", "ok": false, "shift": false}, {"start": 120, "label": "10:00 AM", "end": "11:00 AM", "until": "11:10 AM", "ok": false, "shift": false}, {"start": 135, "label": "10:15 AM", "end": "11:15 AM", "until": "11:25 AM", "ok": false, "shift": false}, {"start": 150, "label": "10:30 AM", "end": "11:30 AM", "until": "11:40 AM", "ok": false, "shift": false}, {"start": 165, "label": "10:45 AM", "end": "11:45 AM", "until": "11:55 AM", "ok": false, "shift": false}, {"start": 180, "label": "11:00 AM", "end": "12:00 PM", "until": "12:10 PM", "ok": false, "shift": false}, {"start": 195, "label": "11:15 AM", "end": "12:15 PM", "until": "12:25 PM", "ok": false, "shift": false}, {"start": 210, "label": "11:30 AM", "end": "12:30 PM", "until": "12:40 PM", "ok": false, "shift": false}, {"start": 225, "label": "11:45 AM", "end": "12:45 PM", "until": "12:55 PM", "ok": false, "shift": false}, {"start": 240, "label": "12:00 PM", "end": "1:00 PM", "until": "1:10 PM", "ok": false, "shift": false}, {"start": 255, "label": "12:15 PM", "end": "1:15 PM", "until": "1:25 PM", "ok": true, "shift": false}, {"start": 270, "label": "12:30 PM", "end": "1:30 PM", "until": "1:40 PM", "ok": true, "shift": false}, {"start": 285, "label": "12:45 PM", "end": "1:45 PM", "until": "1:55 PM", "ok": true, "shift": false}, {"start": 300, "label": "1:00 PM", "end": "2:00 PM", "until": "2:10 PM", "ok": true, "shift": false}, {"start": 315, "label": "1:15 PM", "end": "2:15 PM", "until": "2:25 PM", "ok": false, "shift": true}, {"start": 330, "label": "1:30 PM", "end": "2:30 PM", "until": "2:40 PM", "ok": false, "shift": true}, {"start": 345, "label": "1:45 PM", "end": "2:45 PM", "until": "2:55 PM", "ok": false, "shift": true}, {"start": 360, "label": "2:00 PM", "end": "3:00 PM", "until": "3:10 PM", "ok": false, "shift": true}]}, {"name": "Full groom", "duration": 90, "rows": [{"start": 0, "label": "8:00 AM", "end": "9:30 AM", "until": "9:40 AM", "ok": true, "shift": false}, {"start": 15, "label": "8:15 AM", "end": "9:45 AM", "until": "9:55 AM", "ok": true, "shift": false}, {"start": 30, "label": "8:30 AM", "end": "10:00 AM", "until": "10:10 AM", "ok": true, "shift": false}, {"start": 45, "label": "8:45 AM", "end": "10:15 AM", "until": "10:25 AM", "ok": true, "shift": false}, {"start": 60, "label": "9:00 AM", "end": "10:30 AM", "until": "10:40 AM", "ok": false, "shift": false}, {"start": 75, "label": "9:15 AM", "end": "10:45 AM", "until": "10:55 AM", "ok": false, "shift": false}, {"start": 90, "label": "9:30 AM", "end": "11:00 AM", "until": "11:10 AM", "ok": false, "shift": false}, {"start": 105, "label": "9:45 AM", "end": "11:15 AM", "until": "11:25 AM", "ok": false, "shift": false}, {"start": 120, "label": "10:00 AM", "end": "11:30 AM", "until": "11:40 AM", "ok": false, "shift": false}, {"start": 135, "label": "10:15 AM", "end": "11:45 AM", "until": "11:55 AM", "ok": false, "shift": false}, {"start": 150, "label": "10:30 AM", "end": "12:00 PM", "until": "12:10 PM", "ok": false, "shift": false}, {"start": 165, "label": "10:45 AM", "end": "12:15 PM", "until": "12:25 PM", "ok": false, "shift": false}, {"start": 180, "label": "11:00 AM", "end": "12:30 PM", "until": "12:40 PM", "ok": false, "shift": false}, {"start": 195, "label": "11:15 AM", "end": "12:45 PM", "until": "12:55 PM", "ok": false, "shift": false}, {"start": 210, "label": "11:30 AM", "end": "1:00 PM", "until": "1:10 PM", "ok": false, "shift": false}, {"start": 225, "label": "11:45 AM", "end": "1:15 PM", "until": "1:25 PM", "ok": false, "shift": false}, {"start": 240, "label": "12:00 PM", "end": "1:30 PM", "until": "1:40 PM", "ok": false, "shift": false}, {"start": 255, "label": "12:15 PM", "end": "1:45 PM", "until": "1:55 PM", "ok": true, "shift": false}, {"start": 270, "label": "12:30 PM", "end": "2:00 PM", "until": "2:10 PM", "ok": true, "shift": false}, {"start": 285, "label": "12:45 PM", "end": "2:15 PM", "until": "2:25 PM", "ok": false, "shift": true}, {"start": 300, "label": "1:00 PM", "end": "2:30 PM", "until": "2:40 PM", "ok": false, "shift": true}, {"start": 315, "label": "1:15 PM", "end": "2:45 PM", "until": "2:55 PM", "ok": false, "shift": true}, {"start": 330, "label": "1:30 PM", "end": "3:00 PM", "until": "3:10 PM", "ok": false, "shift": true}, {"start": 345, "label": "1:45 PM", "end": "3:15 PM", "until": "3:25 PM", "ok": false, "shift": true}, {"start": 360, "label": "2:00 PM", "end": "3:30 PM", "until": "3:40 PM", "ok": false, "shift": true}]}]
 const video=$('player'),dialog=$('watch'),animation=$('loop'),button=$('motion')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const source=id=>'media/'+id+'.webm'
 const films={
  reel:['When things collide','Shawn Russ · 40 seconds. An illustrated recap of a booking demo, a merged contribution to Microsoft PyRIT and a proposed Storybook fix. The 160-test result comes from Storybook’s automated review.'],
  book:['Muddy Paws','A fictional grooming studio. The demo uses the booking app’s scheduling rules with local sample appointments. No live bookings. Silent video.'],
  story:['Storybook · #38304','Local reproduction of the file selection logic at bc7d455 and e4caa75. The six-file test totals come from Storybook’s automated review. Silent video.'],
  coffee:['Northwind Roasters','An animated report built with Remotion. The product, quarter and monthly totals reconcile to $1,284,000 in fictional revenue.'],
  yaml:['Two or eight?','Microsoft PyRIT #3956. The duplicate is rejected and an intentional override still works. Results from 32 local checks.']
 }
 let manual=reduce.matches,visible=false
 function stopOrPlay(){
  button.classList.toggle('paused',manual)
  button.setAttribute('aria-label',manual?'Play animation':'Pause animation')
  if(manual||document.hidden||dialog.open||!visible){animation.pause();return}
  if(!animation.hasAttribute('src'))animation.src=source('loop')
  animation.play().catch(error=>{
    if(error.name==='NotAllowedError'){manual=true;stopOrPlay()}
  })
 }
 reduce.addEventListener('change',event=>{manual=event.matches;stopOrPlay()})
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;stopOrPlay()}).observe(animation)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();stopOrPlay()})
 button.addEventListener('click',()=>{manual=!manual;stopOrPlay()})
 stopOrPlay()
 function closeFilm(){video.pause();dialog.close()}
 $('close').onclick=closeFilm
 dialog.onclose=()=>{
  if(location.hash.startsWith('#watch-'))history.replaceState(null,'',location.pathname+location.search)
  $('start').hidden=true
  video.removeAttribute('poster')
  video.pause()
  video.removeAttribute('src')
  video.load()
  stopOrPlay()
 }
 dialog.onclick=e=>{
   if(e.target!==dialog)return
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeFilm()
 }
 const startButton=$('start')
 function play(){
  startButton.hidden=true
  video.controls=true
  video.play().catch(err=>{
    if(err.name==='NotAllowedError'){video.controls=false;startButton.hidden=false}
  })
 }
 startButton.onclick=play
 video.onplaying=()=>{startButton.hidden=true;video.controls=true}
 video.onerror=()=>{
  if(!video.getAttribute('src'))return
  startButton.hidden=true
  $('note').textContent='Video unavailable. Please try a current browser with WebM support.'
 }
 function watch(id,fromLink){
  if(!Object.hasOwn(films,id))return
  $('now').textContent=films[id][0]
  $('note').textContent=films[id][1]
  dialog.classList.toggle('vertical',id==='yaml')
  if(!dialog.open)dialog.showModal()
  stopOrPlay()
  video.controls=!fromLink
  video.poster='media/'+id+'.png'
  video.src=source(id)
  startButton.hidden=!fromLink
  if(fromLink)startButton.focus()
  else play()
 }
 document.querySelectorAll('[data-film]').forEach(b=>{
  b.setAttribute('aria-haspopup','dialog')
  b.addEventListener('click',()=>watch(b.dataset.film,false))
 })
 function fromAddress(){
  if(location.hash.startsWith('#watch-'))watch(location.hash.slice(7),true)
  else if(dialog.open)closeFilm()
 }
 window.addEventListener('hashchange',fromAddress)
 fromAddress()
 const timer=$('try'),type=$('service'),jumps=[...document.querySelectorAll('#jumps button')]
 times.forEach((s,i)=>type.add(new Option(s.name+' · '+s.duration+' min',i)))
 function setTrack(){
  const rows=times[type.value].rows
  $('track').replaceChildren(...rows.map(x=>{
   const bit=document.createElement('i')
   bit.className=x.ok?'free':(x.shift?'off':'busy')
   return bit
  }))
  slot()
 }
 function slot(){
  const s=times[type.value],r=s.rows[timer.value]
  const end=r.start+s.duration
  $('time').textContent=r.label
  timer.setAttribute('aria-valuetext',r.label)
  $('okay').textContent=r.ok?'Available':r.shift?'Off shift':'Blocked'
  $('okay').parentElement.classList.toggle('fits',r.ok)
  let why
  if(r.shift)why='The visit would end at '+r.end+'. The groomer’s shift ends at 2:00 PM.'
  else if(r.ok)why='This visit ends at '+r.end+'. '+(end<150?'Cleanup ends at '+r.until+', before Pip arrives.':'Pip’s cleanup is over and the visit fits within the shift.')
  else if(r.start>=240)why='Pip’s cleanup ends at 12:10 PM. The next start on the 15-minute calendar is 12:15 PM.'
  else if(end<=150)why='The visit ends at '+r.end+', but cleanup runs until '+r.until+'. Pip arrives at 10:30 AM.'
  else why='This visit overlaps Pip’s appointment. The groomer is busy until noon, then needs ten minutes for cleanup.'
  $('why').textContent=why
  jumps.forEach(b=>b.setAttribute('aria-pressed',String(b.value===timer.value)))
 }
 type.onchange=setTrack
 timer.oninput=slot
 jumps.forEach(b=>b.onclick=()=>{timer.value=b.value;slot()})
 setTrack()
 const menu=$('examples')
 samples.forEach((s,i)=>menu.add(new Option(s.example,i)))
 const render=x=>x.lines?'Blocked'+(x.lines[0]===x.lines[1]?' · line '+x.lines[0]:' · lines '+x.lines.join(' & ')):'Loaded '+x.result
 function showCase(i){
  const s=samples[i],rows=s.document.trimEnd().split('\n')
  menu.value=String(i)
  $('pos').textContent=String(i+1).padStart(2,'0')+' / 08'
  $('dup').setAttribute('aria-pressed',String(i===0))
  $('over').setAttribute('aria-pressed',String(i===1))
  $('code').replaceChildren(...rows.map((line,n)=>{
    const row=document.createElement('div'),idx=document.createElement('i'),value=document.createElement('span')
    idx.textContent=n+1;value.textContent=line
    row.append(idx,value)
    if(s.merged.lines?.includes(n+1))row.className='hot'
    else if(!s.merged.lines&&n>=rows.length-2)row.className='clean'
    return row
  }))
  $('old').textContent=render(s.old)
  $('new').textContent=render(s.merged)
 }
 $('dup').onclick=()=>showCase(0)
 $('over').onclick=()=>showCase(1)
 menu.onchange=()=>showCase(Number(menu.value))
 showCase(0)
})()
