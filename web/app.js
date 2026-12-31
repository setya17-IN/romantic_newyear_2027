// ===== Ubah teks di sini =====
const CARDS=["Kadang aku berharap jarak ini punya tombol skip, supaya kita bisa langsung ketemu.",
"Lucu ya, kita belum pernah bertemu secara langsung, tapi kamu sudah menjadi salah satu orang yang paling aku tunggu kabarnya.",
"Kalau suatu saat kita akhirnya bertemu, semoga semua rasa penasaran dan rindu yang selama ini tersimpan berubah menjadi senyum paling bahagia.",
"Terima kasih sudah bertahan, sudah sabar, dan sudah menjadi bagian dari hari-hariku."];
const WISHES=["Semoga tahun ini membawa banyak kebahagiaan untuk kita.","Semoga semua hal yang sedang kita perjuangkan mendapatkan hasil terbaik.","Semoga kita selalu punya alasan untuk tersenyum, meskipun tidak selalu berada di tempat yang sama.","Dan semoga ada hari ketika kita tidak lagi hanya saling melihat dari layar, tetapi bisa duduk berdampingan dan menikmati waktu bersama."];
const $=id=>document.getElementById(id);

// Pipo: maskot orisinal
function pipo(item="",cls="",face="smile"){
 const eye=face=="cry"?'<path d="M72 74q8-9 16 0M112 74q8-9 16 0" /><path class="t" d="M76 80v18M124 80v18" stroke="#8fd3ff"/>':'<circle cx="80" cy="72" r="6" fill="#21152F"/><circle cx="120" cy="72" r="6" fill="#21152F"/>';
 const items={letter:"💌",heart:"💗",flower:"🌷",flowers:"🌷  🌸",party:"🎉"};
 return `<svg class="pipo ${cls}" viewBox="0 0 200 200" role="img" aria-label="Pipo si dino mint">
 <path d="M55 150Q5 165 20 120Q35 145 65 130" fill="#79cdb0"/><path d="M70 35l8-28 16 23M108 30l18-23 5 30" fill="#FFD778"/>
 <ellipse cx="100" cy="135" rx="48" ry="52" fill="#8EE0C2"/><ellipse cx="100" cy="146" rx="28" ry="33" fill="#FFF8F4"/>
 <ellipse cx="100" cy="72" rx="62" ry="48" fill="#8EE0C2"/><g fill="none" stroke="#21152F" stroke-width="4" stroke-linecap="round">${eye}<path d="M90 91q10 9 20 0"/></g>
 <circle cx="62" cy="90" r="9" fill="#F45B8D88"/><circle cx="138" cy="90" r="9" fill="#F45B8D88"/>
 <ellipse cx="78" cy="185" rx="20" ry="11" fill="#79cdb0"/><ellipse cx="122" cy="185" rx="20" ry="11" fill="#79cdb0"/>
 <path d="M63 122q-20 15 5 27" stroke="#79cdb0" stroke-width="17" fill="none" stroke-linecap="round"/>
 <path class="${item=="wave"?"wave":""}" d="${item=="wave"?"M140 122l30-32":"M137 122q20 15-5 27"}" stroke="#79cdb0" stroke-width="17" fill="none" stroke-linecap="round"/>
 <text x="100" y="158" font-size="38" text-anchor="middle">${items[item]||""}</text></svg>`}

let s=0,card=0,timer;
function type(el,text){clearInterval(timer);let i=0;timer=setInterval(()=>{el.textContent=text.slice(0,++i);if(i>=text.length)clearInterval(timer)},35)}
const btn=(t,id="next")=>`<button id="${id}">${t}</button>`;
function render(){
 clearInterval(timer);const el=$("scene");el.style.animation="none";el.offsetWidth;el.style.animation="";
 $("prog").style.width=(s+1)/6*100+"%";$("back").hidden=!s;
 if(s==0)el.innerHTML=pipo("wave","enter")+`<h1>Haiii, kamu! 🥺💗</h1><p>Jangan buru-buru pergi, ada sesuatu yang ingin aku kasih sebelum tahun ini berakhir.</p>`+btn("Klik aku dulu! 💌","give");
 if(s==1)el.innerHTML=pipo("letter")+`<button class="env" id="env" aria-label="Buka amplop"><span>untuk kamu 💗</span><i></i></button><div id="msg"><p>Ketuk amplopnya</p></div>`;
 if(s==2)el.innerHTML=`<div class="card">${pipo(["heart","flower","","letter"][card],"",card==2?"cry":"smile")}<p id="tw" style="min-height:6.5em"></p>${btn("Next")}</div>`;
 if(s==3)el.innerHTML=`<div class="card">${pipo("heart")}<p><i>because you are my favorite person, and I hope we can create many beautiful memories together.</i></p><p>Aku tahu kita masih dipisahkan oleh jarak, tetapi aku berharap tahun yang baru membawa lebih banyak kesempatan untuk saling mengenal, saling mendukung, dan suatu hari bertemu.</p><div class="beat">💗</div><div>🌸 ✨ 🌸</div>${btn("Lanjut")}</div>`;
 if(s==4)el.innerHTML=pipo("flowers")+`<h1>Dear 2027, Please Be Kind to Us 💗</h1>`+WISHES.map(w=>`<p>${w}</p>`).join("")+btn("One Last Surprise 🎁");
 if(s==5)el.innerHTML=finale();
 if(s==2)type($("tw"),CARDS[card]);
 if($("next"))$("next").onclick=()=>{if(s==2&&card<3)card++;else s++;render()};
 if($("give"))$("give").onclick=()=>{s=1;burst();render()};
 if($("env"))$("env").onclick=e=>{e.currentTarget.classList.add("open");burst();$("msg").innerHTML=`<h1>Untuk seseorang yang jauh di sana...</h1><p>Terima kasih sudah menjadi bagian dari cerita tahun ini. Walaupun jarak masih menjadi bagian dari perjalanan kita, kehadiranmu tetap punya arti yang istimewa.</p><br>`+btn("Buka pesan berikutnya 💗");$("next").onclick=()=>{s=2;render()}};
 if($("again"))$("again").onclick=()=>{s=card=0;audio.currentTime=0;render()};
}
const NAMA="Nakisa Al Fada";
const bunga='<path d="M0 0L-8 -14M0 0V-18M0 0L8 -14" stroke="#8EE0C2" stroke-width="2"/><g fill="#F45B8D"><circle cx="-8" cy="-16" r="6"/><circle cx="8" cy="-16" r="6"/></g><circle cy="-22" r="7" fill="#FFD6E5"/><path d="M-7 -5L0 9L7 -5Z" fill="#FFD778"/>';
function finale(){
 let city="";for(let x=0;x<400;x+=32){const h=40+(x*7)%70;city+=`<rect x="${x}" y="${520-h}" width="30" height="${h+80}" fill="#1b1030"/><rect x="${x+8}" y="${532-h}" width="4" height="5" fill="#FFD778"/><rect x="${x+19}" y="${550-h}" width="4" height="5" fill="#FFD778"/>`}
 const legs=(c,w)=>`<path class="leg ${c}" d="M0 -40L-6 0" stroke="${w}"/><path class="leg b ${c}" d="M0 -40L6 0" stroke="${w}"/>`;
 const KULIT="#f6c6a0",RAMBUT="#5a3426",BAJU="#5aa9e6",GAUN="#ff6f9f";
 const muka=(x,y)=>`<g fill="#2b1a2f"><circle cx="${x-4}" cy="${y}" r="1.8"/><circle cx="${x+5}" cy="${y}" r="1.8"/></g><g fill="#ff8fab" opacity=".8"><circle cx="${x-7}" cy="${y+5}" r="2.8"/><circle cx="${x+8}" cy="${y+5}" r="2.8"/></g><path d="M${x-3} ${y+6}q3 3 6 0" fill="none" stroke="#2b1a2f" stroke-width="1.3"/>`;
 return `<svg id="finale" viewBox="0 0 400 660" preserveAspectRatio="xMidYMax meet">
 <circle cx="340" cy="385" r="24" fill="#FFF3C4"/>${city}<path d="M0 578Q200 555 400 578V660H0Z" fill="#241540"/>
 <g class="figs"><g class="pair"><g class="stand">
  <g class="boy"><g stroke-width="7" fill="none">${legs("lb","#44558f")}<g stroke="${BAJU}"><path class="before" d="M0 -78L18 -62"/><path class="after" d="M0 -78Q8 -55 22 -52"/><path d="M0 -78L-13 -48"/></g></g><path d="M-13 -38L-11 -82Q0 -92 11 -82L13 -38Z" fill="${BAJU}"/><circle cy="-102" r="15" fill="${KULIT}"/><path d="M-16 -104Q-8 -126 16 -112L14 -105Z" fill="${RAMBUT}"/>${muka(3,-102)}</g>
  <g transform="translate(250 575)"><g stroke-width="6" fill="none">${legs("lg",KULIT)}<g stroke="${KULIT}"><path class="before" d="M0 -72L-10 -46"/><path class="after" d="M0 -72Q-8 -52 -23 -52"/><path d="M0 -72L18 -55"/></g></g><path class="sway" d="M-13 -96q0-24 15-22q18 2 16 30q3 18 12 28q-22 2-27-22z" fill="${RAMBUT}"/><path d="M-20 -25Q-8 -55 -8 -82Q0 -88 8 -82Q8 -55 20 -25Z" fill="${GAUN}"/><circle cy="-98" r="13" fill="${KULIT}"/><path d="M-13 -99q1-17 14-16q12 1 12 15q-12-1-16-9q-3 7-10 10z" fill="${RAMBUT}"/>${muka(-2,-98)}</g>
  <g class="bq">${bunga}</g></g>
  <g class="sit">
   <g class="lean"><path d="M154 575q0-60 23-60t23 60z" fill="${BAJU}"/><circle cx="177" cy="500" r="17" fill="${KULIT}"/><path d="M159 498q4-27 36-13l-3 8q-18-6-33 5z" fill="${RAMBUT}"/>${muka(180,501)}</g>
   <g class="lean r"><path class="sway" d="M202 505q0-26 18-25q24 2 20 45q10 14 8 22q-28-8-30-40z" fill="${RAMBUT}"/><path d="M196 575q4-55 22-55t30 55z" fill="${GAUN}"/><circle cx="218" cy="505" r="15" fill="${KULIT}"/><path d="M203 503q2-19 16-18q14 1 14 18q-14-2-18-11q-4 8-12 11z" fill="${RAMBUT}"/>${muka(215,506)}</g>
   <path d="M188 548Q198 560 210 550" fill="none" stroke="${KULIT}" stroke-width="7"/><g transform="translate(232 556) rotate(25)">${bunga}</g></g>
 </g></g><text class="love" x="197" y="465" font-size="26" text-anchor="middle">💗</text>
 <g transform="translate(30 525) scale(.38)"><g class="hop">${pipo("flower").replace('class="pipo ','width="200" height="200" class="')}</g></g></svg>
 <div class="words"><h1>HAPPY NEW YEAR 2027! ✨</h1><h2>Untuk ${NAMA} 💗</h2><p>Jarak mungkin membuat kita belum bisa duduk berdampingan malam ini, tetapi semoga suatu hari nanti kita benar-benar bisa menyaksikan langit yang sama dari tempat yang sama.</p><p>Thank you for being part of my story. Semoga 2027 menjadi tahun yang indah untuk kita.</p><p><i>One day, no more distance. Just us, and a beautiful sky. 🌙</i></p>${btn("Ulangi cerita","again")}</div>`}

const c=$("sky"),g=c.getContext("2d");let P=[],t=0;
function size(){c.width=c.clientWidth;c.height=c.clientHeight}size();onresize=size;
const WARNA=["#ff4f8b","#ffd23f","#4de1ff","#b388ff","#7dff9b","#ff8a3d"];
const acak=()=>WARNA[Math.random()*WARNA.length|0];
let R=[];
function burst(x=c.width/2,y=c.height/2,col="#F45B8D",n=50,v=3){for(let i=0;i<n;i++){const a=i/n*6.283,k=v*(i%2?1:.6)*(.85+Math.random()*.3);P.push({x,y,dx:Math.cos(a)*k,dy:Math.sin(a)*k,life:80,col:i%2?col:"#fff1b8"})}}
function roket(){R.push({x:c.width*(.12+Math.random()*.76),y:c.height*.75,to:c.height*(.08+Math.random()*.42),col:acak()})}
(function loop(){t++;g.clearRect(0,0,c.width,c.height);
 for(let i=0;i<60;i++){g.globalAlpha=.3+.7*Math.abs(Math.sin(t/50+i));g.fillStyle="#FFF8F4";g.fillRect((i*137)%c.width,(i*89)%(c.height*.6),2,2)}
 g.globalAlpha=.5;g.font="16px serif";g.fillStyle="#FFD6E5";for(let i=0;i<10;i++)g.fillText(i%2?"♥":"✿",(i*97+Math.sin(t/60+i)*20)%c.width,c.height-((t*.5+i*83)%c.height));
 if(s==5){if(t%18==0)roket();if(t%150==0){roket();roket();roket()}}else R=[];
 g.globalCompositeOperation="lighter";g.globalAlpha=1;
 R=R.filter(r=>{r.y-=7;g.fillStyle=r.col;g.fillRect(r.x,r.y,3,14);if(r.y>r.to)return true;burst(r.x,r.y,r.col,90,4.5);return false});
 P=P.filter(p=>p.life-->0);g.lineWidth=2.5;for(const p of P){p.x+=p.dx;p.y+=p.dy;p.dx*=.97;p.dy=p.dy*.97+.04;g.globalAlpha=Math.min(1,p.life/45);g.strokeStyle=p.col;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.dx*4,p.y-p.dy*4);g.stroke()}
 g.globalCompositeOperation="source-over";
 requestAnimationFrame(loop)})();

const audio=$("bgm"),has=audio.getAttribute("src")!="";
if(!has)$("note").textContent="Lagu belum ada: taruh MP3 di assets/audio/lagu.mp3";
$("play").onclick=()=>{if(has)audio.paused?audio.play():audio.pause()};$("play").disabled=!has;
audio.onplay=()=>{$("stage").classList.add("on");$("play").textContent="❚❚ Jeda"};
audio.onpause=()=>{$("stage").classList.remove("on");$("play").textContent="▶ Musik"};
audio.volume=.6;$("vol").oninput=e=>audio.volume=e.target.value;
$("back").onclick=()=>{if(s==2&&card)card--;else s--;render()};
render();

// Putar otomatis: coba langsung, kalau diblokir mulai pada ketukan pertama
if(has){
 audio.play().catch(()=>{});
 const mulai=e=>{if(e.target.id!="play"&&audio.paused)audio.play().catch(()=>{});document.removeEventListener("click",mulai)};
 document.addEventListener("click",mulai);
}
