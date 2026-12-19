const svg=document.querySelector('.dial svg'),needle=document.getElementById('needle'),NS='http://www.w3.org/2000/svg';
const ticks=[];
for(let c=-50;c<=50;c+=2.5){const l=document.createElementNS(NS,'line'),big=c%12.5===0;
 l.setAttribute('x1',200);l.setAttribute('x2',200);l.setAttribute('y1',12);l.setAttribute('y2',big?40:27);l.setAttribute('stroke-width',3);
 l.setAttribute('transform',`rotate(${c*2.7} 200 200)`);svg.insertBefore(l,needle);ticks.push([c,l])}
const $=s=>document.querySelector(s),buttons=[...document.querySelectorAll('.chips button')],fr=document.documentElement.lang==='fr';
const minus='\u2212';
function pick(b){const c=+b.dataset.cents,s=+b.dataset.semi;
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
 const r=document.documentElement.style;r.setProperty('--ground',b.style.getPropertyValue('--g'));r.setProperty('--accent',b.style.getPropertyValue('--a'));
 $('meta[name=theme-color]').content=b.style.getPropertyValue('--g');
 needle.style.transform=`rotate(${c*2.7}deg)`;
 ticks.forEach(([t,l])=>l.classList.toggle('on',c<0?t>=c&&t<=0:c>0&&t<=c&&t>=0));
 $('.hz').textContent=Math.round(440*2**(c/1200));
 $('.semi').textContent=s?(s<0?minus:'+')+Math.abs(s)+(fr?' demi-ton':' semitone'):'';
 $('.mood b').textContent=b.textContent;$('.mood span').textContent=b.dataset.line}
buttons.forEach(b=>b.addEventListener('click',()=>{pick(b);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}));
pick(buttons[0]);
