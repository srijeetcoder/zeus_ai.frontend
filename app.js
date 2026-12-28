const fmt=n=>Math.round(n).toLocaleString();
function animate(el,target){const start=performance.now();const tick=t=>{const p=Math.min(1,(t-start)/1200);el.textContent=fmt(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
async function count(path){const r=await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/'+path+'?t='+Date.now());return (await r.text()).split('\n').filter(Boolean).length}
async function refresh(){try{animate(examples,await count('training/cloud-examples.jsonl'));animate(docs,await count('training/cloud-docs.jsonl'));const t=await(await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/training/topics.json?t='+Date.now())).json();animate(topics,t.length)}catch(e){}}
refresh();setInterval(refresh,30000);

const explode=document.querySelector('#explode'),layers=[...document.querySelectorAll('.layer')],explodeText=document.querySelector('#explodeText');
addEventListener('scroll',()=>{const r=explode.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));layers.forEach((el,i)=>{const d=(i-2)*p*150;el.style.transform=`translate(-50%,calc(-50% + ${d}px)) rotateX(${p*18}deg) scale(${1-Math.abs(i-2)*p*.04})`});explodeText.textContent=p<.33?'One secure desktop AI. Five layers working as one.':p<.7?'Core, router, memory, verifier and vault separate.':'Every layer verified. Every action approved.'},{passive:true});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.18});
document.querySelectorAll('.grid article,.stats div,.steps div').forEach(el=>io.observe(el));

const hero=document.querySelector('.hero'),rise=[...document.querySelectorAll('.rise-features article')];
addEventListener('scroll',()=>{const p=Math.min(1,Math.max(0,scrollY/(hero.offsetHeight-innerHeight)));rise.forEach((el,i)=>{const q=Math.min(1,Math.max(0,p*1.6-i*.14));el.style.opacity=q;el.style.transform=`translateY(${(1-q)*90}px) rotateX(${(1-q)*35}deg)`})},{passive:true});
