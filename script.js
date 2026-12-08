const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections gently as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-lead, .about-detail, .skill-card, .project-card, .education-card, .interest-grid div"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((element) => observer.observe(element));

if (window.lucide) lucide.createIcons();

// Pointer-driven 3D tilt for the profile card and skill cards.
const heroVisual=document.getElementById("heroVisual");
const heroCard=document.getElementById("heroCard");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer=window.matchMedia("(pointer: fine)").matches;
if(heroVisual&&heroCard&&!reduceMotion&&finePointer){
 heroVisual.addEventListener("pointermove",(event)=>{const r=heroVisual.getBoundingClientRect();const x=(event.clientX-r.left)/r.width-.5;const y=(event.clientY-r.top)/r.height-.5;heroCard.style.transform=`rotateY(${-12+x*20}deg) rotateX(${7-y*16}deg) rotateZ(2deg) translateZ(12px)`;});
 heroVisual.addEventListener("pointerleave",()=>{heroCard.style.transform="rotateY(-12deg) rotateX(7deg) rotateZ(2deg)";});
}
if(!reduceMotion&&finePointer){document.querySelectorAll(".tilt-card").forEach(card=>{card.addEventListener("pointermove",event=>{const r=card.getBoundingClientRect();const x=(event.clientX-r.left)/r.width-.5;const y=(event.clientY-r.top)/r.height-.5;card.style.transform=`translateY(-6px) rotateX(${-y*7}deg) rotateY(${x*8}deg)`;});card.addEventListener("pointerleave",()=>{card.style.transform="";});});}

// 3D project gallery: a perspective corridor of framed project covers.
const gallery = document.querySelector(".gallery-shell");
const galleryCards = [...document.querySelectorAll(".gallery-card")];
const galleryCounter = document.getElementById("galleryCounter");
const projectData = {
  eventsphere: {
    title:"EventSphere — Cloud-Native Event Management",
    description:"A full-stack event discovery and ticket-booking platform that combines attendee workflows with organizer and admin tools, QR tickets, and deployment observability.",
    features:["Search and filter events by city, category, and title","JWT authentication with attendee, organizer, and admin roles","Transactional ticket inventory, booking references, and QR-code tickets","Docker, Kubernetes manifests, Helm chart, GitHub Actions, Prometheus metrics, and Grafana dashboard"],
    tech:["React","Vite","Node.js","Express","PostgreSQL","JWT","Docker","Kubernetes","Helm","GitHub Actions","Prometheus","Grafana"],
    link:"https://github.com/Tadisetty-Mohithsai"
  },
  tenantshield: {
    title:"TenantShield — Multi-Tenant Export Authorization",
    description:"A multi-tenant application prototype focused on controlling data-export access through tenant-aware roles and authenticated backend APIs.",
    features:["Tenant-aware access model","Role-based permissions for tenant admins, data managers, and viewers","FastAPI backend with PostgreSQL persistence","Containerized local development using Docker Compose"],
    tech:["React","FastAPI","PostgreSQL","Docker Compose","JWT","RBAC"],
    link:"https://github.com/Tadisetty-Mohithsai"
  },
  cinematch: {
    title:"CineMatch AI — Movie & TV Discovery",
    description:"A movie and television discovery application with search, genre filtering, title details, embedded trailers, and a personal favorites/watchlist experience.",
    features:["Search titles and filter by genre","View title details and embedded YouTube trailers","Save favorites and maintain a watchlist","Account registration and login with salted PBKDF2-HMAC-SHA256 password hashing"],
    tech:["React 19","Vite 7","FastAPI","SQLite","Python"],
    link:"https://github.com/Tadisetty-Mohithsai"
  },
  syntaxai: {
    title:"SyntaxAI — Local AI Python Syntax Correction",
    description:"A local-first Flask tool that detects Python syntax errors and uses an Ollama-hosted coding model to propose repairs, validating suggestions before presenting them.",
    features:["Python AST parsing with line and column error details","Local Ollama integration using Qwen2.5-Coder","Validate proposed fixes with ast.parse()","Fallback suggestions, recent analysis history, and corrected-code download"],
    tech:["Python","Flask","AST","Ollama","Qwen2.5-Coder","HTML","CSS","JavaScript"],
    link:"https://github.com/Tadisetty-Mohithsai"
  },
  music: {
    title:"Music Player — Desktop Audio Application",
    description:"A Python desktop music player with a custom Tkinter interface and practical playback, playlist, and audio-navigation controls.",
    features:["Play, pause, stop, next, previous, shuffle, repeat, and autoplay","Playlist management and volume control","Track duration and real-time progress display","Metadata and artwork support through audio libraries"],
    tech:["Python","Tkinter","Pygame","Pillow","Mutagen"],
    link:"https://github.com/Tadisettimohith/music"
  }
};
let activeProject = 0;
let dragStartX = null;
let dragMoved = false;
let autoGallery = null;
let pointerGestureTarget = null;
function renderGallery(){
  if(!galleryCards.length) return;
  const mobile = window.matchMedia("(max-width:760px)").matches;
  const spacing = mobile ? 168 : 248;
  galleryCards.forEach((card,index)=>{
    let diff = index-activeProject;
    const half = galleryCards.length/2;
    if(diff > half) diff -= galleryCards.length;
    if(diff < -half) diff += galleryCards.length;
    const abs = Math.abs(diff);
    const x = diff*spacing;
    const rotate = -diff*34;
    const z = -abs*145;
    const scale = Math.max(.58,1-abs*.13);
    card.style.transform = `translate3d(${x}px,${-abs*5}px,${z}px) rotateY(${rotate}deg) scale(${scale})`;
    card.style.zIndex = String(20-abs);
    card.style.opacity = abs>2 ? "0" : String(1-abs*.17);
    card.style.filter = abs===0 ? "brightness(1.08)" : `brightness(${Math.max(.48,1-abs*.2)})`;
    card.classList.toggle("is-active",index===activeProject);
    card.setAttribute("aria-pressed",String(index===activeProject));
    card.style.pointerEvents = abs>2 ? "none" : "auto";
  });
  galleryCounter.textContent = `${String(activeProject+1).padStart(2,"0")} / ${String(galleryCards.length).padStart(2,"0")}`;
  const key = galleryCards[activeProject].dataset.project;
  const data = projectData[key];
  document.getElementById("detailIndex").textContent = `PROJECT ${String(activeProject+1).padStart(2,"0")} / ${String(galleryCards.length).padStart(2,"0")}`;
  document.getElementById("detailTitle").textContent = data.title;
  document.getElementById("detailDescription").textContent = data.description;
  document.getElementById("detailFeatures").innerHTML = data.features.map(item=>`<li>${item}</li>`).join("");
  document.getElementById("detailTech").innerHTML = data.tech.map(item=>`<span>${item}</span>`).join("");
  document.getElementById("detailLink").href = data.link;
}
function moveGallery(step){
  activeProject=(activeProject+step+galleryCards.length)%galleryCards.length;
  renderGallery();
}
const prevButton=document.getElementById("galleryPrev");
const nextButton=document.getElementById("galleryNext");
[prevButton,nextButton].forEach((button)=>button?.addEventListener("pointerdown",(event)=>{
  event.stopPropagation();
  if(autoGallery) clearInterval(autoGallery);
}));
prevButton?.addEventListener("click",(event)=>{event.preventDefault();event.stopPropagation();moveGallery(-1);});
nextButton?.addEventListener("click",(event)=>{event.preventDefault();event.stopPropagation();moveGallery(1);});

galleryCards.forEach((card,index)=>card.addEventListener("click",(event)=>{
  event.stopPropagation();
  if(dragMoved){dragMoved=false;return;}
  const wasActive=index===activeProject;
  activeProject=index;
  renderGallery();
  if(!wasActive) document.getElementById("projectDetail").scrollIntoView({behavior:"smooth",block:"nearest"});
}));

if(gallery){
  gallery.addEventListener("pointerdown",event=>{
    // Do not let the gallery's drag gesture capture the arrow buttons.
    if(event.target.closest(".gallery-controls")) return;
    if(!event.target.closest(".gallery-card") && event.target!==gallery) return;
    dragStartX=event.clientX;
    dragMoved=false;
    pointerGestureTarget=event.target;
    gallery.classList.add("is-dragging");
    try{gallery.setPointerCapture(event.pointerId);}catch(_){}
    if(autoGallery) clearInterval(autoGallery);
  });
  gallery.addEventListener("pointerup",event=>{
    if(dragStartX===null)return;
    const delta=event.clientX-dragStartX;
    if(Math.abs(delta)>35){moveGallery(delta<0?1:-1);dragMoved=true;}
    dragStartX=null;
    pointerGestureTarget=null;
    gallery.classList.remove("is-dragging");
    startAutoGallery();
  });
  gallery.addEventListener("pointercancel",()=>{
    dragStartX=null;pointerGestureTarget=null;gallery.classList.remove("is-dragging");startAutoGallery();
  });
  gallery.addEventListener("wheel",event=>{
    if(Math.abs(event.deltaY)>8){moveGallery(event.deltaY>0?1:-1);}
  },{passive:true});
  gallery.addEventListener("mouseenter",()=>{if(autoGallery)clearInterval(autoGallery);});
  gallery.addEventListener("mouseleave",startAutoGallery);
}
function startAutoGallery(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(autoGallery)clearInterval(autoGallery);
  autoGallery=setInterval(()=>moveGallery(1),4800);
}
window.addEventListener("resize",renderGallery);
renderGallery();
startAutoGallery();
if(window.lucide)lucide.createIcons();

// Keyboard navigation while the project gallery or its controls are focused.
document.addEventListener("keydown",(event)=>{
  if(event.altKey||event.ctrlKey||event.metaKey) return;
  const active=document.activeElement;
  const inGallery=active?.closest?.(".gallery-shell") || active?.id==="galleryPrev" || active?.id==="galleryNext";
  if(!inGallery) return;
  if(event.key==="ArrowLeft"){event.preventDefault();moveGallery(-1);}
  if(event.key==="ArrowRight"){event.preventDefault();moveGallery(1);}
});
