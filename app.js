const fmt=n=>Math.round(n).toLocaleString();
function animate(el,target){const start=performance.now();const tick=t=>{const p=Math.min(1,(t-start)/1200);el.textContent=fmt(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
async function count(path){const r=await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/'+path+'?t='+Date.now());return (await r.text()).split('\n').filter(Boolean).length}
async function refresh(){try{animate(examples,await count('training/cloud-examples.jsonl'));animate(docs,await count('training/cloud-docs.jsonl'));const t=await(await fetch('https://raw.githubusercontent.com/srijeetcoder/zeus.ai/main/training/topics.json?t='+Date.now())).json();animate(topics,t.length)}catch(e){}}
refresh();setInterval(refresh,30000);
