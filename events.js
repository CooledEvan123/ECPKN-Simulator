// Persist semester-specific choices under projects, not in transient dialog callbacks.
function initProgress() {
  const p = state.projects;
  p.cet ??= { entries: {} };
  p.party ??= { applied: null, exams: {}, study: {} };
  p.physics ??= { translated: 0, research: 0, rehearsal: 0 };
  p.english ??= { topic: "A quieter campus", practice: 0 };
  p.posts ??= [];
  state.honors.leagueWork ??= 0;
  state.prep.english ??= 0;
  for (const student of state.cohort) student.stats.english ??= student.stats.language;
  if (state.mode === "besancon") {
    state.term = 1;
    if (!state.cohort.some(s => s.destination)) settleFreshmanTransfers();
  }
  if (!state.flags.noise) {
    const term = state.term || (state.week >= 14 ? 1 : rand(0,1));
    const dates = [3,5,7,8,11,12,13,14,15,16].filter(w => term > state.term || w > state.week);
    state.flags.noise = { term, week:dates.length ? dates[rand(0,dates.length-1)] : 16, day:rand(1,5), noisy:Math.random() < 0.78 };
  }
  if (!p.posts.length) {
    addPost(getNpcs().find(s => s.dorm === getPlayer().dorm), "刚刚有人在楼下喊我的法语名。我反应了五秒才想起来，那是我。");
    if (state.week <= 2 && state.mode !== "besancon") announceTerm();
  }
}

function announceTerm() {
  important("四六级报名 · 前两周", "英语栏已开放报名。第 14 周周六考试，四级达到 425 分后可报六级。", { key: "registration" });
  if (partyStage()) important(partyStage() + "开班", "第 " + (finalStartWeek()-2) + " 周周日考核，可从团员事务参加研讨。");
  if (state.term === 2) {
    important("英语实践 · Project", "校园里哪件小事值得改进？选一个问题，用英文讲出你的解决方案。第 17 周"+sectionTime("英语实践")+"展示，占全部成绩。", {key:"project3"});
    important("信号实验", "第 2 周"+sectionTime("信号实验1")+"第一次上课，届时在小班里选搭档。第 17 周同一天操作考试。");
    important("数学 Colle", "第 3、9、12 周周一开放填表。三次口试均分分别占数分和代数总评的 10%。");
  }
}

function respond(label, result, perform, activity) {
  return { label, result, run() {
    hideChoice();
    perform();
    if (activity) nextWeek(activity);
    else render();
  }};
}

function notice(title, message, photo) {
  showChoice(title, message, [respond("知道了", "返回日程", () => {})], photo);
  return true;
}

const teacherTribute = {
  key:"teacher", title:"写在扉页的约定",
  detail:"你在新课本的扉页写下老师给你取的名字。从今天起，认真学好法语。"
};

function progressEvents() {
  const {term, week, day, flags, projects: p} = state;
  const noise = flags.noise;
  const on = (w,d) => week === w && day === d;
  if (term === 1 && week === 1 && !flags.teacher && !state.makeupQueue.some(m => !m.resolved && m.targetTerm === 1)) {
    flags.teacher = true;
    showChoice("点名册上的名字", "开学第一节法语课，讲台上放了一束白花。大家把想对老师说的话，写在一本留念册上。\n\n轮到你时，你想起去年九月，老师在纸上写下 “" + state.name + "”，又慢慢念了一遍。\n\n你在信末签下了这个名字。以前总觉得，学好了法语，有些话还来得及当面说。", [
      respond("下定决心，把法语学好", "从今天起坚持练习，法语成长速度翻倍，持续至大三下", () => {
        flags.frenchBoost = true;
        important(teacherTribute.title, teacherTribute.detail, {key:teacherTribute.key});
      }),
      respond("留下来，和同学们聊聊老师", "社交提升，情绪 +15，同班好感 +4", () => {
        changeStats({social:3},0,15);
        adjustRelationships(currentClassmates().filter(s => !s.isPlayer).map(s => s.id),4);
        important("下课以后", "大家说起各自名字的来历。有人还记得老师点名时，总会等最后一排的同学也答一声 présent。", {key:"teacher"});
      })
    ], "college");
    return true;
  }
  if (term < 2 && !noise.done && term === noise.term && on(noise.week,noise.day)) return dormNight();
  if (term === 1 && on(6,3)) return springHonors();
  if (term === 2) {
    if (on(1,3)) return physicsInterview();
    if (on(2,sectionDay("信号实验1")) && !p.labMate) return labPair();
    if (on(5,1) && p.physics.selected) return chooseSenior();
    if (on(8,1)) scholarshipSelection();
    if (on(10,2)) return scholarshipResult();
  }
  if (on(1,4) && !p.cet.entries[term]) {
    englishDesk();
    return true;
  }
  if (day === 1 && !isExamPeriod() && !isHolidayWeek()) {
    const friends = getNpcs();
    addPost(friends[rand(0,friends.length-1)], nextAnecdote());
  }
  return false;
}

function dormNight() {
  const n = state.flags.noise;
  n.done = true;
  const [a,b] = shuffle(getNpcs().filter(s => s.dorm === getPlayer().dorm));
  const game = state.gender === "female" ? "刷小红书，边刷边聊穿搭，笑声越来越大" :
    Math.random() < 0.5 ? "打瓦，报点的声音隔着耳机都听得见" : "打王者荣耀，一波团战打得全寝都醒了";
  const message = n.noisy
    ? "你和 " + b.name + " 正在" + game + "。上铺的 " + a.name + " 掀开床帘：“能不能小点声？我明天早八。”"
    : a.name + " 和 " + b.name + " 在" + game + "。你看了看时间，已经过十二点了。";
  const finish = (gain, mood, line) => {
    adjustRelationship(a.id, gain);
    adjustRelationship(b.id, Math.round(gain / 2));
    changeStats({social:gain > 0 ? 0.6 : 0},0,mood);
    important("熄灯以后", line + " 你和 " + a.name + " 的好感变化：" + gain + "。");
  };
  showChoice("熄灯以后", message, [
    respond(n.noisy ? "道个歉，今晚就到这儿" : "轻声说，明早还有课", "好感 +5，心情 +3", () => finish(5,3,"灯灭了。过了一会儿，寝室群里跳出一句“晚安”。")),
    {label:n.noisy ? "再等五分钟，就快结束了" : "敲敲床架，让他们安静",result:"好感 −4，情绪 −3；关系紧张时可能需要调解",run(){
      hideChoice();
      finish(-4,-3,"屋里一下安静了，连键盘声都停了。");
      render();
      if (Math.min(getRelationship(a.id),getRelationship(b.id))<60) mediateDorm(a,b);
    }},
    respond("约好以后十一点半戴耳机", "好感 +8，心情 −2", () => finish(8,-2,"你们把安静时段写在门背后，四个人都签了名。"))
  ]);
  return true;
}

function mediateDorm(a,b) {
  const player = getPlayer();
  const candidates = state.cohort.filter(s=>s.gender===player.gender && s.dorm!==player.dorm &&
    !s.dormLeader && state.cohort.filter(p=>p.dorm===s.dorm).length===4);
  const swap = candidates.sort((s,t)=>getRelationship(t.id)-getRelationship(s.id))[0];
  if (!swap) return;
  const old = player.dorm;
  const next = swap.dorm;
  const newMates = state.cohort.filter(s=>s.dorm===next && s!==swap);
  const mates = newMates.map(s=>s.name).join("、");
  showChoice("宿舍调解 · 还住在一起吗？", "这已经不是第一次为熄灯后的声音争执了。辅导员把几个人叫到一起，问你愿不愿意再试试。\n\n"+next+"的 "+swap.name+" 也在申请调宿。换过去后，你会和 "+mates+" 同住。",[
    respond("留下，重新约定作息","和两位室友好感 +4，情绪 +2",()=>{
      adjustRelationships([a.id,b.id],4);
      changeStats({},0,2);
      state.flags.noise.outcome = "resolved";
      important("宿舍调解 · 留下","你们把安静时段写在门后，决定再给彼此一次机会。");
    }),
    respond("申请换宿舍","与 "+swap.name+" 对调床位，体力 −12，情绪 −6",()=>{
      [player.dorm,swap.dorm] = [swap.dorm,player.dorm];
      [player.bed,swap.bed] = [swap.bed,player.bed];
      [player.dormLeader,swap.dormLeader] = [swap.dormLeader,player.dormLeader];
      state.mentor.dorm = player.dorm;
      state.flags.noise.outcome = "moved";
      changeStats({},-12,-6);
      important("调宿手续办完了",old+" → "+next+"，"+player.bed+" 床。新室友："+mates+"。"+state.mentor.name+" 仍是你的梦拓。",{level:"urgent"});
    })
  ]);
}

function partyStage() {
  const party = state.projects.party;
  if (party.applied == null || state.term <= party.applied || party.exams["校党校"] >= 60) return "";
  return party.exams["院党校"] >= 60 && party.collegePassed < state.term ? "校党校" : "院党校";
}

function partyMenu() {
  const party = state.projects.party;
  const stage = partyStage();
  const options = [respond("整理团支部材料", "团员工作 +1，提升社交，体力 −5", () => {
    state.honors.leagueWork++;
    state.honors.social += state.stats.social >= 65 ? 0.35 : 0.15;
    changeStats({social:0.55},-5,-1);
    bumpPrep("social",0.8);
    log("把缺的两份表催齐后，你赶在截止前把压缩包发给了团支书。");
  }, "service")];
  if (party.applied == null) options.push(respond("递交入党申请书", "消耗 1 次行动，下学期进入院党校", () => {
    party.applied = state.term;
    important("入党申请书已提交","下学期参加院党校，通过后再下一学期进入校党校。");
  }, "service"));
  if (stage && party.lastExam !== state.term) options.push(respond("参加" + stage + "研讨", "提升考核准备，体力 −4", () => {
    party.study[state.term] = (party.study[state.term] || 0) + 1;
    changeStats({social:0.4},-4,1);
    log("研讨结束，你把讨论记录整理进了结业材料。");
  }, "service"));
  const text = party.exams["校党校"] >= 60 ? "校党校已结业。" : party.lastExam === state.term ? "本学期考核已结束。" : stage ? stage + " · 已参加研讨 " + (party.study[state.term] || 0) + " 次，第 " + (finalStartWeek()-2) + " 周周日考核。" :
    party.applied === null ? "可以在这里递交入党申请书。" : "申请已登记，等待下一学期。";
  showChoice("团员事务", "团员工作 " + state.honors.leagueWork + " 次。"+text, [...options,backToDay()]);
}

function publishCET(term) {
  const cet = state.projects.cet.entries[term];
  if (cet?.score != null && !cet.published) {
    cet.published = true;
    important("英语" + cet.level + "级成绩", cet.score + " 分。" + (cet.score >= 425 ? "已达到 425 分。" : "下次还可以报名。"), {level:"urgent"});
  }
}

function englishDesk() {
  const {entries} = state.projects.cet;
  const current = entries[state.term];
  const options = [];
  if (state.week <= 2 && !current) {
    const levels = Object.values(entries).some(c => c.level === "四" && c.published && c.score >= 425) ? ["四","六"] : ["四"];
    for (const level of levels) options.push(respond("报名" + level + "级","第 14 周周六 · 本学期限报一场", () => {
      entries[state.term] = {level};
      important("英语" + level + "级报名成功","第 14 周周六带上准考证和耳机。", {key:"registration"});
    }));
  }
  options.push(respond("练一套听力和阅读", "英语提升，体力 −5，心情 −1", () => {
    changeStats({english:1},-5,-1);
    bumpPrep("english",1.3);
    log("把没听懂的一句调慢到八成速，原来是连读。");
  }, "study"));
  const project = state.projects.english;
  if (state.term === 2 && state.week * 7 + state.day < 17 * 7 + sectionDay("英语实践")) {
    options.push({label:"准备英语 Project", result:project.topic + " · 已准备 " + project.practice + "/5", run:englishProject});
  }
  const lines = Object.entries(entries).map(([i,c]) => termCourses[i].name + " · " + c.level + "级 " +
    (c.published ? c.score + " 分" : c.score != null ? "等待出分" : "第 14 周周六考试"));
  showChoice("英语 · 四六级", "当前英语 " + fmt(state.stats.english) + "。每学期前两周报名，四级 425 分可报六级。\n"+lines.join("\n"), [...options,backToDay()]);
}

function englishProject() {
  const p = state.projects.english;
  const topics = ["A quieter campus", "Lost and found", "A day without plastic"];
  const steps = ["访谈三位同学","整理英文问卷","制作图表","录制英文旁白","限时彩排"];
  const options = p.practice === 5 ? [] : (p.practice ? [p.topic] : topics).map(topic =>
    respond(p.practice ? steps[p.practice] : topic, "第 " + (p.practice+1) + " 步 · " + steps[p.practice] + "，体力 −6", () => {
      p.topic = topic;
      p.practice++;
      changeStats({english:0.65,social:0.4},-6,0);
      important("英语实践 · " + topic,"已完成 " + steps[p.practice-1] + "（" + p.practice + "/5）。第 17 周"+sectionTime("英语实践")+"展示。",{key:"project3"});
    }, "study"));
  showChoice("Campus in English", "用五分钟英文短片讲一件校园里的小事。最后一节英语课，带着成片上台。", [...options,backToDay()]);
}

function specialExam(e) {
  if (e.phase === "笔试") {
    const cet = state.projects.cet.entries[state.term];
    const center = cet.level === "四" ? 560 : 500;
    cet.score = Math.round(clamp(center + (state.stats.english - 50) * 4 + rand(-35,35),0,710));
    important("英语" + cet.level + "级交卷", state.term === 2 ? "寒假随成绩单查分，不参与加权。" : "成绩将在下学期开学公布。");
    return "等待查分";
  }
  if (e.phase === "考核") {
    const p = state.projects.party;
    const score = Math.round(clamp(36 + state.stats.social * 0.25 + state.stats.math * 0.15 +
      Math.min(20,(p.study[state.term] || 0)*5) + Math.min(state.honors.leagueWork,6) + rand(-6,10)));
    p.lastExam = state.term;
    (p.history ??= {})[state.term] = {stage:e.name,score};
    if (e.name === "院党校" && score >= 60) p.collegePassed = state.term;
    p.exams[e.name] = score;
    important(e.name + "结业考核", score + " 分。" + (score < 60 ? "未通过，下学期重修。" :
      e.name === "院党校" ? "通过，下学期进入校党校。" : "通过，校党校结业。"),{level:"urgent"});
    return score;
  }
  const p = state.projects.physics;
  p.report = Math.round(clamp(18 + state.stats.research * 0.19 + state.stats.math * 0.18 + state.stats.social * 0.1
    + p.translated * 2 + p.research * 3 + p.rehearsal * 3 + rand(-4,4)));
  p.points = Math.round(clamp((p.report - 40)/5,0,10));
  important("物理拔尖 · 结题汇报", p.topic + " · 汇报 " + p.report + " 分，获得 " + p.points + " 分。期末可分配给信号和信号实验。",{level:"urgent"});
  return p.report;
}

function firstYearMark(s, fallOnly = false) {
  if (s.isPlayer) return fallOnly ? state.records[0].avg : state.yearRanking.avg;
  const grades = s.termAverages || [];
  if (fallOnly) return grades[0] ?? 78;
  return weightedAverage([0,1].map(i => ({score:grades[i] ?? 78, credits:termCreditSum(i)})));
}

function enrollable() {
  return state.cohort.filter(s => !s.transferred && !s.isExchangeFrench);
}

function springHonors() {
  const pool = enrollable();
  const top = (list,score) => list.map(s => ({s, score:score(s)})).sort((a,b) => b.score-a.score).slice(0,5).map(x => x.s.name);
  const a = top(pool,s => firstYearMark(s,true)*0.9 + s.stats.social*0.1 + (s.isPlayer ? Math.min(1,state.honors.competition*0.2) : 0));
  const b = top(pool.filter(s => s.league),s => {
    const work = s.isPlayer ? state.honors.leagueWork : rand(0,7) + (s.offices.length ? 2 : 0);
    return firstYearMark(s,true)*0.65 + s.stats.social*0.2 + Math.min(10,work)*1.5;
  });
  state.honors.merit = a;
  state.honors.excellent = b;
  const summary = "三好学生（以大一上成绩为主）\n" + a.join("、") +
    "\n\n优秀团员（成绩、社交和团员工作）\n" + b.join("、");
  important("春季评优公示",summary,{level:"urgent"});
  return notice("春季评优公示",summary);
}

function scholarshipSelection() {
  state.honors.nominees = enrollable().map(s => {
    const extra = s.isPlayer ? state.honors.competition*3 + state.honors.social + state.honors.leagueWork : s.offices.length*5;
    const other = clamp(s.stats.social*0.5 + s.stats.research*0.3 + s.stats.fitness*0.2 + extra);
    return {name:s.name, score:firstYearMark(s)*0.9 + other*0.1};
  }).sort((a,b) => b.score-a.score).slice(0,6);
  important("国家奖学金 · 材料已交", "学年成绩占 90%，综合表现占 10%。六个名额，期中后公示。Grégory 也回学院递交了材料。");
}

function scholarshipResult() {
  if (!state.honors.nominees) scholarshipSelection();
  const names = state.honors.national = state.honors.nominees.map(s => s.name);
  const g = state.cohort.find(s => s.name === "Grégory");
  const msg = "大一学年第一，材料也收了。今天才告诉我转系生不参评？规则为什么不在报名时说清楚？整个过程不透明，我不觉得这公平。";
  addPost(g,msg);
  const text = names.join("、") + "。\n学院回复：已转出的学生不列入本院名单。\n\nGrégory 刚发了一条朋友圈：\n“" + msg + "”";
  important("国家奖学金公示",text,{level:"urgent"});
  return notice("国家奖学金公示",text);
}

const seniorTopics = [
  ["Aurèle","耳机里的主动降噪"], ["Benoît","小提琴弦的驻波"], ["Cédric","相机快门与频闪"],
  ["Dorian","悬臂梁的振动"], ["Émile","教室里的混响"], ["Félix","光栅与衍射"]
];

function summerApplication() {
  if (freshmanReplay) {
    freshmanReplay.complete = true;
    return;
  }
  const p = state.projects.physics;
  const pool = enrollable().sort((a,b) => firstYearMark(b)-firstYearMark(a));
  p.applicants = shuffle(pool.slice(0,Math.ceil(pool.length/2)).filter(s => !s.isPlayer))
    .slice(0,Math.round(pool.length/4)).map(s => s.id);
  const start = joined => {
    if (joined) p.applicants.push(state.playerId);
    p.applied = joined;
    hideChoice();
    showMentorElection();
  };
  showChoice("暑假来信 · 物理拔尖计划", "九月初面试，招 6 人。九月翻译资料，十月跟大三学长选题。圣诞节前后结题，信号和信号实验合计最多加 10 分。", [
    {label:"报名物理拔尖",result:"参加面试，主要看数理、科研和大一成绩",run:()=>start(true)},
    {label:"不报物理拔尖",result:"继续查看梦拓招募通知",run:()=>start(false)}
  ],"lab");
}

function physicsInterview() {
  const p = state.projects.physics;
  const ranked = enrollable().filter(s => p.applicants.includes(s.id)).map(s => ({
    s, score:s.stats.math*0.38 + s.stats.research*0.28 + s.stats.language*0.1 + firstYearMark(s)*0.24 + rand(-3,3)
  })).sort((a,b) => b.score-a.score);
  p.roster = ranked.slice(0,6).map(x => x.s.id);
  p.selected = p.roster.includes(state.playerId);
  if (!p.selected) assignSeniors();
  const text = ranked.length + " 人报名，入选：" + ranked.slice(0,6).map(x=>x.s.name).join("、") + "。\n" +
    (p.selected ? "你入选了！九月先完成三份翻译，第 5 周选学长和课题。" : p.applied ? "这次面试没入选。" : "你没有报名。");
  important("物理拔尖面试",text,{level:"urgent"});
  return notice("物理拔尖面试",text,"lab");
}

function labPair() {
  const options = currentClassmates().filter(s => !s.isPlayer && !s.transferred).map(s =>
    respond(s.name, "数理 " + fmt(s.stats.math) + " · 好感 " + fmt(getRelationship(s.id)), () => {
      state.projects.labMate = s.id;
      adjustRelationship(s.id,6);
      important("信号实验搭档", "你和 " + s.name + " 共用一台示波器。这学期每隔两周，"+sectionTime("信号实验1")+"见。");
    }));
  showChoice("信号实验 1 · 选搭档", "实验台上放着两把椅子。你准备叫谁过来？", options,"lab");
  return true;
}

function assignSeniors(choice) {
  const p = state.projects.physics;
  const remaining = shuffle(seniorTopics.filter(t => t !== choice));
  p.teams = p.roster.map(id => {
    const [senior,topic] = id === state.playerId ? choice : remaining.pop();
    if (id === state.playerId) Object.assign(p,{senior,topic});
    return {id,senior,topic};
  });
}

function chooseSenior() {
  showChoice("十月 · 选题见面会","六位大三学长把题目写在了黑板上。每人只带一位同学。",seniorTopics.map(t =>
    respond(t[1],t[0] + " · 大三",() => {
      assignSeniors(t);
      important("物理拔尖 · " + t[1],"学长：" + t[0] + "。12 月 25 日晚汇报，记得提前排练。");
    })), "lab");
  return true;
}

function physicsDesk() {
  const p = state.projects.physics;
  const options = [];
  if (p.report == null) {
    const task = (field,cap,label,stats) => {
      if (p[field] < cap) options.push(respond(label, "进度 " + p[field] + "/" + cap + " · 体力 −7",() => {
        p[field]++;
        changeStats(stats,-7,-1);
        log("物理拔尖：" + label + "（" + p[field] + "/" + cap + "）。");
      },"study"));
    };
    if (!p.senior) task("translated",3,["翻译摘要","核对物理术语","整理双语讲义"][p.translated],{language:0.7,research:0.45});
    else {
      task("research",8,["查阅文献","列出假设","搭建实验","记录数据","分析误差","补做实验","整理图表","撰写结论"][p.research],{math:0.45,research:1});
      if (p.research >= 3) task("rehearsal",3,"和学长模拟答辩",{social:0.5,research:0.45});
    }
  }
  const progress = "翻译 " + p.translated + "/3 · 研究 " + p.research + "/8 · 排练 " + p.rehearsal + "/3";
  showChoice("物理拔尖计划", (p.topic ? p.senior+" · "+p.topic : "九月翻译，十月选题") + "\n" + progress +
    (p.report == null ? "\n第 17 周周三晚结题。" : "\n已结题，可分配 " + p.points + " 分。"), [...options,backToDay()], "lab");
}

function closeSemester() {
  const p = state.projects.physics;
  state.flags["final-finish-" + state.term] = true;
  if (state.term === 2 && p.selected && !p.allocation) {
    const amount = p.points ?? 0;
    const taken = state.assessments.sittings;
    const signal = Math.round(taken["期中:信号1"]*0.4 + taken["期末:信号1"]*0.6);
    const lab = taken["操作考:信号实验1"];
    showChoice("物理拔尖 · 分配加分", "一共 " + amount + " 分。信号1 原分 " + signal + "，信号实验1 原分 " + lab + "。单科上限 100。", Array.from({length:amount+1},(_,i) => ({
      label:"信号1 +" + i + " · 信号实验1 +" + (amount-i),
      result:state.attendance.finalBanTerm === 2 ? "无考试资格，无法计入加分" : "加分后：" + clamp(signal+i) + " / " + clamp(lab+amount-i),
      run() {
        p.allocation = {"信号1":i,"信号实验1":amount-i};
        hideChoice();
        finishTerm();
      }
    })));
    return;
  }
  finishTerm();
}

const activityLines = {
  language: ["听到第三遍，终于分清了 ils ont 和 ils sont。","刚录完一段法语自我介绍，回放才发现说了七个 euh。","把听写本翻回第一页，以前空着的地方现在都能填上了。","你试着不看字幕听完了一段新闻，记下三个地名。","你把外教改过的句子读了几遍，这次没再吞掉词尾。"],
  math: ["把草稿铺开才发现，第一行就漏了个负号。","这次没翻答案，最后两步也推出来了。","你在习题旁边标了个问号，准备下次 TD 问老师。","你换了种解法，原本写满一页的式子只剩五行。","同桌看了眼你的草稿：“这一步能直接用上周的结论。”"],
  general: ["你把课件里的例题又做了一遍，顺手给室友发了份笔记。","刚翻到上次折角那页，就想起了老师留的思考题。","你给几份散落的课件编了目录，顺手删掉两份重复的。","下课后你留下来，把黑板上最后几行补进笔记。","你关掉课件，在白纸上默写了一遍这章的提纲。"],
  rest: ["你戴上耳机，在窗边坐到一首歌听完。","本来只想看一眼消息，回过神来，天都暗了。","你趴了一会儿，抬头发现脸上印了两道袖口的褶。","晒过的被子还带着暖意。你决定晚一点再看群消息。","你把手机翻扣在桌上，安安静静发了会儿呆。"],
  meal: ["拼了一份锅包肉，刚好把最后一块分成两半。","端着餐盘绕了三圈才找到两个连着的空位。","聊得太久，起身时旁边的桌子都收干净了。","交换了各自最喜欢的窗口，下次换个食堂试试。","在食堂门口碰了头，坐下聊了整整一顿饭。"],
  chat: ["从选课聊到家乡，一路走到宿舍楼下。","互相教了两句方言，谁也没能学会。","边走边猜下次点名会从第几排开始。","在楼梯拐角聊到上课铃响，才发现教室在另一头。","互相发了几张开学时的照片，差点没认出对方。"]
};

function activityLine(key) {
  const index = state.flags.lineCursor ??= {};
  const pool = activityLines[key];
  const i = index[key] ?? rand(0,pool.length-1);
  index[key] = (i+1) % pool.length;
  return pool[i];
}

const anecdotes = [
  "图书馆门口那排自行车，早上车头全朝里，晚上全朝外。大家都挺着急回去。",
  "刚在二号楼看见一张寻物启事：丢了一只左耳耳机。下面有人留言说，自己丢的是右耳。",
  "一食堂今天的番茄炒蛋，终于轮到蛋比番茄多了。",
  "去打印店说要双面，老板头也不抬地问：“一页放六张课件还是九张？”",
  "有人把法语课的录音设成闹钟。今天听到老师说 Bonjour，条件反射伸手按了下桌子。",
  "刚学会说我听不懂。老师特别高兴，用更快的法语又解释了一遍。",
  "排队打饭的时候在心里练了三遍法语，轮到我说出口的是“这个，少点儿”。",
  "法语键盘切回中文之前，谁能告诉我分号跑哪儿去了？",
  "早八教室第一排有个保温杯。上了三周课，它一次也没迟到过。",
  "组会刚散，群里多出三份文件：最终版、真的最终版、交这份。",
  "洗衣机还剩一分钟。我回去背了十个单词，再下来一看，还是一分钟。",
  "快递柜把我的包裹放在了最高一层。隔壁取件的同学帮了忙，结果拿下来的是一根跳绳。",
  "昨晚查资料查到一份十年前的笔记。最后一页写着：后面的我也不会。",
  "校园卡落在食堂了。还没走到教室，三个不同的群已经出现了我的证件照。",
  "买了支新笔，想给错题画重点。现在一整页都是重点。",
  "操场上有人边跑边背变位，最后一圈只剩下 je suis fatigué。",
  "快到上课时间，电梯每层都停。走楼梯的同学已经从窗户边冲我招手了。",
  "有人在自习室门口摆了一盒用不完的铅芯。下午多了两块橡皮和一张谢谢。",
  "刚被问路，顺手给人带到门口。回头发现自己走反了两栋楼。",
  "法语角今天讨论家乡菜。半小时后所有人都在搜附近哪家店好吃。",
  "借来的课本里夹着一张旧饭卡充值小票。那时候一顿早饭真便宜。",
  "刚在楼道试了一下，隔着两扇门也能听清隔壁组的英文开场白。",
  "老师问有没有别的解法。后排举手说有，走上去才发现跟黑板上一模一样。",
  "从教学楼走到宿舍只要一首歌，前提是没遇到三个熟人。",
  "明明只打算下楼接水，回来时手上多了一袋水果和两份社团传单。",
  "今天有人用法语问几点下课，老师顺势讲完了整点、半点和一刻钟。",
  "去办公室问一道题，听完第一句就自己想通了。老师说可以常来门口站站。",
  "第一次见有人把积分上下限写在手背上。刚才洗了手，看起来得重算了。",
  "自习室的插座修好了。消息传开的速度比选课通知还快。",
  "班群有人问谁有充电线。五分钟后，桌上集齐了四种接口。",
  "刚才一架飞机从楼顶飞过，老师停下来等了一会儿，说这段可别怪听力不好。",
  "走完三趟 TD 走廊才发现，同行的同学其实是来找教室的。",
  "有人把法语词典垫在电脑下面散热。今天总算用上了开学买的第二本书。",
  "阅览室里有个人拿着空白纸坐了快一个小时。走的时候纸上只有一个写得特别漂亮的解。",
  "刚发现一条去食堂的近路。唯一的问题是这条路上有家奶茶店。",
  "接力跑交棒练了半天。体育老师说，我们的小组展示要是也这么齐就好了。",
  "错过了食堂最后一份糖醋里脊，前面那位同学回头分了我两块。",
  "法语作业里写自己住在城堡。老师批注：宿舍的法语不是这个。",
  "刚才有人认认真真问外教，法语有没有“收到请回复收到”的说法。",
  "值日生把黑板擦了一半，发现另一半写的是明天要交的作业。",
  "室友说今天早点睡。灯一关，大家从高中班主任聊到了退休去哪儿住。",
  "早上出门四个人带了三把伞，晚上回来只剩一把。现在正在逐间教室回忆。",
  "十分钟课间，前排两个人用一支笔一张纸，讲清了我搬回宿舍想了一晚上的题。",
  "耳机没电了，才发现旁边同学也在听同一段录音。索性凑一块儿听完了。",
  "有同学把小组会约在食堂。结论没定，倒是把明天吃什么定了。",
  "排练的时候所有人都说太长，一开计时，五分钟的稿子两分半就念完了。",
  "刚把实验室门口的白大褂当成来开门的学长，还礼貌地打了个招呼。",
  "今天最大的成就：在教学楼没开导航，直接找到了那间尾号带字母的教室。",
  "教室窗台多了一盆绿植。花盆上贴了张纸：本周已经浇过，求别再浇了。",
  "室友在白板上画了寝室卫生轮值表。第一项任务是把白板擦干净。",
  "法语课分角色演餐厅点餐。演服务员的同学说今天只有套餐，整组提前下台。",
  "吃完晚饭绕操场走了一圈，回来把邮件里那句“冒昧打扰”删了又加。",
  "有人发现图书馆同一本书借了又还、还了又借，每次都刚好翻到上次夹的那页。",
  "昨晚梦见上台忘词。醒来把开头背熟了，才想起来自己负责放视频。",
  "同桌记笔记用了四种颜色。我借了支红笔，只来得及在页边写个问号。",
  "下课走得太急，把老师的白板笔顺走了。刚刚又跑回去还。",
  "社团招新的海报背面被拿来算题。算到一半才看清正面写着：逃离数学。",
  "餐盘回收处捡到一本单词书。翻到第一页，名字那栏写的是“坚持”。",
  "刚试着给家里解释什么是 TD。讲到第三遍，家里人问：那作业写完没？",
  "学院楼门口有人在拍毕业照。借来的学士帽一顶接一顶，风吹走了最上面那顶。",
  "听说旧版宣传册上的学费只有四位数。再去拿的时候，那一摞已经被收起来了。",
  "上届学长发来的资料包有两个文件夹：能打开的，和需要自己想办法的。",
  "有人带了一袋橘子进教室。第一节课还没结束，最后一排已经传到了第一排。",
  "刚才跟外教说回头见，结果在楼梯拐角又碰上了。两个人都笑了。"
];

function nextAnecdote() {
  if (!state.flags.stories?.length) state.flags.stories = shuffle(anecdotes.map((_,i) => i));
  return anecdotes[state.flags.stories.pop()];
}

function addPost(author, text) {
  if (!author) return;
  state.projects.posts.unshift({id:author.id, text, date:currentTerm().name + " · 第 " + state.week + " 周" + dayNames[state.day]});
  state.flags.unread = true;
}

function openMoments() {
  state.flags.unread = false;
  $("#momentsButton").classList.remove("unread");
  const list = $("#momentsList");
  list.replaceChildren();
  for (const post of state.projects.posts) {
    const author = state.cohort.find(s => s.id === post.id);
    const card = document.createElement("article");
    const title = document.createElement("strong");
    title.textContent = author.name;
    const time = document.createElement("small");
    time.textContent = post.date;
    const body = document.createElement("p");
    body.textContent = post.text;
    card.append(title, time, body);
    list.append(card);
    const reply = document.createElement("div");
    card.append(reply);
    const renderReply = () => {
      reply.className = "moment-reply";
      reply.textContent = state.name + "：" + post.comment + "  ·  好感 " + (post.gain >= 0 ? "+" : "") + post.gain;
    };
    if (post.comment) {
      renderReply();
      continue;
    }
    const form = document.createElement("form");
    const send = (text,gain) => {
      if (!text || post.comment) return;
      post.comment = text;
      post.gain = gain;
      adjustRelationship(author.id,gain);
      log("你回复了 " + author.name + " 的朋友圈：“" + text + "”");
      form.remove();
      renderReply();
      render();
    };
    const presets = post.text.includes("不透明") ? [["支持你问清楚",3],["先问问辅导员",1],["算了吧",-2]] :
      [["我也遇到过！",2],["展开讲讲？",1],["就这？",-1]];
    for (const [label,gain] of presets) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.title = "好感 " + (gain > 0 ? "+" : "") + gain;
      button.onclick = () => send(label,gain);
      form.append(button);
    }
    const input = document.createElement("input");
    input.maxLength = 100;
    input.placeholder = "写评论…";
    input.ariaLabel = "回复 " + author.name;
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.innerHTML = icon("send");
    submit.title = submit.ariaLabel = "发送评论";
    form.onsubmit = event => {
      event.preventDefault();
      send(input.value.trim(), 2);
    };
    form.prepend(input,submit);
    card.append(form);
  }
  lucide.createIcons();
  $("#moments").showModal();
}
