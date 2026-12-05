const grid=document.querySelector("#sound-grid");
const search=document.querySelector("#search");
const count=document.querySelector("#sound-count");
const status=document.querySelector("#playing-status");
const active=new Map();
const cards=new Map();
let sounds=[];

function render(query=""){
  const filtered=sounds.map((s,i)=>({...s,index:i})).filter(s=>s.name.toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr")));
  count.textContent=String(sounds.length).padStart(2,"0");
  grid.innerHTML="";
  cards.clear();
  if(!filtered.length){grid.innerHTML='<div class="empty">Aucun son trouvé. Le silence, quelle horreur.</div>';return;}
  filtered.forEach((s,j)=>{
    const card=document.createElement("button");
    card.type="button";card.className="sound-card";card.style.animationDelay=(j*45)+"ms";
    card.innerHTML='<span class="card-top"><span class="sound-emoji"></span><span class="sound-number"></span></span><span class="sound-name"></span><span class="sound-hint"><span>CLIQUER POUR JOUER</span><span class="play-icon">▶</span></span>';
    card.querySelector(".sound-emoji").textContent=s.emoji||"🔊";
    card.querySelector(".sound-number").textContent="SOUND / "+String(s.index+1).padStart(2,"0");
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
  const audio=new Audio("assets/audio/"+encodeURIComponent(sound.file));
  audio.preload="auto";
  active.set(sound.index,audio);card.classList.add("playing");refreshStatus();
  const finish=()=>{active.delete(sound.index);cards.get(sound.index)?.classList.remove("playing");refreshStatus();};
  audio.addEventListener("ended",finish,{once:true});
  audio.addEventListener("error",()=>{finish();alert("Impossible de charger ce son : "+sound.name+". Vérifie que le fichier est bien dans assets/audio/.");},{once:true});
  audio.play().catch(finish);
}
document.querySelector("#stop-all").addEventListener("click",()=>{
  for(const [i,audio] of active){audio.pause();audio.currentTime=0;cards.get(i)?.classList.remove("playing");}
  active.clear();refreshStatus();
});
search.addEventListener("input",e=>render(e.target.value));
fetch("assets/audio/sounds.json")
  .then(response=>{if(!response.ok)throw new Error("sounds.json introuvable");return response.json();})
  .then(data=>{
    if(!Array.isArray(data))throw new Error("Format invalide");
    sounds=data.filter(s=>s&&typeof s.name==="string"&&typeof s.file==="string");
    render();
  })
  .catch(error=>{
    count.textContent="—";
    grid.innerHTML='<div class="empty">La liste des sons n’a pas pu être chargée. Vérifie le fichier assets/audio/sounds.json et ouvre le site via GitHub Pages ou un serveur local.</div>';
    console.error(error);
  });
