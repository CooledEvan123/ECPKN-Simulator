// A spring term will have four rounds; only autumn dates have been announced.
const colleCounts = {sophomore:3, sophomoreSpring:4};
const colleWindows = [
  {start:4, scope:"TD 1–3", topics:"数列与极限 · 向量空间、线性无关"},
  {start:10, scope:"TD 4–8", topics:"级数敛散性 · 线性映射、核与像"},
  {start:13, scope:"TD 9–12", topics:"多元函数与偏导数 · 特征值、对角化"}
];

function usesColle(course) {
  return course.name === "数分2" || course.name === "代数";
}

function colleRounds() {
  return state.term === 2 ? state.projects.colles || [] : [];
}

function colleAverage() {
  const marks = colleRounds().filter(r=>r.score != null);
  return marks.length ? marks.reduce((sum,r)=>sum+r.score,0)/marks.length : null;
}

function colleTime(slot) {
  return "第 "+slot.week+" 周"+dayNames[slot.day]+"第 "+slot.period+" 节";
}

function colleSummary() {
  return colleWindows.map(({start,scope},index)=>{
    const r = colleRounds().find(r=>r.index===index);
    const status = r ? colleTime(r.slots[r.row])+" · "+(r.score == null ? "冲刺 "+r.prep+"/3" : r.score+"/20")
      : state.week>=start ? "旧档未参加" : "第 "+(start-1)+" 周公布范围并填表";
    return "Colle "+(index+1)+" · "+(r ? scope+" · " : "")+status;
  });
}

function colleFree(s,slot) {
  const lessons = sectionWeek(s.layerClass || s.originalClass)[slot.day];
  return !lessons.some(c=>(!c.weeks || c.weeks.includes(slot.week)) &&
    slot.period>=c.start && slot.period<c.start+c.periods);
}

// Each row is a real one-period group. Wednesday afternoon is free in
// every section; the two other afternoons have section-dependent gaps.
function buildColleSheet(index) {
  const students = state.cohort.filter(s=>!s.transferred);
  const groups = Math.floor(students.length/3);
  const surplus = students.length%3;
  const slots = [];
  for (let w=0; w<3; w++) {
    const week = colleWindows[index].start+w;
    const count = Math.floor(groups/3) + Number(w<groups%3);
    const times = [[1,6],[1,9],[2,6],[2,7],[2,8],[2,9],[4,9]];
    if (count===8) times.splice(6,0,[4,6]);
    else if ((week+index)%2) times[0] = [4,6];
    times.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
    times.slice(0,count).forEach(([day,period],i)=>{
      const size = i===2 && w<surplus ? 4 : 3;
      slots.push({week,day,period,ids:Array(size).fill(null)});
    });
  }
  // Fill constrained rows first. A universal spot is kept in reserve so
  // a late player can still take any compatible unclaimed cell.
  const pool = shuffle(students.filter(s=>!s.isPlayer));
  const arrivals = [];
  const reserve = slots.findIndex(slot=>slot.day===2);
  const rows = slots.map((slot,row)=>({row,slot,
    allowed:new Set(pool.filter(s=>colleFree(s,slot)).map(s=>s.id))}));
  for (const {row,slot,allowed} of rows.sort((a,b)=>a.allowed.size-b.allowed.size)) {
    for (let col=0; col<slot.ids.length; col++) {
      if (row===reserve && col===0) continue;
      const pos = pool.findIndex(s=>allowed.has(s.id));
      if (pos<0) throw new Error("Colle 排班与小班课表冲突");
      const [s] = pool.splice(pos,1);
      const late = row/(slots.length-1);
      const delay = Math.random()<.86 ? (1-late)*14500 + Math.random()*8000 : Math.random()*22000;
      arrivals.push({row,col,id:s.id,delay:Math.round(250+delay)});
    }
  }
  return {index,slots,reserve,arrivals:arrivals.sort((a,b)=>a.delay-b.delay)};
}

function freezeColleSheet(sheet, elapsed) {
  if (sheet.frozen) return;
  sheet.frozen = true;
  for (const {row,col,id,delay} of sheet.arrivals) {
    if (delay<=elapsed) sheet.slots[row].ids[col] = id;
  }
}

function chooseColleSeat(sheet,row,col) {
  const slot = sheet.slots[row];
  if (!sheet.frozen || !slot || slot.ids[col]!==null || !colleFree(getPlayer(),slot) ||
      colleRounds().some(r=>r.index===sheet.index)) return false;
  for (const arrival of sheet.arrivals) {
    if (arrival.row===row && arrival.col===col) sheet.slots[sheet.reserve].ids[0]=arrival.id;
    else sheet.slots[arrival.row].ids[arrival.col]=arrival.id;
  }
  slot.ids[col] = state.playerId;
  const round = {index:sheet.index,slots:sheet.slots,row,prep:0};
  (state.projects.colles ??= []).push(round);
  const d = colleWindows[sheet.index];
  important("Colle "+(sheet.index+1)+" · 已登记",d.scope+" · "+d.topics+"。"+colleTime(slot)+"，第 "+(row+1)+" 组："+colleMembers(slot)+"。",{key:"colle:"+sheet.index,level:"urgent"});
  return true;
}

function colleMembers(slot) {
  return slot.ids.map(id=>state.cohort.find(s=>s.id===id).name).join("、");
}

function presentColleSheet(index,done,record=null) {
  const modal = $("#colleSheet");
  const intro = $("#colleIntro"), toolbar = $("#sheetToolbar"), grid = $("#seatGrid"), foot = $("#sheetFoot");
  const d = colleWindows[index];
  const sheet = record || buildColleSheet(index);
  const started = Date.now();
  let locked = Boolean(record);
  const close = ()=>{
    modal.close();
    grid.onclick = null;
    $("#leaveSheet").onclick = null;
    done();
  };
  $("#colleTitle").textContent = "Colle "+(index+1)+" · 第 "+d.start+"–"+(d.start+2)+" 周";
  $("#leaveSheet").hidden = !record;
  $("#leaveSheet").onclick = close;
  modal.oncancel = e=>{ e.preventDefault(); if (locked) close(); };
  intro.hidden = locked;
  toolbar.hidden = grid.hidden = foot.hidden = !locked;
  grid.replaceChildren();
  foot.replaceChildren();
  const names = new Map(state.cohort.map(s=>[s.id,s.name]));
  const draw = ()=>{
    intro.hidden = true;
    toolbar.hidden = grid.hidden = foot.hidden = false;
    const occupied = sheet.slots.flatMap(s=>s.ids).filter(Boolean).length;
    const total = sheet.slots.reduce((sum,s)=>sum+s.ids.length,0);
    const extra = sheet.slots.some(s=>s.ids.length===4);
    const columns = ["周次","时段","组员 1","组员 2","组员 3",...(extra?["组员 4"]:[])];
    toolbar.innerHTML = '<strong>'+d.scope+'</strong><span>'+d.topics+'</span><b>'+occupied+' / '+total+' 人已填</b>';
    const rows = sheet.slots.map((slot,row)=>{
      const clash = !colleFree(getPlayer(),slot);
      const cells = slot.ids.map((id,col)=>{
        if (id) return '<td class="'+(id===state.playerId?"my-seat":"taken")+'">'+escapeHtml(names.get(id))+'</td>';
        if (clash) return '<td class="clash">有课</td>';
        const label = colleTime(slot)+"，第 "+(col+1)+" 位";
        return '<td><button data-row="'+row+'" data-col="'+col+'" aria-label="填入'+label+'">填入</button></td>';
      }).join("");
      const boundary = row===0 || slot.week!==sheet.slots[row-1].week;
      return '<tr class="'+(boundary?"week-boundary ":"")+(slot.ids.includes(state.playerId)?"mine":"")+'"><th>'+(row+1)+
        '</th><td>'+slot.week+'</td><td>'+dayNames[slot.day]+' · '+slot.period+' 节</td>'+cells+
        (extra && slot.ids.length===3 ? '<td class="unused"></td>' : "")+'</tr>';
    }).join("");
    grid.innerHTML = '<table><thead><tr><th></th>'+columns.map((_,i)=>'<th>'+String.fromCharCode(65+i)+'</th>').join("")+
      '</tr><tr><th>#</th>'+columns.map(c=>'<th>'+c+'</th>').join("")+'</tr></thead><tbody>'+rows+'</tbody></table>';
    foot.innerHTML = locked ? '<span>已登记 · '+colleTime(sheet.slots[sheet.row])+' · 第 '+(sheet.row+1)+' 组</span><button>返回日程</button>' :
      '<span>第 '+state.teachingClass+' 班 · 名额已冻结，选一个空格登记。</span><strong>'+escapeHtml(state.name)+'</strong>';
    if (locked) {
      foot.querySelector("button").onclick = close;
      grid.querySelector(".my-seat").scrollIntoView({block:"center",inline:"nearest"});
      foot.querySelector("button").focus({preventScroll:true});
    } else grid.scrollTop = 0;
  };
  grid.onclick = e=>{
    const button = e.target.closest("button[data-row]");
    if (locked || !button) return;
    if (!chooseColleSeat(sheet,Number(button.dataset.row),Number(button.dataset.col))) return;
    locked = true;
    sheet.row = Number(button.dataset.row);
    draw();
  };
  modal.showModal();
  if (record) return draw();
  intro.innerHTML = '<div><b>第 '+(index+1)+' 轮 · '+d.scope+'</b><h2>'+d.topics+'</h2>'+
    '<p>班群里刚发了选时表，已经有人在往最后一周填名字了。点开表格时，其他同学会暂停填写。</p></div>'+
    '<button id="beginColle">'+icon("sheet")+'开始填表</button>';
  lucide.createIcons();
  const begin = $("#beginColle");
  begin.focus();
  begin.onclick = ()=>{
    freezeColleSheet(sheet,Date.now()-started);
    draw();
  };
}

function colleDesk() {
  hideChoice();
  const options = [];
  for (const r of colleRounds()) {
    const d = colleWindows[r.index];
    const label = "Colle "+(r.index+1);
    if (r.score == null && r.prep<3) options.push({
      label:label+" · 冲刺 "+d.scope,
      result:d.topics+" · 1 次行动，体力 −6，情绪 −2",
      run(){
        if (r.prep>=3 || r.score!=null) return;
        r.prep++;
        changeStats({math:.3},-6,-2);
        log(label+" · "+["重做了一遍 TD 的错题。","合上讲义，把证明从头讲了一遍。","和同组同学轮流扮演考官，补上了最后一个漏洞。"][r.prep-1]+" 冲刺 "+r.prep+"/3。");
        hideChoice();
        nextWeek("study");
      }
    });
    options.push({label:label+" · 查看分组表",result:colleTime(r.slots[r.row])+" · "+colleMembers(r.slots[r.row]),run(){
      hideChoice();
      presentColleSheet(r.index,colleDesk,r);
    }});
  }
  showChoice("数学 Colle",colleSummary().join("\n")+"\n\n"+colleGradeText(),[...options,backToDay()]);
}

function colleGradeText() {
  const avg = colleAverage();
  return (avg==null ? "每次满分 20。" : "已考均分 "+fmt(avg,2)+"/20，折合 "+fmt(avg*.5,2)+"/10。")+
    "数分 2 和代数均按期中 40%、期末 50%、Colle 10% 计算。";
}

function sitColle(r,done) {
  const slot = r.slots[r.row];
  const d = colleWindows[r.index];
  const title = "Colle "+(r.index+1)+" · 第 "+(r.row+1)+" 组";
  if (r.score!=null) return;
  r.score = Math.round(clamp(3 + state.stats.math*.103 + state.stats.social*.014 +
    state.stamina*.01 + state.mood*.01 + [0,1.4,2.4,3.2][r.prep] + rand(-2,2),0,20));
  changeStats({math:.15},-3,r.score>=16 ? 4 : -2);
  state.assessments.sittings["Colle:"+(r.index+1)] = r.score;
  const feedback = r.score>=18 ? "老师追问了两次，你都把关键条件解释清楚了。" :
    r.score>=14 ? "思路没问题，老师提醒你把中间省略的步骤讲得再清楚一点。" :
    "老师在关键的一步打断了你。回去得再看一遍这几页 TD。";
  const message = colleTime(slot)+" · "+d.scope+" · 冲刺 "+r.prep+"/3\n"+
    "同组："+colleMembers(slot)+"\n"+feedback+"\n"+colleGradeText();
  important(title+" · "+r.score+"/20",message,{key:"colle:"+r.index,level:"urgent"});
  showChoice(title+" · "+r.score+"/20",message,[{label:"知道了",run(){hideChoice();done();}}]);
  render();
}

function runColleDay(done) {
  if (state.term!==2) return false;
  const signup = colleWindows.findIndex(d=>d.start-1===state.week);
  if (signup!==-1 && !colleRounds().some(r=>r.index===signup)) {
    render();
    presentColleSheet(signup,done);
    return true;
  }
  const today = colleRounds().find(r=>{
    const slot = r.slots[r.row];
    return r.score==null && state.week===slot.week && state.day===slot.day;
  });
  if (!today) return false;
  render();
  sitColle(today,done);
  return true;
}

function colleCalendar(day) {
  const events = [];
  for (const [index,d] of colleWindows.entries()) {
    const r = colleRounds().find(r=>r.index===index);
    const slot = r?.slots[r.row];
    if (state.week===d.start-1 && day===0) events.push({
      title:"Colle "+(index+1),time:"选时表",badge:r?"已登记":"填志愿",order:0,run:colleDesk
    });
    if (slot?.week===state.week && slot.day===day) events.push({
      title:"Colle "+(index+1),time:"第 "+slot.period+" 节",order:slot.period,
      badge:r.score==null ? "口试 · "+r.prep+"/3" : r.score+"/20",run:colleDesk
    });
  }
  return events;
}
