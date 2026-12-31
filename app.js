'use strict';
const $=s=>document.querySelector(s), main=$('#main');
let a={region:0},marks={},filter={word:'',level:-1,kind:'全部'},origin='list',offset=0;
const icons={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2q-2 1-2 3 M12 17h.01',shield:'M12 2L3 6v6q1 6 9 10 8-4 9-10V6z M8 12l3 3 5-6',file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6',search:'M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0M16 16l6 6',check:'M4 12l5 5L20 6'};
function icon(k){return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=(url,t,c='source')=>'<a class="'+c+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
const chip=(s,on,attr)=>'<button type="button" class="chip" aria-pressed="'+!!on+'" '+attr+'>'+s+'</button>';
const nav=(link,t,c='minor')=>'<a class="'+c+'" href="#'+link+'">'+t+'</a>';
const head=(title,sub='',back='home',text='回首页')=>'<div class="crumb">'+nav(back,text)+'<span>2026 年评选</span></div><h1>'+title+'</h1>'+(sub?'<p class="sub">'+sub+'</p>':'');
const school=x=>x.level==='未明'?'学段待核':x.level==='本科'?'本科生':x.level==='本硕'?'本科 / 硕士':x.level==='硕博'?'硕士 / 博士':x.level===all?'本 / 硕 / 博':x.level==='硕士'?'硕士生':levels[all.indexOf(x.level)];
const matches=(x,l)=>l<0||x.level==='未明'||x.level.includes(all[l]);
function home(){
return `<div class="hero"><div><h1>湘农-我能评<span>什么奖</span>？</h1><p>为湖南农业大学本科生、硕士生和博士生整理</p></div></div>
<section class="choices" aria-label="选择查询方式">
<a class="choice" href="#q0"><img src="find.svg" alt=""><div><h2>帮我找能申请的奖学金</h2><p>勾选个人情况，匹配符合初筛条件的奖项</p></div><strong class="primary">开始筛选</strong></a>
<a class="choice orange" href="#list"><img src="check.svg" alt=""><div><h2>我有目标，自己核对</h2><p>按奖学金名称查找，逐条核对并查看原文</p></div><strong class="primary">选择奖学金</strong></a>
</section>
<div class="local">${icon('shield')} 回答仅在本页保留，刷新即清除</div>
<div class="summary"><a href="#list">浏览全部 ${awards.length} 个条目</a><span>含 ${awards.length-more.length} 个可初筛条目</span><span>更新于 2026.12.31</span></div>`;
}
function docRow([t,desc,url]){return ext(url,icon('file')+'<div><b>'+t+'</b><small>'+desc+'</small></div>','doc')}
function files(){return head('政策原文','点文件名打开官方来源。名单公示仅用于确认评选轮次。')+
 '<section>'+docs.map(docRow).join('')+'</section><h2>学院与社会专项</h2><p class="sub">各奖项的原文、历史通知和报道已附在对应的奖项页。</p><button class="primary" data-action="clues">查看专项线索</button>'}
const indexOfAward=id=>awards.find(x=>x.id===id);
function catalog(){
return head('选择奖学金','搜奖名、简称或学院。学段待核的线索会保留在各学段中。')+
 `<label class="search">${icon('search')}<input type="search" id="word" value="${esc(filter.word)}" placeholder="试试「国奖」「学业」「园艺」" aria-label="搜索奖项或学院"></label>
<div class="chips">${['全部学段',...levels].map((l,i)=>chip(l,filter.level===i-1,'data-filter="'+(i-1)+'"')).join('')}</div>
<div class="chips kind">${['全部','可初筛','专项线索'].map(k=>chip(k,filter.kind===k,'data-kind="'+k+'"')).join('')}</div><div id="items">${items()}</div>`
}
const norm=s=>s.toLowerCase().replace(/[\s·（）]/g,'');
function items(){
 let list=awards.filter(x=>matches(x,filter.level)&&(filter.kind==='全部'||(filter.kind==='可初筛')===!!x.rows.length)&&norm([x.name,x.scope,x.alias,school(x)].join(' ')).includes(norm(filter.word)));
 return '<p class="count" aria-live="polite">找到 '+list.length+' 个条目</p>'+(list.length?list.map(x=>nav('d/'+x.id,'<div><b>'+x.name+'</b><small>'+school(x)+' · '+(x.scope?x.scope+' · '+x.year:x.money)+'</small></div><span class="flag '+(x.scope?'amber':'')+'">'+(x.scope?'线索':'可初筛')+'</span>','entry')).join(''):'<div class="box">暂未收录匹配项。<button class="minor" data-action="clear">清除搜索和筛选</button></div>');
}
function line(r){
 let p=r.src.match(/#page=(\d+)/),j=r.src.includes(GD)?Array.from({length:10},(_,i)=>G(i+1)).indexOf(r.src)+1:0;
 return ext(r.src,r.text+'<small>'+icon('file')+r.ref+(p||j?' · 第 '+(p?p[1]:j)+' 页':'')+'</small>','line');
}
function detail(x){
 const from=origin==='result';
 let h=head(x.name,'',from?'result':'list',from?'回到筛选结果':'返回奖项列表')+'<div class="tags"><span>'+school(x)+'</span><span>'+(x.scope?x.year:x.money)+'</span></div>';
 if(x.scope)return h+'<div class="box"><b>'+x.scope+' · '+x.kind+'</b><p>'+x.hint+'</p>'+docRow([x.ref,'查看校方原文',x.src])+(x.src.startsWith('https://xy.hunau.edu.cn/')?'<small>校友网链接在部分网络下可能无法打开。可在校友网按奖名检索，或联系相关学院。</small>':'')+'</div><p class="warning">资料待补。现有信息不足以判断本轮申请资格，未参与自动筛选。请向相关学院确认最新通知。</p>';
 const set=marks[x.id]??=new Set();
 h+='<p class="sub">勾选表示已核对。点条件文字查原文，若未自动定位请看标注页码。</p><div class="progress"><strong id="done">已核对 '+set.size+' / '+x.rows.length+' 项</strong><button class="minor" data-action="unmark">清除勾选</button></div>';
 const groups=['基本条件','学业与参评范围','专项要求'];
 for(let i=0;i<3;i++){
 let part=x.rows.map((r,n)=>[r,n]).filter(([r])=>Math.max(0,questions[r.id].stage-1)===i);
 if(!part.length)continue;
 h+='<h2>'+groups[i]+'</h2><section class="box tight">'+part.map(([r,n])=>{
 const q=questions[r.id],answer=from&&a[r.id]!=null&&r.when(a)&&q.when(a)?'<small class="your">初筛回答 · '+(q.opts[a[r.id]]??'不确定')+'</small>':'';
 return '<div class="rule"><input type="checkbox" data-mark="'+n+'" aria-label="已核对 '+esc(r.text)+'" '+(set.has(n)?'checked':'')+'><div>'+line(r)+answer+'</div></div>'}).join('')+'</section>'}
 const procedure=x.level==='本'?note('由学生申请，经班级推选、学院初审复审及公示，再报学校审定。',U(7),'第十一条'):x.level!==all?note('学生向学院申请，学院初评、公示后报学校复核审定。材料与时间以学院通知为准。',G(9),'第三十三、三十四条'):null;
 if(procedure)h+='<h2>申请流程</h2><section class="box">'+line(procedure)+'</section>';
 return h+'<h2>补充说明与例外</h2><section class="box tight">'+x.notes.map(n=>'<div class="rule">'+line(n)+'</div>').join('')+'</section><h2>文件与评选记录</h2>'+x.files.map(i=>docRow(docs[i])).join('')+'<p class="warning">私人制作，非学校官方网站。材料、名额、院内评分与申报日期以当年通知为准。公示时间不等于申报时间。</p>'+nav(from?'result':'list',from?'回到筛选结果':'返回奖项列表','primary')
}
function pool(){
 if(a.level==null)return [];
 return awards.filter(x=>x.rows.length&&matches(x,a.level)&&(x.level!==all||a.region>0&&x.rows[0].test(a)));
}
function inspect(x){
 const fail=[],unknown=[];
 for(const r of x.rows){
 if(!r.when(a))continue;
 const v=r.test(a);
 if(v===false)fail.push(r);else if(v===null)unknown.push(r)
 }
 return {x,fail,unknown,state:fail.length?2:unknown.length?1:0}
}
function current(step){
 if(!step)return ['grade','region'].map(id=>questions[id]);
 const ids=new Set();
 for(const x of pool()){
 if(x.rows.some(r=>questions[r.id].stage<step&&r.when(a)&&r.test(a)===false))continue;
 for(const r of x.rows)if(r.when(a))ids.add(r.id);
 if(x.id==='msa'||x.id==='phda')ids.add(a.level===1?'entryM':'entryD')
 }
 return Object.values(questions).filter(q=>q.stage===step&&ids.has(q.id)&&q.when(a));
}
function block(q){
 const refs=new Map();
 if(q.id==='region')for(const [p,t] of [[37,'港澳及华侨'],[40,'台湾学生'],[43,'国际学生']])refs.set(P(p),t);
 if(q.id==='entryD'||q.id==='entryM')refs.set(G(q.id==='entryD'?5:6),'第十八、十九条');
 for(const x of pool())for(const r of x.rows)if(r.id===q.id&&r.when(a))refs.set(r.src,r.ref);
 const choices=q.opts.map((v,i)=>chip(v,a[q.id]===i,'data-q="'+q.id+'" data-v="'+i+'"'));
 if(q.id!=='region'&&q.id!=='level')choices.push(chip('不确定',a[q.id]===-1,'data-q="'+q.id+'" data-v="-1"'));
 let src=[...refs].slice(0,4).map(([url,ref])=>ext(url,ref)).join(' ');
 return `<fieldset id="f-${q.id}"><legend>${q.title}</legend>${q.tip?'<small>'+q.tip+'</small>':''}<div class="chips">${choices.join('')}</div>${src?'<details><summary>查看依据</summary>'+src+'</details>':''}</fieldset>`
}
const steps=['先确认参评身份','核对基本条件','核对学业与参评情况','补充专项条件'];
function quiz(i){
 const intro=['本轮按 2026 年公开文件核对。本科评选对应 2025—2026 学年。','相同条件只问一次。不确定的可以跳过，结果会列出待核对项。','按学校认定的记录选择，名次和百分比请分开核对。','只补充仍可能影响判断的条件。'];
 const qs=current(i);
 let h=head(steps[i],i===2&&a.level>0?'核对本轮毕业年份和学业情况。具体评分由学院确定。':intro[i])+'<div class="steps">'+steps.map((_,n)=>'<span class="'+(n<=i?'green':'')+'"></span>').join('')+'第 '+(i+1)+' / 4 步</div>';
 if(i===0)h+=block({id:'level',opts:levels,title:'你的参评学段是？'})+(a.level>0?'<p class="warning">'+ext(G(9),'硕博连读、直博如何选择参评身份？')+'</p>':'');
 h+=qs.map(block).join('');
 if(i===0&&a.region===2&&a.level>0)h+='<p class="warning">'+ext(P(37),'省级细则中，华侨学生的适用学段为本专科。本次未将该专项纳入硕博筛选。')+'</p>';
 if(i===0)h+='<label class="college">学院或专业（选填）<input id="college" placeholder="用于优先展示相关专项线索" maxlength="24" value="'+esc(a.college)+'"></label>';
 if(!qs.length)h+='<p class="box">根据已有回答，暂时没有需要补充的问题。可直接查看结果或返回修改。</p>';
 return h+`<div class="actions">${i?nav('q'+(i-1),'上一步'):''}${i&&i<3?nav('result','先看结果'):''}<button class="primary" data-next="${i}" ${a.level==null?'disabled':''}>${i===3||!qs.length?'查看筛选结果':'继续核对'}</button></div>`
}
function results(){
 if(a.level==null)return quiz(0);
 const list=pool().map(inspect);
 let h=head('你的初筛结果',levels[a.level]+' · 本次核对 '+list.length+' 个条目，仅判断已收录的基础条件，不代表获奖或正在开放申报。','q0','修改回答');
 if(!a.level)h+='<p class="warning">'+ext(U(7),'国奖与励志不可重复评审，奖助学金重复评审原则上最多两项。')+'</p>';
 else h+='<p class="warning">初筛不判断等级或名额。'+ext(G(3),'还需核对学院实施细则。')+'</p>';
 ['符合初筛条件','还需确认','暂不符合'].forEach((title,i)=>{
 let part=list.filter(r=>r.state===i);
 h+='<h2 class="state s'+i+'">'+title+' · '+part.length+'</h2>';
 if(!part.length)h+='<p class="count">'+(i?'暂无':'暂无通过项，可补全回答后再看。')+'</p>';
 for(const {x,fail,unknown} of part){
 const rows=i===2?fail:unknown;
 h+='<article class="box"><h3>'+nav('d/'+x.id,x.name,'')+'</h3><small>'+x.money+'</small>';
 if(!fail.length&&['msa','phda'].includes(x.id)&&a.grade===0){const entry=a[a.level===1?'entryM':'entryD'];if(entry===0||entry===1)h+='<p>'+ext(G(a.level===1?6:5),'一年级按入学方式可享 '+(entry===0?'A':'C')+' 类，最终按学院评审确定。')+'</p>'}
 if(i)h+='<p>'+(i===2?'未满足以下条件':'以下条件待核实')+'</p>'+rows.map(r=>{
 const q=questions[r.id];let why=r.id==='evidence'&&a.evidence===0?'突出表现需学校认定':r.text;if(r.id==='lang'&&(a.grade==null||a.grade===-1))return '<div class="reason">请先确认参评年级'+nav('q0/grade','修改')+'</div>';
 return '<div class="reason">'+ext(r.src,why)+(q.when(a)&&!(r.id==='evidence'&&a[r.id]===0)?nav('q'+q.stage+'/'+r.id,'修改'):'')+'</div>'}).join('');
 else h+='<p>已通过所列基本条件。请继续核对院内细则和申请材料。</p>';
 h+=nav('d/'+x.id,'查看完整条件','minor')+'</article>'
 }
 });
 let clues=awards.filter(x=>x.scope&&matches(x,a.level)),term=(a.college||'').trim().replace(/学院$/,'');
 let nearby=term?clues.filter(x=>(x.name+x.scope).includes(term)):[];
 h+='<h2>资料待补 · '+clues.length+'</h2><p class="sub">以下专项仅供查找，不参与判断。'+(term?'与「'+esc(term)+'」直接相关的线索有 '+nearby.length+' 条。':'')+'</p>';
 h+=(nearby.length?nearby:clues.slice(0,3)).map(x=>nav('d/'+x.id,'<div><b>'+x.name+'</b><small>'+x.scope+' · '+x.year+'</small></div>','entry')).join('');
 return h+'<div class="actions"><button data-action="clues" class="minor">查看全部相关线索</button><button class="primary" data-action="restart">重新筛选</button></div>';
}
const route=()=>location.hash.slice(1)||'home';
let prev='home';
function render(stay=false){
 let [page,id]=route().split('/');if(!['q0','q1','q2','q3','docs','list','home','result','d'].includes(page)||(page==='d'&&!indexOfAward(id)))page='home';
 if(page==='d'&&prev!=='d'){origin=prev==='result'?'result':'list';offset=scrollY}
 const back=prev==='d'&&page===origin;
 prev=page;
 document.body.classList.toggle('home',page==='home');
 let body=page==='docs'?files():page==='list'?catalog():page==='result'?results():/^q[0-3]$/.test(page)?quiz(a.level==null?0:+page[1]):page==='d'&&indexOfAward(id)?detail(indexOfAward(id)):home();
 main.innerHTML=page==='home'?body:'<div class="wrap">'+body+'</div>';
 if(!stay){
 main.focus({preventScroll:true});window.scrollTo(0,back?offset:0);
 if(page.startsWith('q')&&id&&Object.hasOwn(questions,id))document.getElementById('f-'+id)?.scrollIntoView({block:'center'});
 }
}
function go(to){if(route()===to)render();else location.hash=to}
window.addEventListener('hashchange',()=>render());
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='word'){filter.word=t.value;$('#items').innerHTML=items()}
 if(t.id==='college')a.college=t.value;
 if(t.dataset.mark!==undefined){
 let x=indexOfAward(route().split('/')[1]),set=marks[x.id],n=+t.dataset.mark;
 if(t.checked)set.add(n);else set.delete(n);
 $('#done').textContent='已核对 '+set.size+' / '+x.rows.length+' 项';
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.action==='help')$('#help').showModal();
 if(d.action==='close')$('#help').close();
 if(d.action==='reset'||d.action==='restart'){
 a={region:0};filter={word:'',level:-1,kind:'全部'};
 if(d.action==='reset'){marks={};$('#help').close();go('home')}else go('q0');
 }
 if(d.action==='clues'){filter={word:'',level:prev==='result'?a.level:-1,kind:'专项线索'};go('list')}
 if(d.action==='unmark'){marks[route().split('/')[1]]=new Set();render(true)}
 if(d.filter!=null||d.kind||d.action==='clear'){
 if(d.filter!=null)filter.level=+d.filter;
 if(d.kind)filter.kind=d.kind;
 if(d.action==='clear')filter={word:'',level:-1,kind:'全部'};
 render(true);
 }
 if(d.q){
 const id=d.q,v=+d.v;
 if(id==='level'&&a.level!==undefined&&a.level!==v)a={region:0};
 if(id==='grade'&&a.grade!==v)delete a.lang;
 if(id==='region'&&a.region!==v)for(const key of ['hk','tw','virtue','regionScore','abroad'])delete a[key];
 if((id==='rank'||id==='overall')&&a[id]!==v)delete a.evidence;
 if((id==='grade'||id==='grad')&&a[id]!==v){delete a.achievement;delete a.entryM;delete a.entryD}
 a[id]=v;render(true);
 document.querySelector('[data-q="'+id+'"][data-v="'+v+'"]')?.focus({preventScroll:true});
 }
 if(d.next!=null){let i=+d.next+1;while(i<4&&!current(i).length)i++;go(i>=4?'result':'q'+i)}
});
history.scrollRestoration='manual';render();
