// Run real calendar and choice callbacks without a browser, network or filesystem saves.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const element = {
  classList: { add() {}, remove() {} },
  addEventListener() {}, setAttribute() {}, close() {}
};
const context = vm.createContext({
  assert, console, clearTimeout, setTimeout,
  document: { querySelector: () => ({ ...element }), querySelectorAll: () => [] },
  lucide: { createIcons() {} }
});
for (const file of ["app.js", "academics.js", "events.js", "mentors.js", "colle.js", "campus.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context, { filename: file });
}

function simulate() {
  let seed = 41;
  Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  let dialog, ending;
  render = refreshSaveSlots = notifyPlayer = () => {};
  showDialog = (title, text, choices) => { dialog = { title, choices }; };
  hideChoice = () => { dialog = null; };
  showEnding = (title) => { ending = title; };
  const pick = label => {
    const choice = dialog.choices.find(c => c.label === label);
    assert.ok(choice, dialog.title + " missing option " + label);
    dialog = null;
    choice.run();
  };
  const action = id => actionDefs.find(item => item.id === id).run();
  let practiceMode = false;
  presentColleSheet = (index,done)=>{
    assert.equal(state.week,colleWindows[index].start-1);
    const sheet = buildColleSheet(index);
    freezeColleSheet(sheet,practiceMode ? 0 : [0,6000,30000][index]);
    const counts = sheet.slots.map(s=>s.ids.filter(Boolean).length);
    if (index===0) assert.ok(counts.every(n=>n===0));
    if (index===2 && !practiceMode) assert.equal(counts.reduce((a,b)=>a+b),state.cohort.filter(s=>!s.transferred).length-1);
    const snapshot = JSON.stringify(sheet);
    freezeColleSheet(sheet,99999);
    assert.equal(JSON.stringify(sheet),snapshot);
    const row = practiceMode && index===2 ? sheet.slots.findIndex(s=>s.week===14 && s.day===2) :
      sheet.slots.findLastIndex(s=>s.ids.includes(null) && colleFree(getPlayer(),s));
    assert.ok(chooseColleSeat(sheet,row,sheet.slots[row].ids.indexOf(null)));
    const round = colleRounds().at(-1);
    const ids = round.slots.flatMap(s=>s.ids);
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(ids.length,state.cohort.filter(s=>!s.transferred).length);
    for (const slot of round.slots) {
      assert.ok(slot.ids.length===3 || slot.ids.length===4);
      assert.ok(slot.week!==9 && slot.week<18);
      for (const id of slot.ids) {
        const s = state.cohort.find(s=>s.id===id);
        assert.ok(!s.transferred && colleFree(s,slot));
      }
    }
    done();
  };
  const totals = [[], [], []];
  assert.equal(termCreditSum(2),33);
  assert.ok(new Set(anecdotes).size >= 60);
  const chooseFirst = ["信号实验 1 · 选搭档","十月 · 选题见面会","物理拔尖 · 分配加分","熄灯以后"];
  let selectedCount = 0;
  const transferCounts = [];
  const firstYearOutcomes = [];
  const endOfList = Array.from({ length: 57 }, (_, i) => ({
    id: String(i).padStart(2, "0"), gender: "male", isPlayer: i === 56,
    name: i === 2 ? "Simon" : "Student " + i
  }));
  assignDorms(endOfList);
  forceSimonRoommate(endOfList);
  forceSimonDormLeader(endOfList);
  assert.equal(endOfList.filter(s => s.dorm === endOfList[56].dorm).length, 4);
  assert.ok(endOfList[2].dormLeader);
  for (let i = 0; i < 12; i++) {
    // Match starting cohorts across play styles; later AI draws shouldn't
    // change the next run's freshman intake.
    seed = 41 + i % 4;
    const male = i % 2 === 0;
    const transfer = i % 3 === 1;
    const travel = i % 3 === 2;
    ending = "";
    els.genderInputs = [{ checked: true, value: male ? "male" : "female" }];
    els.nameInput.value = male ? "Basile" : "Alice";
    els.leagueToggle.checked = male;
    setupPoints = { language: 4, math: 3, research: 1, social: male ? 1 : 3, fitness: 1 };
    startGame();
    assert.equal(state.cohort.length, 78);
    assert.equal(new Set(state.cohort.map(s => s.name)).size, 78);
    assert.equal(state.cohort.filter(s => s.fixedKey).length, male ? 2 : 1);
    assert.equal(state.cohort.some(s => s.name === "Simon" && s.dorm === getPlayer().dorm && s.dormLeader), male);
    assert.equal(dialog.choices.some(c => c.label === "竞选大班团支书"), male);
    pick(male ? "竞选大班团支书" : "不参选");
    const officers = state.cohort.filter(s => s.offices.length);
    assert.equal(officers.length, 21);
    assert.equal(officers.filter(s => s.offices[0].kind === "secretary" && s.league).length, 7);
    assert.ok(!officers.some(s => state.studentUnion.some(m => m.id === s.id)));
    assert.ok(state.presentations.xigai.every((_,j) => presentationSlot("xigai",j).week !== 4));
    chooseGoal();
    pick("操场见 · 0/3");
    action("workout");
    action("workout");
    assert.equal(state.pe.self, 1);
    const save = JSON.parse(JSON.stringify(collectSaveData()));
    if (i === 1) {
      const old = save.cohort.find(s => s.id === save.classCommittees.big.secretary.id);
      old.name = old.fixedKey = "Retired";
      old.noRomance = true;
      save.logs.unshift("Retired");
    }
    assert.ok(restoreSaveData(save));
    assert.equal(state.stats, getPlayer().stats);
    assert.equal(weekPlan().progress.sport, 1);
    assert.ok(!JSON.stringify(state).includes("Retired"));
    action("corridor");
    pick("自己走 3 次");
    if (dialog) pick("婉拒");
    action("workout");
    assert.equal(state.goalsCompleted, 1);
    if (!male) action("league");
    else {
      action("league");
      pick("递交入党申请书");
    }
    let guarded = 0, springChecked = false, summerDays = new Set(), invitations = 0;
    const partyWeeks = new Set();
    const reloads = new Set();
    while (!ending && ++guarded < 1400) {
      if (dialog) {
        if (chooseFirst.includes(dialog.title)) {
          pick(dialog.choices[0].label);
          continue;
        }
        if (dialog.choices.some(c => c.label === "改天再约")) {
          invitations++;
          const slots = state.actionSlots;
          const join = invitations === 1;
          pick(join ? dialog.choices[0].label : "改天再约");
          assert.equal(state.actionSlots, slots - Number(join));
          continue;
        }
        const labels = ["婉拒", "不指定", "西南联大+视频", "去看晚会", "进入下一学期",
          "继续到学年结算", "找搭档参赛", transfer ? "申请转专业" : "留下", "模拟过去",
          travel ? "报名" : "不报名", "知道了", "集体出游 · 洛桑", "报名六级", "报名四级",
          "报名物理拔尖", i === 0 ? "不参选梦拓" : "竞选梦拓", "确认返校", "进入寒假", "下定决心，把法语学好", "参加补考"];
        const selected = labels.find(label => dialog.choices.some(c => c.label === label));
        assert.ok(selected, dialog.title);
        pick(selected);
        continue;
      }
      if (state.term === 1 && !springChecked) {
        assert.equal(state.pe.self, 0);
        assert.equal(state.pe.corridor, 0);
        assert.equal(state.languageLevel, "A2");
        assert.equal(state.presentations.english2.flat().length, 78);
        springChecked = true;
      }
      if (state.mode === "besancon" || state.term === 2 && state.week === 10) {
        const key = state.mode;
        if (!reloads.has(key)) {
          reloads.add(key);
          const before = JSON.stringify(state.assessments);
          const beforeCohort = JSON.stringify(state.projects.mentoring);
          assert.ok(restoreSaveData(JSON.parse(JSON.stringify(collectSaveData()))));
          assert.equal(JSON.stringify(state.assessments),before);
          assert.equal(JSON.stringify(state.projects.mentoring),beforeCohort);
          assert.equal(dialog,null);
        }
      }
      if (state.mode === "besancon") {
        summerDays.add(state.week + ":" + state.day);
        if (state.day === 2 && state.projects.besancon.workshopWeek !== state.week) {
          showBesanconWorkshopChoice();
          pick("读报纸");
        } else besanconActionDefs[0].run();
        continue;
      }
      if (state.term === 2 && state.projects.physics.selected && state.day === 3 && state.week <= 16 &&
          (state.projects.physics.senior ? state.projects.physics.rehearsal < 3 : state.projects.physics.translated < 3)) {
        physicsDesk();
        pick(dialog.choices[0].label);
      } else if (male && state.term > 0 && state.week <= 5 && state.day === 0 && !partyWeeks.has(state.term + ":" + state.week)) {
        partyWeeks.add(state.term + ":" + state.week);
        action("league");
        pick("参加" + partyStage() + "研讨");
      } else if (state.term < 2 && state.week === 2 && state.day === 1 && !state.assessments.rehearsals) {
        rehearse(upcomingPresentations()[0]);
        pick("约组员对稿");
      } else if (state.week === 10 && !state.assessments.reviews) {
        studyOption(currentCourses()[0])[0].run();
      } else if (state.stamina < 35 || state.mood < 35) action("rest");
      else if (state.pe.self < 16 && !state.pe.selfToday && state.pe.selfWeek < 4) action("workout");
      else if (state.pe.corridor < 32 && !state.pe.corridorToday) {
        action("corridor");
        pick("自己走 " + Math.min(3, 32 - state.pe.corridor) + " 次");
      } else if (i >= 8) action(guarded % 4 === 1 ? "general" : "rest");
      else if (i >= 4 && guarded % 2) doTargetMeal(getNpcs()[guarded % 40]);
      else action(["language", "math", "general", "language"][guarded % 4]);
    }
    assert.ok(ending && guarded < 1400, "calendar stalled: " + [i,state.term,state.week,state.day,state.actionSlots,dialog?.title].join("/"));
    assert.ok(invitations >= 2);
    assert.equal(ending.includes("逃离中法"), transfer);
    assert.equal(summerDays.size, travel ? 28 : 0);
    assert.equal(state.records.length, transfer ? 2 : 3);
    assert.equal(state.cohort.filter(s => s.transferred).length + Number(transfer), state.flags.transferQuota);
    assert.ok(state.flags.noise.done);
    assert.ok(state.flags.frenchBoost);
    assert.equal(state.honors.merit.length,5);
    assert.equal(state.honors.excellent.length,5);
    assert.equal(state.projects.cet.entries[0].level,"四");
    assert.equal(state.projects.cet.entries[1].level,"六");
    if (!transfer) {
      assert.equal(state.projects.newYear.history[0],"audience");
      assert.equal(state.projects.newYear.history[2],"audience");
      assert.equal(colleRounds().length,3);
      assert.ok(colleRounds().every(r=>Number.isInteger(r.score) && r.score>=0 && r.score<=20));
      assert.equal(state.records[2].colles.length,3);
      assert.ok(termReportText(state.records[2]).includes("Colle"));
      const m = state.projects.mentoring;
      assert.equal(m.applied,i!==0);
      assert.equal(m.through,132);
      assert.ok(m.closed);
      assert.equal(m.students.length,78);
      assert.equal(m.students.filter(s=>s.isExchangeFrench).length,6);
      assert.equal(new Set(m.students.map(s=>s.name)).size,78);
      assert.equal(new Set(m.teams.map(t=>t.mentorId)).size,18);
      assert.equal(new Set(m.teams.flatMap(t=>t.ids)).size,78);
      assert.equal(myFreshmen(m).length>0,m.elected);
      assert.equal(m.mentorIds.includes(state.playerId),m.elected);
      for (const id of m.mentorIds) assert.ok(enrollable().some(s=>s.id===id));
      for (let c=1;c<=6;c++) {
        assert.deepEqual(m.teams.filter(t=>t.classNo===c).map(t=>t.ids.length),[5,4,4]);
        assert.equal(m.students.filter(s=>s.layerClass===c).length,12);
      }
      assert.ok(m.presentations.every(e=>Number.isInteger(e.score) &&
        e.ids.every(id=>m.students.find(s=>s.id===id).assessments.presentations[e.kind]===e.score)));
      assert.ok(m.admitted.length>=2 && m.admitted.length<=3);
      assert.equal(m.students.filter(s=>s.offices.length).length,21);
      assert.equal(m.students.filter(s=>s.union).length,4);
      const ranked = m.students.filter(s=>s.rank);
      assert.equal(new Set(ranked.map(s=>s.rank)).size,72);
      assert.ok(ranked.filter(s=>s.avg>=90).length <= 3);
      assert.ok(ranked.every(s=>s.scores.find(c=>c.name==="综法1").score<=92));
      firstYearOutcomes.push([Math.max(...ranked.map(s=>s.avg)),ranked.filter(s=>s.avg>=90).length,ranked.filter(s=>s.failed).length]);
      for (const s of m.students) {
        assert.ok(/^24241\d{3}$/.test(s.id));
        assert.ok(m.teams.some(t=>t.classNo===s.classNo && t.mentorId===s.mentorId && t.ids.includes(s.id)));
        assert.ok(s.actions>200 && s.lessons>140);
        assert.ok(s.flags["club-fair-0"] && Number.isInteger(s.assessments.oralMid) && Number.isInteger(s.assessments.oralFinal));
        if (s.attendance.caught>5) assert.equal(s.assessments.oralFinal,0);
        assert.ok(s.pe.self<=16 && s.pe.corridor<=32);
        assert.equal(s.scores.length,s.isExchangeFrench ? 8 : 11);
        assert.equal(s.avg, Number(Math.max(0,weightedAverage(s.scores)-s.gradePenalty).toFixed(1)));
        assert.ok(s.scores.every(c=>Number.isInteger(c.score)));
        if (s.isExchangeFrench) {
          assert.ok(!s.rank && !s.league && !s.layerClass);
          assert.equal(s.scores[0].name,"HSK辅导课");
        }
      }
      assert.ok(encodeURIComponent(JSON.stringify(collectSaveData())).length<2000000);
      const moved = state.cohort.filter(s => s.transferred);
      assert.equal(state.cohort.length,78);
      assert.ok(Math.abs(moved.length-state.cohort.length/6) <= 1);
      assert.ok(moved.every(s => !s.isExchangeFrench && !s.isPlayer && s.destination));
      assert.ok(state.overall.top10.every(e => !moved.some(s => s.id === e.id)));
      transferCounts.push(moved.length);
      assert.equal(state.cohort.find(s => s.name === "Grégory").destination,"电子信息工程学院");
      assert.equal(state.overall.top10.length,10);
      assert.ok(state.projects.cet.entries[2].published);
      assert.equal(state.honors.national.length,6);
      assert.ok(!state.honors.national.includes("Grégory"));
      assert.equal(new Set(state.projects.physics.teams.map(t => t.senior)).size,6);
      assert.ok(state.projects.labMate);
      if (state.projects.physics.selected) {
        selectedCount++;
        const p = state.projects.physics;
        assert.ok(p.points <= 10 && p.points > 0);
        assert.equal(Object.values(p.allocation).reduce((a,b)=>a+b),p.points);
      }
      if (male) assert.ok(state.projects.party.exams["校党校"] >= 60);
      if (travel) assert.deepEqual(Object.keys(state.projects.besancon.trips),["1","2","3"]);
      assert.equal(state.records[2].scores.find(c => c.name === "英语实践").score,state.records[2].exams["展示:英语实践"]);
    }
    assert.ok(state.flags["league-defense-0"] && state.flags["league-defense-1"]);
    assert.ok(state.projects.schlumberger.done);
    assert.ok(state.projects.fengru.submitted);
    for (const kind of ["xigai", "sizheng", "english1", "sciencePhysics", "gangyao", "english2"]) {
      assert.ok(state.importantEvents.some(e => e.key === "presentation:" + kind && e.detail.includes("已展示")), kind);
    }
    for (const record of [...state.records, state.yearRanking]) {
      assert.equal(record.top10.length, 10);
      if (record.term !== "大二上") {
        assert.equal(record.top10[0].name, "Grégory");
        assert.ok(record.top10.filter(s => s.avg >= 90).length <= 3);
      }
      if (record.rank <= 10) assert.equal(record.top10[record.rank - 1].id, state.playerId);
      if (record.scores) {
        for (const c of record.scores.filter(c => c.midterm)) {
          assert.ok(Number.isInteger(record.exams["期中:" + c.name]),c.name);
          const cap = c.type==="language" ? 92 : c.type==="reading" ? 85 : c.name==="代数" ? 98 : 100;
          assert.ok(c.midPaper <= cap && c.finalPaper <= cap && c.score <= cap,c.name);
          if (["math","mixed"].includes(c.type) && record.term === "大二上") {
            const score = usesColle(c) ? c.midPaper*.4+c.finalPaper*.5+colleAverage()*.5 : c.midPaper*.4+c.finalPaper*.6;
            assert.equal(c.score,Math.min(examCurve(c)?.max ?? 100,Math.round(score))+(c.bonus||0));
          }
        }
        assert.ok(record.scores.every(c => Number.isInteger(c.score)));
        assert.equal(record.avg, Number(weightedAverage(record.scores).toFixed(1)));
      }
    }
    totals[Math.floor(i/4)].push(state.yearRanking.avg);
  }
  const mean = values => values.reduce((a,b) => a+b, 0) / values.length;
  assert.ok(selectedCount > 0);
  assert.ok(new Set(transferCounts).size > 1);
  console.log("Transfers on continuing routes:",transferCounts);
  console.log("2024 cohort: top, above 90, failures:", firstYearOutcomes);
  console.log("12 full runs passed. Annual averages (study, social, casual):", totals);
  assert.ok(mean(totals[0]) > mean(totals[1]) && mean(totals[1]) > mean(totals[2]));

  // Isolate per-action decay from calendar events and overnight recovery.
  startGame();
  pick("不参选");
  state.mood = 0;
  state.stamina = 0;
  state.actionSlots = 60;
  const initialSocial = state.stats.social;
  for (let i = 0; i < 50; i++) action("math");
  assert.equal(state.stats.social, initialSocial);
  doTargetChat(getNpcs()[0]);
  assert.ok(state.stats.social > initialSocial);
  const saved = JSON.parse(JSON.stringify(collectSaveData()));
  const earnedSocial = state.stats.social;
  restoreSaveData(saved);
  assert.equal(state.stats.social, earnedSocial);
  saved.stats.social = 0;
  restoreSaveData(saved);
  assert.equal(state.stats.social, baseAbility);
  assert.equal(getPlayer().stats.social, baseAbility);
  undoClassEffect(state.classesToday.find(course => course.name === "英语1"));
  assert.equal(state.stats.social, baseAbility);
  assert.equal(semesterExams().filter(e => e.phase === "期中" && e.course).length,3);
  assert.ok(!semesterExams().some(e => e.name === "科法1" && e.phase === "期中"));
  state.term = 2;
  state.flags.frenchBoost = false;
  state.stats.language = 40;
  adjustAbilityDirect("language",1);
  assert.equal(state.stats.language,41);
  state.flags.frenchBoost = true;
  adjustAbilityDirect("language",1);
  assert.equal(state.stats.language,43);
  adjustAbilityDirect("language",-1);
  assert.equal(state.stats.language,42);
  const mark = seed;
  const normal = paperScore(currentCourses().find(c => c.name === "信号1"));
  seed = mark;
  assert.equal(paperScore(currentCourses().find(c => c.name === "理论力学1")),normal-7);
  for (const [name,max] of [["综法3",92],["法语读写1",85],["代数",98],["数分2",100]]) {
    const c = currentCourses().find(c=>c.name===name);
    assert.equal(markPaper(c,59),59);
    assert.equal(markPaper(c,60),60);
    assert.equal(markPaper(c,135),max);
    assert.ok(markPaper(c,95)<markPaper(c,110));
  }
  const exams = semesterExams();
  assert.equal(exams.filter(e => e.week === 9 && e.course).length,6);
  assert.ok(exams.some(e => e.name === "理论力学1" && e.week === 8 && e.day === 3));
  assert.equal(exams.filter(e => e.week >= 18 && e.course).length,8);
  assert.equal(studyOption(currentCourses().find(c => c.name === "毛概")).length,0);
  for (let section=1;section<=6;section++) {
    state.teachingClass = section;
    for (let week=1;week<=17;week++) {
      state.week = week;
      assert.equal(lessonsOn(sectionDay("信号实验1")).some(c => c.name === "信号实验1"), week%2 === 0);
      assert.ok(lessonsOn(2).every(c => c.start + c.periods <= 6));
      for (let day=0;day<5;day++) {
        const periods = lessonsOn(day).flatMap(c=>Array.from({length:c.periods},(_,i)=>c.start+i));
        assert.equal(periods.length,new Set(periods).size);
      }
    }
  }
  console.log("Stat growth, calendar, chat and save recovery passed.");
  const routes = [];
  for (const path of Object.keys(historyPaths)) {
    for (const travel of [true,false]) {
      startGame(true);
      pick(historyPaths[path][0]);
      pick(travel ? "报名贝桑松" : "暑假留在国内");
      assert.equal(state.records.length,2);
      assert.ok(state.yearRanking && state.flags.springLayered && state.flags.teacher);
      assert.ok(state.projects.schlumberger.done && state.projects.fengru.submitted);
      assert.equal(state.projects.besancon.completed, travel);
      assert.ok(!state.transferApplied);
      const original = JSON.stringify(state.mentor);
      pick("查看暑假来信");
      pick("不报物理拔尖");
      if (path === "balanced") for (const k in state.stats) state.stats[k] = travel ? 100 : 34;
      pick("竞选梦拓");
      const m = state.projects.mentoring;
      assert.equal(m.students,undefined);
      pick("确认返校");
      assert.equal(state.term,2);
      assert.equal(m.through,0);
      assert.ok(m.students.every(s=>s.today.length===3));
      assert.equal(JSON.stringify(state.mentor),original);
      if (path==="balanced") assert.equal(m.elected,travel);
      routes.push({path,travel,avg:state.yearRanking.avg,mentorRank:m.rank});
      if (m.elected) {
        const student = myFreshmen(m)[0];
        const old = student.stats.math;
        const slots = state.actionSlots;
        mentorHelp(student.id,"math");
        assert.ok(student.stats.math>old);
        mentorHelp(student.id,"chat");
        assert.equal(student.contacts,1);
        assert.equal(state.actionSlots,slots-1);
        assert.equal(JSON.stringify(state.mentor),original);
        showMentorChoice();
        assert.ok(dialog.title.includes(state.mentor.name));
        pick("取消");
      }
    }
  }
  console.table(routes);
  // Restore a pre-mentoring save and verify that the two calendars diverge.
  const legacy = JSON.parse(JSON.stringify(collectSaveData()));
  delete legacy.projects.mentoring;
  legacy.importantEvents.push({title:"第一课的录音",detail:"legacy"});
  legacy.week = 4;
  legacy.day = 1;
  const playerStats = JSON.stringify(legacy.stats);
  restoreSaveData(legacy);
  const fresh = state.projects.mentoring;
  assert.ok(state.importantEvents.some(e=>e.title===teacherTribute.title && e.detail===teacherTribute.detail));
  assert.equal(fresh.students.length,78);
  assert.ok(fresh.students.every(s=>s.today.length===0));
  state.week = 9;
  state.day = 4;
  syncFreshmen();
  assert.ok(fresh.students.every(s=>s.assessments.oralMid==null));
  state.week = 10;
  syncFreshmen();
  assert.ok(fresh.students.every(s=>Number.isInteger(s.assessments.oralMid)));
  assert.equal(JSON.stringify(state.stats),playerStats);
  assert.ok(fresh.students.every(s=>s.pe.self<=16 && s.pe.corridor<=32));
  assert.equal(colleAverage(),null);
  state.assessments.sittings["期中:代数"]=80;
  state.assessments.sittings["期末:代数"]=90;
  assert.equal(scoreCourse(currentCourses().find(c=>c.name==="代数")).score,86);
  console.log("Legacy catch-up and independent exam calendars passed.");

  const ranges = {};
  practiceMode = true;
  for (const [i,path] of Object.keys(historyPaths).entries()) {
    ending = "";
    replayFreshmanYear(path,i%2===0);
    pick("查看暑假来信");
    pick("报名物理拔尖");
    pick("竞选梦拓");
    pick("确认返校");
    for (let steps=0; !ending && steps<550; steps++) {
      if (dialog) {
        if (dialog.title.startsWith("Colle ")) assert.deepEqual(dialog.choices.map(c=>c.label),["知道了"]);
        const preferred = ["报名六级","报名四级","婉拒","改天再约","进入寒假","知道了","报名表演"];
        pick(preferred.find(a=>dialog.choices.some(c=>c.label===a)) || dialog.choices[0].label);
      } else if (colleRounds().some(r=>r.score==null && r.prep<3)) {
        colleDesk();
        pick(dialog.choices.find(c=>c.label.includes("冲刺")).label);
      } else if (state.stamina<35 || state.mood<30) action("rest");
      else if (state.week>2 && state.week<8 && state.projects.english.practice<5) englishProject();
      else if (state.week>6 && steps%4===0 && currentCourses().flatMap(studyOption).length)
        currentCourses().flatMap(studyOption)[0].run();
      else action(["math","math","general","language","language"][steps%5]);
    }
    assert.ok(ending && state.projects.mentoring.closed);
    assert.ok(["audition","performed"].includes(state.projects.newYear.history[2]));
    assert.ok(state.projects.cet.entries[2].published);
    assert.ok(colleRounds().every(r=>r.prep===3 && Number.isInteger(r.score)));
    const rivals = state.records[2].top10.filter(p=>!p.player);
    assert.ok(rivals[0].avg>=91.9 && rivals[0].avg<92.4);
    if (state.records[2].avg>=92.4) assert.equal(state.records[2].rank,1);
    for (const c of state.records[2].scores) {
      const cap = examCurve(c)?.max;
      if (!cap) continue;
      assert.ok(c.midPaper<=cap && c.finalPaper<=cap && c.score<=cap,c.name);
      (ranges[c.name] ??= []).push(c.score);
    }
  }
  console.log("Direct starts through winter break:", ranges);
  for (const gender of ["male","female"]) {
    els.genderInputs=[{checked:true,value:gender}];
    startGame();
    pick("不参选");
    for (const term of [0,1]) {
      state.term=term;
      state.week=1;
      for (let section=1;section<=6;section++) {
        state.teachingClass=section;
        const week=dayNames.map((_,day)=>lessonsOn(day));
        assert.ok(week[2].every(c=>c.start+c.periods<=6));
        assert.equal(week.flat().filter(c=>c.name==="综合法语").length,4);
        assert.equal(week.flat().filter(c=>c.name==="科法").length,1);
        for (const day of week) {
          const periods=day.flatMap(c=>Array.from({length:c.periods},(_,i)=>c.start+i));
          assert.equal(new Set(periods).size,periods.length);
        }
      }
    }
    const old = getPlayer().dorm;
    const senior = state.mentor.name;
    for (const s of getNpcs().filter(s=>s.dorm===old)) setRelationship(s.id,25);
    dormNight();
    pick(dialog.choices[1].label);
    pick("申请换宿舍");
    assert.notEqual(getPlayer().dorm,old);
    assert.equal(state.mentor.name,senior);
    for (const dorm of [old,getPlayer().dorm]) {
      const members=state.cohort.filter(s=>s.dorm===dorm);
      assert.equal(new Set(members.map(s=>s.bed)).size,4);
      assert.ok(members.every(s=>s.gender===gender));
      assert.equal(members.filter(s=>s.dormLeader).length,1);
    }
  }
  console.log("Room swaps, small-section schedules and both galas passed.");
}
vm.runInContext("(" + simulate.toString() + ")()", context, { timeout: 30000 });
