var S=[["Adult haircut","Cut and finish",230],["Kids haircut","Same careful cut for your child",230],["Chiskop","Clean, buzzed, low-maintenance",150],["Beard shave","Trim or razor-clean",50],["Beard tint","Match your hair or contrast it",100],["Black dye","Darken or cover grey",100],["Bleach or colour","",150],["Cut and enhancement","",250],["Cut and dye","",310],["Cut and grey colour","",450]];
var st={svc:[],day:null,time:null};
var $=function(i){return document.getElementById(i)};
function now(){var p={},f=new Intl.DateTimeFormat('en-ZA',{timeZone:'Africa/Johannesburg',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());f.forEach(function(x){p[x.type]=x.value});return{y:+p.year,m:+p.month,d:+p.day,wd:p.weekday,min:(+p.hour%24)*60+ +p.minute}}
var N=now(),MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function closeAt(wd){return(wd==='Sat'||wd==='Sun')?960:1080}
if($('svc')){
var svc=$('svc');
S.forEach(function(s,i){var l=document.createElement('label');l.innerHTML='<input type="checkbox" value="'+i+'"><span>'+s[0]+(s[1]?'<small>'+s[1]+'</small>':'')+'</span><em>R'+s[2]+'</em>';svc.appendChild(l)});
svc.addEventListener('change',function(){st.svc=[].slice.call(svc.querySelectorAll('input:checked')).map(function(x){return+x.value});up()});
var days=$('days'),base=new Date(Date.UTC(N.y,N.m-1,N.d)),D=[];
for(var i=0;i<8;i++){var d=new Date(base.getTime()+i*864e5);D.push({wd:WD[d.getUTCDay()],d:d.getUTCDate(),m:MN[d.getUTCMonth()],today:i===0});
var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<small>'+(i===0?'Today':D[i].wd)+'</small>'+D[i].d+' '+D[i].m;b.dataset.i=i;days.appendChild(b)}
days.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.day=+b.dataset.i;st.time=null;[].forEach.call(days.children,function(x){x.setAttribute('aria-pressed',x===b)});slots();up()});
function slots(){var t=$('times');t.innerHTML='';var D0=D[st.day],last=closeAt(D0.wd)-60;$('tl').textContent='Available times on '+D0.wd+' '+D0.d+' '+D0.m;
for(var m=540;m<=last;m+=60){var b=document.createElement('button');b.type='button';var h=('0'+m/60).slice(-2)+':00';b.textContent=h;b.dataset.t=h;b.setAttribute('aria-pressed','false');if(D0.today&&m<=N.min+30)b.disabled=true;t.appendChild(b)}
if(!t.querySelector('button:not(:disabled)'))$('tl').textContent='No more times today. Try another day.'}
$('times').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;st.time=b.dataset.t;[].forEach.call($('times').children,function(x){x.setAttribute('aria-pressed',x===b)});up()});
$('nm').addEventListener('input',up);$('ph').addEventListener('input',up);
try{var y=JSON.parse(localStorage.getItem('si-you'));if(y){$('nm').value=y[0];$('ph').value=y[1]}}catch(e){}
var q=new URLSearchParams(location.search).get('s'),pre=q===null?null:svc.querySelector('input[value="'+(+q)+'"]');
if(pre){pre.checked=true;st.svc=[+q]}
$('bn').addEventListener('click',function(){var el=st.day===null||!st.time?$('days'):$('nm');el.parentNode.scrollIntoView({behavior:'smooth'})});
new IntersectionObserver(function(e){$('bar').classList.toggle('away',e[0].isIntersecting)}).observe($('go'));
function up(){var tot=0,n=[];st.svc.forEach(function(i){tot+=S[i][2];n.push(S[i][0])});
$('sS').textContent=n.length?n.join(', '):'None selected';$('sP').textContent='R'+tot;
var D0=st.day!==null?D[st.day]:null;$('sD').textContent=D0?D0.wd+' '+D0.d+' '+D0.m:'Not chosen';$('sT').textContent=st.time||'Not chosen';
var nm=$('nm').value.trim(),ph=$('ph').value.trim(),phOk=ph.replace(/\D/g,'').length>=10,ok=n.length&&D0&&st.time&&nm&&phOk,go=$('go');
var need=!n.length?'Choose at least one service.':!D0?'Choose a day.':!st.time?'Choose a time.':!nm?'Add your name.':!phOk?'Add a cell number with 10 digits.':'';
$('bar').hidden=!n.length;$('bt').textContent='R'+tot;$('bc').textContent=n.length+(n.length===1?' service':' services');
try{localStorage.setItem('si-you',JSON.stringify([$('nm').value,$('ph').value]))}catch(e){}
go.setAttribute('aria-disabled',!ok);
if(ok){var msg='Hi Silvester Icut, I’d like to book.\nName: '+nm+'\nCell: '+ph+'\nServices: '+n.join(', ')+'\nDate: '+D0.wd+' '+D0.d+' '+D0.m+'\nTime: '+st.time+'\nTotal: R'+tot;go.href='https://wa.me/27620939519?text='+encodeURIComponent(msg);go.target='_blank';go.rel='noopener';$('hint').textContent='Opens WhatsApp with your booking ready to send. We’ll confirm your time.'}
else{go.removeAttribute('href');$('hint').textContent=need}}
up();
}
if($('st')){
var on=N.min>=540&&N.min<closeAt(N.wd);
$('dot').className='dot'+(on?' on':'');
$('st').textContent=on?'Open now, until '+(closeAt(N.wd)===1080?'18:00':'16:00'):'Closed now. Open daily from 09:00';
}

var mb=$('mbtn'),menu=$('menu');
function setMenu(open){menu.hidden=!open;mb.setAttribute('aria-expanded',open);mb.lastElementChild.textContent=open?'✕':'☰'}
mb.addEventListener('click',function(){setMenu(menu.hidden)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',function(e){if(!e.target.closest('.nav'))setMenu(false)});
