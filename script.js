gsap.registerPlugin(ScrollTrigger);

/* HERO */
gsap.from(".title span", {
  y:160,
  opacity:0,
  stagger:0.25,
  duration:1.8,
  ease:"power4.out"
});

/* SECTIONS */
gsap.utils.toArray(".section").forEach(section=>{
  gsap.from(section,{
    scrollTrigger:{
      trigger:section,
      start:"top 80%"
    },
    y:120,
    opacity:0,
    duration:1.3
  });
});

/* EXPERIENCE – CINEMATIC */
gsap.utils.toArray(".journey-card").forEach(card=>{
  gsap.to(card,{
    scrollTrigger:{
      trigger:card,
      start:"top 80%"
    },
    opacity:1,
    filter:"blur(0px)",
    clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)",
    y:0,
    duration:1.8,
    ease:"power4.out"
  });
});

/* MAGNETIC HOVER */
document.querySelectorAll(".journey-card").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)/10;
    const y=(e.clientY-r.top-r.height/2)/10;
    gsap.to(card,{
      x:x,y:y,rotateX:-y,rotateY:x,duration:0.6
    });
  });
  card.addEventListener("mouseleave",()=>{
    gsap.to(card,{
      x:0,y:0,rotateX:0,rotateY:0,duration:1.2,ease:"elastic.out(1,0.4)"
    });
  });
});

/* CANVAS BACKGROUND */
const canvas=document.getElementById("bg");
const ctx=canvas.getContext("2d");
function resize(){
  canvas.width=innerWidth;
  canvas.height=innerHeight;
}
resize();
addEventListener("resize",resize);

let t=0;
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<140;i++){
    ctx.beginPath();
    ctx.arc(
      Math.sin(t+i)*canvas.width/2+canvas.width/2,
      Math.cos(t+i*1.3)*canvas.height/2+canvas.height/2,
      1.2,0,Math.PI*2
    );
    ctx.fillStyle="rgba(0,245,255,0.6)";
    ctx.fill();
  }
  t+=0.0025;
  requestAnimationFrame(animate);
}
animate();
/* PROJECTS – INTERACTION */
document.querySelectorAll(".project-card").forEach(card=>{
  const btn = card.querySelector(".project-title");
  const content = card.querySelector(".project-content");

  btn.addEventListener("click",()=>{
    const active = card.classList.contains("active");

    document.querySelectorAll(".project-card").forEach(c=>{
      c.classList.remove("active");
      gsap.to(c.querySelector(".project-content"),{
        height:0,
        paddingTop:0,
        paddingBottom:0,
        duration:0.5,
        ease:"power2.inOut"
      });
    });

    if(!active){
      card.classList.add("active");
      gsap.to(content,{
        height:"auto",
        paddingTop:30,
        paddingBottom:30,
        duration:0.8,
        ease:"power4.out"
      });
    }
  });
});

/* =======================
   EDUCATION ANIMATION
======================= */

gsap.utils.toArray(".edu-card").forEach((card,i)=>{
  gsap.to(card,{
    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    },
    opacity:1,
    x:0,
    scale:1,
    filter:"blur(0px)",
    duration:1.6,
    delay:i*0.15,
    ease:"power4.out"
  });
});

/* Magnetic hover */
document.querySelectorAll(".edu-card").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)/14;
    const y=(e.clientY-r.top-r.height/2)/14;
    gsap.to(card,{
      x:x,y:y,rotateX:-y,rotateY:x,duration:0.5
    });
  });
  card.addEventListener("mouseleave",()=>{
    gsap.to(card,{
      x:0,y:0,rotateX:0,rotateY:0,
      duration:1.2,ease:"elastic.out(1,0.4)"
    });
  });
});

/* =======================
   QUALITÉS & ASSOCIATIONS
======================= */

/* Association cinematic reveal */
gsap.to(".association-card",{
  scrollTrigger:{
    trigger:".association-card",
    start:"top 80%"
  },
  opacity:1,
  scale:1,
  rotateX:0,
  filter:"blur(0px)",
  duration:1.8,
  ease:"power4.out"
});

/* Qualities stagger */
gsap.utils.toArray(".quality").forEach((q,i)=>{
  gsap.to(q,{
    scrollTrigger:{
      trigger:q,
      start:"top 85%"
    },
    opacity:1,
    y:0,
    duration:1.2,
    delay:i*0.2,
    ease:"power4.out"
  });
});

/* Magnetic hover */
document.querySelectorAll(".quality").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)/12;
    const y=(e.clientY-r.top-r.height/2)/12;
    gsap.to(card,{
      x:x,y:y,rotateX:-y,rotateY:x,duration:0.4
    });
  });
  card.addEventListener("mouseleave",()=>{
    gsap.to(card,{
      x:0,y:0,rotateX:0,rotateY:0,
      duration:1.1,ease:"elastic.out(1,0.4)"
    });
  });
});

/* =======================
   PHOTO PROFIL ANIMATION
======================= */

gsap.to(".profile-wrapper",{
  opacity:1,
  filter:"blur(0px)",
  scale:1,
  duration:2,
  delay:0.8,
  ease:"power4.out"
});

/* Magnetic hover */
const photo = document.querySelector(".profile-wrapper");

photo.addEventListener("mousemove",e=>{
  const r=photo.getBoundingClientRect();
  const x=(e.clientX-r.left-r.width/2)/10;
  const y=(e.clientY-r.top-r.height/2)/10;
  gsap.to(photo,{
    x:x,
    y:y,
    rotateX:-y,
    rotateY:x,
    duration:0.5
  });
});

photo.addEventListener("mouseleave",()=>{
  gsap.to(photo,{
    x:0,
    y:0,
    rotateX:0,
    rotateY:0,
    duration:1.2,
    ease:"elastic.out(1,0.4)"
  });
});

/* =======================
   MENU – SCROLL FLUIDE
======================= */

document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",e=>{
    e.preventDefault();
    const target=document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  });
});

document.querySelectorAll(".skill-header").forEach(btn => {
  btn.addEventListener("click", () => {
    const box = btn.parentElement;
    box.classList.toggle("active");
  });
});

/* PROJECTS – AUTO REVEAL */
gsap.utils.toArray(".project-card").forEach((card,i)=>{
  gsap.to(card,{
    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    },
    opacity:1,
    y:0,
    duration:1.4,
    delay:i*0.15,
    ease:"power4.out",
    onComplete:()=>card.classList.add("visible")
  });
});

