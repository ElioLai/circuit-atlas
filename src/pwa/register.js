if(['http:','https:'].includes(location.protocol)&&'serviceWorker' in navigator){
 const indicator=document.createElement('span')
 document.querySelector('footer').append(indicator)
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  indicator.textContent='✓ Offline · 可离线使用'
 }).catch(()=>{indicator.textContent='Offline cache unavailable · 未缓存'})
}
