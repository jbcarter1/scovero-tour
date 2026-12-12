const el=id=>document.getElementById(id),v=document.querySelector('video'),start=el('start'),url=new URL('.',location.href).href;
function play(){v.controls=true;const p=v.play();if(p&&p.catch)p.catch(()=>{v.controls=true;start.hidden=false})}
start.onclick=play;
v.onplay=()=>{start.hidden=true;v.controls=true};
v.onended=()=>{start.textContent='▶  Replay tour';start.hidden=false};
async function copyLink(){try{await navigator.clipboard.writeText(url);el('copy').textContent='Copied!';setTimeout(()=>el('copy').textContent='Copy link',2000)}catch{prompt('Copy this link',url)}}
el('copy').onclick=copyLink;
el('share').onclick=async()=>{if(!navigator.share)return copyLink();try{await navigator.share({title:'Scovero',text:'Take a guided tour of Scovero',url})}catch(e){if(e.name!=='AbortError')copyLink()}};
