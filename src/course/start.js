
$('defs').innerHTML=defs()
$('map').onclick=$('stage').onclick=openMap
$('parts').onclick=openParts
$('book').onclick=openBook
$('save').onclick=logReading
$('lang').onclick=setLanguage
$('prev').onclick=()=>labNow.idx&&enter(course[labNow.idx-1].id)
$('next').onclick=nextLab
$('guide').onclick=guide
$('reset').onclick=()=>enter(labNow.id,true)
$('angle').onclick=()=>{angle=angle>=8?-8:angle<0?0:8;drawBoard();frame(0)}
$('play').onclick=()=>{running=!running;frame(0)}
$('why').onclick=about
$('scrub').oninput=e=>seek(+e.target.value/10000)
$('close').onclick=()=>$('panel').close()
$('back').onclick=()=>backFn?.()
$('panel').addEventListener('click',event=>{
 if(event.target!==$('panel'))return
 const box=$('panel').getBoundingClientRect()
 if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)$('panel').close()
})
function triggerPart(el,keyboard){
 const hit=el.closest('.hot')
 if(!hit)return
 if(hit.dataset.change){
  cycleKey(hit.dataset.change)
  if(keyboard)$('board').querySelector(`[data-change="${hit.dataset.change}"]`)?.focus()
 }else if(hit.dataset.part)partDetail(hit.dataset.part)
}
let down=null
$('board').onkeydown=e=>{
 if(['Enter',' '].includes(e.key)){e.preventDefault();triggerPart(e.target,true)}
}
$('board').onpointerdown=e=>{
 if(e.button!==0)return
 down={start:e.clientX,angle,target:e.target,id:e.pointerId,dragged:false}
 $('board').setPointerCapture(e.pointerId)
}
$('board').onpointermove=e=>{
 if(!down||e.pointerId!==down.id)return
 const shift=e.clientX-down.start
 if(Math.abs(shift)>6)down.dragged=true
 if(down.dragged){
  angle=Math.max(-8,Math.min(8,down.angle+shift/9))
  $('boardPlane').setAttribute('transform',`translate(350 213) rotate(${angle}) scale(${1-Math.abs(angle)*.002}) translate(-350 -213)`)
 }
}
$('board').onpointerup=e=>{
 if(!down||e.pointerId!==down.id)return
 if(!down.dragged)triggerPart(down.target)
 down=null
}
$('board').onpointercancel=()=>{down=null}
window.addEventListener('hashchange',()=>{
 const id=validId(location.hash.slice(1))
 if(id!==labNow.id)enter(id)
})
enter(location.hash.slice(1))
requestAnimationFrame(animate)

