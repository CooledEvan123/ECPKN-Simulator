// 2024 autumn starts on Monday 2 September. Periods 1–5 are morning, 6–9 afternoon.
termCourses.push({
  id: "sophomore", name: "大二上",
  courses: [
    { name: "综法3", credits: 4, type: "language", midterm: true, group: "法语小班" },
    { name: "科法3", credits: 2, type: "techFrench", midterm: true, group: "法语小班" },
    { name: "法语读写1", credits: 2, type: "reading", midterm: true, group: "法语小班" },
    { name: "数分2", credits: 4.5, type: "math", midterm: true, group: "大课 + TD" },
    { name: "代数", credits: 4.5, type: "math", midterm: true, group: "大课 + TD" },
    { name: "信号1", credits: 3.5, type: "math", midterm: true, group: "大课 + TD" },
    { name: "理论力学1", credits: 4, type: "math", midterm: true, group: "大课" },
    { name: "工化2", credits: 2, type: "science", group: "大课" },
    { name: "信号实验1", credits: 1, type: "practical", group: "双人实验" },
    { name: "英语实践", credits: 2, type: "project", noExam: true, group: "英语小班" },
    { name: "毛概", credits: 3, type: "openBook", group: "大课" },
    { name: "体育3", credits: 0.5, type: "pe", group: "全校体育课" }
  ].map(c => ({ ...c, rollCall: c.group.startsWith("大课") }))
});

function lesson(name, start, periods, prep, weeks) {
  return { name, start, periods, prep, weeks, stamina: -periods };
}
weeklySchedules.sophomore = [
  [lesson("理论力学",1,2,{ math: 1 }), lesson("数学分析2",3,2,{ math: 1 }),
    lesson("综合法语",6,2,{ language: 2 }), lesson("科法",8,2,{ language: 1 })],
  [lesson("信号1",1,3,{ math: 2 }), lesson("代数",4,2,{ math: 1 }), lesson("英语实践",6,3,{ english: 2, social: 1 })],
  [lesson("体育",1,2,{ pe: 1 }), lesson("法语读写1",3,2,{ language: 2 }), lesson("数分TD",5,1,{ math: 1 })],
  [lesson("理论力学",1,2,{ math: 1 }), lesson("数学分析2",3,2,{ math: 1 }),
    lesson("代数TD",5,1,{ math: 1 }), lesson("信号TD",6,2,{ math: 1 }), lesson("综合法语",8,2,{ language: 2 })],
  [lesson("代数",1,2,{ math: 1 }), lesson("工业化学2",3,2,{ general: 2, math: 1 }),
    lesson("信号实验1",6,3,{ computer: 1, math: 1 },[2,4,6,8,10,12,14,16]),
    lesson("毛概",10,3,{ general: 1, social: 1 })],
  [], []
];

// Large lectures stay put. Small classes rotate among equal-length blocks,
// so every section keeps its contact hours and Wednesday afternoons stay free.
const sectionSchedules = Array.from({length:cohortConfig.classes}, (_,i)=>{
  const week = weeklySchedules.sophomore.map(day=>day.map(c=>({...c})));
  const blocks = [[0,2],[0,3],[2,1],[3,3],[3,4]];
  // Both comprehensive French meetings must fall on different days.
  const shift = [0,2,3,0,2,3][i];
  for (const [index,[d,k]] of blocks.entries()) {
    const [day,slot] = blocks[(index+shift)%blocks.length];
    week[day][slot] = {...weeklySchedules.sophomore[d][k],start:week[day][slot].start};
  }
  if (i%2) {
    [week[2][2],week[3][2]] = [week[3][2],week[2][2]];
    [week[1][2],week[4][2]] = [week[4][2],week[1][2]];
  }
  week[1][2].start = i%2 ? 7 : 6;
  week[4][2].start = i%2 ? 6 : 7;
  return week;
});

function sectionWeek(classNo = state.teachingClass) {
  return sectionSchedules[classNo-1] || sectionSchedules[0];
}

function sectionDay(name) {
  return sectionWeek().findIndex(day=>day.some(c=>c.name===name));
}

function sectionTime(name) {
  const day = sectionDay(name);
  const c = sectionWeek()[day].find(c=>c.name===name);
  return dayNames[day]+"第 "+c.start+"–"+(c.start+c.periods-1)+" 节";
}

// Keep the first-year presentation days in place, varying the small-group
// periods around the fixed lecture blocks without moving Wednesday PE.
function freshmanSections(courses,day,section) {
  const later = section%2===0;
  const last = section>3;
  const times = [
    {综合法语:later?7:6,科学基础大课:1,数学分析:1,英语1:4,英语2:4},
    {综合法语:later?3:1,大计基:6,法数:6,习概:10,纲要:10},
    {体育:1,视听说:last?4:3},
    {综合法语:later?7:6,航空航天概论:1,法物:1,科法:last?3:4,科学基础习题:last?5:3,法数法物习题:last?5:3},
    {综合法语:later?3:1,工程师导论:6,思政:10,数学分析习题:later?1:4,工业化学:6}
  ][day];
  if (!times) return courses;
  return courses.map(c=>({...c,start:times[c.name]})).sort((a,b)=>a.start-b.start);
}

function semesterExams() {
  if (state.mode === "besancon") return [];
  const courses = currentCourses();
  const exams = [];
  const add = (name, week, day, phase, time, replaces) => {
    const key = phase + ":" + name;
    exams.push({ name, key, week, day, phase, time, replaces, course: courses.find(c => c.name === name) });
  };
  for (const mid of [true, false]) {
    const phase = mid ? "期中" : "期末";
    const first = mid ? midtermWeek() : finalStartWeek();
    const days = mid ? 5 : 10;
    const papers = courses.filter(c => mid ? c.midterm && c.name !== "理论力学1"
      : !c.noExam && !["pe", "practical"].includes(c.type) && c.name !== "工化2");
    // Distribute single sittings first. Put overflow papers on alternating afternoons.
    const names = ["法语口试", ...papers.map(c => c.name)];
    names.forEach((name, i) => {
      const offset = i < days ? Math.round(i * (days - 1) / (Math.min(days, names.length) - 1)) : 2 * (i - days);
      add(name, first + Math.floor(offset / 5), offset % 5, phase, i < days ? "上午" : "下午");
    });
  }
  if (state.term === 2) {
    add("理论力学1", midtermWeek() - 1, 3, "期中", "第 1–2 节", "理论力学");
    add("工化2", 16, 4, "期末", "12/20 上午", "工业化学2");
    const english = sectionDay("英语实践"), lab = sectionDay("信号实验1");
    add("英语实践", 17, english, "展示", "12/"+(23+english)+" 下午", "英语实践");
    add("信号实验1", 17, lab, "操作考", "12/"+(23+lab)+" 下午");
    if (state.projects.physics?.selected) add("拔尖汇报", 17, 2, "答辩", "12/25 晚");
  }
  const cet = state.projects.cet.entries[state.term];
  if (cet) add(cet.level + "级", 14, 5, "笔试", cet.level === "四" ? "上午" : "下午");
  const stage = state.projects.party.history?.[state.term]?.stage || partyStage();
  if (stage) add(stage, finalStartWeek() - 2, 6, "考核", "上午");
  return exams.sort((a,b) => a.week - b.week || a.day - b.day);
}

function lessonsOn(day, exams = semesterExams()) {
  if (state.mode === "besancon") return weeklySchedules.besancon[day];
  if (isHolidayWeek() || isExamPeriod()) return [];
  const replaced = exams.filter(e => e.week === state.week && e.day === day).map(e => e.replaces);
  const schedule = state.term === 2 ? sectionWeek() : weeklySchedules[currentTerm().id];
  const classes = schedule[day].filter(c =>
    (!c.weeks || c.weeks.includes(state.week)) && (!c.oddWeeksOnly || state.week % 2)
    && !replaced.includes(c.name) && !(state.term === 2 && state.week === 17 && c.name === "工业化学2"));
  return state.term===2 ? classes : freshmanSections(classes,day,state.teachingClass || 1);
}

function weightText(course) {
  if (usesColle(course)) return "期中 40% · 期末 50% · 三轮 Colle 均分 10%";
  if (course.type === "language") return "口试 20% · 期中 30% · 期末 40% · 平时 10%";
  if (course.type === "listening") return "口试 20% · 期中 20% · 期末 60%";
  if (isFrenchCourse(course)) return (course.midterm ? "期中" : "平时") + " 40% · 期末 60%";
  if (course.project) return "卷面占 90%（期中 35%、期末 65%），翻译和展示各 5%";
  if (course.midterm) return "期中 40% · 期末 60%";
  if (course.type === "project") return "最后一次课 Project 展示 100%";
  if (course.type === "openBook") return "开卷考试，不用专项复习";
  if (course.type === "practical") return "期末上机操作 100%";
  if (course.presentation) return presentationWeightLabel(course.presentation) + "，其余为期末";
  return course.type === "pe" ? "体测、技评、作业与打卡" : course.noExam ? "大作业" : "期末 100%";
}

function showExamPlan() {
  const rows = semesterExams().map(e => {
    const result = state.assessments.sittings?.[e.key];
    return "第 " + e.week + " 周" + dayNames[e.day] + " · " + e.time + "   " + e.name + " " + e.phase +
      (result == null ? "" : "   " + result);
  });
  if (state.term === 2) rows.push("", ...colleSummary());
  showChoice(currentTerm().name + " · 考试安排", rows.join("\n"), [
    ...(state.term === 2 ? [{label:"数学 Colle",result:"分组、TD 范围和成绩",run:colleDesk}] : []),
    { label: "专项复习", result: "已考过的卷面不会改变", run: reviewMenu }, backToDay()
  ]);
}

function sitExams(exams = semesterExams()) {
  const a = state.assessments;
  const taken = a.sittings ??= {};
  for (const e of exams.filter(e => e.week === state.week && e.day === state.day)) {
    if (taken[e.key] != null) continue;
    const mid = e.phase === "期中";
    if (!e.course && e.name !== "法语口试") {
      taken[e.key] = specialExam(e);
      continue;
    }
    const banned = !mid && state.attendance.finalBanTerm === state.term && !e.course?.noExam;
    const score = banned ? 0 : e.course ? paperScore(e.course) : oralScore();
    taken[e.key] = score;
    if (e.name === "法语口试") a[mid ? "oralMid" : "oralFinal"] = score;
    log(e.name + " · " + e.phase + (banned ? "：因缺勤失去考试资格。" : "：" + score + " 分。"));
    if (e.phase === "展示") important("英语 Project · 展示结束", state.projects.english.topic + "，展示 " + score + " 分。", { key: "project3" });
  }
  if (state.week === midtermWeek() && state.day === 4) {
    const mid = currentCourses().filter(c => c.midterm).map(c => ({...c, score: taken["期中:" + c.name] ?? 0}));
    const avg = weightedAverage(mid);
    important(currentTerm().name + "期中", mid.map(c => c.name + " " + c.score).join(" · ") +
      "。笔试加权 " + fmt(avg) + "，法语口试 " + a.oralMid + "。", { level: "urgent" });
    state.mood = clamp(state.mood + (avg >= 80 ? 4 : -4));
  }
}

function oralScore() {
  return Math.round(clamp(34 + state.stats.language * 0.38 + state.stats.social * 0.15
    + state.prep.language * 0.48 + state.mood * 0.05 + rand(-5, 6)));
}

// Compress the upper tail before rounding, without moving the pass line.
// Signals and mechanics share the baseline; analysis is more generous.
function examCurve(course) {
  if (course?.type === "language" && !state.isExchangeFrench) return {start:83, rate:.29, max:92};
  if (course?.type === "reading") return {start:69, rate:.40, max:85};
  if (course?.name === "代数") return {start:78, rate:.42, max:98};
  if (course?.name === "工化2") return {start:89, rate:.48, max:100};
  if (course?.name === "数分2") return {start:87, rate:.41, max:100};
  if (course?.name === "信号1" || course?.name === "理论力学1") return {start:76, rate:.43, max:100};
  if (course?.type === "practical") return {start:87, rate:.38, max:100};
  if (course?.name === "科法3") return {start:86, rate:.36, max:96};
}

function markPaper(course, raw) {
  const curve = examCurve(course);
  if (!curve) return Math.round(clamp(raw));
  return Math.round(clamp(softCap(raw,curve.start,curve.rate),0,curve.max));
}

function paperScore(course) {
  const { math, language, research, english, social } = state.stats;
  const p = state.prep;
  const review = 2 * reviewCount(course);
  const overall = (math + language + research + english + social + state.stats.fitness) / 6;
  if (course.type === "openBook") {
    const ceiling = Math.round(clamp(74 + overall * 0.3, 80, 95));
    return rand(ceiling - 10, ceiling);
  }
  const cue = state.projects.english;
  const mate = course.type === "practical" && state.cohort.find(s => s.id === state.projects.labMate);
  const base = {
    math: 33 + math * 0.56 + p.math * 0.5 + state.stamina * 0.04,
    mixed: 30 + math * 0.32 + language * 0.28 + p.mixed * 0.48,
    science: 36 + math * 0.5 + p.general * 0.45,
    computer: 40 + research * 0.42 + p.computer * 0.56 + math * 0.08,
    practical: 41 + research * 0.21 + math * 0.29 + p.computer * 0.55 + (mate ? mate.stats.math * 0.08 : 0),
    quiz: 48 + p.general * 1.1 + state.mood * 0.08,
    socialExam: 70 + social * 0.08 + p.general * 0.22,
    essay: 62 + p.essay * 0.55 + social * 0.14 + state.mood * 0.06,
    project: 41 + english * 0.39 + social * 0.18 + (cue?.practice || 0) * 2,
    englishPresentation: 43 + english * 0.42 + social * 0.13 + p.english * 0.48,
    englishGroup: 43 + english * 0.4 + social * 0.15 + p.english * 0.48
  };
  if (isFrenchCourse(course)) {
    const listening = course.type === "listening";
    const prep = listening ? p.listening : p.language;
    const difficulty = listening ? -6 : course.type === "reading" ? -10 : course.type === "language" ? 0 : -2;
    return markPaper(course,32 + language * 0.47 + prep * 0.62 + state.stamina * 0.04 + difficulty + review + rand(-6,7));
  }
  const score = base[course.type] + review + rand(-5,7);
  const normal = course.type === "socialExam" ? Math.round(clamp(score,70,90)) : markPaper(course,score);
  return course.name === "理论力学1" ? Math.max(0, normal - 7) : normal;
}

function frenchGrade(course, mid, final) {
  const a = state.assessments;
  const oral = ((a.oralMid ??= oralScore()) + (a.oralFinal ??= oralScore())) / 2;
  const regular = clamp(oral * 0.82 + state.prep.language * 0.42 + state.mood * 0.04 + (a.frenchQuizBonus || 0) + rand(-3,4));
  if (course.type === "language") return oral * 0.2 + mid * 0.3 + final * 0.4 + regular * 0.1;
  if (course.type === "listening") return oral * 0.2 + mid * 0.2 + final * 0.6;
  return (course.midterm ? mid : regular) * 0.4 + final * 0.6;
}

function scoreCourse(course) {
  if (course.type === "pe") return { ...course, score: scorePE().total };
  if (isFinalBannedCourse(course, false)) {
    queueMakeup(course);
    return { ...course, score: 0, attendanceFail: true };
  }
  const a = state.assessments;
  const taken = a.sittings ??= {};
  // Legacy saves may contain only a midterm estimate, without a sitting record.
  const mid = course.midterm ? taken["期中:" + course.name] ?? a["paper:" + course.name]
    ?? a[state.term + ":" + course.name]?.midterm ?? paperScore(course) : null;
  const phase = course.type === "project" ? "展示" : course.type === "practical" ? "操作考" : "期末";
  const final = taken[phase + ":" + course.name] ?? paperScore(course);
  let score = mid == null ? final : mid * 0.4 + final * 0.6;
  if (usesColle(course) && colleAverage() != null)
    score = mid * .4 + final * .5 + colleAverage() * .5;
  if (isFrenchCourse(course)) score = frenchGrade(course, mid, final);
  if (course.project === "sciencePhysics") score = scoreSciencePhysicsCourse(mid * 0.35 + final * 0.65);
  if (course.presentation) {
    const film = state.projects.gangyao;
    const floor = course.presentation === "gangyao" && film.video && film.topic.includes("西南联大") ? 90 : 0;
    score = clamp(scorePresentationCourse(course, final) + leagueResponsibilityModifier(), floor, course.type === "socialExam" ? 93 : 100);
  }
  // Oral work and existing saves can contain marks above the new paper ceiling.
  return { ...course, score:Math.min(score,examCurve(course)?.max ?? 100), midPaper: mid, finalPaper: final };
}
