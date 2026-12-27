import {youtubeEmbed} from './youtube-url.mjs';
const details=document.querySelector('#transcricao'),frame=document.querySelector('#player iframe'),out=document.querySelector('#player [data-youtube-fallback]'),status=document.querySelector('#player-status');
const rows=[...document.querySelectorAll('[data-start]')];
function selectMoment(seconds,{autoplay=false,scroll=false}={}){
 if(!frame||!Number.isSafeInteger(seconds)||seconds<0||seconds>604800)return;
 const ms=seconds*1000,row=rows.find(x=>Number(x.dataset.start)<=ms&&Number(x.dataset.end)>ms);
 for(const r of rows)r.classList.toggle('lib-active',r===row);
 if(row&&details)details.open=true;
 const src=youtubeEmbed(frame.dataset.videoId,seconds,autoplay);if(frame.src!==src)frame.src=src;
 const href=new URL(out.href);href.searchParams.set('t',seconds+'s');out.href=href.href;
 status.textContent=seconds?'Trecho selecionado no player. Use os controles do vídeo se a reprodução não iniciar.':'';
 if(scroll)document.querySelector('#player').scrollIntoView({block:'start'});
}
function readURL(){const t=new URLSearchParams(location.search).get('t');selectMoment(/^\d{1,6}$/.test(t||'')?Number(t):0);}
document.addEventListener('click',event=>{
 const link=event.target.closest('a.lib-seek');
 if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 const seconds=Number(link.dataset.seek);if(!Number.isSafeInteger(seconds))return;
 event.preventDefault();const url=new URL(location.href);url.searchParams.set('t',String(seconds));url.hash=link.closest('[data-start]').id;history.pushState(null,'',url);
 selectMoment(seconds,{autoplay:true,scroll:true});
});
readURL();window.addEventListener('popstate',readURL);
