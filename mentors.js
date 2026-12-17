// The senior mentor (state.mentor) and the incoming class have independent rosters.
function showMentorElection() {
  const vote = applied => {
    hideChoice();
    const m = state.projects.mentoring = selectMentors(applied);
    const result = m.elected ? "你当选了，开学后负责 " + (1 + Math.floor(m.mentorIds.indexOf(state.playerId)/3)) + " 班。"
      : applied ? "这次没能入选。开学后仍可以查看新生名册。" : "你没有报名。开学后可以查看新生名册。";
    const text = result + "\n" + m.candidates + " 人报名，录取 " + m.mentorIds.length + " 人。" +
      (applied ? "你的综合评价排第 " + m.rank + "。" : "") + "\n" + state.mentor.name + " 仍是你的梦拓。";
    important("梦拓招募结果", text, {key:"mentors"});
    showChoice("迎新名单 · 梦拓公示", text, [
      {label:"确认返校", result:"进入大二上", run(){ hideChoice(); startNextTerm(2); }}
    ]);
  };
  showChoice("暑假 · 下一届的梦拓", state.mentor.name + " 转来一张招募表：“去年我在宿舍楼下等你们。今年，换你来接新同学吗？”\n\n六个新生班，每班三名梦拓。综合能力占八成，大一成绩占两成，面试有少量浮动。", [
    {label:"竞选梦拓",result:"当选后负责 4 或 5 名新生，辅导和活动会占用行动",run:()=>vote(true)},
    {label:"不参选梦拓",result:"保留自己的时间",run:()=>vote(false)}
  ],"college");
}

function selectMentors(applied) {
  const count = cohortConfig.classes * 3;
  const pool = enrollable().filter(s => !s.isPlayer)
    .map(s=>({s,interest:s.stats.social*.5+s.stats.language*.3+firstYearMark(s)*.2+rand(-12,12)}))
    .sort((a,b)=>b.interest-a.interest).map(e=>e.s);
  const applicants = pool.slice(0, Math.max(count, Math.round(pool.length * rand(55,70) / 100)));
  if (applied) applicants.push(getPlayer());
  const ranked = applicants.map(s => {
    const {social, language, math, research, fitness, english} = s.stats;
    const ability = social*.34 + language*.24 + math*.12 + research*.06 + fitness*.04 + english*.08
      + Math.min(language,social,math,english)*.12;
    return {id:s.id, score:ability*.8 + firstYearMark(s)*.2 + rand(-3,3)};
  }).sort((a,b) => b.score - a.score);
  const mentorIds = shuffle(ranked.slice(0,count).map(x => x.id));
  const rank = ranked.findIndex(x => x.id === state.playerId) + 1;
  return {applied, elected:mentorIds.includes(state.playerId), rank, candidates:ranked.length, mentorIds, through:-1};
}

function enrollFreshmen(m) {
  const students = m.students = buildCohort(null);
  m.teams = [];
  const noise = {};
  for (const s of students) {
    if (!s.isExchangeFrench) {
      // The starting budget is the same as on the player's registration form.
      const keys = statDefs.map(d => d.key);
      const points = Object.fromEntries(keys.map(k => [k,0]));
      const focus = ["language","math","social","research","fitness"][rand(0,4)];
      for (let i=0; i<(s.league ? 10 : 12); i++) {
        const available = keys.filter(k => points[k] < 8);
        const key = points[focus] < 8 && Math.random() < .28 ? focus : available[Math.floor(Math.random()*available.length)];
        points[key]++;
      }
      for (const key of keys) s.stats[key] = baseAbility + points[key]*5;
    }
    s.stats.english = s.stats.language;
    Object.assign(s, {
      isFreshmanAI:true, term:0, mode:"freshman", languageLevel:s.isExchangeFrench ? "HSK1" : "A1",
      mood:62, stamina:58+s.stats.fitness*.45, flags:{}, gradePenalty:0, makeupQueue:[],
      pe:{corridor:0, self:0, selfWeek:0, theory:false, proxy:0},
      attendance:{caught:0, finalBanTerm:null}, honors:{competition:0,social:0,leagueWork:0},
      organization:{nextBigMeetingWeek:rand(2,3),nextSmallLeagueWeek:rand(2,3)},
      assessments:{presentations:{},rehearsals:{},sittings:{}},
      projects:{cet:{entries:{}},party:{applied:null,exams:{},study:{}},lab:{emails:0,progress:0},gangyao:{}},
      prep:{language:0,listening:0,math:0,mixed:0,general:0,computer:0,social:0,essay:0,pe:0,english:0},
      friendships:{}, mentorBond:35, contacts:0, diary:[], highlights:[], actions:0, lessons:0,
      noiseDay:noise[s.dorm] ??= rand(21,108)
    });
  }
  m.committees = buildClassCommittees(students);
  m.union = buildStudentUnion(students);
  for (const member of m.union) students.find(s => s.id === member.id).union = member.role;
  for (let c=1; c<=cohortConfig.classes; c++) {
    const members = shuffle(students.filter(s => s.classNo === c));
    const groups = balancedGroups(members, Math.floor(members.length/3));
    groups.forEach((group,i) => {
      const id = m.mentorIds[(c-1)*3+i];
      m.teams.push({classNo:c, mentorId:id, ids:group.map(s => s.id)});
      for (const s of group) s.mentorId = id;
    });
  }
  const mine = myFreshmen(m);
  important("2024 级报到", mine.length ? mine[0].classNo + " 班的 " + mine.map(s=>s.name).join("、") +
    " 进了你的梦拓群。今天是他们第一堂法语课。" : "六个班的 " + students.length + " 名新生到了，梦拓分组已经公布。", {key:"freshmen"});
}

function myFreshmen(m) {
  return m.students.filter(s => s.mentorId === state.playerId);
}

function freshmanNote(s, line, milestone=false) {
  const note = "第" + s.week + "周" + dayNames[s.day] + " · " + line;
  s.diary.unshift(note);
  if (s.diary.length > 6) s.diary.pop();
  if (milestone) s.highlights.push(note);
}

// Shared rules read the active character synchronously. Never show UI or persist
// shared roster references while a freshman, rather than the player, is active.
function asFreshman(s, work) {
  const playerState = state;
  try {
    state = s;
    return work();
  } finally {
    state = playerState;
  }
}

function syncFreshmen() {
  const m = state.projects.mentoring ??= selectMentors(false);
  if (!m.students) enrollFreshmen(m);
  const today = (state.week-1)*7 + state.day;
  while (m.through < today) {
    const date = m.through + 1;
    playFreshmanDay(m, date);
    m.through = date;
  }
}

function freshmanGroups(m) {
  const groups = buildPresentationGroups(m.students);
  // English partners choose within their small class; the other teams follow student IDs.
  groups.english1 = [];
  for (let c=1; c<=cohortConfig.classes; c++) {
    const remaining = m.students.filter(s=>s.classNo===c);
    const order = [];
    while (remaining.length) {
      const leader = remaining.shift();
      order.push(leader);
      if (!remaining.length) break;
      const preference = s=>(leader.friendships[s.id] ?? 35) + (s.dorm===leader.dorm ? 12 : 0) + s.stats.english*.25;
      remaining.sort((a,b)=>preference(b)-preference(a));
      order.push(remaining.shift());
    }
    groups.english1.push(...balancedGroups(order,2).map(group=>group.map(s=>s.id)));
  }
  groups.sciencePhysics = Array.from({length:cohortConfig.classes}, (_,i) =>
    m.students.filter(s => s.classNo === i+1).map(s => s.id));
  m.presentations = [];
  for (const [kind,list] of Object.entries(groups)) {
    list.forEach((ids,i) => {
      const {week,day} = presentationSlot(kind,i);
      m.presentations.push({kind,week,day,ids});
    });
  }
}

function freshmanPresentations(m, week, day, byId) {
  for (const event of m.presentations || []) {
    if (event.week !== week || event.day !== day) continue;
    const members = event.ids.map(id => byId.get(id));
    const points = members.map(s => asFreshman(s, () => event.kind === "sciencePhysics"
      ? getSciencePhysicsProject().presentation : buildPresentationScore(event.kind)));
    event.score = Math.round(points.reduce((sum,n) => sum+n,0)/points.length);
    for (const s of members) {
      s.assessments.presentations[event.kind] = event.score;
      if (event.kind === "sciencePhysics") s.assessments.sciencePhysics.presentation = event.score;
      freshmanNote(s, presentationLabel(event.kind) + " " + event.score + " 分", true);
    }
  }
}

function freshmanLeague(m) {
  const applicants = m.students.filter(s => s.appliedLeague).map(s => ({
    s, score:s.stats.social*.38 + s.stats.language*.14 + s.stats.math*.1 + s.stats.research*.1 +
      s.relationship*.18 + s.honors.social*2 + rand(-12,14)
  })).sort((a,b) => b.score-a.score);
  m.admitted = applicants.slice(0,rand(2,3)).map(x=>x.s.id);
  for (const {s} of applicants) {
    s.league = m.admitted.includes(s.id);
    freshmanNote(s, s.league ? "通过入团答辩" : "入团答辩未通过", true);
  }
}

function freshmanCourseName(s, name) {
  if (!s.isExchangeFrench) return name;
  return ({"综法1":"HSK辅导课","综合法语":"HSK辅导课","视听说1":"汉语听力","视听说":"汉语听力",
    "科法1":"汉语科技术语","科法":"汉语科技术语","法语口试":"汉语口试"})[name] || name;
}

function beginFreshmanDay(s, date, schedule, exams) {
  const {week,day} = s;
  if (date) nightlyRecovery();
  s.pe.corridorToday = 0;
  s.pe.selfToday = false;
  if (!day) {
    s.pe.selfWeek = 0;
    weekPlan().goal = s.pe.self < 16 && Math.random() < .4 ? "sport" : Math.random() < .7 ? "study" : "friends";
  }
  if (!date) {
    const role = s.offices[0]?.role || s.union;
    freshmanNote(s, "第一课自我介绍" + (role ? "，当选" + role : "") + "，入住" + s.dorm, true);
  }
  if (date === 4 && !s.isExchangeFrench && Math.random() < .83) {
    s.projects.cet.entries[0] = {level:"四"};
    freshmanNote(s,"报了四级",true);
  }
  if (date === s.noiseDay) {
    changeStats({social:.25},-2,-3);
    freshmanNote(s,"熄灯后太吵，和舍友约好以后戴上耳机",true);
  }
  s.actionSlots = dailyFreeSlots();
  const classes = schedule.slice();
  if (date && classes.length && Math.random() < (1.1-s.aiQuality)*.105) {
    const [skip] = classes.splice(Math.floor(Math.random()*classes.length),1);
    s.actionSlots++;
    const called = isMandatoryRollCall(skip) || (isRollCallCourse(skip) && Math.random() < .28);
    if (called && Math.random() > (isMandatoryRollCall(skip) ? .08 : s.stats.social/150)) {
      registerAttendanceCaught(skip,"缺勤");
      freshmanNote(s, freshmanCourseName(s,skip.name) + "点名没到",true);
    }
  }
  applyClassScheduleForToday(classes);
  s.lessons += classes.length;
  s.today = classes.map(c => freshmanCourseName(s,c.name));
  delete s.classesToday;
  delete s.classEffectsToday;
  const papers = exams.filter(e=>e.phase !== "笔试" || s.projects.cet.entries[0]);
  if (papers.length) sitExams(papers);
  for (const e of papers) {
    const name = freshmanCourseName(s,e.name);
    s.today.push(name + e.phase);
    freshmanNote(s, name + e.phase + " · " + s.assessments.sittings[e.key],true);
  }
  if (week === 3 && !day) {
    runClubFair();
    freshmanNote(s,"去百团大战看了社团招新",true);
  }
  if (week === 14 && !day) {
    const stage = s.stats.social + .35*s.relationship + rand(-10,12) >= 62 && Math.random() < .3;
    changeStats(stage ? {social:3} : {}, stage ? 10 : 18, stage ? 22 : 18);
    if (stage) s.honors.social++;
    s.actionSlots = 0;
    freshmanNote(s,stage ? "登台参加新年晚会" : "和舍友一起看新年晚会",true);
  }
  runOrganizationDuties();
  if (s.union && day === 2 && !isExamPeriod() && !isHolidayWeek()) changeStats({social:.25},-3,1);
}

function freshmanFriends(s, peers) {
  const mate = peers[Math.floor(Math.random()*peers.length)];
  if (!mate || mate.actionSlots < 1 || mate.stamina < 15 || mate.mood < 18) return false;
  const close = mate.dorm === s.dorm || mate.classNo === s.classNo;
  const bond = clamp((s.friendships[mate.id] ?? (close ? 48 : 35)) + (close ? 8 : 5));
  s.friendships[mate.id] = mate.friendships[s.id] = bond;
  const subject = Math.random() < .65 ? "language" : "math";
  const exchange = subject === "language" && s.isExchangeFrench !== mate.isExchangeFrench;
  const gap = mate.stats[subject]-s.stats[subject];
  const tutor = exchange || gap > 5;
  if (tutor) {
    adjustAbilityDirect(subject,exchange ? 2.5 : clamp(3+gap/8,3,9));
    mate.stats[subject] = roundedClamp(mate.stats[subject]+(exchange ? 2 : 1));
  } else if (bond >= 76 && mate.gender !== s.gender && !s.romanceId && !mate.romanceId && Math.random() < .35) {
    mate.romanceId = s.id;
    s.romanceId = mate.id;
    freshmanNote(s,"和 " + mate.name + " 在一起了",true);
    freshmanNote(mate,"和 " + s.name + " 在一起了",true);
  }
  changeStats({social:tutor ? 1 : .65},tutor ? -9 : -3,tutor ? 2 : 10);
  s.relationship = clamp(s.relationship+.4);
  freshmanNote(s, "和 " + mate.name + (exchange ? " 互练口语" : tutor ? " 一起做题" : " 去吃饭"));
  mate.actionSlots--;
  mate.actions++;
  mate.relationship = clamp(mate.relationship+.4);
  asFreshman(mate,()=>{
    changeStats({social:.65}, tutor ? -10 : -3, tutor ? 2 : 10);
    freshmanNote(mate, "和 " + s.name + (exchange ? " 互练口语" : tutor ? " 一起做题" : " 去吃饭"));
    nextWeek("friends");
  });
  nextWeek("friends");
  return true;
}

function freshmanClassEvent(m,week,day) {
  if (day!==2 || ![3,8,13,16].includes(week)) return;
  for (const [number,roles] of Object.entries(m.committees.small)) {
    const review = week===8 || week===16;
    const host = review ? roles.academic : roles.monitor;
    const activity = review ? classActivity("study") : classActivity(["meal","basketball","ktv"][rand(0,2)]);
    for (const s of m.students.filter(s=>s.classNo===Number(number))) {
      asFreshman(s,()=>{
        s.actionSlots--;
        s.actions++;
        const lead = s.id===host.id;
        if (lead) s.honors.social+=.35;
        else s.friendships[host.id] = clamp((s.friendships[host.id] ?? 48)+activity.rel);
        changeStats({social:lead ? activity.social : .2, fitness:activity.fitness || 0,
          math:activity.math || 0, language:activity.language || 0},activity.stamina,activity.mood);
        if (review) {
          bumpPrep("math",1);
          bumpPrep("language",.7);
        }
        freshmanNote(s,host.name+" 组织了"+(review ? "考前串讲" : "班级团建 · "+activity.label),true);
        nextWeek(review ? "study" : "friends");
      });
    }
  }
}

function freshmanAction(s, peers, upcoming) {
  const q = s.aiQuality;
  s.actions++;
  // Not every free period is spent training. An unplanned slot still costs time.
  if (Math.random() > .14 + (q-.55)*.9) {
    changeStats({},6,6);
    return nextWeek();
  }
  const roll = Math.random();
  const play = id => actionDefs.find(a => a.id === id).run();
  if (s.stamina < 26 || s.mood < 30 || roll > .78 + q*.19) return play("rest");
  if (!s.isExchangeFrench && !s.league && !s.appliedLeague && s.week < 10 && roll < .018) {
    s.appliedLeague = true;
    changeStats({social:.2},-2,1);
    freshmanNote(s,"提交入团申请书",true);
    return nextWeek();
  }
  if (s.league && roll < .014) {
    if (s.projects.party.applied == null && Math.random() < .4) {
      s.projects.party.applied = 0;
      freshmanNote(s,"提交入党申请书",true);
    } else {
      s.honors.leagueWork++;
      changeStats({social:.55},-5,-1);
      bumpPrep("social",.8);
    }
    return nextWeek("service");
  }
  const pe = s.pe;
  if (roll < .19*q && pe.self < 16 && pe.selfWeek < 4 && !pe.selfToday) return play("workout");
  if (roll < .23*q && !pe.corridorToday && pe.corridor < 32) {
    pe.corridorToday = Math.min(3,32-pe.corridor);
    pe.corridor += pe.corridorToday;
    bumpPrep("pe",1);
    changeStats({fitness:2},-6,2);
    return nextWeek("sport");
  }
  const rehearsal = upcoming.find(e => rehearsalCount(e.kind) < 2);
  if (rehearsal && roll < .28*q) {
    s.assessments.rehearsals[rehearsal.kind] = rehearsalCount(rehearsal.kind)+1;
    changeStats({social:.35},-7,-2);
    freshmanNote(s,"和组员排练" + presentationLabel(rehearsal.kind));
    return nextWeek("study");
  }
  if (s.week >= 3 && roll > .32 && roll < .38 && (s.projects.lab.joined || s.projects.lab.emails < 2)) {
    if (s.projects.lab.joined) return doLabChores();
    applyResearchEmail("careful");
    if (s.projects.lab.joined) freshmanNote(s,"进入" + s.projects.lab.advisor,true);
    return;
  }
  if (roll > .38 && roll < .48 && freshmanFriends(s,peers)) return;
  if (s.week >= 7 && (s.week <= 10 || s.week >= 13) && roll < .37*q) {
    const options = currentCourses().filter(c => (s.week > 10 || c.midterm) && reviewCount(c) < 3 &&
      s.assessments.sittings[(s.week <= 10 ? "期中:" : "期末:") + c.name] == null && c.type !== "pe");
    if (options.length) return studyOption(options[Math.floor(Math.random()*options.length)])[0].run();
  }
  if (roll < .32) {
    bumpPrep("english",1.3);
    changeStats({english:1},-5,-1);
    return nextWeek("study");
  }
  play(roll < .43 ? "general" : roll < .61 ? "math" : "language");
}

function finishFreshmen(m) {
  for (const s of m.students) {
    const {scores,avg} = asFreshman(s,semesterGrades);
    s.scores = scores.map(({name,score,credits})=>({name:freshmanCourseName(s,name),score,credits}));
    s.avg = avg;
  }
  const byGrade = (a,b)=>b.avg-a.avg || a.id.localeCompare(b.id);
  const ranked = m.students.filter(s=>!s.isExchangeFrench).sort(byGrade);
  // Apply the same integer course curve to excess 90+ results, never a fake GPA.
  for (const s of ranked.slice(3)) {
    if (s.avg < 90) break;
    s.scores = asFreshman(s,()=>curveScoresIfNeeded(s.scores,89.9+s.gradePenalty));
    s.avg = Number((weightedAverage(s.scores)-s.gradePenalty).toFixed(1));
  }
  for (const s of m.students) {
    s.failed = s.scores.filter(c => c.score < 60).length;
    s.frenchFallScore = s.isExchangeFrench ? null :
      weightedAverage(s.scores.filter(c => ["综法1","科法1","视听说1"].includes(c.name)));
    freshmanNote(s,"期末加权 " + fmt(s.avg) + (s.failed ? "，挂科 " + s.failed + " 门" : "，全部通过"),true);
  }
  ranked.sort(byGrade).forEach((s,i)=>s.rank=i+1);
  layerFrenchCohort(m.students);
  m.closed = true;
  const group = myFreshmen(m);
  important("新生第一学期结束", (group.length ? group : ranked.slice(0,3)).map(s=>s.name+" "+fmt(s.avg)).join(" · ") +
    "。各科成绩和下学期法语分班已公布。", {key:"freshman-results"});
}

function playFreshmanDay(m, date) {
  const week = Math.floor(date/7)+1, day = date%7;
  const byId = new Map(m.students.map(s=>[s.id,s]));
  if (date === 7) freshmanGroups(m);
  // One timetable per track. The Chinese track includes the optional CET sitting.
  const schedules = [false,true].map(isExchangeFrench => asFreshman({
    week,day,term:0,mode:"freshman",isExchangeFrench,
    projects:{cet:{entries:{0:{level:"四"}}},party:{applied:null}}
  },()=>{
    const exams = semesterExams();
    const lessons = lessonsOn(day,exams).filter(c=> !isExchangeFrench || !["思政","习概","工程师导论"].includes(c.name));
    return {lessons, exams:exams.filter(e=>e.week===week && e.day===day)};
  }));
  for (const s of m.students) {
    s.week = week;
    s.day = day;
    const schedule = schedules[Number(s.isExchangeFrench)];
    const lessons = freshmanSections(schedule.lessons,day,s.classNo);
    asFreshman(s,()=>beginFreshmanDay(s,date,lessons,schedule.exams));
  }
  if (week === 19 && day === 6) return finishFreshmen(m);
  if (week === 10 && !day) freshmanLeague(m);
  freshmanPresentations(m,week,day,byId);
  freshmanClassEvent(m,week,day);
  const upcoming = (m.presentations || []).filter(e => e.score == null && (e.week-1)*7+e.day-date <= 7);
  const turns = shuffle(m.students).map(s=>({
    s, peers:m.students.filter(p=>p!==s && (s.dorm===p.dorm || s.classNo===p.classNo)),
    events:upcoming.filter(e=>e.ids.includes(s.id))
  }));
  while (turns.some(t=>t.s.actionSlots>0)) {
    for (const {s,peers,events} of turns) {
      if (!s.actionSlots) continue;
      s.actionSlots--;
      asFreshman(s,()=>freshmanAction(s,peers,events));
    }
  }
  if (day === 2 && week%2 && week < 18) {
    for (const t of m.teams) {
      if (t.mentorId === state.playerId) continue;
      const s = byId.get(t.ids[(week>>1)%t.ids.length]);
      const mentor = state.cohort.find(p=>p.id === t.mentorId);
      giveSupport(s,freshmanNeed(s),mentor);
    }
  }
  const mine = myFreshmen(m);
  if (mine.length && day === 4 && [2,6,9,10,14,17].includes(week)) {
    const s = mine.slice().sort((a,b)=>a.contacts-b.contacts || a.mood-b.mood)[0];
    const message = week===10 ? "期中考完啦，口试拿了 " + s.assessments.oralMid + " 分。" : helpPrompt(s);
    important("梦拓群 · " + s.name, message, {key:"freshmen-group"});
  }
}

function freshmanNeed(s) {
  if (s.mood < 45 || s.stamina < 25) return "chat";
  return s.stats.language < s.stats.math ? "language" : "math";
}

function helpPrompt(s) {
  const need = freshmanNeed(s);
  const prompts = {
    chat:["最近总有点提不起精神。一起去食堂坐会儿吗？","寝室里有点不愉快，想听听你的意见。","作业全堆到一起了，我有点慌。","刚下课。你有空听我说几句吗？"],
    math:["科学基础的习题卡了半天。能帮我看看第一步吗？","例题能看懂，合上书就不会了。你以前怎么练的？","老师推公式的时候我跟丢了，能一起过一遍吗？","这道题我算了两遍，两个答案。能帮我看看吗？"],
    language:["听写又漏了好几个词，能陪我练一遍吗？","一到开口就忘词。能陪我练练对话吗？","课文有几处连读总听不出来，想跟你读一遍。","这几个音听起来一模一样，你是怎么分清的？"]
  };
  if (s.isExchangeFrench && need === "language") return "老师说话太快了，能陪我练练中文吗？";
  return prompts[need][(Number(s.id.slice(-3))+s.week)%4];
}

function giveSupport(s,kind,mentor) {
  const skill = kind === "language" && s.isExchangeFrench ? 100 : mentor.stats[kind];
  const before = kind === "chat" ? s.mood : s.stats[kind];
  asFreshman(s,()=>{
    if (kind === "chat") changeStats({social:.45},6,14);
    else {
      adjustAbilityDirect(kind,1.3+Math.max(0,skill-s.stats[kind])*.055);
      bumpPrep(kind,1.5);
      if (kind === "language") bumpPrep("listening",1);
    }
  });
  const label = kind === "chat" ? "情绪" : kind === "math" ? "数理" : s.isExchangeFrench ? "中文" : "法语";
  const delta = (kind === "chat" ? s.mood : s.stats[kind])-before;
  s.mentorBond = clamp(s.mentorBond+6);
  s.contacts++;
  s.lastContact = s.week;
  const detail = label+" +"+fmt(delta)+"，信任 "+s.mentorBond;
  freshmanNote(s,"和梦拓 "+mentor.name+" 见面，"+detail,true);
  return detail;
}

function mentorHelp(id,kind) {
  const m = state.projects.mentoring;
  const s = myFreshmen(m).find(s=>s.id===id);
  if (!s || m.closed || s.lastContact === state.week || state.actionSlots < 1 || !["chat","math","language"].includes(kind)) return;
  const result = giveSupport(s,kind,getPlayer());
  changeStats({social:.55},-5,2);
  state.honors.social += .15;
  log("梦拓工作 · "+s.name+"："+result+"。");
  $("#freshmen").close();
  nextWeek("friends");
}

let freshmanView;
function openFreshmen() {
  const m = state.projects.mentoring;
  if (!m?.students) return;
  freshmanView = {tab:m.elected ? "mine" : "all"};
  $("#freshmanSearch").value = "";
  $("#freshmanClass").innerHTML = '<option value="">全部小班</option>' +
    Array.from({length:cohortConfig.classes},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' 班</option>').join("");
  drawFreshmen();
  $("#freshmen").showModal();
}

function freshmanClick(e) {
  const button = e.target.closest("button");
  if (!button) return;
  const {tab,student,help} = button.dataset;
  if (help) return mentorHelp(freshmanView.id,help);
  if (tab) freshmanView = {tab};
  else if (student) freshmanView.id = student;
  else return;
  drawFreshmen();
}

function freshmanDetail(m,s) {
  const mentor = state.cohort.find(p=>p.id === s.mentorId);
  const own = mentor.isPlayer;
  const label = s.isExchangeFrench ? "中文" : "法语";
  const peer = m.students.find(p=>p.id===s.romanceId);
  const tags = [s.dorm, s.dormLeader && "舍长", s.isExchangeFrench ? "交换生" : s.league ? "团员" : "非团员",
    s.offices[0]?.role, s.union, s.projects.lab.advisor, peer && "恋人 "+peer.name].filter(Boolean);
  const stats = [[label+" "+s.languageLevel,s.stats.language],["英语",s.stats.english],["数理",s.stats.math],
    ["社交",s.stats.social],["科研",s.stats.research],["体能",s.stats.fitness],["体力",s.stamina],["情绪",s.mood]];
  const bars = stats.map(([name,value])=>{
    const max = name==="体力" ? maxStaminaFrom(s.stats.fitness) : 100;
    return '<div><span>'+name+'</span><b>'+fmt(value)+'</b><meter min="0" max="'+max+'" value="'+value+'"></meter></div>';
  }).join("");
  const eventList = (m.presentations || []).filter(e=>e.ids.includes(s.id)).map(e => {
    const members = e.kind === "sciencePhysics" ? s.classNo+" 班" : e.ids.map(id=>m.students.find(p=>p.id===id).name).join("、");
    const status = e.score == null ? "排练 "+(s.assessments.rehearsals[e.kind]||0)+"/2" : e.score+" 分";
    return "第 "+e.week+" 周"+dayNames[e.day]+" · "+presentationLabel(e.kind)+" · "+status+" · "+members;
  });
  const events = Array.from(new Set([...s.diary,...s.highlights.slice().reverse()]));
  const controls = own && !m.closed ? (s.lastContact === state.week ?
    '<p class="mentored">本周已见面 · '+escapeHtml(s.highlights.findLast(line=>line.includes("和梦拓")))+'</p>' :
    '<div class="support"><p>“'+helpPrompt(s)+'”</p><div>'+
    [["language","languages","练"+label],["math","calculator","讲数理"],["chat","messages-square","谈心"]].map(([key,symbol,title])=>
      '<button data-help="'+key+'">'+icon(symbol)+title+'</button>').join("")+
      '</div><small>任选一项 · 1 次行动，体力 −5 · 每人每周一次</small></div>') : "";
  const grades = m.closed ? '<h3>期末成绩 · 加权 '+fmt(s.avg)+(s.rank ? " · 第 "+s.rank+" 名 · 分层 "+s.layerClass+" 班" : " · 不排名")+
    '</h3><div class="fresh-grades">'+s.scores.map(c=>'<span>'+c.name+' <b>'+c.score+'</b></span>').join("")+'</div>' : "";
  return '<div class="fresh-profile"><div class="fresh-id"><strong>'+escapeHtml(s.name)+'</strong> '+s.classNo+' 班 · '+s.id+
    '<p>'+escapeHtml(tags.join(" · "))+'</p><p>梦拓 '+escapeHtml(mentor.name)+' · 信任 '+s.mentorBond+' · 见面 '+s.contacts+' 次</p></div>'+
    controls+'<div class="fresh-stats">'+bars+'</div>'+grades+
    '<p>今日 · '+(s.today.join("、") || (m.closed ? "学期结束" : "没有课"))+'</p><p>TD 走廊 '+s.pe.corridor+'/32 · 锻炼 '+s.pe.self+'/16 · 缺勤被点 '+s.attendance.caught+' 次</p>'+
    (eventList.length ? '<h3>小组展示</h3>'+eventList.map(line=>'<p>'+escapeHtml(line)+'</p>').join("") : "")+
    '<h3>成长记录</h3>'+events.map(line=>'<p>'+escapeHtml(line)+'</p>').join("")+'</div>';
}

function drawFreshmen() {
  const m = state.projects.mentoring;
  const {tab,id} = freshmanView;
  const choices = { ...(m.elected ? {mine:"我的小组"} : {}), all:"新生名册", teams:"梦拓分组", ...(m.closed ? {rank:"成绩排名"} : {}) };
  $("#freshmanTabs").innerHTML = id ? '<button data-tab="'+tab+'">'+icon("arrow-left")+'返回'+choices[tab]+'</button>' :
    Object.entries(choices).map(([key,name])=>'<button data-tab="'+key+'" aria-pressed="'+(key===tab)+'">'+name+'</button>').join("");
  $("#freshmanFilter").hidden = tab !== "all" || Boolean(id);
  const body = $("#freshmanBody");
  const mine = myFreshmen(m);
  if (id) body.innerHTML = freshmanDetail(m,m.students.find(s=>s.id===id));
  else if (tab === "teams") body.innerHTML = '<p>六个小班 · '+m.mentorIds.length+' 位梦拓</p>'+m.teams.map(t=>{
    const mentor = state.cohort.find(s=>s.id===t.mentorId);
    return '<section class="mentor-team"><strong>'+t.classNo+' 班 · '+escapeHtml(mentor.name)+(mentor.isPlayer?"（我）":"")+'</strong><div>'+
      t.ids.map(id=>'<button data-student="'+id+'">'+escapeHtml(m.students.find(s=>s.id===id).name)+'</button>').join("")+'</div></section>';
  }).join("");
  else {
    const query = $("#freshmanSearch").value.trim().toLowerCase();
    const c = Number($("#freshmanClass").value);
    const list = tab==="mine" ? mine : tab==="rank" ? m.students.filter(s=>s.rank).sort((a,b)=>a.rank-b.rank)
      : m.students.filter(s=>(!c || s.classNo===c) && (s.name.toLowerCase().includes(query) || s.id.includes(query)));
    body.innerHTML = '<p>'+(tab === "mine" ? mine[0].classNo+" 班 · " : "")+list.length+' 人 · '+
      (m.closed ? "大一上已结算" : "大一上 第 "+state.week+" 周"+dayNames[state.day])+'</p>'+
      list.map(s=>{
        const mine = s.mentorId === state.playerId;
        const sub = m.closed ? "加权 "+fmt(s.avg)+(s.rank ? " · 第 "+s.rank+" 名" : " · 不排名") :
          mine ? (s.lastContact === state.week ? "本周已见面" : helpPrompt(s)) :
          (s.today.join(" · ") || "今日没课");
        return '<button class="fresh-row" data-student="'+s.id+'"><span class="fresh-no">'+(tab==="rank" ? s.rank : s.classNo+" 班")+'</span><span><strong>'+
          escapeHtml(s.name)+'</strong> <small>'+s.id+(s.isExchangeFrench?" · 交换生":"")+'</small><span>'+escapeHtml(sub)+'</span></span><small>'+
          (mine ? "信任 "+s.mentorBond : s.dorm)+'</small>'+icon("chevron-right")+'</button>';
      }).join("") + (list.length ? "" : '<p>没找到匹配的新生。</p>');
  }
  body.scrollTop = 0;
  lucide.createIcons();
}

// Fast start uses the live calendar, choices and grading rules, with rendering
// suspended until the two reports (and optional summer trip) are complete.
let freshmanReplay = null;
const historyPaths = {
  study:["课业优先","听力、数理和考前复习为主，留些时间给同学"],
  friends:["校园生活","多参加活动，重视同学关系和学生工作"],
  research:["科研探索","主动联系课题组，兼顾数理和竞赛"],
  balanced:["均衡发展","兼顾学习、运动和社交，周末给自己放假"]
};

function chooseFreshmanHistory() {
  const paths = Object.entries(historyPaths).map(([id,[label,result]])=>({
    label,result,run() {
      hideChoice();
      const summer = (travel) => {
        hideChoice();
        replayFreshmanYear(id,travel);
      };
      showChoice("大一暑假 · 贝桑松", "大一下第 9 周开放报名。直达档会自动走完你选的暑假，返校前仍能报名物理拔尖和竞选梦拓。",[
        {label:"报名贝桑松",result:"在法国度过四周，参加工坊和周末出游",run:()=>summer(true)},
        {label:"暑假留在国内",result:"不参加游学",run:()=>summer(false)},
        {label:"重选生活重心",run(){hideChoice();chooseFreshmanHistory();}}
      ],"college");
    }
  }));
  showChoice("直达大二上 · 你怎样度过大一？", "沿用新生档案的加点，自动走完两学期，默认留在中法。成绩、分层、交友和获奖结果都会保留。",[
    ...paths,{label:"返回新生档案",run:hideChoice}
  ]);
}

function replayDecision(choices, plan) {
  const social = plan.path === "friends";
  const labels = [
    social ? "竞选小班班长" : plan.path === "study" ? "竞选小班学委" : "不参选",
    plan.studyFrench ? "下定决心，把法语学好" : "留下来，和同学们聊聊老师",
    "留下", plan.travel ? "报名" : "不报名", "报名六级", "报名四级", "模拟过去",
    social ? "西南联大+视频" : "西南联大PPT", "找搭档参赛",
    social ? "报名表演" : "去看晚会", "参加补考", "进入下一学期", "继续到学年结算",
    "参加院党校研讨","递交入党申请书","整理团支部材料",
    ...(social ? ["答应辅导"] : ["婉拒","改天再约","不指定"]),
    "知道了"
  ];
  for (const label of labels) {
    const pick = choices.find(c => c.label === label);
    if (pick) return pick;
  }
  if (state.mode === "besancon") return choices[Math.floor(Math.random()*3)];
  return choices[0];
}

function replayAction(plan) {
  const {week,day,term,pe,projects} = state;
  const social = plan.path === "friends", lab = plan.path === "research", study = plan.path === "study";
  const roll = Math.random();
  if (state.mode === "besancon") {
    if (day === 2 && projects.besancon.workshopWeek !== week) return showBesanconWorkshopChoice();
    if (state.stamina < 35 || week === 4 && day >= 5) return besanconActionDefs[4].run();
    return besanconActionDefs[roll < .42 ? 0 : 2].run();
  }
  const act = id => actionDefs.find(a=>a.id===id).run();
  const focus = {study:.45, friends:.33, research:.38, balanced:.36}[plan.path];
  if (state.stats.language < 38 && state.stamina > 35 && state.mood > 34 && roll < .35) return act("language");
  if (Math.random() > focus) {
    changeStats({},4,4);
    return nextWeek();
  }
  if (state.stamina < 34 || state.mood < 32) return act("rest");
  if (!weekPlan().goal) weekPlan().goal = pe.self < 16 ? "sport" : social ? "friends" : "study";
  if (roll < .045 && week < 9 && (!state.league && !state.leagueApplication.submitted ||
      state.league && (social || projects.party.applied == null || partyStage()))) return runLeagueAction();
  if (pe.self < 16 && !pe.selfToday && pe.selfWeek < 4 && roll < .35) return act("workout");
  if (pe.corridor < 32 && !pe.corridorToday && roll < .3) return act("corridor");
  if (week >= 3 && roll < (lab ? .16 : .025)) {
    if (projects.lab.joined) return doLabChores();
    if (projects.lab.emails < (lab ? 5 : 2)) return applyResearchEmail("careful");
  }
  if (roll < (social ? .35 : study ? .08 : .16)) {
    const peers = getNpcs().filter(s=>s.dorm===getPlayer().dorm || s.originalClass===getPlayer().originalClass);
    return doTargetMeal(peers[Math.floor(Math.random()*peers.length)]);
  }
  if (week >= 2 && roll < .42) {
    const next = upcomingPresentations().find(e=>e.days<=6 && rehearsalCount(e.kind)<2);
    if (next) return rehearse(next);
  }
  if (week >= midtermWeek()-2 && week <= midtermWeek() || week >= finalStartWeek()-3) {
    const options = currentCourses().filter(c=>week>midtermWeek() || c.midterm).flatMap(studyOption);
    if (options.length && roll < (study ? .72 : .49)) return options[0].run();
  }
  if (roll > (study ? .95 : .87)) return act("rest");
  if (roll < .39) return act("general");
  if (roll < (lab ? .68 : .58)) return act("math");
  if (roll > .81) {
    const trained = projects.cet.entries[term];
    if (trained) return englishDesk();
  }
  act("language");
}

function replayFreshmanYear(path,travel) {
  const plan = freshmanReplay = {path,travel,studyFrench:Math.random() < ({study:.85,friends:.34,research:.57,balanced:.62})[path]};
  try {
    startGame();
    for (let steps=0; !plan.complete; steps++) {
      if (steps > 1500) throw new Error("大一模拟未能完成");
      if (plan.pending) {
        const choices = plan.pending;
        plan.pending = null;
        replayDecision(choices,plan).run();
      } else replayAction(plan);
    }
  } finally {
    freshmanReplay = null;
    els.choicePanel.classList.remove("schlumberger-choice");
  }
  const lines = state.records.map(r=>r.term+" · 加权 "+fmt(r.avg)+"，第 "+r.rank+" 名");
  const friend = bestFavorStudent();
  const role = playerOffices()[0]?.role || state.studentUnion.find(s=>s.id===state.playerId)?.role;
  lines.push("学年加权 "+fmt(state.yearRanking.avg)+"，第 "+state.yearRanking.rank+" 名 · 法语分层 "+state.teachingClass+" 班",
    (role || "普通同学")+" · "+(state.league ? "团员" : "非团员")+" · "+(state.projects.lab.advisor || "尚未进组"),
    "最熟悉的同学是 "+friend.name+"，好感 "+fmt(getRelationship(friend.id))+"。你的梦拓是 "+state.mentor.name+"。",
    state.flags.frenchBoost ? "你在新课本扉页写下了约定，决心学好法语。法语成长速度翻倍。" : "你和同学们一起追念了给大家取法语名的老师。",
    travel ? "在贝桑松度过四周后，你回到了北京。" : "这个暑假，你留在了国内。");
  state.projects.historyPath = path;
  const title = "大一回顾 · " + historyPaths[path][0];
  important(title,lines.join("\n"),{key:"history"});
  render();
  refreshSaveSlots();
  showChoice(title,lines.join("\n"),[{label:"查看暑假来信",result:"物理拔尖与梦拓报名",run(){ hideChoice(); summerApplication(); }}]);
}
