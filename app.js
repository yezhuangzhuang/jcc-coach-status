(function(){
  var d = window.DASHBOARD_DATA;
  if(!d){document.body.innerHTML='<p style="padding:24px">data.js 没有加载</p>';return;}
  var $=function(id){return document.getElementById(id);};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function card(label,value,small){return '<div class="stat"><span>'+esc(label)+'</span><b>'+esc(value)+'</b><small>'+esc(small||'')+'</small></div>';}
  $('stage').textContent=d.project.stage;
  $('cycle-label').textContent='当前 cycle · '+d.cycle.id+' · '+d.cycle.start+' → '+d.cycle.end;
  $('cycle-outcome').textContent=d.cycle.outcome;
  $('hero-sub').textContent=d.headline;
  $('cycle-meta').textContent=d.cycle.id;
  $('ring-value').textContent=d.ring.value+'%';
  $('ring-label').textContent=d.ring.label;
  $('ring').style.setProperty('--p',d.ring.value);
  $('health').textContent=d.health.label;
  $('stats').innerHTML=[
    card('完成',d.stats.done+' / '+d.stats.total,'工作项'),
    card('证据覆盖',d.stats.evidence+'%','Done 必须有证据'),
    card('WIP',d.stats.wip,'上限 2'),
    card('阻塞',d.stats.blocked,'需要升级'),
    card('公开状态','200','免登录可看')
  ].join('');
  $('req-list').innerHTML=d.requirements.map(function(r){
    return '<div class="req"><div class="id">'+esc(r.id)+'</div><div><h3>'+esc(r.name)+'</h3><p>'+esc(r.achieved)+'</p><div class="bar"><i style="width:'+r.progress+'%"></i></div></div><div class="pct">'+r.progress+'%</div></div>';
  }).join('');
  $('attention').innerHTML=d.attention.map(function(a){
    return '<div class="att '+esc(a.tone)+'"><span class="dot"></span><div><b>'+esc(a.title)+'</b><p>'+esc(a.body)+'</p></div></div>';
  }).join('');
  $('timeline').innerHTML=d.milestones.map(function(m){
    var cls=m.status==='Done'?'done':(m.status==='In Progress'?'prog':'');
    return '<div class="ms '+cls+'"><div class="id">'+esc(m.id)+'</div><b>'+esc(m.title)+'</b><span>'+esc(m.target)+' · '+esc(m.status)+'</span><div class="bar"><i style="width:'+m.progress+'%"></i></div></div>';
  }).join('');
  function task(x){
    var cls=x.status==='Done'?'done':(x.status==='Ready'?'ready':'');
    return '<div class="task"><span class="badge '+cls+'">'+esc(x.status)+'</span><span class="title">'+esc(x.id+' '+x.title)+'</span><span class="meta">'+esc(x.owner||'')+'</span></div>';
  }
  $('current').innerHTML=d.current.length?d.current.map(task).join(''):'<p class="muted">本 cycle 已收尾</p>';
  $('ready').innerHTML=d.ready.length?d.ready.map(task).join(''):'<p class="muted">暂无</p>';
  $('data-summary').innerHTML=d.static.map(function(s){return '<div class="ds"><b>'+esc(s.value)+'</b><span>'+esc(s.label)+'</span></div>';}).join('');
  $('matches').innerHTML=d.matches.map(function(m){
    var rc=m.rank===1?'r1':(m.rank===3?'r3':'r4');
    return '<div class="match"><div class="top"><span class="rank '+rc+'">#'+m.rank+'</span><span class="when">'+esc(m.when)+'</span></div><div class="row"><span>回合</span><b>'+m.turns+'</b></div><div class="row"><span>单位装备</span><b>'+m.unit_items+'</b></div><div class="row"><span>行覆盖</span><b>'+Math.round(m.line_coverage*100)+'%</b></div></div>';
  }).join('');
  $('risks').innerHTML=d.risks.map(function(r){return '<div class="risk"><span class="tag">'+esc(r.level)+'</span><p><b>'+esc(r.id)+'</b> '+esc(r.title)+'</p></div>';}).join('');
  $('decisions').innerHTML=d.decisions.map(function(x){return '<div class="decision"><p><b>'+esc(x.id)+'</b> '+esc(x.title)+'</p></div>';}).join('');
})();
