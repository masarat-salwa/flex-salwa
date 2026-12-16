(function(){
const P={s:"اجتماعية",v:"قيمية",e:"تربوية",r:"دينية",f:"ترفيهية",c:"تثقيفية"};
const PI={s:"02-pillar-social",v:"03-pillar-values",e:"04-pillar-educational",r:"05-pillar-religious",f:"06-pillar-entertainment",c:"07-pillar-cultural"};
const PC={s:"#7C3AED",v:"#0D9488",e:"#2563EB",r:"#9333EA",f:"#DB2777",c:"#0891B2"};
const F={M:"مسابقة تفاعلية (من سيربح المليون)",S:"قصة مصورة تفاعلية متشعبة",W:"دورات الذكاء الاصطناعي",D:"هل تعلم التفاعلية",B:"مناظرة طلابية",F:"أفلام قصيرة ونقاش (سينما فليكس)"};
const FS={M:"مسابقة",S:"قصة متشعبة",W:"دورة ذكاء اصطناعي",D:"هل تعلم",B:"مناظرة",F:"سينما فليكس"};
const FI={M:"08-format-millionaire",S:"09-format-story",W:"10-format-workshop",D:"11-format-didyouknow",B:"12-format-debate",F:"13-format-cinema"};
const XI=["14-teamwork","15-friendship","16-kindness","17-volunteering","18-national-day","19-ramadan-lanterns","20-eid","21-teachers-day","22-calligraphy","23-cyber-safety","24-time-management","25-public-speaking","26-leadership","27-creative-art","28-chess-strategy","29-sports-games","30-environment","31-entrepreneurship","32-critical-thinking","33-theater","34-space-science","35-cooking","36-reading-club","37-podcast","38-escape-room","39-gratitude-wall","40-celebration","01-hero-flex"];
const KW=[[/تطوع|الشاطئ/,"17-volunteering"],[/الوطني|التحرير|الكويت|تراث|1991|الغوص|اللؤلؤ|أبراج|الديوانية|بيتنا/,"18-national-day"],[/رمضان|الصيام|الصدقة/,"19-ramadan-lanterns"],[/العيد|الحج|الأضحى/,"20-eid"],[/المعلم|العلماء/,"21-teachers-day"],[/لغتي|اللغة|الخط العربي/,"22-calligraphy"],[/واتساب|الإلكترونية|الهاتف الذكي|المغلوطة|الألعاب الإلكترونية/,"23-cyber-safety"],[/الوقت|وقتي/,"24-time-management"],[/الإلقاء|العرض|الإقناع|التحدث/,"25-public-speaking"],[/فريق|الجماعي|الخلاف/,"14-teamwork"],[/الصداقة|الصحبة|صديق|زميل جديد/,"15-friendship"],[/الكلمة الطيبة|الاعتذار|التنمر|اللطف/,"16-kindness"],[/الحلم|الهدف|الاعتماد على النفس/,"26-leadership"],[/الأوريغامي|التراث الكويتي بين|الإبداعي/,"27-creative-art"],[/العقول|ألغاز|الذكية/,"28-chess-strategy"],[/الرياضة|البر/,"29-sports-games"],[/الماء|النظافة|فصلنا/,"30-environment"],[/ريال|المصروف|المال/,"31-entrepreneurship"],[/خرافات|التفكير|القانون|الغش|المسرب/,"32-critical-thinking"],[/المسرح|المطبخ المجنون/,"33-theater"],[/الفضاء|الكون|علماء مسلمون/,"34-space-science"],[/جسمي|نومك|الطعام/,"35-cooking"],[/الكتاب|قصص الأنبياء|السيرة|آلة الزمن/,"36-reading-club"],[/البودكاست|صحافة|الاستماع/,"37-podcast"],[/متحف|الامتحان|اللغز/,"38-escape-room"],[/الوالد|بر الوالدين|اتصال|شكر/,"39-gratitude-wall"]];
const MON={"9":"سبتمبر","10":"أكتوبر","11":"نوفمبر","12":"ديسمبر","1":"يناير","2":"فبراير","3":"مارس","4":"أبريل","5":"مايو"};
const AG={M:[[5,"تهيئة وتقسيم الصف إلى فرق وشرح قواعد المسابقة"],[25,"المسابقة التفاعلية: 10 أسئلة متدرجة مع وسائل المساعدة"],[10,"تحدي الفرق ونقاش القيم المستفادة من الأسئلة"],[5,"الختام: إعلان الفريق الفائز والتكريم"]],
S:[[5,"تهيئة: عرض صورة القصة وتوقّع الأحداث"],[25,"قراءة القصة التفاعلية والتصويت الجماعي عند كل مفترق"],[10,"العودة لاكتشاف المسار الآخر ومقارنة النهايات"],[5,"الختام: العبرة وبطاقة «ماذا لو كنت أنا؟»"]],
W:[[5,"تهيئة: سؤال افتتاحي مشوّق"],[17,"خطوات الدورة الخمس وبطاقة المقارنة وشرح المصطلحات"],[15,"التطبيق العملي في مجموعات"],[4,"عرض نتائج المجموعات"],[4,"النقاش والختام"]],
D:[[5,"تهيئة: تقسيم الفرق وبطاقات «حقيقة / خرافة»"],[20,"بطاقات «هل تعلم» التفاعلية مع الكشف والتعليق"],[15,"تحدي «اصنع بطاقتك»: كل فريق يكتب معلومة مدهشة صحيحة"],[5,"الختام: أكثر معلومة أدهشتك ولماذا"]],
B:[[5,"تهيئة: عرض القضية وتوزيع الفريقين (مع / ضد) ولجنة التحكيم"],[25,"جولات المناظرة: افتتاحية – رد – ختام لكل فريق"],[10,"تصويت الجمهور وتقييم لجنة التحكيم"],[5,"الختام: «ما الرأي الذي احترمته رغم اختلافي معه؟»"]],
F:[[5,"قبل المشاهدة: سؤال تهيئة"],[15,"مشاهدة الفيلم مع التوقف والتوقّع"],[15,"نقاش ما بعد المشاهدة ونشاط إبداعي"],[5,"مشاركة أعمال المجموعات"],[5,"الختام: الرسالة التي سأحملها معي"]]};
const ALL=[];let n=0;
["M","S","W","D","B","F"].forEach(fk=>{(FX[fk]||[]).forEach((x,i)=>{n++;const s=Object.assign({},x);s.id=n;s.fk=fk;s.i=i;
 const kw=KW.find(k=>k[0].test(x.t));s.img=x.img||kw?(x.img||kw[1]):(i%3==0?PI[s.p]:(i%3==1?FI[fk]:XI[(n*7)%XI.length]));
 s.prep=(fk=="W"&&x.m&&x.m!="بدون تحضير")||fk=="F"?"t":"n";
 if(fk=="M")s.qs=x.q.trim().split("\n").map(l=>{const a=l.split("|");return{q:a[0],a:a[1],w:a.slice(2)}});
 if(fk=="D")s.fs=x.f.trim().split("\n").map(l=>{const a=l.split("|");return{s:a[0],t:a[1]=="1",e:a[2]}});
 ALL.push(s);});});
window.FLEX=ALL;
const $=q=>document.querySelector(q);const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const st={p:"all",f:"all",pr:"all",cal:"all",q:""};
function mats(s){const base=["سبورة ذكية أو جهاز عرض لتشغيل الموقع"];
 if(s.fk=="M")base.push("جرس أو بطاقات رفع الإجابة للفرق (اختياري)","لوحة نقاط الفرق من الموقع");
 if(s.fk=="S")base.push("بطاقات تصويت (أ / ب) أو رفع الأيدي");
 if(s.fk=="W")base.push(s.m&&s.m!="بدون تحضير"?s.m:"لا يحتاج أدوات إضافية");
 if(s.fk=="D")base.push("بطاقتان لكل فريق: «حقيقة» و«خرافة»","أوراق صغيرة لتحدي «اصنع بطاقتك»");
 if(s.fk=="B")base.push("طاولتان للفريقين","مؤقّت الموقع لكل جولة","نموذج تحكيم (في ملف مفاتيح الإجابات)");
 if(s.fk=="F")base.push("اتصال بالإنترنت لعرض الفيلم أو تنزيله مسبقًا بالطرق المسموحة","مكبر صوت","أوراق وأقلام للنشاط الإبداعي");
 return base;}
function objs(s){return [s.g,"هدف عام (مشترك بين الحصص): تعزيز روح المشاركة والعمل الجماعي في جو ممتع","هدف عام (مشترك بين الحصص): تنمية مهارات التواصل والتفكير والتعبير عن الرأي باحترام"];}
function steps(s){const k=s.fk;
 if(k=="M")return["يقسّم المعلم الصف إلى فرق (2–6) ويسجلها في لوحة النقاط.","يعرض المسابقة من زر «ابدأ الحصة» ويقرأ السؤال بصوت مسموع.","يختار الفريق إجابته خلال 30 ثانية، ويمكنه استخدام وسائل المساعدة: حذف إجابتين، اسأل الصف، تبديل السؤال.","يتصاعد سلم النقاط مع كل إجابة صحيحة حتى السؤال العاشر.","بعد المسابقة: نقاش قصير حول قيمة مستفادة من ثلاثة أسئلة.","تكريم الفريق الفائز بالتصفيق ونجمة الحصة."];
 if(k=="S")return["يعرض المعلم المشهد الأول ويقرؤه بأسلوب قصصي مشوّق.","يصوّت الطلاب على أحد الخيارين، وينتقل العرض للمشهد التالي.","عند المفترق الثاني يتكرر التصويت حتى الوصول إلى النهاية.","يعود المعلم من زر «جرّب مسارًا آخر» لاكتشاف النهايات الأخرى.","نقاش: لماذا اختلفت النهايات؟ وما العبرة؟","يكتب كل طالب جملة «لو كنت مكان البطل لفعلت…»."];
 if(k=="W")return["يطرح المعلم السؤال الافتتاحي: "+(s.o||"ما علاقة هذا الموضوع بحياتنا اليومية؟"),"يعرض الخطوات الخمس مع صورة الدورة والأمثلة.","يعرض بطاقة المقارنة البصرية ويناقشها مع الطلاب.","يشرح الجمل والمصطلحات الأربعة مع مثال لكل منها.","ينفّذ الطلاب التمرين العملي في مجموعات: "+s.ex,"تعرض المجموعات نتائجها ثم يُناقش الصف أسئلة الختام."];
 if(k=="D")return["يوزّع المعلم بطاقتي «حقيقة / خرافة» على الفرق.","يعرض بطاقة «هل تعلم» ويمنح الفرق 20 ثانية للتصويت.","يضغط «اكشف» ويعلّق على المعلومة بشكل مشوّق.","تُحتسب نقطة لكل فريق أصاب.","تحدي «اصنع بطاقتك»: كل فريق يكتب معلومة مدهشة صحيحة ويختبر بها الآخرين.","ختام: أكثر معلومة أدهشت الصف."];
 if(k=="B")return["يعرض المعلم القضية ويقسّم الصف إلى فريق مؤيد وفريق معارض ولجنة تحكيم وجمهور.","يحصل كل فريق على بطاقات الحجج ويضيف إليها خلال 3 دقائق.","الجولة الأولى: افتتاحية لكل فريق (دقيقتان).","الجولة الثانية: رد وتفنيد (دقيقتان لكل فريق).","الجولة الثالثة: كلمة ختامية (دقيقة لكل فريق).","تصويت الجمهور من لوحة التصويت، وتقييم لجنة التحكيم وفق النموذج.","يؤكد المعلم أن الهدف احترام الرأي الآخر لا الانتصار."];
 if(k=="F")return["سؤال التهيئة: "+s.pre,"تشغيل الفيلم (مع التوقف عند منتصفه) وطرح أسئلة التوقع.","إكمال المشاهدة ثم نقاش أسئلة ما بعد المشاهدة.","النشاط الإبداعي: "+s.act,"مشاركة الأعمال وختام بالرسالة المستفادة."];}
window.FLEXH={P,F,FS,AG,mats,objs,steps,MON};
function card(s){return '<a class="card" href="#s/'+s.id+'"><div class="cimg"><img loading="lazy" src="assets/art/'+s.img+'.jpg" alt=""><span class="num">'+s.id+'</span></div><div class="cb"><div class="tags"><span class="tg" style="background:'+PC[s.p]+'">'+P[s.p]+'</span><span class="tg f">'+FS[s.fk]+'</span>'+(s.cal?'<span class="tg cal">📅 '+esc(MON[s.cal[0]]||s.cal[0])+'</span>':'')+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.g)+'</p><div class="meta">⏱ 45 دقيقة · '+(s.prep=="n"?"مواد الموقع تكفي":"يحتاج تحضيرًا (فيديو أو أدوات)")+'</div></div></a>';}
function filtered(){const q=st.q.trim();return ALL.filter(s=>(st.p=="all"||s.p==st.p)&&(st.f=="all"||s.fk==st.f)&&(st.pr=="all"||s.prep==st.pr)&&(st.cal=="all"||(st.cal=="any"?!!s.cal:(s.cal&&s.cal[0]==st.cal)))&&(!q||(s.t+s.g+(s.cal?s.cal[1]:"")+P[s.p]+F[s.fk]).includes(q)));}
window.flexFiltered=filtered;
function pills(key,opts){return opts.map(([v,l])=>'<button class="pill'+(st[key]==v?' on':'')+'" data-k="'+key+'" data-v="'+v+'">'+l+'</button>').join("");}
function home(){const calKeys=[...new Set(ALL.filter(s=>s.cal).map(s=>s.cal[0]))];
 const cnt={};ALL.forEach(s=>{cnt[s.p]=(cnt[s.p]||0)+1});
 return '<section class="hero"><img src="assets/art/01-hero-flex.jpg" alt=""><div class="hin"><h1>الحصة المرنة <span>Flex</span></h1><p class="stage" style="font-weight:700">مرحلة تأسيسية مشتركة</p><p>100 حصة إبداعية متكاملة (45 دقيقة) — اجتماعية، قيمية، تربوية، دينية، ترفيهية، تثقيفية — بلا تدريس، بكل متعة!</p><div class="hbtn"><a class="btn pri" href="#browse">تصفّح الأفكار</a><button class="btn" id="spinOpen">🎡 اختر حصة عشوائية</button></div></div></section>'+
 '<section class="pillars">'+Object.keys(P).map(k=>'<button class="pcard" data-pill="'+k+'"><img src="assets/art/'+PI[k]+'.jpg" alt=""><b style="background:'+PC[k]+'">'+P[k]+' · '+cnt[k]+'</b></button>').join("")+'</section>'+
 '<section class="tools"><h2>🧰 أدوات الصف التفاعلية</h2><div class="tgrid"><div class="tool" id="wheelBox"><h3>🎡 عجلة الحظ</h3><canvas id="wheel" width="320" height="320"></canvas><button class="btn pri" id="spin">أدر العجلة</button><div id="spinRes" class="res"></div><small>تختار من الحصص المطابقة للفلاتر الحالية</small></div>'+
 '<div class="tool"><h3>⏱ مؤقّت الحصة</h3><div class="clock" id="clock">45:00</div><div class="row">'+[5,10,15,30,45].map(m=>'<button class="pill" data-min="'+m+'">'+m+' د</button>').join("")+'</div><div class="row"><input id="cmin" type="number" min="1" max="120" placeholder="دقائق"><button class="pill" id="cset">تعيين</button></div><div class="row"><button class="btn pri" id="tgo">ابدأ</button><button class="btn" id="tpause">إيقاف مؤقت</button><button class="btn" id="treset">إعادة</button></div></div>'+
 '<div class="tool"><h3>🏆 لوحة نقاط الفرق</h3><div class="row"><label>عدد الفرق</label><select id="tn">'+[2,3,4,5,6].map(i=>'<option'+(i==4?' selected':'')+'>'+i+'</option>').join("")+'</select><button class="pill" id="sreset">تصفير</button><button class="pill" id="swin">🎉 أعلن الفائز</button></div><div id="teams"></div></div></div></section>'+
 '<section class="calsec" id="cal"><h2>📅 رزنامة القيم الشهرية والمناسبات</h2><p class="muted">حصص مرتبطة بقيمة شهرية واحدة لكل شهر (اقتراح من الموقع) وبالمناسبات الوطنية والدينية والعالمية. الشهور الهجرية (رمضان، رجب…) تتغير مواعيدها الميلادية كل عام — اختر الشهر أو المناسبة بنقرة.</p><div class="row wrap">'+pills("cal",[["all","الكل"],["any","كل حصص الرزنامة"]].concat(calKeys.map(k=>[k,MON[k]||k])))+'</div></section>'+
 '<section id="browse" class="browse"><h2>💡 بنك الحصص المرنة</h2><div class="filters"><input id="q" type="search" placeholder="ابحث عن حصة… (مثال: صداقة، رمضان، الكويت)" value="'+esc(st.q)+'"><div class="row wrap"><b>القسم:</b>'+pills("p",[["all","الكل"]].concat(Object.entries(P)))+'</div><div class="row wrap"><b>النمط:</b>'+pills("f",[["all","الكل"]].concat(Object.entries(FS)))+'</div><div class="row wrap"><b>التحضير:</b>'+pills("pr",[["all","الكل"],["n","مواد الموقع تكفي"],["t","يحتاج تحضيرًا"]])+'</div></div><div id="count" class="muted"></div><div class="grid" id="grid"></div></section>';}
function renderGrid(){const L=filtered();$("#grid").innerHTML=L.map(card).join("")||'<p class="muted">لا توجد حصص مطابقة.</p>';$("#count").textContent="عدد الحصص: "+L.length;drawWheel();}
function detail(s){const ag=AG[s.fk];let t=0;
 return '<section class="det"><a class="back" href="#browse">→ العودة إلى الحصص</a><div class="dhead"><img src="assets/art/'+s.img+'.jpg" alt=""><div><div class="tags"><span class="tg" style="background:'+PC[s.p]+'">'+P[s.p]+'</span><span class="tg f">'+F[s.fk]+'</span>'+(s.cal?'<span class="tg cal">📅 '+esc(s.cal[1])+'</span>':'')+'</div><h1>'+s.id+'. '+esc(s.t)+'</h1><p>'+esc(s.g)+'</p><div class="acts"><button class="btn pri big" data-play="'+s.id+'">▶ ابدأ الحصة</button><button class="btn" data-pptx="'+s.id+'">⬇ تحميل PowerPoint (.pptx)</button><a class="btn" href="#print/prep/'+s.id+'">🖨 تحضير الحصة</a><a class="btn" href="#print/guide/'+s.id+'">📘 تعليمات الاستخدام والتحضير</a><a class="btn" href="#print/key/'+s.id+'">🔑 مفاتيح الأسئلة</a></div></div></div>'+
 '<div class="dgrid"><div class="box"><h3>⏱ التوزيع الزمني (45 دقيقة)</h3><ol class="tl">'+ag.map(a=>{const r='<li><b>'+t+'–'+(t+a[0])+' د</b> '+esc(a[1])+'</li>';t+=a[0];return r}).join("")+'</ol></div><div class="box"><h3>🎯 الأهداف</h3><ul>'+objs(s).map(o=>'<li>'+esc(o)+'</li>').join("")+'</ul><h3>🧺 المتطلبات</h3><ul>'+mats(s).map(o=>'<li>'+esc(o)+'</li>').join("")+'</ul></div><div class="box wide"><h3>🪜 خطوات التنفيذ</h3><ol>'+steps(s).map(o=>'<li>'+esc(o)+'</li>').join("")+'</ol></div></div></section>';}
function route(){const h=location.hash.slice(1)||"home";const m=$("#main");document.body.classList.remove("printmode");
 let mm;if((mm=h.match(/^s\/(\d+)/))){const s=ALL[+mm[1]-1];m.innerHTML=s?detail(s):home();scrollTo(0,0);return;}
 if((mm=h.match(/^print\/(prep|guide|key)\/(\d+)/))){const ps=ALL[+mm[2]-1];if(!ps){m.innerHTML='<section class="notfound" style="max-width:640px;margin:60px auto;padding:24px;text-align:center;background:#fff;border-radius:18px"><h2>الحصة غير موجودة</h2><p>رقم الحصة المطلوب غير صحيح. الحصص مرقمة من 1 إلى '+ALL.length+'.</p><a class="btn pri" href="#home">→ العودة للرئيسية</a></section>';scrollTo(0,0);return;}document.body.classList.add("printmode");m.innerHTML=FLEXPRINT.render(mm[1],ps);scrollTo(0,0);return;}
 m.innerHTML=home();renderGrid();teams();setClock();if(h=="browse"||h=="cal"){const el=document.getElementById(h);el&&el.scrollIntoView();}}
// wheel
let wAng=0;function drawWheel(){const c=$("#wheel");if(!c)return;const x=c.getContext("2d"),L=filtered(),N=Math.max(1,Math.min(L.length,12));const cols=["#7C3AED","#0D9488","#2563EB","#9333EA","#DB2777","#0891B2"];x.clearRect(0,0,320,320);
 for(let i=0;i<N;i++){x.beginPath();x.moveTo(160,160);x.arc(160,160,150,wAng+i*2*Math.PI/N,wAng+(i+1)*2*Math.PI/N);x.fillStyle=cols[i%6];x.fill();x.strokeStyle="#fff";x.lineWidth=2;x.stroke();}
 x.beginPath();x.arc(160,160,28,0,7);x.fillStyle="#fff";x.fill();x.fillStyle="#333";x.font="bold 15px Tajawal";x.textAlign="center";x.fillText(L.length,160,165);x.beginPath();x.moveTo(305,160);x.lineTo(320,150);x.lineTo(320,170);x.fillStyle="#222";x.fill();}
function spin(){const L=filtered();if(!L.length)return;const pick=L[Math.floor(Math.random()*L.length)];let t0=performance.now(),d=RMQ()?1:1800,a0=wAng,tot=Math.PI*8+Math.random()*6;
 (function f(t){const k=Math.min(1,(t-t0)/d);wAng=a0+tot*(1-Math.pow(1-k,3));drawWheel();if(k<1)requestAnimationFrame(f);else $("#spinRes").innerHTML='🎉 <a href="#s/'+pick.id+'">'+pick.id+'. '+esc(pick.t)+'</a>';})(t0);}
// timer
let tLeft=2700,tInt=null,tTot=2700;function setClock(){const c=$("#clock");if(c)c.textContent=String(Math.floor(tLeft/60)).padStart(2,"0")+":"+String(tLeft%60).padStart(2,"0");}
function tStart(){if(tInt)return;tInt=setInterval(()=>{if(tLeft>0){tLeft--;setClock();}else{clearInterval(tInt);tInt=null;const c=$("#clock");c&&c.classList.add("done");}},1000);}
function tStop(){clearInterval(tInt);tInt=null;}
// teams
let TN=4,SC=[0,0,0,0,0,0],TNM=["الفريق 1","الفريق 2","الفريق 3","الفريق 4","الفريق 5","الفريق 6"];
function teams(){const b=$("#teams");if(!b)return;b.innerHTML=TNM.slice(0,TN).map((nm,i)=>'<div class="team"><input value="'+esc(nm)+'" data-tname="'+i+'"><b>'+SC[i]+'</b><span><button data-sc="'+i+'" data-d="1">+1</button><button data-sc="'+i+'" data-d="5">+5</button><button data-sc="'+i+'" data-d="-1">-1</button></span></div>').join("");}
function RMQ(){try{return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){return false}}
function confetti(msg){const o=document.createElement("div");o.className="confetti";o.innerHTML='<div class="cmsg">'+esc(msg)+'</div>'+Array.from({length:RMQ()?0:40},(_,i)=>'<i style="left:'+(Math.random()*100)+'%;animation-delay:'+(Math.random()*.8)+'s;background:hsl('+(i*37%360)+',80%,60%)"></i>').join("");document.body.appendChild(o);setTimeout(()=>o.remove(),3200);}
window.flexConfetti=confetti;
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-pill]");if(!b)return;
 if(b.dataset.k){st[b.dataset.k]=b.dataset.v;if(b.dataset.k=="cal"){st.p="all";st.f="all";}route();const tgt=b.dataset.k=="cal"?"browse":"browse";document.getElementById(tgt).scrollIntoView();return;}
 if(b.dataset.pill){st.p=b.dataset.pill;route();document.getElementById("browse").scrollIntoView();return;}
 if(b.id=="spin")spin();if(b.id=="spinOpen"){document.getElementById("wheelBox").scrollIntoView({block:"center"});spin();}
 if(b.dataset.min){tStop();tLeft=tTot=+b.dataset.min*60;setClock();}
 if(b.id=="cset"){const v=+$("#cmin").value;if(v>0){tStop();tLeft=v*60;setClock();}}
 if(b.id=="tgo")tStart();if(b.id=="tpause")tStop();if(b.id=="treset"){tStop();tLeft=tTot;setClock();}
 if(b.dataset.sc){SC[+b.dataset.sc]+=+b.dataset.d;teams();}
 if(b.id=="sreset"){SC=[0,0,0,0,0,0];teams();}
 if(b.id=="swin"){const mx=Math.max(...SC.slice(0,TN));const w=TNM.filter((_,i)=>i<TN&&SC[i]==mx);confetti("🏆 الفائز: "+w.join(" و "));}
 if(b.dataset.play)FLEXPLAY.open(ALL[+b.dataset.play-1]);
 if(b.dataset.pptx)FLEXPPT.make(ALL[+b.dataset.pptx-1]);
 if(b.id=="menuBtn")document.body.classList.toggle("menu");
 if(b.id=="boardBtn")document.body.classList.toggle("board");
 if(b.id=="fontBtn"){document.body.classList.toggle("bigfont");}
 if(b.dataset.print=="1")window.print();
 if(b.dataset.dl)FLEXPRINT.download(b.dataset.dl);
});
document.addEventListener("input",e=>{if(e.target.id=="q"){st.q=e.target.value;renderGrid();}if(e.target.dataset.tname)TNM[+e.target.dataset.tname]=e.target.value;});
document.addEventListener("change",e=>{if(e.target.id=="tn"){TN=+e.target.value;teams();}});
addEventListener("hashchange",route);document.addEventListener("DOMContentLoaded",route);
})();