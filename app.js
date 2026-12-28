const fmt=n=>Math.round(n).toLocaleString();
function animate(el,target){if(!el)return;const s=performance.now();const tick=t=>{const p=Math.min(1,(t-s)/1300);el.textContent=fmt(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
async function count(path){const r=await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/'+path+'?t='+Date.now());return (await r.text()).split('\n').filter(Boolean).length}
async function refresh(){try{const ex=await count('training/cloud-examples.jsonl');animate(document.querySelector('#examples'),ex);const mini=document.querySelector('#miniExamples');if(mini)mini.textContent=fmt(ex)+' examples';animate(document.querySelector('#docs'),await count('training/cloud-docs.jsonl'));const t=await(await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/training/topics.json?t='+Date.now())).json();animate(document.querySelector('#topics'),t.length)}catch(e){}}
refresh();setInterval(refresh,30000);
if(window.Lenis){const lenis=new Lenis({duration:1.25,smoothWheel:true});function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update)}
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
gsap.from('.hero-copy > *',{y:44,opacity:0,duration:1.1,stagger:.1,ease:'power3.out'});
gsap.to('#deck',{rotateX:2,rotateY:-3,rotateZ:0,y:-30,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
gsap.utils.toArray('.float-card').forEach((el,i)=>gsap.fromTo(el,{y:90,opacity:0},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'70% top',scrub:1}}));
gsap.utils.toArray('.story-cards article,.stats div,.bento article,.pricing article').forEach(el=>gsap.from(el,{y:80,opacity:0,rotateX:8,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
}
