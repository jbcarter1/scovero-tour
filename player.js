const el=id=>document.getElementById(id),v=document.querySelector('video'),url=new URL('.',location.href).href,label=el('status'),toggle=el('toggle');
let music=true,ready=false,yt,busy=false;
el('song').src='https://www.youtube.com/embed/y_zk8f6aBQk?enablejsapi=1&playsinline=1&rel=0&origin='+encodeURIComponent(location.origin);
function sync(){
 if(!ready)return;
 if(!music||v.paused||v.ended||v.muted||busy){yt.pauseVideo();return}
 const dur=yt.getDuration(),pos=dur?v.currentTime%dur:v.currentTime;
 yt.setVolume(Math.round(14*v.volume));
 if(Math.abs(yt.getCurrentTime()-pos)>1.1)yt.seekTo(pos,true);
 yt.playVideo();
}
function blocked(){label.textContent='Music unavailable? Tap play in the YouTube player to start the song.'}
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('song',{events:{onReady(){ready=true;sync()},onAutoplayBlocked:blocked,onError(){label.textContent='YouTube could not play the song here. The narrated tour is still available.'},onStateChange(e){if(e.data===1){label.textContent='';yt.setVolume(Math.round(14*v.volume))}if(e.data===0&&!v.paused&&music)sync()}}})};
function play(){v.play().catch(()=>{v.controls=true;label.textContent='Press play in the video player to start the tour.'})}
el('start').onclick=play;
v.onplay=()=>{el('start').hidden=true;v.controls=true;sync();if(!ready)setTimeout(()=>{if(!ready&&music)blocked()},4500)};
v.onplaying=()=>{busy=false;sync()};v.onwaiting=()=>{busy=true;sync()};v.onpause=v.onseeked=v.onvolumechange=sync;
v.onended=()=>{sync();v.controls=false;el('start').hidden=false;el('start').textContent='Replay tour'};
toggle.onclick=()=>{music=!music;toggle.textContent=music?'♫  Music on':'♫  Music off';toggle.setAttribute('aria-pressed',music);sync();if(!music)label.textContent=''};
async function copyLink(){try{await navigator.clipboard.writeText(url);el('copy').textContent='Copied!';setTimeout(()=>el('copy').textContent='Copy link',2000)}catch{prompt('Copy this link',url)}}
el('copy').onclick=copyLink;
el('share').onclick=async()=>{if(!navigator.share)return copyLink();try{await navigator.share({title:'Scovero',text:'Take a guided tour of Scovero',url})}catch(e){if(e.name!=='AbortError')copyLink()}};
