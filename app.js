const sounds = [
  {name:"Aaaaaaaaanim",file:"assets/audio/aaaaaaaanim.wav",emoji:"🐿️"},
  {name:"Bizkit",file:"assets/audio/bizkit.wav",emoji:"🎸"},
  {name:"Bourlingue je te tue",file:"assets/audio/bourlingue%20je%20te%20tue.wav",emoji:"💀"},
  {name:"Moi j'ai pas les gauffres",file:"assets/audio/moi%20j'ai%20pas%20les%20gauffres.wav",emoji:"🧇"},
  {name:"Nik les koles",file:"assets/audio/nik%20les%20koles.wav",emoji:"💥"},
  {name:"Pas les gauffres",file:"assets/audio/pas%20les%20gauffres.wav",emoji:"🚫"},
  {name:"Pour la kfet",file:"assets/audio/Pour%20la%20kfet.wav",emoji:"🥤"},
  {name:"Faute 2 jeu",file:"assets/audio/faute%20deux%20jeu.wav",emoji:"🥤"}
];
const grid=document.querySelector("#sound-grid");
const search=document.querySelector("#search");
const count=document.querySelector("#sound-count");
const status=document.querySelector("#playing-status");
const active=new Map();
const cards=new Map();
const icons=["▶","▶","▶","▶","▶","▶","▶"];
function render(query=""){
  const filtered=sounds.map((s,i)=>({...s,index:i})).filter(s=>s.name.toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr")));
  count.textContent=String(sounds.length).padStart(2,"0");
  grid.innerHTML="";
  if(!filtered.length){grid.innerHTML='<div class="empty">Aucun son trouvé. Le silence, quelle horreur.</div>';return;}
  filtered.forEach((s,j)=>{
    const card=document.createElement("button");
    card.type="button";card.className="sound-card";card.style.animationDelay=(j*45)+"ms";
    card.innerHTML='<span class="card-top"><span class="sound-emoji">'+s.emoji+'</span><span class="sound-number">SOUND / '+String(s.index+1).padStart(2,"0")+'</span></span><span class="sound-name"></span><span class="sound-hint"><span>CLIQUER POUR JOUER</span><span class="play-icon">▶</span></span>';
    card.querySelector(".sound-name").textContent=s.name;
    card.addEventListener("click",()=>play(s,card));
    grid.append(card);cards.set(s.index,card);
    if(active.has(s.index))card.classList.add("playing");
  });
}
function refreshStatus(){
  const n=active.size;
  status.innerHTML=n?'<span class="status-bars"><i></i><i></i><i></i></span> '+n+' SON'+(n>1?"S":"")+" EN COURS":'<span class="status-bars"><i></i><i></i><i></i></span> PRÊT À FAIRE DU BRUIT';
}
function play(sound,card){
  const existing=active.get(sound.index);
  if(existing){existing.pause();existing.currentTime=0;active.delete(sound.index);card.classList.remove("playing");refreshStatus();return;}
  const audio=new Audio(sound.file);
  audio.preload="auto";
  active.set(sound.index,audio);card.classList.add("playing");refreshStatus();
  audio.addEventListener("ended",()=>{active.delete(sound.index);card.classList.remove("playing");refreshStatus();});
  audio.addEventListener("error",()=>{active.delete(sound.index);card.classList.remove("playing");refreshStatus();alert("Impossible de charger ce son : "+sound.name+". Vérifie que le fichier audio est bien présent dans assets/audio/.");});
  audio.play().catch(()=>{active.delete(sound.index);card.classList.remove("playing");refreshStatus();});
}
document.querySelector("#stop-all").addEventListener("click",()=>{for(const [i,audio] of active){audio.pause();audio.currentTime=0;cards.get(i)?.classList.remove("playing");}active.clear();refreshStatus();});
search.addEventListener("input",e=>render(e.target.value));
render();
