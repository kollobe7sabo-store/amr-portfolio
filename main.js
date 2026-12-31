gsap.registerPlugin(ScrollTrigger);
const STATIONS=[
 {img:"assets/hero.webp",year:"",age:"",title:"أنا محمد مصطفى علي حسنين",body:"طالب في كلية العلوم بجامعة أسيوط، ودي كل مراحل حياتي باختصار"},
 {img:"assets/age-13-2021.webp",year:"2020",age:"12 سنة",title:"بداية البرمجة والقراءة",body:"بدأت أتعلم البرمجة، وفي نفس الفترة اشتغلت في تصحيح نصوص كتب محولة لـPDF فقرأت كتب كتير نمت وعيي."},
 {img:"assets/station-2024.webp",year:"2023",age:"15 سنة",title:"تصوير ومونتاج وقرآن",body:"اتعلمت التصوير ومونتاج الفيديوهات، وشاركت في دورة تحفيظ قرآن واتخرجت منها بشهادة تقدير في شهر 9."},
 {img:"assets/station-notebook-2024.webp",year:"مارس 2024",age:"16 سنة",title:"نوت بوك رمضان",body:"عملت نوتة رمضانية وطبعتها وبعتها بالحجز المسبق. فترة ضغط بدني وذهني لكن قاومت وما استسلمتش."},
 {img:null,year:"تالتة ثانوي",age:"17 سنة",title:"التطوع مع رسالة",body:"تطوعت مع جمعية رسالة في تركيب مواسير مياه لمنازل محتاجين، وكنت حلقة الوصل بين الفرق."},
 {img:null,sentence:true},
 {img:"assets/station-university-store.webp",year:"الجامعة",age:"18 سنة",title:"الجامعة وفكرة الستور",body:"دخلت كلية العلوم، وجالي إلهام فكرة الستور الأونلاين، وكرست كل اللي اتعلمته فيه: برمجة وتصوير وتعامل مبكر مع الـAI وقراءة."},
 {img:"assets/station-ugrad.webp",year:"دلوقتي",age:"عندي 19 سنة",title:"Global UGRAD",body:"بقدم على منحة Global UGRAD لسمستر ممول بالكامل في أمريكا."},
];
const canvas=document.getElementById("canvas"),ctx=canvas.getContext("2d");
const bigSentence=document.getElementById("big-sentence"),sideText=document.getElementById("side-text");
const images=new Array(STATIONS.length).fill(null);
const NB=STATIONS.findIndex(s=>s.img&&s.img.includes("station-notebook"));
const FRAMES=96, frames=new Array(FRAMES).fill(null);
for(let k=0;k<FRAMES;k++){const im=new Image();
 im.onload=()=>{frames[k]=im;if(Math.round(current)===NB)draw(current);};
 im.src="assets/notebook-frames/frame-"+String(k+1).padStart(4,"0")+".webp";}
const toLoad=STATIONS.map((s,i)=>({src:s.img,i})).filter(x=>x.src);
let loaded=0;
function onProgress(){loaded++;const p=Math.round(loaded/toLoad.length*100);
 document.getElementById("loader-pct").textContent=p+"%";
 document.getElementById("loader-bar").style.setProperty("--p",p/100);
 if(loaded===toLoad.length)start();}
toLoad.forEach(({src,i})=>{const im=new Image();
 im.onload=()=>{images[i]=im;onProgress();};im.onerror=onProgress;im.src=src;});
function resize(){const d=Math.min(devicePixelRatio||1,2);
 canvas.width=innerWidth*d;canvas.height=innerHeight*d;}
let current=0;
addEventListener("resize",()=>{resize();draw(current);});resize();
function drawCover(im,a){if(!im)return;const cw=canvas.width,ch=canvas.height;
 const s=Math.max(cw/im.width,ch/im.height),w=im.width*s,h=im.height*s;
 ctx.globalAlpha=a;ctx.drawImage(im,(cw-w)/2,(ch-h)/2,w,h);ctx.globalAlpha=1;}
function draw(t){ctx.fillStyle="#fbf4e8";ctx.fillRect(0,0,canvas.width,canvas.height);
 const i=Math.floor(t),f=t-i;
 const nbFrame=frames[Math.min(FRAMES-1,Math.max(0,Math.round((t-NB+.2)/.65*FRAMES)))];
 if(t>=NB-.5&&t<NB-.2){drawCover(images[NB-1],1);drawCover(images[NB],(t-(NB-.5))/.3);}
 else if(t>=NB-.2&&t<NB&&nbFrame){drawCover(images[NB],1);drawCover(nbFrame,(t-(NB-.2))/.2);}
 else if(t>=NB&&t<NB+.45&&nbFrame){drawCover(nbFrame,1);}
 else if(t>=NB+.45&&t<NB+.65&&nbFrame){drawCover(nbFrame,1-(t-(NB+.45))/.2);}
 else if(i!==NB){drawCover(images[i],1);
  if(f>0&&images[i+1]&&i+1!==NB)drawCover(images[i+1],f);}
 const si=STATIONS.findIndex(s=>s.sentence);
 bigSentence.style.opacity=Math.max(0,1-Math.abs(t-si)*1.6);
 sideText.style.visibility=STATIONS[Math.round(t)].sentence?"hidden":"visible";}
const dotsWrap=document.getElementById("progress-dots");
const dots=STATIONS.map((s,i)=>{const d=document.createElement("div");
 d.className="dot";d.style.right=(i/(STATIONS.length-1)*100)+"%";
 dotsWrap.appendChild(d);return d;});
let shown=-1;
function showText(i){if(i===shown)return;shown=i;const s=STATIONS[i];
 if(!s.sentence){
  document.getElementById("st-year").textContent=s.year;
  document.getElementById("st-age").textContent=s.age?(s.age.startsWith("عندي")?s.age:"كان عندي "+s.age):"";
  document.getElementById("st-title").textContent=s.title;
  document.getElementById("st-body").textContent=s.body;
  sideText.style.right=i%2?"auto":"5vw";sideText.style.left=i%2?"5vw":"auto";
  gsap.fromTo(sideText,{opacity:0,y:60},{opacity:1,y:0,duration:.9,ease:"power4.out"});}
 dots.forEach((d,j)=>{d.classList.toggle("active",j===i);d.classList.toggle("done",j<i);});}
function start(){
 document.getElementById("loader").classList.add("done");
 const lenis=new Lenis({lerp:.09});
 lenis.on("scroll",ScrollTrigger.update);
 gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 const state={t:0};
 gsap.to(state,{t:STATIONS.length-1,ease:"none",scrollTrigger:{
  trigger:"#story",start:"top top",end:"+="+(STATIONS.length*190)+"%",
  pin:true,scrub:.6,
  onUpdate(self){current=state.t;draw(state.t);showText(Math.round(state.t));
   if(state.t>NB+.05&&shown===NB&&!showText.nb2){showText.nb2=true;
    document.getElementById("st-title").textContent="نموذج للنوتة";
    document.getElementById("st-body").textContent="دي النوتة اللي اشتغلت عليها بمساعدة صاحبي أحمد زهران، وبعنا منها أكتر من 300 نسخة حول مصر كلها.";
    gsap.fromTo(sideText,{opacity:0,y:60},{opacity:1,y:0,duration:.9,ease:"power4.out"});}
   if(state.t<=NB+.05)showText.nb2=false;
   document.getElementById("progress-fill").style.width=(self.progress*100)+"%";}}});
 draw(0);showText(0);
}
