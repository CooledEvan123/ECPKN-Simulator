// Short campus activities share the same action clock as classes and events.
const $ = (selector) => document.querySelector(selector);
const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;

const campusPhotos = {
  college: "树荫下的二号楼",
  campus: "航空航天博物馆",
  pavilion: "花影里的粤港亭",
  lab: "教学实验中心"
};
const photoKeys = Object.keys(campusPhotos);
let photoIndex = 0;

function dailyCampusPhoto() {
  if (!state) return "college";
  if (state.day >= 5 || isHolidayWeek()) return "pavilion";
  return state.term === 0 ? "college" : "campus";
}

function setCampusPhoto(img, key) {
  const url = "assets/campus/" + key + ".webp";
  if (img.getAttribute("src") !== url) img.src = url;
  img.alt = campusPhotos[key];
}

function displayPhoto(index) {
  photoIndex = (index + photoKeys.length) % photoKeys.length;
  const key = photoKeys[photoIndex];
  setCampusPhoto($("#albumPhoto"), key);
  $("#albumFull").href = $("#albumPhoto").src;
  $("#photoCaption").textContent = campusPhotos[key];
  $("#photoCount").textContent = `${photoIndex + 1} / ${photoKeys.length} · 中法工程师学院`;
}

document.querySelectorAll(".open-album").forEach(button => {
  button.onclick = () => {
    displayPhoto(photoKeys.indexOf(dailyCampusPhoto()));
    $("#album").showModal();
  };
});
$("#prevPhoto").onclick = () => displayPhoto(photoIndex - 1);
$("#nextPhoto").onclick = () => displayPhoto(photoIndex + 1);
$("#album").onkeydown = event => {
  if (event.key === "ArrowLeft") displayPhoto(photoIndex - 1);
  if (event.key === "ArrowRight") displayPhoto(photoIndex + 1);
};

let lastMeters;
function snapshotMeters() {
  lastMeters = { ...state.stats, stamina: state.stamina, mood: state.mood };
}

function reportAction() {
  if (!lastMeters) return;
  const after = { ...state.stats, stamina: state.stamina, mood: state.mood };
  const rows = [...statDefs, {key:"english",name:"英语"}, { key: "stamina", name: "体力" }, { key: "mood", name: "情绪" }];
  const changes = rows.flatMap(({key, name}) => {
    const delta = Number((after[key] - lastMeters[key]).toFixed(1));
    return delta ? [name + (delta > 0 ? " +" : " ") + delta] : [];
  });
  if (changes.length) notifyPlayer(changes.join(" · "));
}

let toastTimer;
function notifyPlayer(message) {
  clearTimeout(toastTimer);
  $("#notice").textContent = message;
  toastTimer = setTimeout(() => { $("#notice").textContent = ""; }, 2400);
}

const weeklyGoals = {
  study: { name: "图书馆常客", task: "自习、复习或排练 4 次", count: 4, reward: "法语、数理各 +0.6", stats: { language: 0.6, math: 0.6 } },
  friends: { name: "下课一起走", task: "与同学成功互动 3 次", count: 3, reward: "社交 +1，情绪 +8", stats: { social: 1 }, mood: 8 },
  sport: { name: "操场见", task: "自主锻炼或亲自走 TD 共 3 次", count: 3, reward: "体能 +1，体力 +12", stats: { fitness: 1 }, stamina: 12 },
  city: { name: "街头法语", task: "逛城、出游或参加工坊共 3 次", count: 3, reward: "法语 +0.8，情绪 +6", stats: { language: 0.8 }, mood: 6 },
  french: { name: "课后笔记", task: "课后法语复盘 4 次", count: 4, reward: "法语 +1，体力 +10", stats: { language: 1 }, stamina: 10 }
};

function weekPlan() {
  const key = `${state.mode}:${state.term}:${state.week}`;
  if (state.plan?.key !== key) state.plan = { key, goal: "", progress: {}, done: false };
  return state.plan;
}

function trackActivity(kind) {
  const plan = weekPlan();
  if (plan.done) return;
  if (kind) plan.progress[kind] = (plan.progress[kind] || 0) + 1;
  const goal = weeklyGoals[plan.goal];
  if (!goal || (plan.progress[plan.goal] || 0) < goal.count) return;
  plan.done = true;
  for (const [key, value] of Object.entries(goal.stats)) {
    adjustAbilityDirect(key,value);
  }
  changeStats({}, goal.stamina || 0, goal.mood || 0);
  state.goalsCompleted = (state.goalsCompleted || 0) + 1;
  log(`本周目标「${goal.name}」达成：${goal.reward}。`);
  if (!state.isFreshmanAI && !freshmanReplay) notifyPlayer(`${goal.name} · ${goal.reward}`);
}

function chooseGoal() {
  const plan = weekPlan();
  if (plan.done) return;
  const kinds = state.mode === "besancon" ? ["city", "french"] : ["study", "friends", "sport"];
  showChoice("这周想做点什么？", "周日结束前完成一项目标就能获得奖励。已经做过的行动也算，达成前可以改计划。", [
    ...kinds.map((kind) => {
      const goal = weeklyGoals[kind];
      return {
        label: goal.name + " · " + Math.min(plan.progress[kind] || 0, goal.count) + "/" + goal.count,
        result: goal.task + "，奖励：" + goal.reward,
        run() { plan.goal = kind; trackActivity(); hideChoice(); render(); }
      };
    }),
    backToDay()
  ]);
}

function renderPlan() {
  const plan = weekPlan();
  const goal = weeklyGoals[plan.goal];
  const count = goal ? Math.min(goal.count, plan.progress[plan.goal] || 0) : 0;
  $("#questCount").textContent = goal ? count + " / " + goal.count : "";
  $("#quest").innerHTML = goal
    ? `<strong>${goal.name}</strong><div class="bar"><span style="width:${100 * count / goal.count}%"></span></div>
      <p>${goal.task}</p><small>${plan.done ? "已获得" : "奖励"}：${goal.reward}</small>`
    : `<p>${state.mode === "besancon" ? "这周的法语，是在街头练，还是回公寓复盘？" : "给自己定个小目标，周日之前完成就有额外奖励。"}</p>`;
  if (plan.done) $("#quest").innerHTML += "<p>本周已达成</p>";
  else {
    const button = document.createElement("button");
    button.textContent = goal ? "更换目标" : "选择目标";
    button.onclick = chooseGoal;
    $("#quest").append(button);
  }
  const slots = Math.max(dailyFreeSlots(), state.actionSlots);
  $("#slots").innerHTML = `剩余 ${state.actionSlots} 次 ` + Array.from({ length: slots }, (_, i) =>
    `<i class="${i < state.actionSlots ? "on" : ""}"></i>`).join("");
}

function backToDay() {
  return { label: "返回日程", result: "不消耗行动", run() { hideChoice(); render(); } };
}

const afternoonScenes = [
  { place: "沙河的第一场球", group: "room", line: "篮球场还差一个人。你说你不会？我们也没几个会的。带瓶水下来吧！", action: "换鞋上场", stats: { fitness: 0.9 }, stamina: -9, mood: 10 },
  { place: "食堂的隐藏菜单", group: "exchange", line: "我想点那个写着「鱼香」的菜。你陪我去一趟，我请你吃饭，你教我念菜单？", action: "教 TA 用中文点餐", stats: { language: 0.5 }, stamina: 4, mood: 6 },
  { place: "听力教室的最后一排", group: "class", line: "第三段我反复听了六遍。到底是 quinze 还是 cinquante？借我一只耳机，咱俩再听一遍。", action: "一起精听", stats: { language: 0.7 }, prep: "listening", stamina: -5, mood: 3 },
  { place: "操场边的长椅", group: "room", line: "你看，刚才那架飞机又从头顶飞过去了。今天先别回寝室，等天黑了再走？", action: "去看日落", stats: { social: 0.4 }, stamina: 7, mood: 9 },
  { place: "一张旧试卷", group: "class", line: "学长给的卷子，最后一道题没有答案。我写了两页，咱们换着看看？", action: "交换草稿纸", stats: { math: 0.8 }, prep: "math", stamina: -7, mood: 2 },
  { place: "小礼堂试音", group: "exchange", line: "我在练一首中文歌，副歌有两个字总唱错。你可以帮我听听吗？作为交换，我教你一首法语歌。", action: "借一支话筒", stats: { language: 0.6 }, stamina: -3, mood: 8 },
  { place: "机房的空座", group: "class", line: "程序跑通了，可图怎么是反的？我在机房占了两个位置，能帮我看一眼吗？", action: "结对排错", stats: { research: 0.9 }, prep: "computer", stamina: -6, mood: 4 },
  { place: "夜宵拼单", group: "room", line: "一份起送差三块。你还醒着吗？今天的事儿，正好想跟你聊聊。", action: "聊到熄灯", stats: { social: 0.6 }, stamina: 3, mood: 8 }
];

function afternoonInvitation() {
  if (state.day !== 2 || isExamPeriod() || isHolidayWeek() || state.actionSlots < 1) return false;
  const key = "afternoon:" + state.term + ":" + state.week;
  if (state.flags[key] || (state.week !== 1 && Math.random() > 0.4)) return false;
  state.flags[key] = true;
  const history = state.flags.afternoons ??= [];
  const pool = afternoonScenes.filter(scene => !history.includes(scene.place));
  const scene = history.length || state.term ? pool[rand(0, pool.length - 1)] : pool[0];
  if (!scene) return false;
  history.push(scene.place);
  if (history.length === afternoonScenes.length) history.length = 0;
  const player = getPlayer();
  const friends = getNpcs().filter(s => scene.group === "room" ? s.dorm === player.dorm
    : scene.group === "exchange" ? s.isExchangeFrench : !s.isExchangeFrench && s.layerClass === state.teachingClass);
  if (!friends.length) return false;
  const host = Math.random() < 0.5 ? friends.sort((a,b) => getRelationship(b.id) - getRelationship(a.id))[0] : friends[rand(0, friends.length - 1)];
  const benefit = statDefs.find(s => scene.stats[s.key]).name;
  showChoice(scene.place, `周三下午没有课，${host.name} 发来消息：\n“${scene.line}”`, [
    { label: scene.action, result: `1 次行动 · 体力 ${scene.stamina > 0 ? "+" : ""}${scene.stamina}，情绪 +${scene.mood}，${benefit}提升，好感 +7`, run() {
      adjustRelationship(host.id, 7);
      if (scene.prep) bumpPrep(scene.prep, 1);
      if (scene.group === "exchange") host.stats.language = roundedClamp(host.stats.language + 1);
      changeStats(scene.stats, scene.stamina, scene.mood);
      log(`${scene.place}：你和 ${host.name} 约好，下次有空再一起${scene.action}。好感 +7。`);
      hideChoice();
      nextWeek("friends");
    } },
    { label: "改天再约", result: "保留行动，不影响好感", run() {
      log(`你回复 ${host.name}：“这周有点忙，改天吧。”`);
      hideChoice();
      render();
    } }
  ], scene.group === "class" ? "college" : scene.group === "exchange" ? "pavilion" : "campus");
  render();
  return true;
}

function upcomingPresentations() {
  if (state.week < 2 || state.mode === "besancon" || state.term === 2) return [];
  const kinds = state.term ? ["gangyao", "english2"] : ["xigai", "sizheng", "english1", "sciencePhysics"];
  return kinds.flatMap((kind) => {
    const physics = kind === "sciencePhysics";
    const index = physics ? 0 : findPlayerGroupIndex(kind);
    if (index < 0) return [];
    const slot = presentationSlot(kind, index);
    const days = (slot.week - state.week) * 7 + slot.day - state.day;
    if (days <= 0) return [];
    const ids = physics ? state.cohort.filter(s => s.originalClass === getPlayer().originalClass).map(s => s.id) : state.presentations[kind][index];
    return [{ ...slot, days, kind, ids, label: presentationLabel(kind) }];
  }).sort((a,b) => a.days - b.days);
}

function rehearsalCount(kind) {
  return state.assessments.rehearsals?.[kind] || 0;
}

function rehearse(event) {
  const { kind, ids, label } = event;
  const count = rehearsalCount(kind);
  const team = state.cohort.filter(s => ids.includes(s.id) && !s.isPlayer);
  const choices = [];
  if (count < 2) {
    choices.push({
      label: count ? "带队全流程彩排" : "约组员对稿",
      result: `1 次行动，体力 −7，情绪 −2；展示原始分 +${count ? 1 : 2}，组员好感 +2`,
      run() {
        state.assessments.rehearsals ??= {};
        state.assessments.rehearsals[kind] = count + 1;
        changeStats({ social: 0.35 }, -7, -2);
        adjustRelationships(team.map(s => s.id), 2);
        log(`${label}：${team[0]?.name || "同学"} 把空教室的钥匙借来了。你们${count ? "掐表跑了一遍全程" : "重新分了每个人的台词"}。排练 ${count + 1}/2。`);
        hideChoice();
        nextWeek("study");
      }
    });
  }
  showChoice(label + " · 第 " + event.week + " 周" + dayNames[event.day],
    `距离展示还有 ${event.days} 天。已排练 ${count}/2 次，额外展示分 +${[0,2,3][count]}（不超过满分）。\n同组：${team.map(s => s.name).join("、")}`, [...choices, backToDay()]);
}

function renderUpcoming() {
  const button = document.createElement("button");
  const event = upcomingPresentations()[0];
  const summer = state.mode === "besancon";
  const first = state.week === 1 && state.term !== 2;
  const pendingColle = colleRounds().find(r=>r.score==null);
  let label = first ? "下周一公布分组 · 先认识一下同学" : "第 " + midtermWeek() + " 周期中考试 · 查看复习进度";
  button.onclick = first ? showSocialMenu : reviewMenu;
  if (summer && state.week === 4 && state.day >= 5) {
    label = "返程 · 北京";
    button.onclick = () => showFeedModal("游学日志", "logs");
  } else if (summer) {
    const done = state.projects.besancon.workshopWeek === state.week;
    label = done ? "本周工坊 · " + state.projects.besancon.workshop : "本周工坊开放报名";
    button.onclick = done ? () => showFeedModal("游学日志", "logs") : showBesanconWorkshopChoice;
  } else if (pendingColle) {
    const slot = pendingColle.slots[pendingColle.row];
    label = "Colle "+(pendingColle.index+1)+" · "+colleTime(slot)+" · 冲刺 "+pendingColle.prep+"/3";
    button.classList.toggle("due",slot.week===state.week);
    button.onclick = colleDesk;
  } else if (event && (event.days <= 7 || state.week !== 8)) {
    label = `${event.label} · ${event.days === 1 ? "明天" : event.days + " 天后"} · 排练 ${rehearsalCount(event.kind)}/2`;
    button.classList.toggle("due", event.days <= 3);
    button.onclick = () => rehearse(event);
  } else if (state.week >= midtermWeek()) {
    label = `第 ${finalStartWeek()} 周期末考试 · 查看复习进度`;
  }
  button.innerHTML = icon(summer ? "map" : "calendar-clock") + label + icon("chevron-right");
  $("#upcoming").replaceChildren(button);
}

function reviewCount(course) {
  return state.assessments.reviews?.[course.name] || 0;
}

function studyOption(course) {
  const n = reviewCount(course);
  if (["pe","openBook","project"].includes(course.type) || n >= 3 || state.assessments.sittings?.["期末:"+course.name] != null || state.assessments.sittings?.["操作考:"+course.name] != null) return [];
  const subject = course.type.startsWith("english") ? "english" : isFrenchCourse(course) ? "language" : ["math","science","mixed","practical"].includes(course.type) ? "math"
    : ["computer","essay"].includes(course.type) ? "research" : "social";
  return [{
    label: `${course.name} · ${n}/3 次`,
    result: `${course.credits} 学分 · 体力 −6，情绪 −2，${course.noExam ? "作业" : "卷面"}原始分 +2`,
    run() {
      state.assessments.reviews ??= {};
      state.assessments.reviews[course.name] = n + 1;
      changeStats({ [subject]: 0.45 }, -6, -2);
      log(`在图书馆复习了${course.name}，整理出一页笔记。专项复习 ${n + 1}/3。`);
      hideChoice();
      nextWeek("study");
    }
  }];
}

function reviewMenu() {
  const choices = currentCourses().flatMap(studyOption);
  showChoice("专项复习", choices.length ? "每份笔记给后续考试或作业的原始分加 2 分，每科最多加 6 分。综法、法语读写和代数在高分段提分更难。已考完的部分不变。" : "本学期的复习笔记都整理好了。", [...choices, backToDay()]);
}

const actionStyles = {
  english: ["英语", "book-a", "english", "四六级"],
  physics: ["物理拔尖", "atom", "research", "研究进度"],
  language: ["法语听练", "languages", "language", "体力 −6"],
  math: ["数理训练", "calculator", "math", "体力 −7"],
  general: ["大课刷题", "notebook-pen", "research", "科研、社交"],
  social: ["同学互动", "users", "social", "聊天 · 辅导"],
  corridor: ["TD 走廊", "footprints", "fitness"],
  workout: ["自主锻炼", "dumbbell", "math"],
  skip: ["翘一节课", "door-open", "social", "行动 +1"],
  rest: ["摸鱼", "coffee", "fitness", "体力 +12"],
  research: ["联系导师", "flask-conical", "research", "申请进组"],
  mentor: ["找梦拓", "graduation-cap", "language"],
  freshmen: ["新生名册", "users-round", "english", "2024 级"],
  league: ["入团申请", "flag", "social"],
  committee: ["学生工作", "clipboard-list", "math", "班委 · 干事"],
  "besancon-study": ["法语复盘", "notebook-pen", "language", "法语 +0.9"],
  "besancon-workshop": ["报名工坊", "mic", "research", "每周一次"],
  "besancon-city": ["城里闲逛", "map", "math", "情绪 +9"],
  "besancon-trip": ["周末出游", "train-front", "social", "周末开放"],
  "besancon-rest": ["摸鱼", "coffee", "fitness", "体力 +16"]
};

function actionDisplay(action) {
  const { id } = action;
  const [title, symbol, tone, subtitle] = actionStyles[id];
  const info = { title, symbol, tone, subtitle };
  if (id === "language" && frenchBoostActive()) info.subtitle = "成长速度翻倍";
  if (id === "english") info.subtitle = state.week <= 2 && !state.projects.cet.entries[state.term] ? "四六级报名" : state.term === 2 ? "Project" : "练习 · 查分";
  if (id === "physics") info.subtitle = state.projects.physics.report != null ? "已结题" : state.projects.physics.senior ? "研究 · 答辩" : "资料翻译";
  const pe = state.pe;
  if (id === "skip") {
    if (state.day >= 5 || isHolidayWeek()) Object.assign(info, { title: "出去玩", subtitle: "体力 +30", symbol: "bike" });
    else if (!state.classesToday.some(c => !state.skippedClasses[classKey(c)])) Object.assign(info, { title: "专项复习", subtitle: "复习笔记", symbol: "book-open", run: reviewMenu });
  }
  if (id === "research" && state.projects.lab.joined) Object.assign(info, { title: "课题组打杂", subtitle: state.projects.lab.stage });
  if (id === "mentor") info.subtitle = state.mentor.name;
  if (id === "freshmen" && state.projects.mentoring?.elected)
    Object.assign(info, {title:"梦拓工作", subtitle:"我的小组"});
  if (id === "league") {
    if (state.league) Object.assign(info, { title: "团员事务", subtitle: partyStage() || (state.projects.party.applied == null ? "入党申请" : "团务") });
    else Object.assign(info, { subtitle: state.leagueApplication.submitted ? "等待答辩" : "第 10 周答辩", disabled: state.leagueApplication.submitted });
  }
  if (id === "corridor") Object.assign(info, { subtitle: pe.corridor + " / 32 次", disabled: pe.corridor >= 32 || pe.corridorToday >= 3 });
  if (id === "workout") Object.assign(info, { subtitle: pe.selfToday ? "今日已打卡" : pe.selfWeek >= 4 ? "本周已满" : pe.self + " / 16 次", disabled: pe.self >= 16 || pe.selfToday || pe.selfWeek >= 4 });
  if (id === "besancon-workshop" && state.projects.besancon.workshopWeek === state.week) Object.assign(info, { subtitle: "本周已参加", disabled: true });
  if (id === "besancon-trip") {
    const done = state.projects.besancon.tripWeek === state.week;
    Object.assign(info, { subtitle: state.week === 4 ? "周末回国" : done ? "本周已出游" : info.subtitle, disabled: state.week === 4 || done || state.day < 5 });
  }
  return info;
}

// Old saves keep student IDs: schedules, teams and historical records reference them.
function migrateRetiredCharacter(data) {
  const retired = data.cohort.find(s => !s.isPlayer && s.fixedKey && !fixedCharacters.some(c => c.name === s.fixedKey));
  if (!retired) return data;
  const previous = retired.name;
  const next = frenchNames[retired.gender].find(name => !data.cohort.some(s => s.name === name) && name !== data.mentor.name);
  Object.assign(retired, { name: next, fixedKey: "", fixedTags: [], noRomance: false, aiQuality: 0.87, stats: randomNpcStats() });
  if (data.term === 0) retired.frenchFallScore = predictFrenchWeighted(retired.stats, false);
  if (data.classCommittees.big.secretary?.id === retired.id) {
    const used = new Set(data.cohort.filter(s => s.offices?.length).map(s => s.id));
    data.studentUnion.forEach(s => used.add(s.id));
    data.classCommittees.big.secretary = pickOfficer(data.cohort, "secretary", used, { leagueOnly: true, role: "大班团支书" });
    applyOfficerFlags(data.cohort, data.classCommittees);
  }
  // Old logs, project partner labels and leaderboards also embed the display name.
  return JSON.parse(JSON.stringify(data, (_, value) =>
    typeof value === "string" ? value.replaceAll(previous, next) : value));
}

function showArchive(id = "school") {
  document.querySelectorAll(".pane").forEach(el => { el.hidden = el.id !== id; });
  document.querySelectorAll("[data-pane]").forEach(el => el.setAttribute("aria-pressed", el.dataset.pane === id));
  $("#archivePanel").showModal();
  $("#archivePanel").scrollTop = 0;
}

const presets = {
  balanced: [3, 2, 3, 2, 2],
  science: [2, 1, 5, 3, 1],
  language: [5, 3, 2, 1, 1],
  clear: [0, 0, 0, 0, 0]
};

function fitBudget() {
  while (setupCost() > 12) {
    const key = Object.keys(setupPoints).sort((a,b) => setupPoints[b] - setupPoints[a])[0];
    setupPoints[key]--;
  }
}

document.querySelectorAll("[data-preset]").forEach(el => {
  el.onclick = () => {
    statDefs.forEach((stat,i) => { setupPoints[stat.key] = presets[el.dataset.preset][i]; });
    fitBudget();
    renderSetup();
    if (el.dataset.preset !== "clear") el.setAttribute("aria-pressed", "true");
  };
});
document.querySelectorAll("[data-pane]").forEach(el => { el.onclick = () => showArchive(el.dataset.pane); });
document.querySelectorAll("[data-close]").forEach(el => { el.onclick = () => el.closest("dialog").close(); });
document.querySelectorAll("nav button").forEach(el => { el.ariaLabel = el.title || el.textContent; });
$("#archives").onclick = () => showArchive();
$("#examPlan").onclick = showExamPlan;
$("#momentsButton").onclick = openMoments;
$("#endingRecords").onclick = () => showArchive();
$("#endingFreshmen").onclick = openFreshmen;
$("#freshmen").addEventListener("click", freshmanClick);
$("#freshmanSearch").addEventListener("input", drawFreshmen);
$("#freshmanClass").addEventListener("change", drawFreshmen);
$("#weekToggle").onclick = (event) => {
  const expanded = event.currentTarget.getAttribute("aria-expanded") !== "true";
  event.currentTarget.setAttribute("aria-expanded", expanded);
  event.currentTarget.textContent = expanded ? "只看今天" : "展开全周";
};
$("#contacts").onclick = () => state.mode === "besancon" ? showArchive("relationshipList") : showSocialMenu();
$("#saves").onclick = () => {
  $("#saveHint").textContent = "";
  $("#savePanel").showModal();
  refreshSaveSlots();
};
els.choicePanel.oncancel = (e) => {
  e.preventDefault();
  const back = [...els.choiceButtons.children].find(el => /^(取消|返回日程|关闭|知道了)$/.test(el.querySelector("strong").textContent));
  if (back) back.click();
};
document.querySelectorAll("dialog:not(#choicePanel):not(#colleSheet)").forEach(el => {
  el.onclick = (event) => {
    const rect = el.getBoundingClientRect();
    if (event.target === el && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) el.close();
  };
});
renderSetup();
refreshSaveSlots();
