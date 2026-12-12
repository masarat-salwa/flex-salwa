window.FLEXPLAY=(function(){const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let ov,S,state={};const L=["أ","ب","ج","د"];const LAD=[100,200,500,1000,5000,10000,50000,100000,500000,1000000];
function shell(inner){ov.querySelector(".pbody").innerHTML=inner;}
function open(s){S=s;state={};close();ov=document.createElement("div");ov.className="player f-"+s.fk;
 ov.innerHTML='<div class="phead"><b>'+s.id+'. '+esc(s.t)+'</b><span><button class="pb" id="pfs">⛶ ملء الشاشة</button><button class="pb" id="pclose">✕ إغلاق</button></span></div><div class="pbody"></div>';document.body.appendChild(ov);document.body.classList.add("noscroll");
 ov.querySelector("#pclose").onclick=close;ov.querySelector("#pfs").onclick=()=>{if(!document.fullscreenElement)ov.requestFullscreen&&ov.requestFullscreen().catch(()=>{});else document.exitFullscreen();};
 ov.addEventListener("click",onClick);({M:mStart,S:sNode,W:wStep,D:dCard,B:bStart,F:fStart})[s.fk](0);}
function close(){if(ov){ov.remove();ov=null;}document.body.classList.remove("noscroll");if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}
function onClick(e){const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(S.fk=="M"){if(a=="ans")mAns(+v);if(a=="next")mQ(state.i+1);if(a=="l50")m50();if(a=="lask")mAsk();if(a=="lsw")mSw();if(a=="restart")mStart();}
 if(S.fk=="S"){if(a=="go")sNode(v);}
 if(S.fk=="W"){if(a=="w")wStep(+v);}
 if(S.fk=="D"){if(a=="dv")dVote(v);if(a=="dn")dCard(+v);}
 if(S.fk=="B"){if(a=="round")bRound(+v);if(a=="vote"){state.votes[v]++;bVotes();}if(a=="bt")bTimer(v);}
 if(S.fk=="F"){if(a=="fs")fStep(+v);if(a=="load"){const f=ov.querySelector(".vid");if(location.protocol=="http:"||location.protocol=="https:"){f.innerHTML='<iframe src="https://www.youtube.com/embed/'+S.v+'?rel=0&modestbranding=1&playsinline=1" title="YouTube" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';}else{window.open("https://www.youtube.com/watch?v="+S.v,"_blank","noopener");}}}}
// Millionaire
function mStart(){state={i:0,score:0,used:{},qs:S.qs.map(q=>Object.assign({},q))};mQ(0);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function mQ(i){if(i>=10){shell('<div class="mend"><img src="assets/art/08-format-millionaire.jpg" alt=""><h2>🎉 أحسنت! انتهت المسابقة</h2><p>الإجابات الصحيحة: '+state.score+' من 10 — رصيد الصف: '+(state.score?LAD[state.score-1].toLocaleString("ar-KW"):0)+' نقطة</p><button class="btn pri" data-a="restart">العب مرة أخرى</button></div>');window.flexConfetti&&flexConfetti("🏆 أحسنتم!");return;}
 state.i=i;const q=state.qs[i];state.opts=shuffle([q.a].concat(q.w));state.lock=false;state.hidden=[];
 shell('<div class="mill"><div class="mmain"><div class="mq"><small>السؤال '+(i+1)+' من 10</small><h2>'+esc(q.q)+'</h2></div><div class="mopts">'+state.opts.map((o,k)=>'<button class="mo" data-a="ans" data-v="'+k+'"><span>'+L[k]+'</span>'+esc(o)+'</button>').join("")+'</div><div class="mlife"><button data-a="l50" '+(state.used.l50?"disabled":"")+'>✂ حذف إجابتين</button><button data-a="lask" '+(state.used.lask?"disabled":"")+'>🙋 اسأل الصف</button><button data-a="lsw" '+(state.used.lsw?"disabled":"")+'>🔄 تبديل السؤال</button></div><div id="mpoll"></div><div id="mmsg"></div></div><ol class="ladder" reversed>'+LAD.map((v,k)=>'<li class="'+(k==i?"cur":"")+(k<state.score?" ok":"")+'">'+(k+1)+' · '+v.toLocaleString("ar-KW")+'</li>').reverse().join("")+'</ol></div>');}
function mAns(k){if(state.lock)return;state.lock=true;const ok=state.opts[k]==state.qs[state.i].a;const bs=ov.querySelectorAll(".mo");bs.forEach((b,j)=>{if(state.opts[j]==state.qs[state.i].a)b.classList.add("right");});if(!ok)bs[k].classList.add("wrong");if(ok)state.score++;
 ov.querySelector("#mmsg").innerHTML='<p class="'+(ok?"good":"bad")+'">'+(ok?"✔ إجابة صحيحة! أحسنت":"✘ إجابة غير صحيحة — الإجابة الصحيحة: "+esc(state.qs[state.i].a))+'</p><button class="btn pri" data-a="next">'+(state.i<9?"السؤال التالي ←":"النتيجة النهائية")+'</button>';}
function m50(){state.used.l50=1;const q=state.qs[state.i];const wr=state.opts.map((o,j)=>j).filter(j=>state.opts[j]!=q.a);shuffle(wr).slice(0,2).forEach(j=>{const b=ov.querySelectorAll(".mo")[j];b.disabled=true;b.classList.add("gone");});ov.querySelector('[data-a="l50"]').disabled=true;}
function mAsk(){state.used.lask=1;const q=state.qs[state.i];let rest=100;const c=45+Math.floor(Math.random()*30);rest-=c;const vals=state.opts.map(o=>o==q.a?c:0);const others=vals.map((v,j)=>j).filter(j=>!vals[j]);others.forEach((j,ix)=>{const v=ix==others.length-1?rest:Math.floor(Math.random()*rest);vals[j]=v;rest-=v;});
 ov.querySelector("#mpoll").innerHTML='<div class="poll">'+vals.map((v,j)=>'<div><span>'+L[j]+'</span><i style="height:'+v+'%"></i><b>'+v+'%</b></div>').join("")+'</div><small>تصويت تقريبي — يمكن للمعلم أيضًا جمع أصوات الصف بالأيدي.</small>';ov.querySelector('[data-a="lask"]').disabled=true;}
function mSw(){state.used.lsw=1;const pool=FLEX.filter(x=>x.fk=="M"&&x.id!=S.id);const o=pool[Math.floor(Math.random()*pool.length)];state.qs[state.i]=Object.assign({},o.qs[state.i]);const sc=state.score;mQ(state.i);state.score=sc;}
// Story
function sNode(id){id=String(id);let txt,ch=[],end=false,img=S.img;const a=S.a,b=S.b;
 if(id=="0"){txt=S.s;ch=[["A",S.c[0]],["B",S.c[1]]];img="09-format-story";}
 else if(id=="A"||id=="B"){const n=id=="A"?a:b;txt=n[0];ch=[[id+"1",n[1]],[id+"2",n[2]]];}
 else{const n=id[0]=="A"?a:b;txt=n[id[1]=="1"?3:4];end=true;}
 const path=(id=="0"?"البداية":id.length==1?"المفترق الثاني":"النهاية");
 shell('<div class="story"><div class="sframe"><img src="assets/art/'+img+'.jpg" alt=""><div class="bubble"><small>'+path+'</small><p>'+esc(txt)+'</p></div></div>'+(end?'<div class="moral"><h3>💡 العبرة</h3><p>'+esc(S.m)+'</p><p class="muted">ناقش مع الصف: هل كانت هذه النهاية الأفضل؟ ماذا لو اخترنا مسارًا آخر؟</p><div class="row"><button class="btn pri" data-a="go" data-v="0">↺ جرّب مسارًا آخر</button></div></div>':'<div class="choices"><p><b>اختر ماذا تفعل:</b></p>'+ch.map((c,k)=>'<button class="chb" data-a="go" data-v="'+c[0]+'">'+(k?"ب":"أ")+') '+esc(c[1])+'</button>').join("")+'</div>')+'</div>');}
// Workshop
function wStep(i){const st=S.st;const N=st.length+4;let body;const IMG="assets/art/"+S.img+".jpg";
 if(i==0)body='<div class="wcov"><img src="'+IMG+'" alt=""><h2>🤖 دورة ذكاء اصطناعي: '+esc(S.t)+'</h2><p>'+esc(S.g)+'</p></div>';
 else if(i<=st.length)body='<div class="wslide"><img class="sbn" src="'+IMG+'" alt=""><div class="wn">'+i+'</div><h2>'+esc(st[i-1][0])+'</h2><p>'+esc(st[i-1][1])+'</p></div>';
 else if(i==st.length+1){const c=S.cmp;body='<div class="vcmp"><div class="wbanner"><img src="'+IMG+'" alt=""><span>'+esc(S.t)+'</span></div><h2>'+esc(c.h)+'</h2><div class="vhead"><b class="b1">'+esc(c.a)+'</b><i></i><b class="b2">'+esc(c.b)+'</b></div>'+c.r.map(function(r){return '<div class="vrow"><div class="vbad">❌ '+esc(r[0])+'</div><div class="varr">←</div><div class="vgood">✅ '+esc(r[1])+'</div></div>'}).join("")+'</div>';}
 else if(i==st.length+2){body='<h2 class="glt">📖 شرح الجمل والمصطلحات</h2><div class="glgrid">'+S.gl.map(function(g){return '<div class="glc"><h3>'+esc(g[0])+'</h3><p>'+esc(g[1])+'</p><p class="eg">'+esc(g[2])+'</p></div>'}).join("")+'</div>';}
 else body='<div class="wslide ex"><h2>✋ التمرين العملي (15 دقيقة)</h2><p>'+esc(S.ex)+'</p><h3>💬 أسئلة للنقاش</h3><ul>'+(S.dq||[]).map(function(q){return "<li>"+esc(q)+"</li>"}).join("")+'</ul><p class="muted">استخدم مؤقّت الصف في الصفحة الرئيسية لضبط الوقت.</p></div>';
 shell(body+'<div class="wnav"><button class="btn" data-a="w" data-v="'+Math.max(0,i-1)+'" '+(i==0?"disabled":"")+'>→ السابق</button><span class="dots">'+Array.from({length:N},(_,k)=>'<i class="'+(k==i?"on":"")+'"></i>').join("")+'</span><button class="btn pri" data-a="w" data-v="'+Math.min(N-1,i+1)+'" '+(i==N-1?"disabled":"")+'>التالي ←</button></div>');}
// DYK
function dCard(i){state.i=i;state.score=state.score||0;if(i>=S.fs.length){shell('<div class="mend"><img src="assets/art/11-format-didyouknow.jpg" alt=""><h2>🌟 انتهت البطاقات!</h2><p>الآن تحدي «اصنع بطاقتك»: كل فريق يكتب معلومة مدهشة صحيحة ويختبر بها الصف.</p><button class="btn pri" data-a="dn" data-v="0">ابدأ من جديد</button></div>');return;}
 const f=S.fs[i];shell('<div class="dyk"><div class="dcard" id="dc"><div class="front"><small>هل تعلم؟ ('+(i+1)+'/'+S.fs.length+')</small><h2>'+esc(f.s)+'</h2><div class="row"><button class="btn tr" data-a="dv" data-v="1">✔ حقيقة</button><button class="btn my" data-a="dv" data-v="0">✘ خرافة</button></div></div><div class="back"></div></div></div>');}
function dVote(v){const f=S.fs[state.i];const ok=(v=="1")==f.t;const c=ov.querySelector("#dc");c.classList.add("flip");c.querySelector(".back").innerHTML='<h2>'+(f.t?"✔ حقيقة":"✘ خرافة")+'</h2><p class="'+(ok?"good":"bad")+'">'+(ok?"أحسنت! إجابتك صحيحة":"إجابة غير صحيحة")+'</p><p>'+esc(f.e)+'</p><button class="btn pri" data-a="dn" data-v="'+(state.i+1)+'">البطاقة التالية ←</button>';}
// Debate
const RND=[["الجولة الأولى: الافتتاحية",120],["الجولة الثانية: الرد والتفنيد",120],["الجولة الثالثة: الختام",60]];
function bStart(){state={votes:{p:0,c:0},r:0};bRound(-1);}
function bRound(r){state.r=r;clearInterval(state.ti);const head='<div class="deb"><h2>⚖ قضية المناظرة: «'+esc(S.t)+'»</h2><div class="dcols"><div class="dcol pro"><h3>👍 الفريق المؤيد</h3><ul>'+S.pro.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div><div class="dcol con"><h3>👎 الفريق المعارض</h3><ul>'+S.con.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div></div>';
 const rb='<div class="rounds">'+RND.map((x,k)=>'<button class="pill'+(k==r?' on':'')+'" data-a="round" data-v="'+k+'">'+x[0]+'</button>').join("")+'<button class="pill'+(r==3?' on':'')+'" data-a="round" data-v="3">🗳 التصويت والتحكيم</button></div>';
 let mid='';if(r>=0&&r<3)mid='<div class="btimer"><div class="clock" id="bclock">'+fmt(RND[r][1])+'</div><div class="row"><button class="btn pri" data-a="bt" data-v="p">ابدأ وقت المؤيد</button><button class="btn" data-a="bt" data-v="c">ابدأ وقت المعارض</button><button class="btn" data-a="bt" data-v="x">إيقاف</button></div></div>';
 if(r==3)mid='<div class="votes"><div><b>👍 المؤيد</b><span id="vp">'+state.votes.p+'</span><button class="btn" data-a="vote" data-v="p">+ صوت</button></div><div><b>👎 المعارض</b><span id="vc">'+state.votes.c+'</span><button class="btn" data-a="vote" data-v="c">+ صوت</button></div></div><table class="rub"><tr><th>معيار التحكيم</th><th>الدرجة</th></tr><tr><td>قوة الحجة ووضوحها</td><td>5</td></tr><tr><td>الأمثلة والأدلة</td><td>5</td></tr><tr><td>الالتزام بالوقت</td><td>5</td></tr><tr><td>أسلوب الإلقاء والثقة</td><td>5</td></tr><tr><td>احترام الفريق الآخر</td><td>5</td></tr></table>';
 if(r==-1)mid='<p class="muted">اختر الجولة لبدء مؤقتها. كل فريق يقدّم بطاقاته ويضيف حججه الخاصة.</p>';
 shell(head+rb+mid+'</div>');}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function bTimer(v){clearInterval(state.ti);if(v=="x")return;let s=RND[state.r][1];const c=ov.querySelector("#bclock");c.classList.remove("done");c.dataset.t=v=="p"?"المؤيد":"المعارض";state.ti=setInterval(()=>{s--;c.textContent=fmt(Math.max(0,s));if(s<=0){clearInterval(state.ti);c.classList.add("done");}},1000);}
function bVotes(){ov.querySelector("#vp").textContent=state.votes.p;ov.querySelector("#vc").textContent=state.votes.c;}
// Film
function fStart(){fStep(0);}
function fStep(i){const tabs=["قبل المشاهدة","المشاهدة","توقّف وتوقّع","بعد المشاهدة","النشاط الإبداعي"];let body;
 if(i==0)body='<h2>🎬 '+esc(S.t)+'</h2><p class="big">'+esc(S.pre)+'</p><p class="muted">'+esc(S.g)+'</p>';
 if(i==1)body='<div class="vid"><div class="vph"><img src="assets/art/'+S.img+'.jpg" alt="">'+((location.protocol=="http:"||location.protocol=="https:")?'<button class="btn pri big" data-a="load">▶ تشغيل الفيلم (يتطلب الإنترنت)</button>':'<a class="btn pri big" href="https://www.youtube.com/watch?v='+S.v+'" target="_blank" rel="noopener">▶ فتح الفيلم في يوتيوب</a>')+'</div></div><p>المصدر: '+esc(S.src)+' · <a href="https://www.youtube.com/watch?v='+S.v+'" target="_blank" rel="noopener">فتح الفيلم في يوتيوب ↗</a></p><p class="muted">بدون إنترنت؟ أكمل الحصة بأسئلة التوقع والنقاش والنشاط — الحصة تعمل كاملة دون الفيلم.</p>';
 if(i==2)body='<h2>⏸ توقّف وتوقّع</h2><ul class="qs">'+S.pause.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
 if(i==3)body='<h2>💬 نقاش ما بعد المشاهدة</h2><ul class="qs">'+S.post.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
 if(i==4)body='<h2>🎨 النشاط الإبداعي</h2><p class="big">'+esc(S.act)+'</p>';
 shell('<div class="film"><div class="rounds">'+tabs.map((t,k)=>'<button class="pill'+(k==i?' on':'')+'" data-a="fs" data-v="'+k+'">'+t+'</button>').join("")+'</div><div class="fbody">'+body+'</div></div>');}
return {open,close};})();