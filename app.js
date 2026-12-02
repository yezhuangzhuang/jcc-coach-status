(function(){
  var d=window.DASHBOARD_DATA;
  if(!d){document.body.innerHTML='<p style="padding:24px">data.js 没有加载</p>';return;}
  var $=function(id){return document.getElementById(id);};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  var f=d.focus;
  $('stage').textContent=d.stage;
  $('health').textContent=f.status+' · 服务需求 '+f.rid.slice(1);
  $('focus-eyebrow').textContent='当前服务 · 需求 '+f.rid.slice(1)+' · '+f.milestone;
  $('focus-title').textContent=f.requirement;
  $('focus-chain').textContent='需求 '+f.rid.slice(1)+' → '+f.milestone+' → '+f.week+' → '+f.task;
  $('focus-reason').textContent='卡在：'+f.reason;
  $('focus-next').textContent=f.next;
  $('ring-value').textContent=f.progress+'%';
  $('ring-label').textContent='需求 '+f.rid.slice(1);
  $('ring').style.setProperty('--p',f.progress);
  $('req-grid').innerHTML=d.requirements.map(function(r){
    var cls=(r.id===f.rid?' focusreq':'');
    return '<div class="req '+cls+'"><div class="rid">'+esc(r.id)+' · '+esc(r.milestone)+'</div><h3>'+esc(r.name)+'</h3><span class="status '+esc(r.tone)+'">'+esc(r.status)+'</span><div class="bar"><i style="width:'+r.progress+'%"></i></div><p>'+esc(r.now)+'</p><div class="next"><b>缺口：</b>'+esc(r.gap)+'</div></div>';
  }).join('');
  $('focus-detail').innerHTML=
    '<div class="chain-big">'+
    '<div class="chain-row"><span>需求</span><b>'+esc(f.rid)+' · '+esc(f.requirement)+'</b></div>'+
    '<div class="chain-row"><span>里程碑</span><b>'+esc(f.milestone)+'</b></div>'+
    '<div class="chain-row"><span>本周</span><b>'+esc(f.week)+'</b></div>'+
    '<div class="chain-row"><span>任务</span><b>'+esc(f.task)+' · '+esc(f.task_title)+'</b></div>'+
    '<div class="chain-row"><span>状态</span><b style="color:#b91c1c">'+esc(f.status)+'</b></div>'+
    '</div>';
  var weeks=[]; d.timeline.forEach(function(x){if(weeks.indexOf(x.week)<0)weeks.push(x.week);});
  var byReq={};
  d.timeline.forEach(function(x){(byReq[x.rid]=byReq[x.rid]||[]).push(x);});
  var reqs=d.requirements;
  var html='<div class="tl-row"><div class="tl-label">需求 / 周</div>';
  weeks.forEach(function(w){html+='<div class="tl-cell">'+esc(w)+'</div>';});
  html+='</div>';
  reqs.forEach(function(r){
    html+='<div class="tl-row"><div class="tl-label">'+esc(r.id)+' '+esc(r.name)+'<small>'+esc(r.milestone)+'</small></div>';
    weeks.forEach(function(w){
      var hit=(byReq[r.id]||[]).filter(function(x){return x.week===w;})[0];
      if(!hit){html+='<div class="tl-cell"></div>';}
      else{var cls=hit.status==='Done'?'done':(hit.status==='Blocked'?'blocked':(hit.status==='Next'?'next':'backlog'));html+='<div class="tl-cell '+cls+'">'+esc(hit.label)+'</div>';}
    });
    html+='</div>';
  });
  $('timeline-body').innerHTML=html;
  $('stats').innerHTML=[
    ['完成',d.stats.done+' / '+d.stats.total,'工作项'],
    ['证据覆盖',d.stats.evidence+'%','Done 必须有证据'],
    ['WIP',d.stats.wip,'上限 2'],
    ['阻塞',d.stats.blocked,'需升级'],
    ['名次覆盖',d.stats.rank_known+'/'+d.stats.rank_total,'最终名次']
  ].map(function(a){return '<div class="stat"><span>'+esc(a[0])+'</span><b>'+esc(a[1])+'</b><small>'+esc(a[2])+'</small></div>';}).join('');
  $('data-summary').innerHTML=d.static.map(function(s){return '<div class="ds"><b>'+esc(s.value)+'</b><span>'+esc(s.label)+'</span></div>';}).join('');
  $('matches').innerHTML=d.matches.map(function(m){return '<div class="match"><div class="top"><span class="rank">#'+esc(m.rank)+'</span><span class="when">'+esc(m.when)+'</span></div><div class="row"><span>回合</span><b>'+esc(m.turns)+'</b></div><div class="row"><span>单位装备</span><b>'+esc(m.unit_items)+'</b></div><div class="row"><span>行覆盖</span><b>'+Math.round((m.line_coverage||0)*100)+'%</b></div></div>';}).join('');
  $('risks').innerHTML=d.risks.map(function(r){return '<div class="risk"><span class="tag">'+esc(r.level)+'</span><p><b>'+esc(r.id)+'</b> '+esc(r.title)+'</p></div>';}).join('');
  $('decisions').innerHTML=d.decisions.map(function(x){return '<div class="decision"><p><b>'+esc(x.id)+'</b> '+esc(x.title)+'</p></div>';}).join('');
})();
