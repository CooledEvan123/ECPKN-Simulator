const statDefs = [
  { key: "language", name: "法语", icon: "languages", desc: "口语、听力与法语分层" },
  { key: "social", name: "社交", icon: "messages-square", desc: "人际关系、展示与竞选" },
  { key: "math", name: "数理", icon: "sigma", desc: "数学、物理与工化" },
  { key: "research", name: "科研", icon: "flask-conical", desc: "课题组、编程与论文" },
  { key: "fitness", name: "体能", icon: "dumbbell", desc: "体力上限与体测" }
];

const frenchNames = {
  male: [
    "Adrien", "Mathieu", "Baptiste", "Hugo", "Antoine", "Louis", "Théo",
    "Gabriel", "Maxime", "Arthur", "Quentin", "Romain", "Simon", "Jules",
    "Nicolas", "Alexandre", "Clément", "Étienne", "Guillaume", "Lucas",
    "Martin", "Raphaël", "Victor", "Thomas", "Pierre", "Noé", "Gaspard",
    "Valentin", "Florian", "Bastien", "Julien", "Léo", "Émile", "Damien",
    "Rémi", "Cédric", "Matthieu", "Corentin", "Aurélien", "Benoît", "Axel",
    "Loïc", "Malo", "Nathan", "Sacha", "Enzo", "Paul", "Robin", "Tristan",
    "Arnaud", "Olivier", "Vincent", "Xavier", "Félix", "Eliott", "Oscar",
    "Yanis", "Thibault", "Hadrien", "Marius", "Evan", "Maël", "Samuel",
    "Hector", "Augustin", "Charles", "Edgar", "Timothée", "Nolan", "Ilan",
    "Kylian", "Boris", "Édouard", "Lilian", "Morgan", "Sylvain", "Sébastien"
  ],
  female: [
    "Camille", "Lucie", "Clara", "Manon", "Chloé", "Juliette", "Élodie",
    "Margaux", "Noémie", "Léa", "Inès", "Pauline", "Océane", "Amélie",
    "Anaïs", "Charlotte", "Mathilde", "Louise", "Jeanne", "Sarah",
    "Élise", "Marion", "Amandine", "Célia", "Marine", "Solène",
    "Maëlle", "Justine", "Alice", "Emma", "Zoé", "Lina", "Eva", "Nina",
    "Lola", "Agathe", "Ambre", "Iris", "Romy", "Mila", "Léna", "Lise",
    "Victoire", "Héloïse", "Constance", "Apolline", "Mélanie", "Laura",
    "Sophie", "Diane", "Julie", "Aurore", "Émilie", "Fanny", "Louna"
  ]
};

const cohortConfig = {
  classes: 6,
  chineseMalePerClass: 9,
  chineseFemalePerClass: 3,
  exchangePerClass: 1,
  seatsPerClass: 13
};

const exchangeFrenchNames = {
  male: ["Clovis", "Basile", "Anatole", "Ferdinand", "Gabin", "Nino", "Lazare", "Marceau"],
  female: ["Capucine", "Garance", "Aliénor", "Colombe", "Violette", "Salomé", "Zélie", "Romane"]
};

const fixedCharacters = [
  {
    name: "Grégory",
    gender: "male",
    slot: { classNo: 2, seat: 1 },
    tags: [],
    noRomance: true,
    transferAfterFreshman: true,
    stats: { language: 88, social: 58, math: 120, research: 82, fitness: 54 }
  },
  {
    name: "Simon",
    gender: "male",
    slot: { classNo: 1, seat: 3 },
    tags: [],
    noRomance: true,
    forceRoommate: true,
    stats: { language: 58, social: 66, math: 60, research: 55, fitness: 88 }
  }
];

const termCourses = [
  {
    id: "fall",
    name: "大一上",
    courses: [
      { name: "综法1", credits: 12, group: "法语小班", type: "language", midterm: true },
      { name: "视听说1", credits: 3, group: "法语小班", type: "listening", midterm: true },
      { name: "科法1", credits: 1, group: "法语小班", type: "techFrench", midterm: false },
      { name: "航概", credits: 2, group: "78人大课", type: "quiz", midterm: false, rollCall: true },
      { name: "习概", credits: 3, group: "78人大课", type: "socialExam", midterm: false, rollCall: true, presentation: "xigai" },
      { name: "思政", credits: 3, group: "78人大课", type: "socialExam", midterm: false, rollCall: true, presentation: "sizheng" },
      { name: "导论", credits: 1, group: "78人大课", type: "essay", midterm: false, noExam: true, rollCall: true },
      { name: "大计基", credits: 2, group: "78人大课", type: "computer", midterm: false, rollCall: true },
      { name: "柯基", credits: 4, group: "78人大课+习题课", type: "math", midterm: true, project: "sciencePhysics" },
      { name: "体育1", credits: 0.5, group: "全校体育课", type: "pe", midterm: false },
      { name: "英语1", credits: 2, group: "英语小班", type: "englishPresentation", midterm: false, final: true, presentation: "english1" }
    ]
  },
  {
    id: "spring",
    name: "大一下",
    courses: [
      { name: "综法2", credits: 12, group: "分层法语小班", type: "language", midterm: true },
      { name: "视听说2", credits: 2, group: "分层法语小班", type: "listening", midterm: true },
      { name: "科法2", credits: 2, group: "分层法语小班", type: "techFrench", midterm: true },
      { name: "纲要", credits: 3, group: "78人大课", type: "socialExam", midterm: false, rollCall: true, presentation: "gangyao" },
      { name: "工化1", credits: 2, group: "78人大课", type: "science", midterm: false, rollCall: true },
      { name: "法数法物", credits: 5.5, group: "法语数理习题课", type: "mixed", midterm: true },
      { name: "数分1", credits: 3.5, group: "数分习题课", type: "math", midterm: true },
      { name: "英语2", credits: 2, group: "英语小班", type: "englishGroup", midterm: false, final: true, presentation: "english2" },
      { name: "体育2", credits: 0.5, group: "全校体育课", type: "pe", midterm: false }
    ]
  }
];

const dayNames = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

const weeklySchedules = {
  fall: [
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "科学基础大课", periods: 3, prep: { math: 2 }, stamina: -4 },
      { name: "英语1", periods: 2, prep: { social: 1, english: 1 }, stamina: -2 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "大计基", periods: 2, prep: { computer: 2 }, stamina: -2 },
      { name: "习概", periods: 3, prep: { general: 1, social: 1 }, stamina: -3 }
    ],
    [
      { name: "体育", periods: 2, prep: { pe: 1 }, stamina: -3 },
      { name: "视听说", periods: 2, prep: { listening: 2 }, stamina: -3 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "航空航天概论", periods: 2, prep: { general: 1 }, stamina: -2 },
      { name: "科法", periods: 2, prep: { language: 1 }, stamina: -2 },
      { name: "科学基础习题", periods: 1, prep: { math: 1 }, stamina: -1 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "工程师导论", periods: 2, prep: { essay: 1 }, stamina: -2, weeks: [1, 2, 3, 5, 6, 7] },
      { name: "思政", periods: 3, prep: { general: 1, social: 1 }, stamina: -3 }
    ],
    [],
    []
  ],
  spring: [
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "数学分析", periods: 3, prep: { math: 2 }, stamina: -4 },
      { name: "英语2", periods: 2, prep: { social: 1, english: 1 }, stamina: -2 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "法数", periods: 2, prep: { mixed: 1, math: 1 }, stamina: -3 },
      { name: "纲要", periods: 3, prep: { general: 1, social: 1 }, stamina: -3 }
    ],
    [
      { name: "体育", periods: 2, prep: { pe: 1 }, stamina: -3 },
      { name: "视听说", periods: 2, prep: { listening: 2 }, stamina: -3 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "法物", periods: 2, prep: { mixed: 1, math: 1 }, stamina: -3 },
      { name: "科法", periods: 2, prep: { language: 1 }, stamina: -2 },
      { name: "法数法物习题", periods: 1, prep: { mixed: 1 }, stamina: -1 }
    ],
    [
      { name: "综合法语", periods: 3, prep: { language: 2 }, stamina: -4 },
      { name: "数学分析习题", periods: 1, prep: { math: 1 }, stamina: -1 },
      { name: "工业化学", periods: 3, prep: { general: 1, math: 1 }, stamina: -3, oddWeeksOnly: true }
    ],
    [],
    []
  ],
  besancon: [
    [
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 },
      { name: "听力训练", periods: 2, prep: { listening: 2 }, stamina: -3 }
    ],
    [
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 },
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 }
    ],
    [
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 },
      { name: "听力训练", periods: 2, prep: { listening: 2 }, stamina: -3 },
      { name: "工坊", periods: 2, prep: { social: 1, language: 1 }, stamina: -2 }
    ],
    [
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 },
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 }
    ],
    [
      { name: "综合法语小班", periods: 2, prep: { language: 2 }, stamina: -3 },
      { name: "出游准备", periods: 2, prep: { social: 1 }, stamina: -2 }
    ],
    [],
    []
  ]
};

const actionDefs = [
  { id: "english", title: "英语", desc: "报名四六级、训练听力与阅读、准备英语实践展示", run: () => englishDesk() },
  {
    id: "language",
    title: "法语小班和听力",
    desc: "练习听力与口语，法语基础增幅 +0.8；体力 −6，情绪 −3。",
    run: () => {
      bumpPrep("language", 1.4);
      bumpPrep("listening", 1);
      changeStats({ language: 0.8 }, -6, -3);
      log(activityLine("language"));
      nextWeek("study");
    }
  },
  {
    id: "math",
    title: "习题课与数理训练",
    desc: "练习数理题，数理基础增幅 +0.8；体力 −7，情绪 −3。",
    run: () => {
      bumpPrep("math", 1.5);
      bumpPrep("mixed", 1);
      changeStats({ math: 0.8 }, -7, -3);
      log(activityLine("math"));
      nextWeek("study");
    }
  },
  {
    id: "general",
    title: "大课听讲和刷题",
    desc: "航概/思政/工化/大计基准备 +；体力 -5，情绪 -2。",
    run: () => {
      bumpPrep("general", 2);
      bumpPrep("computer", 1);
      bumpPrep("essay", 1);
      changeStats({ research: 0.5, social: 0.5 }, -5, -2);
      log(activityLine("general"));
      nextWeek("study");
    }
  },
  {
    id: "social",
    title: "找同学互动",
    desc: "打开独立名单窗口：聊天、请教、辅导、约饭或特殊互动。",
    run: () => showSocialMenu()
  },
  {
    id: "corridor",
    title: "体能锻炼走廊",
    desc: "最多计 32 次；每天最多 3 次，一般要刷就走满。",
    run: () => showCorridorChoice()
  },
  {
    id: "workout",
    title: "自主锻炼打卡",
    desc: "总计 16 次，一周最多 4 次；每天打卡 1 次。",
    run: () => {
      if (state.pe.selfToday) return;
      const add = state.pe.self < 16 && state.pe.selfWeek < 4 ? 1 : 0;
      if (!add) {
        log(state.pe.self >= 16 ? "自主锻炼次数已经刷满，再练就是为了自己。" : "本周自主锻炼打卡已经 4 次，系统不再计入。");
        render();
        return;
      }
      state.pe.self += add;
      state.pe.selfToday = true;
      state.pe.selfWeek += add;
      bumpPrep("pe", 1);
      changeStats({ fitness: 0.8 }, -5, 2);
      log("你完成 1 次自主锻炼打卡。体测不会因此变轻，但数字看着顺眼。");
      nextWeek("sport");
    }
  },
  {
    id: "skip",
    title: "翘一节课",
    desc: "划掉今日一节课，撤销加成/消耗，行动槽 +1；点名仍会处理。",
    run: () => skipLecture()
  },
  {
    id: "rest",
    title: "摸鱼",
    desc: "体力 +12，情绪 +8；语言 -0.2，数理准备不涨。",
    run: () => {
      changeStats({ language: -0.2 }, 12, 8);
      log(activityLine("rest"));
      nextWeek();
    }
  },
  {
    id: "research",
    title: "发邮件找老师",
    desc: "尝试进课题组；大一以读论文、整理数据和跑脚本为主。",
    run: () => runResearchAction()
  },
  {
    id: "mentor",
    title: "找梦拓",
    desc: "向高一年级学长学姐问机制、排雷和学习/社会工作建议。",
    run: () => showMentorChoice()
  },
  {
    id: "league",
    title: "交入团申请书",
    desc: "未入团可申请；已入团会承担更多事务，奖惩都更明显。",
    run: () => runLeagueAction()
  },
  {
    id: "committee",
    title: "班委/学生工作",
    desc: "班委可组织团建、团会、串讲；学生会大一只能当干事打工。",
    run: () => showCommitteeWorkChoice()
  }
];

const besanconActionDefs = [
  {
    id: "besancon-study",
    title: "课后法语复盘",
    desc: "整理上午小班课和听力材料；法语准备与能力上升。",
    run: () => {
      bumpPrep("language", 1.2);
      bumpPrep("listening", 0.8);
      changeStats({ language: 0.9 }, -5, -1);
      log("你在宿舍把当天的表达重新写了一遍，Besançon 的 r 音还是很难装得自然。");
      nextWeek("french");
    }
  },
  {
    id: "besancon-workshop",
    title: "报名工坊",
    desc: "唱歌、读报纸、城市采访等；每周一次，偏社交和语言输出。",
    run: () => showBesanconWorkshopChoice()
  },
  {
    id: "besancon-city",
    title: "城里闲逛",
    desc: "恢复情绪，听真实法语；可能遇到奥运会相关活动。",
    run: () => doBesanconCityWalk()
  },
  {
    id: "besancon-trip",
    title: "周末出游",
    desc: "报名集体出游，或自己去巴黎；周末收益更高。",
    run: () => showBesanconTripChoice()
  },
  {
    id: "besancon-rest",
    title: "补觉摸鱼",
    desc: "恢复体力和情绪；不刷课业。",
    run: () => {
      changeStats({}, 16, 10);
      log("你在公寓补了一觉。窗外有人用很快的法语聊天，你选择明天再努力。");
      nextWeek();
    }
  }
];

const schlumbergerWords = [
  { fr: "gradient", zh: "梯度", wrong: ["行列式", "曲率"] },
  { fr: "divergence", zh: "散度", wrong: ["偏导数", "特征值"] },
  { fr: "rotationnel", zh: "旋度", wrong: ["通量", "极限"] },
  { fr: "équation différentielle", zh: "微分方程", wrong: ["差分数列", "矩阵方程"] },
  { fr: "valeur propre", zh: "特征值", wrong: ["本征函数", "初值"] },
  { fr: "moment cinétique", zh: "角动量", wrong: ["线动量", "冲量"] },
  { fr: "champ électrique", zh: "电场", wrong: ["磁通量", "电势能"] },
  { fr: "conservation de l'énergie", zh: "能量守恒", wrong: ["动量矩定理", "高斯公式"] },
  { fr: "développement limité", zh: "泰勒展开", wrong: ["级数收敛", "隐函数"] },
  { fr: "intégrale curviligne", zh: "曲线积分", wrong: ["面积分", "二重积分"] },
  { fr: "oscillateur harmonique", zh: "简谐振子", wrong: ["阻尼系数", "驻波节点"] },
  { fr: "quantité de mouvement", zh: "动量", wrong: ["功率", "转动惯量"] }
];

const baseAbility = 34;
let setupPoints = { language: 0, social: 0, math: 0, research: 0, fitness: 0 };
let state = null;

const els = {
  avatar: document.querySelector("#avatar"),
  playerName: document.querySelector("#playerName"),
  termLabel: document.querySelector("#termLabel"),
  recommendStatus: document.querySelector("#recommendStatus"),
  leagueStatus: document.querySelector("#leagueStatus"),
  meters: document.querySelector("#meters"),
  records: document.querySelector("#records"),
  importantEvents: document.querySelector("#importantEvents"),
  setupScreen: document.querySelector("#setupScreen"),
  gameScreen: document.querySelector("#gameScreen"),
  endingScreen: document.querySelector("#endingScreen"),
  nameInput: document.querySelector("#nameInput"),
  randomNameButton: document.querySelector("#randomNameButton"),
  leagueToggle: document.querySelector("#leagueToggle"),
  genderInputs: [...document.querySelectorAll("input[name='gender']")],
  pointsLeft: document.querySelector("#pointsLeft"),
  pointGrid: document.querySelector("#pointGrid"),
  startButton: document.querySelector("#startButton"),
  restartButton: document.querySelector("#restartButton"),
  semesterName: document.querySelector("#semesterName"),
  weekName: document.querySelector("#weekName"),
  weekNarrative: document.querySelector("#weekNarrative"),
  actionGrid: document.querySelector("#actionGrid"),
  choicePanel: document.querySelector("#choicePanel"),
  choiceTitle: document.querySelector("#choiceTitle"),
  choiceText: document.querySelector("#choiceText"),
  choiceButtons: document.querySelector("#choiceButtons"),
  courses: document.querySelector("#courses"),
  logList: document.querySelector("#logList"),
  expandImportantButton: document.querySelector("#expandImportantButton"),
  expandLogButton: document.querySelector("#expandLogButton"),
  feedModal: document.querySelector("#feedModal"),
  feedModalTitle: document.querySelector("#feedModalTitle"),
  feedModalBody: document.querySelector("#feedModalBody"),
  feedModalClose: document.querySelector("#feedModalClose"),
  socialModal: document.querySelector("#socialModal"),
  socialModalClose: document.querySelector("#socialModalClose"),
  socialSearchInput: document.querySelector("#socialSearchInput"),
  socialFilterSelect: document.querySelector("#socialFilterSelect"),
  socialModalList: document.querySelector("#socialModalList"),
  exchangeList: document.querySelector("#exchangeList"),
  relationshipList: document.querySelector("#relationshipList"),
  endingTitle: document.querySelector("#endingTitle"),
  endingText: document.querySelector("#endingText"),
  endingStats: document.querySelector("#endingStats"),
  endingRestartButton: document.querySelector("#endingRestartButton"),
  rosterList: document.querySelector("#rosterList"),
  dormList: document.querySelector("#dormList"),
  pePanel: document.querySelector("#pePanel")
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Number(value)));
}

function softCap(score, cap = 95, resistance = 0.35) {
  if (score <= cap) return score;
  return cap + (score - cap) * resistance;
}

function scoreBand(score, low = 70, high = 93) {
  return clamp(score, low, high);
}

function rand(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

function fmt(value, digits = 1) {
  if (value === null || value === undefined || value === "") return value;
  const number = Number(value);
  if (!Number.isFinite(number)) return value;
  const fixed = Number(number.toFixed(digits));
  return Number.isInteger(fixed) ? String(fixed) : fixed.toFixed(digits);
}

function cleanNumberText(value) {
  return String(value).replace(/-?\d+\.\d{3,}/g, (match) => fmt(Number(match)));
}

function cleanRenderedNumbers(root = document.body) {
  const walker = document.createTreeWalker(root, 4);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const parent = node.parentElement;
    if (!parent || ["SCRIPT", "STYLE", "TEXTAREA"].includes(parent.tagName)) return;
    const cleaned = cleanNumberText(node.nodeValue);
    if (cleaned !== node.nodeValue) node.nodeValue = cleaned;
  });
}

function roundedClamp(value, min = 0, max = 100, digits = 2) {
  return Number(clamp(value, min, max).toFixed(digits));
}

function pickedGender() {
  return els.genderInputs.find((input) => input.checked)?.value || "male";
}

function setupCost() {
  return Object.values(setupPoints).reduce((sum, value) => sum + value, 0) + (els.leagueToggle.checked ? 2 : 0);
}

function renderSetup() {
  const left = 12 - setupCost();
  els.pointsLeft.textContent = left;
  document.querySelectorAll("[data-preset]").forEach(el => el.setAttribute("aria-pressed", "false"));
  els.pointGrid.innerHTML = statDefs.map((stat) => {
    const n = setupPoints[stat.key];
    return `<div class="point-card" data-tone="${stat.key}">
      <div class="stat-icon">${icon(stat.icon)}</div>
      <div><strong>${stat.key === "language" ? "语言" : stat.name}</strong> <small>${stat.key === "language" ? "法语和英语的起点" : stat.desc}</small></div>
      <div class="point-controls">
        <button data-key="${stat.key}" data-delta="-1" aria-label="减少${stat.name}" ${n ? "" : "disabled"}>${icon("minus")}</button>
        <b>${n}</b>
        <button data-key="${stat.key}" data-delta="1" aria-label="增加${stat.name}" ${left && n < 8 ? "" : "disabled"}>${icon("plus")}</button>
      </div>
    </div>`;
  }).join("");
  lucide.createIcons();
}

function randomName() {
  const fixedNameKeys = fixedCharacters.map((character) => character.name.toLocaleLowerCase("fr-FR"));
  const pool = frenchNames[pickedGender()].filter((name) => !fixedNameKeys.includes(name.toLocaleLowerCase("fr-FR")));
  els.nameInput.value = pool[Math.floor(Math.random() * pool.length)];
}

function startGame(direct = false) {
  const name = els.nameInput.value.trim();
  const left = 12 - setupCost();
  if (!name) {
    els.nameInput.focus();
    return;
  }
  if (fixedCharacters.some((character) => character.name.toLocaleLowerCase("fr-FR") === name.toLocaleLowerCase("fr-FR"))) {
    flashStart("这个名字已经属于固定彩蛋角色。");
    return;
  }
  if (left !== 0) {
    flashStart(left > 0 ? "把剩余点数用完再开始。" : "点数超支了，减少一些分配。");
    return;
  }

  if (direct === true) return chooseFreshmanHistory();
  const gender = pickedGender();
  const stats = {};
  statDefs.forEach((stat) => {
    stats[stat.key] = baseAbility + setupPoints[stat.key] * 5;
  });

  stats.english = stats.language;
  const cohort = buildCohort({ name, gender, stats, league: els.leagueToggle.checked });
  const player = cohort.find((student) => student.isPlayer);
  const presentations = buildPresentationGroups(cohort);
  const socialMap = buildSocialMap(cohort, player);
  const mentor = buildMentor(gender);
  mentor.dorm = player.dorm;
  const classCommittees = buildClassCommittees(cohort);
  const studentUnion = buildStudentUnion(cohort);

  state = {
    name,
    gender,
    stats,
    stamina: clamp(58 + stats.fitness * 0.45, 0, maxStaminaFrom(stats.fitness)),
    mood: 62,
    languageLevel: "A1",
    term: 0,
    mode: "freshman",
    week: 1,
    day: 0,
    actionSlots: 0,
    classesToday: [],
    classEffectsToday: {},
    skippedClasses: {},
    attendance: { caught: 0, finalBanTerm: null },
    makeupQueue: [],
    makeupResults: [],
    cohort,
    playerId: player.id,
    teachingClass: player.classNo,
    socialMap,
    mentor,
    studentUnion,
    classCommittees,
    organization: {
      electionDone: false,
      nextBigMeetingWeek: rand(2, 3),
      nextSmallLeagueWeek: rand(2, 3),
      academicLastWeek: 0
    },
    romanceId: "",
    npcRomances: [],
    presentations,
    records: [],
    importantEvents: [],
    logs: [],
    assessments: {},
    projects: {
      gangyao: { topic: "", video: false, grouped: false },
      fengru: { joined: false, partner: "", notified: false, submitted: false, award: "" },
      newYear: { joined: false },
      lab: { joined: false, advisor: "", stage: "未进组", progress: 0, emails: 0 },
      schlumberger: { done: false, mode: "", rank: null, finalists: [] },
      grouping: { fallPreferredId: "", springPreferredId: "" },
      besancon: { offered: false, joined: false, completed: false, workshop: "", olympicSeen: false }
    },
    honors: { competition: 0, social: 0 },
    leagueApplication: { submitted: false, term: null, attempts: 0 },
    prep: { language: 0, listening: 0, math: 0, mixed: 0, general: 0, computer: 0, social: 0, essay: 0, pe: 0 },
    gradePenalty: 0,
    relationship: averageRelationship(socialMap),
    league: els.leagueToggle.checked,
    recommendation: true,
    repeated: false,
    transferApplied: false,
    pe: { corridor: 0, corridorToday: 0, self: 0, selfWeek: 0, proxy: 0, theory: false },
    flags: { transferAsked: false, springLayered: false }
  };

  els.setupScreen.classList.add("hidden");
  els.gameScreen.classList.remove("hidden");
  els.endingScreen.classList.add("hidden");
  initProgress();
  log(`老师在点名册上写下了你的法语名：“${name}，bienvenue !” 旁边是你的学号 ${player.id}。`);
  important("新生见面会", `你分到了 ${player.originalClass} 班，宿舍是${player.dorm}。下周一公布展示分组，可以提前认识几位同学。`);
  log(`你的梦拓是 ${mentor.name}（${mentor.id}），负责 ${mentor.dorm}。${mentor.name === "Mathéo" ? "他学习很强，可以帮你拆复习路线。" : "她擅长社会工作，可以帮你处理展示、答辩和组织事务。"}`);
  log("楼下贴出新的项目宣传，旧数字被擦得很干净，只剩几个人在饭卡充值机旁边低声比较。");
  enterDay(true);
  render();
  if (!freshmanReplay) refreshSaveSlots();
}

function flashStart(text) {
  notifyPlayer(text);
}

function buildCohort(playerConfig) {
  const cohort = [];
  const playerNameKey = (playerConfig?.name ?? state.name).toLocaleLowerCase("fr-FR");
  const fixedForRun = playerConfig ? fixedCharactersForPlayer(playerConfig.gender) : [];
  const fixedNameKeys = fixedCharacters.map((character) => character.name.toLocaleLowerCase("fr-FR"));
  const reservedSeniorNames = ["mathéo", "inès"];
  const maleNames = shuffle(frenchNames.male).filter((name) => {
    const key = name.toLocaleLowerCase("fr-FR");
    return key !== playerNameKey && !fixedNameKeys.includes(key) && !reservedSeniorNames.includes(key);
  });
  const femaleNames = shuffle(frenchNames.female).filter((name) => {
    const key = name.toLocaleLowerCase("fr-FR");
    return key !== playerNameKey && !fixedNameKeys.includes(key) && !reservedSeniorNames.includes(key);
  });
  let maleIndex = 0;
  let femaleIndex = 0;
  const exchangeNames = Object.fromEntries(Object.entries(exchangeFrenchNames).map(([gender, names]) =>
    [gender, shuffle(names.filter((name) => name.toLocaleLowerCase("fr-FR") !== playerNameKey))]));
  const playerSlot = playerConfig && resolvePlayerSlot(playerConfig, fixedForRun);

  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    for (let seat = 1; seat <= cohortConfig.seatsPerClass; seat += 1) {
      const isExchangeFrench = seat === cohortConfig.seatsPerClass;
      const gender = isExchangeFrench
        ? (classNo % 2 === 0 ? "female" : "male")
        : seat <= cohortConfig.chineseMalePerClass ? "male" : "female";
      const serial = (classNo - 1) * cohortConfig.seatsPerClass + seat;
      const id = (playerConfig ? "23241" : "24241") + String(serial).padStart(3, "0");
      const fixed = fixedForRun.find((character) => character.slot.classNo === classNo && character.slot.seat === seat);
      const isPlayer = Boolean(playerSlot && !isExchangeFrench && gender === playerConfig.gender && classNo === playerSlot.classNo && seat === playerSlot.seat);
      const npcName = fixed
        ? fixed.name
        : isExchangeFrench
          ? exchangeNames[gender].pop()
          : gender === "male" ? maleNames[maleIndex++] : femaleNames[femaleIndex++];
      const base = isPlayer ? playerConfig.stats : fixed ? { ...fixed.stats } : isExchangeFrench ? randomExchangeStats() : randomNpcStats();
      const frenchScore = predictFrenchWeighted(base, isPlayer);
      cohort.push({
        id,
        name: isPlayer ? playerConfig.name : npcName,
        gender,
        classNo,
        originalClass: classNo,
        layerClass: classNo,
        isPlayer,
        isExchangeFrench,
        fixedKey: fixed ? fixed.name : "",
        fixedTags: fixed ? fixed.tags : [],
        noRomance: Boolean(fixed?.noRomance),
        transferAfterFreshman: Boolean(fixed?.transferAfterFreshman),
        forceRoommate: Boolean(fixed?.forceRoommate),
        aiQuality: fixed ? fixedAiQuality(fixed.name) : rand(55, 105) / 100,
        stats: base,
        frenchFallScore: frenchScore,
        relationship: isPlayer ? 100 : rand(34, 66)
      });
    }
  }
  assignDorms(cohort);
  forceSimonRoommate(cohort);
  assignDormLeaders(cohort);
  forceSimonDormLeader(cohort);
  assignInitialLeagueMembers(cohort, Boolean(playerConfig?.league));
  return cohort;
}

function fixedCharactersForPlayer(playerGender) {
  return fixedCharacters.filter((character) => playerGender === "male" || character.name !== "Simon");
}

function randomNpcStats() {
  return {
    language: rand(38, 78),
    social: rand(35, 76),
    math: rand(38, 82),
    research: rand(34, 72),
    fitness: rand(32, 78)
  };
}

function randomExchangeStats() {
  return {
    language: rand(26, 48),
    social: rand(48, 78),
    math: rand(45, 82),
    research: rand(42, 78),
    fitness: rand(82, 98)
  };
}

function fixedAiQuality(name) {
  if (name === "Grégory") return 1.35;
  if (name === "Simon") return 0.82;
  return 1;
}

function resolvePlayerSlot(playerConfig, fixedForRun = fixedCharacters) {
  const slots = [];
  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    const seats = playerConfig.gender === "male"
      ? Array.from({ length: cohortConfig.chineseMalePerClass }, (_, index) => index + 1)
      : Array.from({ length: cohortConfig.chineseFemalePerClass }, (_, index) => cohortConfig.chineseMalePerClass + index + 1);
    for (const seat of seats) {
      const fixed = fixedForRun.some((character) => character.slot.classNo === classNo && character.slot.seat === seat);
      if (!fixed) slots.push({ classNo, seat });
    }
  }
  return slots[rand(0, slots.length - 1)] || (playerConfig.gender === "male" ? { classNo: 1, seat: 1 } : { classNo: 1, seat: cohortConfig.chineseMalePerClass + 1 });
}

function predictFrenchWeighted(stats, isPlayer) {
  return clamp(43 + stats.language * 0.55 + stats.social * 0.08 + rand(isPlayer ? -3 : -9, isPlayer ? 4 : 9));
}

function assignDorms(cohort) {
  ["male", "female"].forEach((gender) => {
    const list = cohort.filter((student) => student.gender === gender).sort((a, b) => a.id.localeCompare(b.id));
    // Keep an incomplete room away from the player, even for the final student ID.
    const tailSize = list.length % 4;
    if (tailSize && list.slice(-tailSize).some(s => s.isPlayer)) {
      list.splice(list.length - tailSize - 4, 0, ...list.splice(-tailSize));
    }
    list.forEach((student, index) => {
      student.dorm = `${gender === "male" ? "男" : "女"}-${Math.floor(index / 4) + 1}舍`;
      student.bed = (index % 4) + 1;
    });
  });
}

function assignDormLeaders(cohort) {
  const dorms = [...new Set(cohort.map((student) => student.dorm))];
  dorms.forEach((dorm) => {
    const members = cohort.filter((student) => student.dorm === dorm);
    const leader = members[rand(0, members.length - 1)];
    members.forEach((student) => {
      student.dormLeader = student.id === leader.id;
    });
  });
}

function forceSimonDormLeader(cohort) {
  const player = cohort.find((student) => student.isPlayer);
  const simon = cohort.find((student) => student.name === "Simon");
  if (!player || !simon || player.gender !== "male" || simon.dorm !== player.dorm) return;
  cohort
    .filter((student) => student.dorm === player.dorm)
    .forEach((student) => {
      student.dormLeader = student.id === simon.id;
    });
}

function assignInitialLeagueMembers(cohort, playerLeague) {
  const player = cohort.find((student) => student.isPlayer);
  cohort.forEach((student) => {
    student.league = false;
  });
  if (player) player.league = playerLeague;
  const targetLeague = Math.round(cohort.filter((student) => !student.isExchangeFrench).length * 0.75);
  const slots = Math.max(0, targetLeague - (playerLeague ? 1 : 0) + rand(-3, 2));
  const candidates = cohort
    .filter((student) => !student.isPlayer && !student.fixedKey && !student.isExchangeFrench)
    .sort((a, b) => (b.stats.social + b.stats.language * 0.15 + rand(-8, 8)) - (a.stats.social + a.stats.language * 0.15 + rand(-8, 8)));
  candidates.slice(0, slots).forEach((student) => {
    student.league = true;
  });
}

function buildMentor(gender) {
  if (gender === "male") {
    return {
      name: "Mathéo",
      id: `22241${String(rand(1, 40)).padStart(3, "0")}`,
      strength: "学习辅导",
      helpUsed: 0
    };
  }
  return {
    name: "Inès",
    id: `22241${String(rand(1, 40)).padStart(3, "0")}`,
    strength: "社会工作",
    helpUsed: 0
  };
}

function buildStudentUnion(cohort) {
  const candidates = cohort
    .filter((student) => !student.isPlayer && !student.fixedKey && !student.isExchangeFrench && !student.offices.length)
    .sort((a, b) => unionScore(b) - unionScore(a))
    .slice(0, 4);
  const roles = ["学习部干事", "文体部干事", "组织部干事", "宣传部干事"];
  return candidates.map((student, index) => ({
    id: student.id,
    name: student.name,
    role: roles[index]
  }));
}

function unionScore(student) {
  return student.stats.social * 0.52 + student.stats.language * 0.15 + student.stats.math * 0.12 + student.stats.research * 0.1 + rand(-8, 8);
}

function buildClassCommittees(cohort) {
  const committees = { big: {}, small: {} };
  const usedGlobal = new Set();
  committees.big.secretary = pickOfficer(cohort, "secretary", usedGlobal, { leagueOnly: true, role: "大班团支书" });
  committees.big.monitor = pickOfficer(cohort, "monitor", usedGlobal, { leagueOnly: false, role: "大班班长" });
  committees.big.academic = pickOfficer(cohort, "academic", usedGlobal, { leagueOnly: false, role: "大班学委" });
  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    const members = cohort.filter((student) => student.originalClass === classNo);
    committees.small[classNo] = {
      monitor: pickOfficer(members, "monitor", usedGlobal, { leagueOnly: false, role: `${classNo}班班长` }),
      secretary: pickOfficer(members, "secretary", usedGlobal, { leagueOnly: true, role: `${classNo}班团支书` }),
      academic: pickOfficer(members, "academic", usedGlobal, { leagueOnly: false, role: `${classNo}班学委` })
    };
  }
  applyOfficerFlags(cohort, committees);
  return committees;
}

function pickOfficer(pool, kind, used, options) {
  const candidates = pool
    .filter((student) => !student.isPlayer && !student.isExchangeFrench && !used.has(student.id) && (!options.leagueOnly || student.league))
    .sort((a, b) => officerScore(b, kind) - officerScore(a, kind));
  const picked = candidates[0] || pool.find((student) => !student.isPlayer && !student.isExchangeFrench && !used.has(student.id));
  if (!picked) return null;
  if (options.leagueOnly) picked.league = true;
  used.add(picked.id);
  return officerEntry(picked, options.role);
}

function officerEntry(student, role) {
  return { id: student.id, name: student.name, role };
}

function officerScore(student, kind) {
  const weights = {
    monitor: student.stats.social * 0.52 + student.stats.language * 0.12 + student.stats.math * 0.08,
    secretary: student.stats.social * 0.44 + student.stats.research * 0.14 + (student.league ? 18 : -30),
    academic: student.stats.math * 0.34 + student.stats.language * 0.22 + student.stats.social * 0.14
  };
  return (weights[kind] || student.stats.social) + rand(-10, 10);
}

function applyOfficerFlags(cohort, committees) {
  cohort.forEach((student) => {
    student.offices = [];
  });
  const add = (entry, scope, kind) => {
    if (!entry) return;
    const student = cohort.find((item) => item.id === entry.id);
    if (student) student.offices.push({ scope, kind, role: entry.role });
  };
  add(committees.big.monitor, "big", "monitor");
  add(committees.big.secretary, "big", "secretary");
  add(committees.big.academic, "big", "academic");
  Object.entries(committees.small).forEach(([classNo, roles]) => {
    add(roles.monitor, `small-${classNo}`, "monitor");
    add(roles.secretary, `small-${classNo}`, "secretary");
    add(roles.academic, `small-${classNo}`, "academic");
  });
}

function forceSimonRoommate(cohort) {
  const player = cohort.find((student) => student.isPlayer);
  const simon = cohort.find((student) => student.name === "Simon");
  if (!player || !simon || player.gender !== simon.gender || player.dorm === simon.dorm) return;
  const target = cohort.find((student) =>
    !student.isPlayer &&
    student.id !== simon.id &&
    !student.forceRoommate &&
    !student.fixedKey &&
    student.dorm === player.dorm
  );
  if (!target) return;
  const oldDorm = simon.dorm;
  const oldBed = simon.bed;
  simon.dorm = target.dorm;
  simon.bed = target.bed;
  target.dorm = oldDorm;
  target.bed = oldBed;
}

function buildSocialMap(cohort, player) {
  const map = {};
  cohort.forEach((student) => {
    if (student.isPlayer) return;
    let value = rand(30, 48);
    if (student.dorm === player.dorm) value += 22;
    if (student.originalClass === player.originalClass) value += 12;
    if (student.gender === player.gender) value += 4;
    if (student.name === "Simon") value += 16;
    if (student.name === "Grégory") value += 4;
    map[student.id] = clamp(value, 0, 100);
  });
  return map;
}

function getRelationship(id) {
  return state.socialMap[id] ?? 45;
}

function setRelationship(id, value) {
  if (!id || id === state.playerId) return;
  state.socialMap[id] = Number(clamp(value, 0, 100).toFixed(2));
  syncRelationshipState();
}

function adjustRelationship(id, delta) {
  setRelationship(id, getRelationship(id) + delta);
}

function adjustRelationships(ids, delta) {
  ids.forEach((id) => adjustRelationship(id, delta));
}

function averageRelationship(map = state.socialMap) {
  const values = Object.values(map);
  if (!values.length) return 48;
  return Number(clamp(values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(2));
}

function syncRelationshipState() {
  if (state) state.relationship = averageRelationship();
}

function advanceNpcDay() {
  getNpcs().forEach((student) => {
    const q = student.aiQuality || 0.8;
    const roll = Math.random();
    student.stats.english = roundedClamp(student.stats.english + (roll < 0.18 ? 0.16*q : -0.02));
    if (student.name === "Grégory") {
      student.stats.math = clamp(student.stats.math + 0.26, 0, 120);
      student.stats.language = clamp(student.stats.language + 0.18);
      student.stats.research = clamp(student.stats.research + 0.14);
      applyNpcOrganizationGrowth(student, q);
      return;
    }
    if (student.name === "Simon") {
      student.stats.fitness = clamp(student.stats.fitness + 0.14);
      student.stats.social = clamp(student.stats.social + 0.08);
      if (roll < 0.35) student.stats.language = clamp(student.stats.language - 0.04);
      applyNpcOrganizationGrowth(student, q);
      return;
    }
    const focus = roll < 0.32 ? "language" : roll < 0.6 ? "math" : roll < 0.78 ? "social" : roll < 0.92 ? "research" : "fitness";
    student.stats[focus] = clamp(student.stats[focus] + 0.12 * q);
    if (q > 0.95 && (focus === "language" || focus === "math")) {
      student.stats[focus] = clamp(student.stats[focus] + 0.08 * q);
    }
    applyNpcOrganizationGrowth(student, q);
  });
}

function applyNpcOrganizationGrowth(student, q) {
  if (student.offices?.some((office) => office.kind === "monitor" || office.kind === "secretary")) {
    student.stats.social = roundedClamp(student.stats.social + 0.04 * q);
  }
  if (student.offices?.some((office) => office.kind === "academic")) {
    student.stats.math = roundedClamp(student.stats.math + 0.035 * q);
    student.stats.language = roundedClamp(student.stats.language + 0.025 * q);
  }
  if (state.studentUnion?.some((member) => member.id === student.id)) {
    student.stats.social = roundedClamp(student.stats.social + 0.03 * q);
    student.stats.research = roundedClamp(student.stats.research + 0.02 * q);
  }
}

function buildPresentationGroups(cohort) {
  const byId = [...cohort].sort((a, b) => a.id.localeCompare(b.id));
  const chineseById = byId.filter((student) => !student.isExchangeFrench);
  const english1 = [];
  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    english1.push(...balancedGroups(byId.filter((student) => student.originalClass === classNo), 2).map((group) => group.map((student) => student.id)));
  }
  return {
    xigai: balancedGroups(chineseById, 4).map((group) => group.map((student) => student.id)),
    sizheng: balancedGroups(chineseById, 8).map((group) => group.map((student) => student.id)),
    english1,
    english2: [],
    gangyao: []
  };
}

function balancedGroups(list, targetSize) {
  if (!list.length) return [];
  const groupCount = Math.max(1, Math.floor(list.length / targetSize));
  const baseSize = Math.floor(list.length / groupCount);
  let extra = list.length % groupCount;
  const groups = [];
  let index = 0;
  for (let groupIndex = 0; groupIndex < groupCount; groupIndex += 1) {
    const size = baseSize + (extra > 0 ? 1 : 0);
    extra -= extra > 0 ? 1 : 0;
    groups.push(list.slice(index, index + size));
    index += size;
  }
  return groups;
}

function ensureEnglish2Groups() {
  if (state.presentations.english2.length) return;
  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    state.presentations.english2.push(
      state.cohort
        .filter((student) => (student.isExchangeFrench ? student.originalClass : student.layerClass) === classNo)
        .sort((a, b) => a.id.localeCompare(b.id))
        .map((student) => student.id)
    );
  }
}

function maxStaminaFrom(fitness) {
  return clamp(62 + fitness * 0.55, 55, 122);
}

function maxStamina() {
  return maxStaminaFrom(state.stats.fitness);
}

function changeStats(delta, staminaDelta, moodDelta) {
  Object.entries(delta).forEach(([key, value]) => {
    const adjustedValue = key === "social" && value > 0 ? value * 1.35 : value;
    adjustAbilityDirect(key, adjustedValue);
  });
  state.stamina = clamp(state.stamina + staminaDelta, 0, maxStamina());
  state.mood = clamp(state.mood + moodDelta);
}

function bumpPrep(key, amount) {
  state.prep[key] = Number(clamp((state.prep[key] || 0) + amount, 0, 36).toFixed(2));
}

function log(message) {
  if (!state || state.isFreshmanAI) return;
  const prefix = `${currentTerm().name} 第 ${state.week} 周 · ${dayNames[state.day]}`;
  state.logs.unshift(cleanNumberText(`${prefix}：${message}`));
  state.logs = state.logs.slice(0, 30);
}

function important(title, detail, options = {}) {
  if (!state || state.isFreshmanAI) return;
  const nextEvent = {
    key: options.key || "",
    title: cleanNumberText(title),
    detail: cleanNumberText(detail),
    week: options.week || `${currentTerm().name} 第 ${state.week} 周`,
    level: options.level || "normal"
  };
  if (nextEvent.key) state.importantEvents = state.importantEvents.filter(entry => entry.key !== nextEvent.key);
  state.importantEvents.unshift(nextEvent);
  log(`【重要】${title}：${detail}`);
}

function nextWeek(activity) {
  passiveDecay();
  if (state.isFreshmanAI) {
    if (activity) trackActivity(activity);
    return; // The cohort clock advances after everyone has acted.
  }
  if (!freshmanReplay) reportAction();
  if (activity) trackActivity(activity);
  state.actionSlots = Math.max(0, state.actionSlots - 1);
  if (state.actionSlots > 0) {
    render();
    return;
  }
  advanceCalendar();
}

function advanceCalendar() {
  advanceNpcDay();
  nightlyRecovery();
  state.day += 1;
  if (state.day > 6) {
    state.day = 0;
    state.week += 1;
    state.pe.selfWeek = 0;
  }
  enterDay(false);
}

function nightlyRecovery() {
  const weekendBonus = state.day >= 5 ? 8 : 0;
  state.stamina = clamp(state.stamina + 16 + state.stats.fitness * 0.06 + weekendBonus, 0, maxStamina());
  state.mood = clamp(state.mood + 3 + (state.romanceId ? 1 : 0) + (weekendBonus ? 2 : 0));
}

function passiveDecay() {
  state.stats.language = roundedClamp(state.stats.language - 0.15);
  state.stats.english = roundedClamp(state.stats.english - 0.02);
  if (state.stamina < 25) state.mood = clamp(state.mood - 2);
}

function enterDay(initial) {
  state.pe.corridorToday = 0;
  state.pe.selfToday = false;
  if (state.mode === "besancon" && state.week > 4) return finishBesanconMode();
  state.actionSlots = dailyFreeSlots();
  applyClassScheduleForToday();
  if (state.mode === "besancon") {
    if (!checkBesanconGates()) render();
    return;
  }
  if (state.term === 2) syncFreshmen();
  if (state.week === finalFinishWeek() && state.day === 6) return closeSemester();
  sitExams();
  if (runColleDay(continueDay)) return;
  continueDay();
}

function continueDay() {
  if (runDailyCourseEvents()) return;
  if (progressEvents()) {
    render();
    return;
  }
  runAmbientCampusEvent();
  runOrganizationDuties();
  if (checkCalendarGates()) return;
  if (afternoonInvitation()) return;
  if (runTutorInvitation()) return;
  render();
}

function dailyFreeSlots() {
  if (state.mode === "besancon" && state.week === 4 && state.day >= 5) return 1;
  if (state.mode === "besancon") return state.day >= 5 ? 3 : 2;
  if (isExamPeriod()) return 1;
  if (isHolidayWeek()) return 3;
  if (state.day >= 5) return 3;
  return state.day === 2 ? 3 : 2;
}

function applyClassScheduleForToday(classes = getTodayClasses()) {
  state.classesToday = classes;
  state.classEffectsToday = {};
  if (!state.classesToday.length) {
    if (isHolidayWeek()) log(`${dayNames[state.day]}：国庆假期，没有课。`);
    return;
  }
  const moodPenalty = Math.max(0, state.classesToday.length - 2);
  const moodPerCourse = state.classesToday.length ? -moodPenalty / state.classesToday.length : 0;
  state.classesToday.forEach((course) => {
    const key = classKey(course);
    // Store actual gains, not nominal ones: skipping a capped class must not subtract extra points.
    const before = { prep: { ...state.prep }, stats: { ...state.stats }, stamina: state.stamina, mood: state.mood, quiz: state.assessments.frenchQuizBonus || 0 };
    const gains = courseAbilityDeltas(course);
    const prepDelta = {}, statsDelta = {};
    for (const [k,v] of Object.entries(course.prep || {})) {
      bumpPrep(k, v);
      prepDelta[k] = state.prep[k] - before.prep[k];
    }
    for (const [k,v] of Object.entries(gains)) {
      adjustAbilityDirect(k, v);
      statsDelta[k] = state.stats[k] - before.stats[k];
    }
    state.stamina = clamp(state.stamina + (course.stamina || 0) * 0.6, 0, maxStamina());
    state.mood = clamp(state.mood + moodPerCourse);
    maybeRunFrenchQuiz(course);
    state.classEffectsToday[key] = {
      prepDelta, statsDelta, staminaDelta: state.stamina - before.stamina,
      moodDelta: state.mood - before.mood, quizDelta: (state.assessments.frenchQuizBonus || 0) - before.quiz
    };
  });
  log(`${dayNames[state.day]}上课：${state.classesToday.map((course) => course.name).join("、")}。`);
  if (classAttention() < 0.48 && Math.random() < 0.35) {
    log("今天上课明显有点飘，老师讲过的东西进了笔记，但没完全进脑子。");
  }
}

function classKey(course, term = state.term, week = state.week, day = state.day) {
  return `${term}:${week}:${day}:${course.name}`;
}

function classAttention() {
  return clamp(0.34 + (state.stamina / maxStamina()) * 0.38 + state.mood * 0.003 + averagePrepPressure() * 0.012, 0.25, 1.08);
}

function averagePrepPressure() {
  const values = Object.values(state.prep);
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function courseAbilityDeltas(course) {
  const attention = classAttention();
  const gain = (base) => base * course.periods * attention;
  const deltas = {};
  const add = (key, value) => {
    deltas[key] = (deltas[key] || 0) + value;
  };
  if (course.prep?.language) add("language", gain(0.035));
  if (course.prep?.english) add("english", gain(0.085));
  if (course.prep?.listening) add("language", gain(0.045));
  if (course.prep?.math) add("math", gain(0.04));
  if (course.prep?.mixed) {
    add("math", gain(0.032));
    add("language", gain(0.025));
  }
  if (course.prep?.computer || course.prep?.essay) add("research", gain(0.03));
  if (course.prep?.social || course.prep?.general) add("social", gain(0.02));
  if (course.prep?.pe) add("fitness", gain(0.035));
  return deltas;
}

function growthFactor(key) {
  return clamp(1 - (state.stats[key] - 60) * 0.025, 0.15, 1);
}

function frenchBoostActive() {
  return Boolean(state.flags.frenchBoost && state.term >= 1 && state.term <= 5);
}

function adjustAbilityDirect(key, delta) {
  const floor = key === "social" ? baseAbility : 0;
  const bonus = key === "language" && frenchBoostActive() ? 2 : 1;
  state.stats[key] = roundedClamp(state.stats[key] + delta * (delta > 0 ? growthFactor(key) * bonus : 1), floor);
}

function maybeRunFrenchQuiz(course) {
  const frenchClass = isMandatoryRollCall(course);
  if (!frenchClass || Math.random() >= 0.08) return 0;
  const preparedness = state.stats.language * 0.55 + (state.prep.language + state.prep.listening) * 0.55 + state.mood * 0.08 + rand(-12, 10);
  const delta = preparedness >= 72 ? 1.1 : preparedness >= 60 ? 0.3 : -0.7;
  state.assessments.frenchQuizBonus = clamp((state.assessments.frenchQuizBonus || 0) + delta, -3, 5);
  log(`${course.name} 临时小测：${delta > 0 ? "答得还行，平时分略微抬高。" : "听写卡住了，平时分被轻轻敲了一下。"}`);
  return delta;
}

function runAmbientCampusEvent() {
  if (isExamPeriod()) return;
  const key = `ambient-${state.term}-${state.week}-${state.day}`;
  if (state.flags[key]) return;
  state.flags[key] = true;
  const socialEnough = state.relationship >= 45 || state.stats.social >= 48;
  const chance = socialEnough ? 1 : 0.28;
  if (Math.random() > chance) return;
  log(nextAnecdote());
}

function runOrganizationDuties() {
  if (state.day !== 0 || isExamPeriod()) return;
  const offices = playerOffices();
  if (offices.some((office) => office.scope === "big") && state.week >= state.organization.nextBigMeetingWeek) {
    state.actionSlots = Math.max(0, state.actionSlots - 1);
    state.stamina = clamp(state.stamina - 4, 0, maxStamina());
    state.organization.nextBigMeetingWeek = state.week + rand(2, 3);
    const bonus = officerPrestigePotential();
    if (bonus > 0) state.honors.social += bonus;
    log(`大班班委会刷新：你被拉去开会，占用 1 个行动槽。${bonus > 0 ? `因为你本来表现不差，荣誉评选可见度 +${fmt(bonus)}。` : "基础表现不够时，干部头衔不会自动变成奖项。"}`);
  }
  if (offices.some((office) => office.scope.startsWith("small-") && office.kind === "secretary") && state.week >= state.organization.nextSmallLeagueWeek) {
    state.actionSlots = Math.max(0, state.actionSlots - 1);
    state.stamina = clamp(state.stamina - 3, 0, maxStamina());
    state.organization.nextSmallLeagueWeek = state.week + rand(2, 3);
    state.honors.social += state.stats.social >= 62 ? 0.25 : 0.05;
    log("小班团支书团会：你组织了一次团会，占用 1 个行动槽，体力略降。");
  }
  if (offices.some((office) => office.kind === "academic") && state.organization.academicLastWeek !== state.week) {
    state.organization.academicLastWeek = state.week;
    state.stamina = clamp(state.stamina - 2, 0, maxStamina());
    log("学委周常：你多耗了一点体力整理作业和提醒 ddl。可以主动组织串讲换取学习与社交收益。");
  }
}

function playerOffices() {
  if (state.isFreshmanAI) return state.offices;
  return getPlayer().offices || [];
}

function officerPrestigePotential() {
  const base = state.stats.social * 0.34 + state.stats.language * 0.14 + state.stats.math * 0.14 + state.relationship * 0.16 + state.honors.competition * 2;
  if (base < 62) return 0;
  return clamp((base - 62) / 28, 0, 1.2);
}

function getTodayClasses() {
  return lessonsOn(state.day);
}

function isHolidayWeek() {
  if (state.mode === "besancon") return false;
  return state.term === 0 && state.week === 4;
}

function midtermWeek() {
  return state.term === 0 ? 10 : 9;
}

function finalStartWeek() {
  return state.term === 1 ? 17 : 18;
}

function finalFinishWeek() {
  return finalStartWeek() + 1;
}

function isExamPeriod() {
  if (state.mode === "besancon") return false;
  return state.week === midtermWeek() || state.week >= finalStartWeek();
}

function checkCalendarGates() {
  if (state.day !== 0) return false;
  if (state.week === 1 && state.makeupQueue.some((item) => !item.resolved && item.targetTerm === state.term)) {
    showMakeupChoice();
    return true;
  }
  if (runPresentationEvents()) return true;

  if (state.term === 1 && state.week === 4 && !state.flags.transferAsked) {
    state.flags.transferAsked = true;
    showChoice("大一下转专业申请", "窗口只开一次。有人把申请表交到隔壁楼，有人继续背 futur antérieur。", [
      {
        label: "申请转专业",
        result: "继续读完大一下并结算，学期末再离开",
        run: () => {
          state.transferApplied = true;
          state.mood = clamp(state.mood + 4);
          log("你提交了转专业申请。流程不会让你立刻消失，大一下的课、展示和期末仍要走完。");
          important("转专业申请", "申请已提交；本学期继续完成课程和结算，学期末再确认去向。", { level: "urgent" });
          hideChoice();
          render();
        }
      },
      { label: "留下", run: () => { hideChoice(); log("你关闭转专业申请，决定先把大一读完。"); render(); } }
    ]);
    render(false);
    return true;
  }

  if (state.term === 1 && state.week === 9 && !state.projects.besancon.offered) {
    state.projects.besancon.offered = true;
    showBesanconSignupChoice();
    return true;
  }

  if (state.week === finalStartWeek() && !state.flags[`final-start-${state.term}`]) {
    state.flags[`final-start-${state.term}`] = true;
    log(`第 ${finalStartWeek()} 周，期末开始。复习资料、群公告和打印店队伍同时变长。`);
    important("期末开始", `第 ${finalStartWeek()}-${finalFinishWeek()} 周进入期末。`, { level: "urgent" });
  }

  return false;
}

function runPresentationEvents() {
  if (!state.flags.presentationEvents) state.flags.presentationEvents = {};
  const key = `${state.term}:${state.week}`;
  if (state.flags.presentationEvents[key]) return false;
  state.flags.presentationEvents[key] = true;

  if (state.term === 0 && state.week === 1) {
    if (!state.organization.electionDone) {
      showOpeningElectionChoice();
      return true;
    }
  }
  if (state.term === 0 && state.week === 2 && !state.flags.fallPresentationGrouping) {
    state.flags.fallPresentationGrouping = true;
    showPresentationGroupingChoice("fall");
    return true;
  }
  if (state.week === 3) {
    runClubFair();
  }
  if (state.term === 0 && state.week === 10) {
    log("思政展示临近提醒：期中后各组开始上场；除了 PPT，还要交一个视频。");
  }
  if ([0,2].includes(state.term) && state.week === 13) {
    important("新年晚会 · 节目征集","下周一晚小礼堂见。可以和同学一起报名表演，也可以坐在台下看节目。",{key:"gala:"+state.term});
  }
  if ([0,2].includes(state.term) && state.week === 14) {
    showNewYearChoice();
    return true;
  }
  if (state.term === 1 && state.week === 2 && !state.flags.springPresentationGrouping) {
    state.flags.springPresentationGrouping = true;
    showPresentationGroupingChoice("spring");
    return true;
  }
  if (state.term === 1 && state.week === 3 && !state.projects.fengru.notified) {
    state.projects.fengru.notified = true;
    showFengruJoinChoice();
    return true;
  }
  if (state.term === 1 && state.week === 10) {
    runFengruSubmission();
  }
  if (state.term === 1 && state.week === 12) {
    runFengruDefense();
  }
  if (state.week === 10) {
    if (runLeagueDefense()) return true;
  }
  return false;
}

function showPresentationGroupingChoice(scope) {
  const player = getPlayer();
  const candidates = getNpcs()
    .filter((student) => scope === "fall" ? !student.transferred : student.layerClass === state.teachingClass || student.originalClass === player.originalClass)
    .sort((a, b) => groupingCandidateScore(b, scope) - groupingCandidateScore(a, scope))
    .slice(0, 9);
  const title = scope === "fall" ? "展示分组倾向" : "大一下展示分组倾向";
  const text = scope === "fall"
    ? "第一周结束后，习概、英语1、科学基础物理展示的安排才正式公布。你可以先写一个想同组的人；这不是强制指定，但社交能力和好感会让倾向更容易实现。"
    : "大一下第一周结束后，纲要和英语2展示开始安排。英语2按小班，纲要可以自由组队；你可以先表达一个同组倾向。";
  showChoice(title, text, [
    ...candidates.map((student) => ({
      label: `倾向 ${student.name}`,
      result: `${student.id} / 好感 ${fmt(getRelationship(student.id))} / ${relationshipTags(student, player).join("、")}`,
      run: () => completePresentationGrouping(scope, student.id)
    })),
    {
      label: "不指定",
      result: "按系统分组；只公布排期",
      run: () => completePresentationGrouping(scope, "")
    }
  ]);
  render(false);
}

function groupingCandidateScore(student, scope) {
  const player = getPlayer();
  return getRelationship(student.id)
    + (student.dorm === player.dorm ? 18 : 0)
    + (student.originalClass === player.originalClass ? 12 : 0)
    + (scope === "spring" && student.layerClass === state.teachingClass ? 12 : 0)
    + student.stats.social * 0.08
    + student.stats.language * 0.04
    + student.stats.math * 0.04;
}

function completePresentationGrouping(scope, preferredId) {
  if (scope === "fall") {
    state.projects.grouping.fallPreferredId = preferredId;
    const results = applyFallGroupingPreference(preferredId);
    announceFallPresentations(results, preferredId);
    hideChoice();
    render();
    return;
  }
  state.projects.grouping.springPreferredId = preferredId;
  const result = applySpringGroupingPreference(preferredId);
  announceSpringPresentations(result, preferredId);
  hideChoice();
  showGangyaoChoice();
}

function groupingPreferenceAccepted(student) {
  if (!student) return false;
  const chance = clamp(0.62 + state.stats.social * 0.0026 + getRelationship(student.id) * 0.0024 + (student.dorm === getPlayer().dorm ? 0.04 : 0), 0.62, 0.9);
  return Math.random() < chance;
}

function applyFallGroupingPreference(preferredId) {
  const preferred = state.cohort.find((student) => student.id === preferredId);
  const accepted = groupingPreferenceAccepted(preferred);
  const results = { accepted, xigai: false, sizheng: false, english1: false };
  if (accepted) {
    results.xigai = rebuildPlayerGroup("xigai", preferredId, 4, (student) => !student.isExchangeFrench);
    results.sizheng = rebuildPlayerGroup("sizheng", preferredId, 8, (student) => !student.isExchangeFrench);
    results.english1 = rebuildEnglish1Group(preferredId);
  }
  return results;
}

function applySpringGroupingPreference(preferredId) {
  ensureEnglish2Groups();
  const preferred = state.cohort.find((student) => student.id === preferredId);
  const accepted = groupingPreferenceAccepted(preferred);
  if (accepted && preferred && preferred.layerClass === state.teachingClass) {
    state.honors.social += 0.1;
    adjustRelationship(preferred.id, 2);
  }
  scheduleOwnPresentationNotice("english2");
  return { accepted };
}

function rebuildPlayerGroup(kind, preferredId, size, poolFilter) {
  const originalIndex = Math.max(0, findPlayerGroupIndex(kind));
  const playerId = state.playerId;
  const preferred = state.cohort.find((student) => student.id === preferredId && poolFilter(student));
  const flat = state.presentations[kind].flat();
  const used = new Set([playerId]);
  const ownGroup = [playerId];
  if (preferred && preferred.id !== playerId) {
    ownGroup.push(preferred.id);
    used.add(preferred.id);
  }
  const pool = state.cohort
    .filter((student) => !student.isPlayer && poolFilter(student) && !used.has(student.id))
    .sort((a, b) => groupingCandidateScore(b, "fall") - groupingCandidateScore(a, "fall"));
  while (ownGroup.length < size && pool.length) {
    const picked = pool.shift();
    ownGroup.push(picked.id);
    used.add(picked.id);
  }
  const remaining = flat.filter((id) => !used.has(id));
  const groups = chunkIds(remaining, size);
  groups.splice(Math.min(originalIndex, groups.length), 0, ownGroup);
  state.presentations[kind] = groups;
  return Boolean(preferred && ownGroup.includes(preferred.id));
}

function rebuildEnglish1Group(preferredId) {
  const player = getPlayer();
  const preferred = state.cohort.find((student) => student.id === preferredId && student.originalClass === player.originalClass);
  const groups = [];
  for (let classNo = 1; classNo <= cohortConfig.classes; classNo += 1) {
    const classIds = state.cohort
      .filter((student) => student.originalClass === classNo)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((student) => student.id);
    if (classNo !== player.originalClass) {
      groups.push(...chunkIds(classIds, 2));
      continue;
    }
    const partner = preferred || state.cohort
      .filter((student) => !student.isPlayer && student.originalClass === classNo)
      .sort((a, b) => groupingCandidateScore(b, "fall") - groupingCandidateScore(a, "fall"))[0];
    const ownPair = [state.playerId, partner.id];
    const rest = classIds.filter((id) => !ownPair.includes(id));
    groups.push(ownPair, ...chunkIds(rest, 2));
  }
  state.presentations.english1 = groups;
  return Boolean(preferred);
}

function chunkIds(ids, size) {
  return balancedGroups(ids, size);
}

function announceFallPresentations(results, preferredId) {
  const preferred = state.cohort.find((student) => student.id === preferredId);
  log("第一周结束后，展示安排正式公布：习概从第 3 周开始，英语1按小班双人展示，科学基础物理展示按班级，思政期中后开始。");
  if (preferred) {
    log(results.accepted
      ? `你的分组倾向生效了一部分：你更容易和 ${preferred.name} 出现在同组任务里。`
      : `你写了想和 ${preferred.name} 一组，但最后分组没有完全按这个走。`);
  }
  scheduleOwnPresentationNotice("xigai");
  scheduleOwnPresentationNotice("english1");
  scheduleOwnPresentationNotice("sciencePhysics");
  scheduleOwnPresentationNotice("sizheng");
  important("展示分组公布", fallGroupingSummary(), { key: "presentation:fall-grouping", level: "urgent" });
}

function announceSpringPresentations(result, preferredId) {
  ensureEnglish2Groups();
  const preferred = state.cohort.find((student) => student.id === preferredId);
  log("大一下第一周结束后，纲要和英语2展示安排公布：英语2按分层小班一起做，纲要需要你自己完成自由组队和选题。");
  if (preferred) {
    log(result.accepted ? `你先表达了想和 ${preferred.name} 合作的倾向，后续自由组队会更容易开口。` : `你想找 ${preferred.name} 合作，但对方这段时间也有自己的安排。`);
  }
  scheduleOwnPresentationNotice("english2");
  important("大一下展示公告", "英语2按小班展示；纲要自由组队，接下来选择题目和是否拍视频。", { key: "presentation:spring-grouping", level: "urgent" });
}

function fallGroupingSummary() {
  const line = (kind) => {
    const groupIndex = findPlayerGroupIndex(kind);
    const group = state.presentations[kind]?.[groupIndex] || [];
    return `${presentationLabel(kind)}第 ${groupIndex + 1} 组：${group.map((id) => state.cohort.find((student) => student.id === id)?.name || id).join("、")}`;
  };
  return `${line("xigai")}；${line("english1")}；${line("sizheng")}。`;
}

function runDailyCourseEvents() {
  if (runScheduledSchlumbergerEvent()) return true;
  runScheduledPresentationResults();
  return false;
}

function runScheduledSchlumbergerEvent() {
  if (state.term !== 1 || state.week !== 4 || state.day !== 2 || state.projects.schlumberger.done) return false;
  showSchlumbergerCupChoice();
  return true;
}

function runScheduledPresentationResults() {
  scheduledPresentationEventsForToday().forEach((event) => {
    const key = `presentation-done:${state.term}:${event.kind}:${event.groupIndex}:${state.week}:${state.day}`;
    if (state.flags[key]) return;
    state.flags[key] = true;
    if (event.kind === "sciencePhysics") {
      runSciencePhysicsPresentation();
      return;
    }
    const group = state.presentations[event.kind]?.[event.groupIndex];
    if (!group?.length) return;
    const own = group.includes(state.playerId);
    const score = own ? getPresentationScore(event.kind) : getNpcPresentationScore(event.kind, event.groupIndex);
    const names = group.map((id) => state.cohort.find((student) => student.id === id)?.name || id).join("、");
    const label = presentationLabel(event.kind);
    if (own) {
      const extra = event.kind === "xigai" && score >= 34 ? "创新性 idea 被老师追问了两句，但没有翻车。" : event.kind === "sizheng" ? "PPT 和视频都交上去了。" : event.kind === "gangyao" ? "自由组队的坑基本填上了。" : "展示总算没有变成逐字念稿。";
      log(`${label}轮到你们组：${names}。展示分 ${score}。${extra}`);
      important(label, `已展示；组员：${names}；展示分 ${score}。`, { key: presentationImportantKey(event.kind), level: "urgent" });
    } else {
      log(`${label}第 ${event.groupIndex + 1} 组展示结束：${names}；展示分 ${score}。`);
    }
  });
}

function scheduledPresentationEventsForToday() {
  const events = [];
  ["xigai", "sizheng", "english1", "english2", "gangyao"].forEach((kind) => {
    const groups = state.presentations[kind] || [];
    groups.forEach((group, index) => {
      const slot = presentationSlot(kind, index);
      if (slot && slot.term === state.term && slot.week === state.week && slot.day === state.day) {
        events.push({ kind, groupIndex: index });
      }
    });
  });
  const scienceSlot = presentationSlot("sciencePhysics", 0);
  if (scienceSlot.term === state.term && scienceSlot.week === state.week && scienceSlot.day === state.day) {
    events.push({ kind: "sciencePhysics", groupIndex: 0 });
  }
  return events;
}

function presentationSlot(kind, groupIndex = 0) {
  if (kind === "xigai") return { term: 0, week: [3,5,6,7,8,9,11,12,13][Math.floor(groupIndex / 2)], day: 1, course: "习概" };
  if (kind === "sizheng") return { term: 0, week: 11 + Math.floor(groupIndex / 2), day: 4, course: "思政" };
  if (kind === "english1") {
    const groupsPerClass = Math.max(1, Math.floor(cohortConfig.seatsPerClass / 2));
    return { term: 0, week: [5,6,7,8,9,11][groupIndex % groupsPerClass], day: 0, course: "英语1" };
  }
  if (kind === "english2") return { term: 1, week: 6, day: 0, course: "英语2" };
  if (kind === "gangyao") return { term: 1, week: [5,6,7,8,10][Math.floor(groupIndex / 2)], day: 1, course: "纲要" };
  if (kind === "sciencePhysics") return { term: 0, week: 11, day: 0, course: "科学基础大课" };
  return null;
}

function presentationImportantKey(kind) {
  return `presentation:${kind}`;
}

function scheduleOwnPresentationNotice(kind) {
  let groupIndex = kind === "sciencePhysics" ? 0 : findPlayerGroupIndex(kind);
  if (kind === "english2" && groupIndex < 0) {
    ensureEnglish2Groups();
    groupIndex = findPlayerGroupIndex(kind);
  }
  if (kind !== "sciencePhysics" && groupIndex < 0) return;
  const slot = presentationSlot(kind, groupIndex);
  if (!slot) return;
  const group = kind === "sciencePhysics"
    ? state.cohort.filter((student) => student.originalClass === getPlayer().originalClass).map((student) => student.id)
    : state.presentations[kind]?.[groupIndex] || [];
  const names = group.map((id) => state.cohort.find((student) => student.id === id)?.name || id).join("、");
  const label = presentationLabel(kind);
  important(`${label}排期`, `${slot.week} 周${dayNames[slot.day]} ${slot.course}；第 ${groupIndex + 1} 组；组员：${names}；待展示。`, {
    key: presentationImportantKey(kind),
    week: `${currentTerm().name} 第 ${state.week} 周公布`,
    level: "urgent"
  });
}

function maybeRunPresentation(kind, groupIndex) {
  const group = state.presentations[kind]?.[groupIndex];
  if (!group || !group.includes(state.playerId)) return;
  const score = getPresentationScore(kind);
  const names = group.map((id) => state.cohort.find((student) => student.id === id)?.name || id).join("、");
  const label = presentationLabel(kind);
  const extra = kind === "xigai" && score >= 34 ? "创新性 idea 被老师追问了两句，但没有翻车。" : kind === "sizheng" ? "PPT 和视频都交上去了。" : "英语展示总算没有变成逐字念稿。";
  log(`${label}轮到你们组：${names}。展示分 ${score}。${extra}`);
  important(label, `你们组展示完成，展示分 ${score}。`, { level: "urgent" });
}

function findPlayerGroupIndex(kind) {
  return state.presentations[kind].findIndex((group) => group.includes(state.playerId));
}

function presentationLabel(kind) {
  return {
    xigai: "习概展示",
    sizheng: "思政展示",
    english1: "英语1双人展示",
    english2: "英语2小班展示",
    gangyao: "纲要展示",
    sciencePhysics: "科学基础物理展示"
  }[kind] || "展示";
}

function runClubFair() {
  const key = `club-fair-${state.term}`;
  if (state.flags[key]) return;
  state.flags[key] = true;
  const termText = state.term === 0 ? "开学的新鲜感还没退" : "分层后的班群还没完全熟";
  const outcome = state.stats.social >= 58
    ? "你加了一个社团的群，摊位上的人很快记住了你的法语名。"
    : "你在摊位之间逛了一圈，领了几张传单，最后只留下两个真正会看的群。";
  changeStats({ social: 0.45 }, -2, 7);
  state.honors.social += state.stats.social >= 58 ? 0.35 : 0.15;
  log(`第 3 周百团大战：${termText}，路上全是招新牌和二维码。${outcome}`);
}

function runLeagueDefense() {
  const key = `league-defense-${state.term}`;
  if (state.flags[key]) return false;
  state.flags[key] = true;
  const admitted = rand(2, 3);
  important("入团答辩", `本学期第 10 周统一答辩，本批发展 ${admitted} 人。`, { level: state.leagueApplication.submitted ? "urgent" : "normal" });
  if (!state.leagueApplication.submitted || state.league) {
    log(`第 10 周入团答辩：这一批通过 ${admitted} 人。你没有在本批名单里。`);
    return false;
  }
  const score = state.stats.social * 0.38 + state.stats.language * 0.14 + state.stats.math * 0.1 + state.stats.research * 0.1 + state.relationship * 0.18 + state.honors.social * 2 + rand(-12, 14);
  const successLine = score >= 62;
  if (successLine) {
    state.league = true;
    getPlayer().league = true;
    state.leagueApplication.submitted = false;
    state.honors.social += 0.8;
    log(`第 10 周入团答辩：本批通过 ${admitted} 人，你在名单里。之后团员身份会放大奖励，也会放大失误。`);
    showChoice("入团答辩结果", `本批通过 ${admitted} 人，你在名单里。之后团员身份会放大奖励，也会放大失误。`, [
      { label: "知道了", result: "继续本周", run: () => { hideChoice(); render(); } }
    ]);
  } else {
    state.leagueApplication.submitted = false;
    state.mood = clamp(state.mood - 4);
    log(`第 10 周入团答辩：本批通过 ${admitted} 人，你差一点。社交、展示和日常表现还要再攒。`);
    showChoice("入团答辩结果", `本批通过 ${admitted} 人，你差一点。社交、展示和日常表现还要再攒。`, [
      { label: "知道了", result: "继续本周", run: () => { hideChoice(); render(); } }
    ]);
  }
  render(false);
  return true;
}

function showCommitteeWorkChoice() {
  const offices = playerOffices();
  const union = state.studentUnion.find((member) => member.id === state.playerId);
  const choices = [];
  if (offices.some((office) => office.kind === "monitor" && office.scope.startsWith("small-"))) {
    choices.push(
      { label: "组织小班吃饭", result: "全班行动 -1；关系和班长威望上升", run: () => runClassActivity("meal") },
      { label: "组织 KTV", result: "情绪恢复多，体力消耗也多", run: () => runClassActivity("ktv") },
      { label: "组织打篮球", result: "体能和男生关系更明显", run: () => runClassActivity("basketball") },
      { label: "组织自习", result: "学习收益更强，社交收益较稳", run: () => runClassActivity("study") }
    );
  }
  if (offices.some((office) => office.kind === "secretary")) {
    choices.push({ label: "准备团会材料", result: "提高团学表现，消耗少量体力", run: () => runLeaguePrepWork() });
  }
  if (offices.some((office) => office.kind === "academic")) {
    choices.push({ label: "组织串讲", result: "可自己讲或邀请强者，学习好的人更容易社交", run: () => showLectureHostChoice() });
  }
  if (union) {
    choices.push({ label: `${union.role}打工`, result: "大一干事工作，换一点组织评价", run: () => runUnionChore(union) });
  }
  if (!choices.length) {
    showChoice("班委/学生工作", "你现在没有班委身份，也不在学生会。可以第一周参选，或者之后通过社交和表现等机会再进入组织线。", [
      { label: "知道了", result: "返回日程", run: () => { hideChoice(); render(); } }
    ]);
    return;
  }
  showChoice("班委/学生工作", "这些工作会消耗你的行动槽或体力，但能改变班级关系、学习氛围和组织评价。", [
    ...choices,
    { label: "取消", result: "不做额外事务", run: () => { hideChoice(); render(); } }
  ]);
}

function classActivity(kind) {
  return {
    meal: { label: "吃饭", rel: 5, stamina: -4, mood: 6, social: 0.8 },
    ktv: { label: "KTV", rel: 6, stamina: -7, mood: 10, social: 1.0 },
    basketball: { label: "打篮球", rel: 4, stamina: -8, mood: 5, social: 0.7, fitness: 0.5 },
    study: { label: "自习", rel: 4, stamina: -5, mood: 2, social: 0.5, language: 0.25, math: 0.25 }
  }[kind];
}

function runClassActivity(kind) {
  const classmates = currentClassmates().filter((student) => !student.isPlayer);
  const config = classActivity(kind);
  adjustRelationships(classmates.map((student) => student.id), config.rel);
  changeStats({
    social: config.social,
    fitness: config.fitness || 0,
    language: config.language || 0,
    math: config.math || 0
  }, config.stamina, config.mood);
  state.honors.social += 0.35;
  log(`你以小班长身份组织了${config.label}。全班各少一个行动，班级关系上升，你的社交威望也更可见。`);
  hideChoice();
  nextWeek();
}

function runLeaguePrepWork() {
  if (state.league) state.honors.leagueWork++;
  changeStats({ social: 0.45, research: 0.1 }, -3, 0);
  state.honors.social += state.league ? 0.25 : 0.1;
  log("你整理了一次团会材料。它不刺激，但会进入别人对你“靠谱不靠谱”的判断。");
  hideChoice();
  nextWeek();
}

function showLectureHostChoice() {
  const strong = getNpcs()
    .filter((student) => student.stats.math >= 72 || student.stats.language >= 72)
    .sort((a, b) => getRelationship(b.id) + b.stats.math + b.stats.language - (getRelationship(a.id) + a.stats.math + a.stats.language))
    .slice(0, 5);
  showChoice("组织串讲", "学委可以自己讲，也可以邀请学习强的同学。学习好的人更愿意因为串讲和你熟起来。", [
    {
      label: "自己讲",
      result: "提高自己学习和社交，但体力消耗更大",
      run: () => runLectureSession(null)
    },
    ...strong.map((student) => ({
      label: `邀请 ${student.name}`,
      result: `数理 ${fmt(student.stats.math)} / 法语 ${fmt(student.stats.language)} / 好感 ${fmt(getRelationship(student.id))}`,
      run: () => runLectureSession(student)
    })),
    { label: "取消", result: "返回", run: () => { hideChoice(); render(); } }
  ]);
}

function runLectureSession(host) {
  const classmates = currentClassmates().filter((student) => !student.isPlayer);
  if (host) {
    adjustRelationship(host.id, 8);
    adjustRelationships(classmates.filter((student) => student.stats.math >= 70 || student.stats.language >= 70).map((student) => student.id), 3);
    bumpPrep("math", 1);
    bumpPrep("language", 0.7);
    changeStats({ social: 0.8, math: 0.35, language: 0.25 }, -5, 2);
    log(`你邀请 ${host.name} 做了一次串讲。学习好的同学更愿意和你说话，笔记也更像样。`);
  } else {
    bumpPrep("math", 1.4);
    bumpPrep("language", 0.9);
    changeStats({ social: 0.9, math: 0.5, language: 0.35 }, -8, 0);
    adjustRelationships(classmates.map((student) => student.id), 2);
    log("你自己讲了一次串讲。讲完以后嗓子有点哑，但题也顺了一些。");
  }
  state.honors.social += 0.3;
  hideChoice();
  nextWeek();
}

function runUnionChore(union) {
  changeStats({ social: 0.55, research: 0.15 }, -5, -1);
  state.honors.social += 0.2;
  log(`你去学生会${union.role}打工。大一没有部长头衔，只有表格、场务和被催的消息。`);
  hideChoice();
  nextWeek();
}

function showOpeningElectionChoice() {
  const player = getPlayer();
  const small = `${player.originalClass}班`;
  const choices = [
    { label: "竞选小班班长", result: "可组织班会和团建，提升社交威望", target: { scope: "small", classNo: player.originalClass, kind: "monitor" } },
    { label: "竞选小班学委", result: "每周多耗体力，可组织小班串讲", target: { scope: "small", classNo: player.originalClass, kind: "academic" } },
    { label: "竞选大班班长", result: "荣誉评选有少量加成，但低基础分不稳定", target: { scope: "big", kind: "monitor" } },
    { label: "竞选大班学委", result: "每周多耗体力，可组织全年级串讲", target: { scope: "big", kind: "academic" } },
    { label: "去学生会打工", result: "大一只能进各部当干事，不能当部长或主席", target: { scope: "union" } }
  ];
  if (state.league) {
    choices.splice(4, 0, { label: "竞选大班团支书", result: "负责年级团务，定期参加班委会", target: { scope: "big", kind: "secretary" } });
    choices.splice(1, 0, { label: "竞选小班团支书", result: "必须是团员；每 2-3 周开团会", target: { scope: "small", classNo: player.originalClass, kind: "secretary" } });
  }
  showChoice("开学第一周班委竞选", `填写志愿：${small}小班和 78 人大班都会选班委。团支书必须是团员；一人不能兼两个职位。`, [
    ...choices.map((choice) => ({
      label: choice.label,
      result: choice.result,
      run: () => resolveOpeningElection(choice.target)
    })),
    {
      label: "不参选",
      result: "保留普通同学身份",
      run: () => {
        state.organization.electionDone = true;
        log("你没有参选班委。班群里开始出现新的头衔，但你的日程暂时轻一点。");
        hideChoice();
        render();
      }
    }
  ], "college");
}

function resolveOpeningElection(target) {
  state.organization.electionDone = true;
  if (target.scope === "union") {
    resolveStudentUnionWorker();
    hideChoice();
    render();
    return;
  }
  const player = getPlayer();
  if (target.kind === "secretary" && !state.league) {
    log("团支书必须是团员，你的志愿被退回。");
    hideChoice();
    render();
    return;
  }
  const incumbent = getCommitteeEntry(target);
  const playerScore = officerScore(player, target.kind) + rand(-6, 10);
  const incumbentStudent = incumbent ? state.cohort.find((student) => student.id === incumbent.id) : null;
  const incumbentScore = incumbentStudent ? officerScore(incumbentStudent, target.kind) + rand(-4, 7) : 52;
  if (playerScore >= incumbentScore) {
    setCommitteeEntry(target, officerEntry(player, committeeRoleName(target)));
    applyOfficerFlags(state.cohort, state.classCommittees);
    const role = committeeRoleName(target);
    state.honors.social += target.scope === "big" ? 0.4 : 0.25;
    log(`竞选结果：你当选${role}。这不是稳定获奖券，只是多了一点责任和一点可见度。`);
  } else {
    log(`竞选结果：你落选了。${incumbent?.name || "另一位同学"} 的综合印象更稳。`);
  }
  hideChoice();
  render();
}

function resolveStudentUnionWorker() {
  const player = getPlayer();
  const score = unionScore(player) + rand(-8, 10);
  const line = 58 + rand(-4, 6);
  if (score >= line && !state.studentUnion.some((member) => member.id === player.id)) {
    state.studentUnion.sort((a, b) => {
      const aStudent = state.cohort.find((student) => student.id === a.id);
      const bStudent = state.cohort.find((student) => student.id === b.id);
      return unionScore(aStudent || player) - unionScore(bStudent || player);
    });
    const weakestDept = state.studentUnion.shift().role;
    state.studentUnion.push({ id: player.id, name: player.name, role: weakestDept });
    state.honors.social += 0.25;
    log(`学生会结果：你进入${weakestDept}。大一只能打工，部长和主席至少大二再说。`);
  } else {
    log("学生会结果：你没进。招新表格写得很满，最后留下的人不多。");
  }
}

function getCommitteeEntry(target) {
  if (target.scope === "big") return state.classCommittees.big[target.kind];
  return state.classCommittees.small[target.classNo]?.[target.kind];
}

function setCommitteeEntry(target, entry) {
  if (target.scope === "big") {
    state.classCommittees.big[target.kind] = entry;
    return;
  }
  state.classCommittees.small[target.classNo][target.kind] = entry;
}

function committeeRoleName(target) {
  const prefix = target.scope === "big" ? "大班" : `${target.classNo}班`;
  return `${prefix}${target.kind === "monitor" ? "班长" : target.kind === "secretary" ? "团支书" : "学委"}`;
}

function showSocialMenu() {
  hideChoice();
  showSocialModal();
}

function showSocialModal() {
  if (!els.socialModal) return;
  const player = getPlayer();
  const list = filteredSocialList()
    .sort((a, b) => {
      const aClose = (a.dorm === player.dorm ? 18 : 0) + (a.originalClass === player.originalClass ? 10 : 0) + getRelationship(a.id);
      const bClose = (b.dorm === player.dorm ? 18 : 0) + (b.originalClass === player.originalClass ? 10 : 0) + getRelationship(b.id);
      return bClose - aClose;
    });
  els.socialModalList.innerHTML = `
    <button class="social-row social-command" type="button" id="matchmakingButton">
      <strong>撮合两位同学</strong><span>介绍两个单身同学认识，成功后双方好感上升。</span>
    </button>
    ${list.map((student) => {
      const tags = relationshipTags(student, player).join("、");
      return `<button class="social-row" type="button" data-id="${student.id}">
        <strong>${student.name}</strong>
        <span>${student.id} / 好感 ${fmt(getRelationship(student.id))} / ${tags}</span>
      </button>`;
    }).join("")}
  `;
  els.socialModalList.querySelector("#matchmakingButton")?.addEventListener("click", () => {
    hideSocialModal();
    showMatchmakingFirstChoice();
  });
  els.socialModalList.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const student = state.cohort.find((entry) => entry.id === button.dataset.id);
      hideSocialModal();
      if (student) showStudentInteraction(student);
    });
  });
  if (!els.socialModal.open) {
    els.socialModal.showModal();
    els.socialModal.scrollTop = 0;
  }
}

function filteredSocialList() {
  const player = getPlayer();
  const query = (els.socialSearchInput?.value || "").trim().toLocaleLowerCase("fr-FR");
  const filter = els.socialFilterSelect?.value || "all";
  return getAllNpcs().filter((student) => {
    const tags = relationshipTags(student, player);
    const searchable = `${student.name} ${student.id} ${tags.join(" ")}`.toLocaleLowerCase("fr-FR");
    if (query && !searchable.includes(query)) return false;
    if (filter === "close" && getRelationship(student.id) < 65) return false;
    if (filter === "classmate" && !(student.originalClass === player.originalClass || student.layerClass === state.teachingClass)) return false;
    if (filter === "roommate" && student.dorm !== player.dorm) return false;
    if (filter === "exchange" && !student.isExchangeFrench) return false;
    return true;
  });
}

function hideSocialModal() {
  els.socialModal.close();
}

function showStudentInteraction(student) {
  const player = getPlayer();
  const roommate = student.dorm === player.dorm;
  const classmate = !student.transferred && (student.originalClass === player.originalClass || student.layerClass === state.teachingClass);
  const canAsk = student.stats.math - state.stats.math >= 8 || (!student.isExchangeFrench && student.stats.language - state.stats.language >= 8);
  const canTeach = state.stats.math - student.stats.math >= 8 || (!student.isExchangeFrench && state.stats.language - student.stats.language >= 8);
  const choices = [
    { label: "闲聊", result: `关系 +${fmt(relationshipGain(student, 4))}，情绪小幅恢复`, run: () => doTargetChat(student) },
    { label: "约饭", result: "消耗体力，关系和情绪上升", run: () => doTargetMeal(student) }
  ];
  if (roommate) choices.push({ label: "室友夜聊", result: "舍友关系增长更快，情绪恢复更明显", run: () => doTargetRoommateTalk(student) });
  if (classmate) choices.push({ label: "同班对作业", result: "关系和课程准备一起涨", run: () => doTargetClassWork(student) });
  if (!student.transferred && canAsk) choices.push({ label: "请 TA 辅导", result: "能力差距越大，你提升越明显", run: () => applyTutoring(student, student.isExchangeFrench ? "math" : strongerSubject(student, state.stats), "ask") });
  if (!student.transferred && canTeach) choices.push({ label: "辅导 TA", result: "对方提升更多，你也会略涨", run: () => applyTutoring(student, student.isExchangeFrench ? "math" : strongerSubject(state.stats, student.stats), "teach") });
  if (canTeachExchangeChinese(student)) choices.push({ label: "辅导 TA 汉语", result: "交换生的语言槽是中文能力；你帮 TA 过 HSK 口径", run: () => applyTutoring(student, "language", "teach") });
  if (canAskExchangeFrench(student)) choices.push({ label: "请 TA 改法语", result: "法国交换生不用上法语课，但可以帮你修表达", run: () => applyExchangeFrenchHelp(student) });
  if (canRomance(student)) choices.push({ label: "发展恋爱", result: "看好感、社交和当前情绪", run: () => tryRomance(student) });
  if (state.romanceId === student.id) choices.push({ label: "约会", result: "恢复情绪，增进感情", run: () => doDate(student) });
  choices.push({ label: "换一个人", result: "返回名单", run: showSocialMenu }, backToDay());
  const stats = [...statDefs, {key:"english",name:"英语"}].map(s => (student.isExchangeFrench && s.key === "language" ? "汉语" : s.name) + " " + fmt(student.stats[s.key])).join(" · ");
  showChoice(`和 ${student.name} 互动`, `${relationshipTags(student, player).join(" / ")} · 好感 ${fmt(getRelationship(student.id))}\n${stats}`, choices);
}

function showMatchmakingFirstChoice() {
  const candidates = matchmakingCandidates()
    .sort((a, b) => getRelationship(b.id) + b.stats.social - (getRelationship(a.id) + a.stats.social));
  if (candidates.length < 2) {
    showChoice("撮合同学", "目前没有合适的可撮合对象。固定彩蛋角色、已恋爱的同学和不参与恋爱线的人不会出现在这里。", [
      { label: "返回", result: "回到社交名单", run: () => showSocialMenu() }
    ]);
    return;
  }
  showChoice("撮合同学：选择第一人", "先选一位同学，再从可匹配的异性里选择另一位。舍友、同班、共同好友和你自己的社交能力会影响成功率。", [
    ...candidates.map((student) => ({
      label: student.name,
      result: `${student.id} / ${genderLabel(student.gender)} / 好感 ${fmt(getRelationship(student.id))}`,
      run: () => showMatchmakingSecondChoice(student)
    })),
    { label: "取消", result: "回到社交名单", run: () => showSocialMenu() }
  ]);
}

function showMatchmakingSecondChoice(first) {
  const candidates = matchmakingCandidates()
    .filter((student) => student.id !== first.id && student.gender !== first.gender)
    .sort((a, b) => npcPairAffinity(first, b) + getRelationship(b.id) - (npcPairAffinity(first, a) + getRelationship(a.id)));
  if (!candidates.length) {
    showChoice("撮合同学", `${first.name} 暂时没有合适的可撮合对象。`, [
      { label: "换第一人", result: "返回上一步", run: () => showMatchmakingFirstChoice() },
      { label: "取消", result: "回到日程", run: () => { hideChoice(); render(); } }
    ]);
    return;
  }
  showChoice(`撮合 ${first.name}`, "选择第二位同学。成功后两人会标记为恋爱中；失败也可能让两边觉得你有点多管闲事。", [
    ...candidates.map((student) => ({
      label: student.name,
      result: `契合 ${fmt(npcPairAffinity(first, student))} / 你与TA好感 ${fmt(getRelationship(student.id))}`,
      run: () => resolveMatchmaking(first, student)
    })),
    { label: "换第一人", result: "返回上一步", run: () => showMatchmakingFirstChoice() },
    { label: "取消", result: "回到日程", run: () => { hideChoice(); render(); } }
  ]);
}

function matchmakingCandidates() {
  return getAllNpcs().filter((student) => !student.noRomance && !npcRomancePartner(student.id));
}

function npcRomancePartner(id) {
  return state.npcRomances.find((pair) => pair.ids.includes(id));
}

function npcPairAffinity(a, b) {
  let score = 38;
  if (a.originalClass === b.originalClass) score += 12;
  if (a.layerClass === b.layerClass) score += 6;
  if (a.dorm === b.dorm) score += 8;
  score += Math.min(a.stats.social, b.stats.social) * 0.18;
  score += (a.stats.language + b.stats.language + a.stats.math + b.stats.math) * 0.035;
  score += ((a.aiQuality || 0.8) + (b.aiQuality || 0.8)) * 4;
  return clamp(score, 0, 100);
}

function resolveMatchmaking(first, second) {
  const affinity = npcPairAffinity(first, second);
  const trust = (getRelationship(first.id) + getRelationship(second.id)) / 2;
  const score = affinity * 0.48 + trust * 0.22 + state.stats.social * 0.32 + rand(-18, 15);
  if (score >= 66) {
    state.npcRomances.push({ ids: [first.id, second.id], since: `${currentTerm().name} 第 ${state.week} 周` });
    adjustRelationship(first.id, 8);
    adjustRelationship(second.id, 8);
    changeStats({ social: 0.75 }, -5, 8);
    state.honors.social += 0.45;
    log(`你撮合 ${first.name} 和 ${second.name} 成功了。两个人在小班群里还装作只是顺路一起走，但大家都看出来了。`);
    important("同学恋爱线", `${first.name} 和 ${second.name} 开始谈恋爱；这是你社交网络里的一条新线。`);
  } else {
    adjustRelationship(first.id, -3);
    adjustRelationship(second.id, -3);
    changeStats({ social: 0.15 }, -4, -4);
    log(`你试着撮合 ${first.name} 和 ${second.name}，但气氛没接住。两边好感都掉了一点。`);
  }
  hideChoice();
  nextWeek(score >= 66 ? "friends" : null);
}

function relationshipGain(student, base) {
  const player = getPlayer();
  let gain = base;
  if (student.dorm === player.dorm) gain += 3;
  if (student.originalClass === player.originalClass) gain += 2;
  if (state.term >= 1 && student.layerClass === state.teachingClass) gain += 1;
  return gain;
}

function doTargetChat(student) {
  adjustRelationship(student.id, relationshipGain(student, 4));
  changeStats({ social: 0.45 }, -3, 4);
  state.honors.social += 0.12;
  log(`你和 ${student.name} ${activityLine("chat")}`);
  hideChoice();
  nextWeek("friends");
}

function doTargetMeal(student) {
  adjustRelationship(student.id, relationshipGain(student, 6));
  changeStats({ social: 0.65 }, -5, 7);
  state.honors.social += 0.15;
  log(`你和 ${student.name} ${activityLine("meal")}`);
  hideChoice();
  nextWeek("friends");
}

function doTargetRoommateTalk(student) {
  adjustRelationship(student.id, 10);
  changeStats({ social: 0.7 }, -3, 8);
  state.honors.social += 0.18;
  log(`你和室友 ${student.name} 聊到熄灯，约好明早谁先起床谁叫另一个。`);
  hideChoice();
  nextWeek("friends");
}

function doTargetClassWork(student) {
  adjustRelationship(student.id, relationshipGain(student, 5));
  bumpPrep("language", 0.4);
  bumpPrep("math", 0.4);
  changeStats({ social: 0.5 }, -4, 3);
  log(`你和 ${student.name} 对了作业和班级消息。同班关系和课程准备一起涨。`);
  hideChoice();
  nextWeek("friends");
}

function strongerSubject(source, targetStats) {
  const sourceStats = source.stats || source;
  return sourceStats.math - targetStats.math >= sourceStats.language - targetStats.language ? "math" : "language";
}

function canRomance(student) {
  return !state.romanceId && !npcRomancePartner(student.id) && student.gender !== state.gender && !student.noRomance;
}

function canTeachExchangeChinese(student) {
  return student.isExchangeFrench && student.stats.language < 100;
}

function canAskExchangeFrench(student) {
  return student.isExchangeFrench && getRelationship(student.id) >= 35;
}

function doRoommateSocial() {
  const player = getPlayer();
  const roommates = state.cohort.filter((student) => student.dorm === player.dorm && !student.isPlayer);
  adjustRelationships(roommates.map((student) => student.id), 7);
  changeStats({ social: 0.8 }, -4, 5);
  state.honors.social += 0.2;
  log(`你和室友聊到熄灯。${roommates.map((student) => student.name).join("、")} 对你的好感上升了。`);
  hideChoice();
  nextWeek();
}

function doClassSocial() {
  const classmates = currentClassmates().filter((student) => !student.isPlayer);
  const picked = pickTopByRelationship(classmates, 6);
  adjustRelationships(picked.map((student) => student.id), 4);
  bumpPrep("social", 1.2);
  changeStats({ social: 0.8 }, -5, 4);
  state.honors.social += 0.3;
  log(`你在课后和几位同学对了展示分工。${picked.slice(0, 3).map((student) => student.name).join("、")} 明显更愿意和你组队。`);
  hideChoice();
  nextWeek();
}

function doGossip() {
  const rumorPool = [
    "有人说慢班听力课会被老师盯得更紧。",
    "班群里传出转专业申请表的截止时间，但没人敢保证版本正确。",
    "据说思政视频拍得像样，比 PPT 多读三遍更有用。",
    "冯如杯搭档最好找能写也能讲的人，不然答辩会很长。",
    "体能走廊代刷卡最好找关系很稳的人，临时拜托容易翻车。"
  ];
  const classmates = currentClassmates().filter((student) => !student.isPlayer);
  adjustRelationships(pickTopByRelationship(classmates, 4).map((student) => student.id), 3);
  changeStats({ social: 0.4 }, -3, 5);
  log(`你听到一条流言：${rumorPool[rand(0, rumorPool.length - 1)]}`);
  hideChoice();
  nextWeek();
}

function showTutorOthersChoice() {
  const candidates = getNpcs()
    .map((student) => {
      const subject = state.stats.math - student.stats.math >= state.stats.language - student.stats.language ? "math" : "language";
      const gap = state.stats[subject] - student.stats[subject];
      return { student, subject, gap };
    })
    .filter((entry) => entry.gap >= 8)
    .sort((a, b) => getRelationship(b.student.id) + b.gap - (getRelationship(a.student.id) + a.gap))
    .slice(0, 5);
  if (!candidates.length) {
    log("你暂时没有明显能辅导的人。大家不是太强，就是还没熟到愿意来问。");
    hideChoice();
    render();
    return;
  }
  showChoice("辅导别人", "能力差距越大，被辅导者提升越明显；你也会略微提升，两人好感上升。", [
    ...candidates.map((entry) => ({
      label: `${entry.student.name} / ${entry.subject === "math" ? "数理" : "法语"}`,
      run: () => applyTutoring(entry.student, entry.subject, "teach")
    })),
    { label: "取消", run: () => { hideChoice(); render(); } }
  ]);
}

function showAskTutorChoice() {
  const candidates = getNpcs()
    .map((student) => {
      const subject = student.stats.math - state.stats.math >= student.stats.language - state.stats.language ? "math" : "language";
      const gap = student.stats[subject] - state.stats[subject];
      return { student, subject, gap };
    })
    .filter((entry) => entry.gap >= 8 && getRelationship(entry.student.id) >= 38)
    .sort((a, b) => getRelationship(b.student.id) + b.gap - (getRelationship(a.student.id) + a.gap))
    .slice(0, 5);
  if (!candidates.length) {
    log("你没找到合适的辅导对象：能力强的人不多，愿意帮你的更少。");
    hideChoice();
    render();
    return;
  }
  showChoice("请人辅导自己", "只能选择对应能力明显强于你的人。你提升较多，对方略提升，两人好感上升。", [
    ...candidates.map((entry) => ({
      label: `${entry.student.name} / ${entry.subject === "math" ? "数理" : "法语"}`,
      run: () => applyTutoring(entry.student, entry.subject, "ask")
    })),
    { label: "取消", run: () => { hideChoice(); render(); } }
  ]);
}

function applyTutoring(student, subject, mode, options = {}) {
  if (student.transferred) return;
  const isMath = subject === "math";
  const chinese = !isMath && student.isExchangeFrench;
  const label = isMath ? "数理" : chinese ? "汉语" : "法语";
  if (!options.forceAccept) {
    const accepted = Math.random() < tutoringAcceptanceChance(student, subject, mode);
    if (!accepted) {
      const reason = mode === "ask"
        ? `${student.name} 今天也排满了：课、展示分工和自己的复习都挤在一起，只能婉拒你的${label}辅导请求。`
        : `${student.name} 没有马上答应让你辅导${label}。TA 说自己先再看看，可能也有点不好意思。`;
      adjustRelationship(student.id, mode === "ask" ? -1 : -2);
      changeStats({ social: 0.05 }, -3, -2);
      log(`${reason} 这次尝试消耗了一点时间，但拒绝不是关系崩盘。`);
      hideChoice();
      nextWeek();
      return;
    }
  }
  if (mode === "teach") {
    const gap = Math.max(0, (chinese ? 100 : state.stats[subject]) - student.stats[subject]);
    const targetGain = clamp(2 + gap / 9, 2, 8);
    student.stats[subject] = clamp(student.stats[subject] + targetGain);
    adjustAbilityDirect(subject, chinese ? 0.3 : 1);
    adjustRelationship(student.id, 7);
    changeStats({ social: 1 }, -10, 2);
    log(`${options.invited ? `${student.name} 来找你补${label}，你答应了。` : `你给 ${student.name} 辅导${label}。`}TA 提升了不少，你也把知识讲顺了一点，好感上升。`);
  } else {
    const gap = Math.max(0, student.stats[subject] - state.stats[subject]);
    const selfGain = clamp(3 + gap / 8, 3, 9);
    adjustAbilityDirect(subject, selfGain);
    student.stats[subject] = clamp(student.stats[subject] + 1, 0, Math.max(100, student.stats[subject]));
    adjustRelationship(student.id, 6);
    changeStats({ social: 1 }, -9, 1);
    log(`${student.name} 给你补了${label}。能力差距越大，你这次涨得越明显。`);
  }
  hideChoice();
  nextWeek("friends");
}

function applyExchangeFrenchHelp(student) {
  const accepted = Math.random() < clamp(0.7 + getRelationship(student.id) * 0.002 + state.stats.social * 0.0015, 0.68, 0.94);
  if (!accepted) {
    adjustRelationship(student.id, -1);
    changeStats({ social: 0.05 }, -3, -1);
    log(`${student.name} 今天要准备 HSK 辅导课和出游材料，没空帮你改法语表达。`);
    hideChoice();
    nextWeek();
    return;
  }
  const gain = clamp(1.2 + student.stats.social * 0.01 + getRelationship(student.id) * 0.01, 1.5, 3.2);
  changeStats({ language: gain, social: 0.35 }, -5, 4);
  adjustRelationship(student.id, 6);
  bumpPrep("language", 0.7);
  log(`${student.name} 帮你把几句法语表达改得更像母语者。TA 顺便问了几个中文词，你们算是互相辅导了一次。`);
  hideChoice();
  nextWeek("friends");
}

function tutoringAcceptanceChance(student, subject, mode) {
  const rel = getRelationship(student.id);
  const weekend = state.day >= 5 ? 0.06 : 0;
  const examPenalty = isExamPeriod() ? -0.08 : 0;
  const busyPenalty = student.offices?.length ? -0.04 : 0;
  const npcAvailability = clamp(0.68 + (student.aiQuality || 0.85) * 0.08 + student.stats.social * 0.001 + weekend + examPenalty + busyPenalty, 0.62, 0.92);
  if (mode === "ask") {
    return clamp(npcAvailability + (rel - 45) * 0.003 + state.stats.social * 0.001, 0.58, 0.94);
  }
  const trust = rel * 0.004 + state.stats.social * 0.003;
  const gap = Math.max(0, state.stats[subject] - student.stats[subject]);
  return clamp(0.66 + trust + gap * 0.006 + weekend + examPenalty, 0.62, 0.95);
}

function runTutorInvitation() {
  const key = `tutor-invite:${state.term}:${state.week}:${state.day}`;
  if (state.flags[key] || state.actionSlots <= 0 || isExamPeriod()) return false;
  state.flags[key] = true;
  const chance = state.day >= 5 ? 0.04 : 0.07;
  if (Math.random() >= chance) return false;
  const candidates = getNpcs()
    .map((student) => {
      const subject = student.isExchangeFrench || state.stats.math - student.stats.math >= state.stats.language - student.stats.language ? "math" : "language";
      const gap = state.stats[subject] - student.stats[subject];
      return { student, subject, gap };
    })
    .filter((entry) => entry.gap >= 9 && getRelationship(entry.student.id) >= 42)
    .sort((a, b) => getRelationship(b.student.id) + b.gap - (getRelationship(a.student.id) + a.gap));
  if (!candidates.length) return false;
  const picked = candidates[0];
  const label = picked.subject === "math" ? "数理" : "法语";
  showChoice("同学的辅导邀请", `${picked.student.name} 问你今晚能不能帮 TA 看一下${label}。你现在还有 ${state.actionSlots} 个行动槽；接受会消耗一个行动槽，拒绝不会。`, [
    {
      label: "答应辅导",
      result: `消耗行动槽；${picked.student.name} 能力和好感上升，你也略有收益`,
      run: () => applyTutoring(picked.student, picked.subject, "teach", { invited: true, forceAccept: true })
    },
    {
      label: "婉拒",
      result: "不消耗行动槽；关系小幅下降",
      run: () => {
        adjustRelationship(picked.student.id, -1);
        log(`你婉拒了 ${picked.student.name} 的${label}辅导邀请。TA 表示理解，但下次可能会先去问别人。`);
        hideChoice();
        render();
      }
    }
  ]);
  render(false);
  return true;
}

function showRomanceChoice() {
  if (state.romanceId) {
    const partner = state.cohort.find((student) => student.id === state.romanceId);
    showChoice("恋爱", `${partner.name} 已经和你在一起。维持关系会恢复情绪，但也会占用时间。`, [
      { label: "约会", run: () => doDate(partner) },
      { label: "取消", run: () => { hideChoice(); render(); } }
    ]);
    return;
  }
  const candidates = getNpcs()
    .filter((student) => student.gender !== state.gender)
    .filter((student) => !student.noRomance)
    .sort((a, b) => getRelationship(b.id) - getRelationship(a.id))
    .slice(0, 5);
  showChoice("发展恋爱", "只开放异性恋路线。好感、社交能力和当前情绪会影响成功率。", [
    ...candidates.map((student) => ({
      label: `${student.name} / 好感 ${getRelationship(student.id)}`,
      run: () => tryRomance(student)
    })),
    { label: "取消", run: () => { hideChoice(); render(); } }
  ]);
}

function tryRomance(student) {
  const score = getRelationship(student.id) * 0.62 + state.stats.social * 0.28 + state.mood * 0.12 + rand(-18, 14);
  if (score >= 70) {
    state.romanceId = student.id;
    adjustRelationship(student.id, 12);
    state.mood = clamp(state.mood + 18);
    state.honors.social += 1;
    log(`你和 ${student.name} 开始谈恋爱。日历没有变轻，但情绪条明显好看了。`);
  } else {
    adjustRelationship(student.id, -4);
    state.mood = clamp(state.mood - 8);
    log(`你试着靠近 ${student.name}，但时机不太对。好感略降。`);
  }
  hideChoice();
  nextWeek(score >= 70 ? "friends" : null);
}

function doDate(partner) {
  adjustRelationship(partner.id, 5);
  state.mood = clamp(state.mood + 20);
  state.stamina = clamp(state.stamina + 6, 0, maxStamina());
  changeStats({ social: 1 }, -4, 0);
  log(`你和 ${partner.name} 在操场多走了几圈，回宿舍时，路灯刚好亮了。`);
  hideChoice();
  nextWeek("friends");
}

function getNpcs() {
  return state.cohort.filter((student) => !student.isPlayer && !student.transferred);
}

function getAllNpcs() {
  return state.cohort.filter((student) => !student.isPlayer);
}

function currentClassmates() {
  const player = getPlayer();
  if (state.term === 0) {
    return state.cohort.filter((student) => student.originalClass === player.originalClass);
  }
  return state.cohort.filter((student) => student.layerClass === state.teachingClass);
}

function pickTopByRelationship(list, count) {
  return [...list].sort((a, b) => getRelationship(b.id) - getRelationship(a.id)).slice(0, count);
}

function bestFavorStudent() {
  return getNpcs().sort((a, b) => getRelationship(b.id) - getRelationship(a.id))[0];
}

function showGangyaoChoice() {
  showChoice("中国近现代史纲要展示", "8 人一组，自由组合。你需要选题、分工，也可以选择拍视频。", [
    {
      label: "西南联大+视频",
      run: () => {
        setupGangyaoProject("西南联大", true, "active");
        log("你们决定做西南联大，还拍视频。文件名被你写成《西南一梦》。");
        hideChoice();
        advanceCalendar();
      }
    },
    {
      label: "西南联大PPT",
      run: () => {
        setupGangyaoProject("西南联大", false, "active");
        log("你们决定做西南联大，只做 PPT。题目很稳，但少了一点影像记忆。");
        hideChoice();
        advanceCalendar();
      }
    },
    {
      label: "工业救国",
      run: () => {
        setupGangyaoProject("近代工业救国与工程教育", false, "active");
        log("你们选择近代工业救国与工程教育，试图把课程题目和工程师身份缝在一起。");
        hideChoice();
        advanceCalendar();
      }
    },
    {
      label: "自定义题目",
      run: () => {
        const topic = window.prompt("输入纲要展示题目", "近现代大学与国家命运") || "近现代大学与国家命运";
        setupGangyaoProject(topic.slice(0, 24), false, "active");
        log(`你们把纲要展示题目定为《${state.projects.gangyao.topic}》。`);
        hideChoice();
        advanceCalendar();
      }
    },
    {
      label: "等自由分配",
      run: () => {
        setupGangyaoProject("近现代青年与时代选择", false, "assigned");
        log("你没有主动组队，最后被自由分配到一个 8 人组。题目能做，但分工不太听话。");
        hideChoice();
        advanceCalendar();
      }
    }
  ]);
}

function setupGangyaoProject(topic, video, mode) {
  state.projects.gangyao = { topic, video, grouped: true, mode };
  const player = getPlayer();
  const candidates = state.cohort
    .filter((student) => student.id !== state.playerId && !student.isExchangeFrench)
    .sort((a, b) => {
      const aPreference = state.projects.grouping.springPreferredId === a.id ? 35 : 0;
      const bPreference = state.projects.grouping.springPreferredId === b.id ? 35 : 0;
      const aScore = aPreference + (a.originalClass === player.originalClass ? 18 : 0) + (a.layerClass === state.teachingClass ? 10 : 0) + getRelationship(a.id) + rand(-4, 4);
      const bScore = bPreference + (b.originalClass === player.originalClass ? 18 : 0) + (b.layerClass === state.teachingClass ? 10 : 0) + getRelationship(b.id) + rand(-4, 4);
      return bScore - aScore;
    });
  const members = [state.playerId, ...candidates.slice(0, 7).map((student) => student.id)].sort();
  const used = new Set(members);
  const rest = state.cohort
    .filter((student) => !used.has(student.id) && !student.isExchangeFrench)
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((student) => student.id);
  state.presentations.gangyao = [members, ...chunkIds(rest, 8)];
  scheduleOwnPresentationNotice("gangyao");
  if (video) {
    state.stamina = clamp(state.stamina - 14, 0, maxStamina());
    state.mood = clamp(state.mood - 6);
    bumpPrep("social", 2);
  } else if (mode === "active") {
    bumpPrep("social", 1);
  }
}

function runGangyaoPresentation() {
  if (!state.projects.gangyao.grouped) {
    setupGangyaoProject("近现代青年与时代选择", false, "assigned");
  }
  const score = getPresentationScore("gangyao");
  const group = state.presentations.gangyao[0] || [];
  const names = group.map((id) => state.cohort.find((student) => student.id === id)?.name || id).join("、");
  const videoText = state.projects.gangyao.video ? "视频也交上去了。" : "没有拍视频，只交 PPT。";
  log(`纲要展示：${names}，题目《${state.projects.gangyao.topic}》。展示分 ${score}。${videoText}`);
  important("纲要展示", `题目《${state.projects.gangyao.topic}》，展示分 ${score}。`, { level: "urgent" });
}

function runSciencePhysicsPresentation() {
  const score = getSciencePhysicsProject().presentation;
  log(`科学基础-物理展示轮到你们班。六个班互评，大家分都给得体面；你们班展示互评分 ${score}。`);
  important("科学基础物理展示", `已展示；你们班展示互评分 ${fmt(score)}。`, { key: presentationImportantKey("sciencePhysics"), level: "urgent" });
}

function getSciencePhysicsProject() {
  if (!state.assessments.sciencePhysics) {
    const translation = clamp(68 + state.stats.language * 0.16 + state.stats.math * 0.12 + state.prep.math * 1.1 + rand(-5, 8));
    const performance = state.stats.social * 0.04 + state.stats.math * 0.04 + rand(-2, 2);
    const presentation = Math.round(clamp(89 + performance + [0,2,3][rehearsalCount("sciencePhysics")], 90, 100));
    state.assessments.sciencePhysics = { translation: Math.round(translation), presentation };
  }
  return state.assessments.sciencePhysics;
}

function showNewYearChoice() {
  const senior = state.term === 2;
  const gala = state.projects.newYear;
  const record = (outcome,detail)=>{
    (gala.history ??= {})[state.term] = outcome;
    important(currentTerm().name+" · 新年晚会",detail,{key:"gala:"+state.term});
    hideChoice();
    advanceCalendar();
  };
  const intro = senior
    ? "去年坐在台下的人，今年已经在后台帮新生调话筒了。主持人探出头来：“你们这届要不要也来一个节目？”"
    : "小礼堂门口贴出了节目单，最后还空着一行。有人在班群里问，要不要凑个节目一起上台。";
  showChoice("新年晚会",intro, [
    {
      label: "去看晚会",
      result:"体力 +18，情绪 +18，结束今天",
      run() {
        changeStats({},18,18);
        record("audience",senior ? "台上的新生唱起了去年那首歌。唱到副歌时，你们这一排比台上的声音还响。" : "你和室友在最后一排坐下，散场时嗓子都喊哑了。");
      }
    },
    {
      label: "报名表演",
      result:"看社交能力和人缘。登台后社交 +4，情绪 +22；落选情绪 +8。体力 +10，结束今天",
      run() {
        const success = state.stats.social + state.relationship * 0.35 + rand(-10, 12) >= 62;
        changeStats({},10,success ? 22 : 8);
        if (success) {
          gala.joined = true;
          state.stats.social = clamp(state.stats.social + 4);
          state.honors.social += 1;
        }
        record(success ? "performed" : "audition",success
          ? "报幕时听见了自己的法语名。台下有人举起手机，散场后群里多了好几段你的视频。"
          : "节目没选上，同学们给你留了个前排的位置。");
      }
    }
  ]);
}

function showSchlumbergerCupChoice() {
  const ranking = schlumbergerRanking();
  const playerRank = ranking.findIndex((entry) => entry.player) + 1;
  state.projects.schlumberger.finalists = ranking.slice(0, 10).map((entry) => entry.id);
  showChoice("斯伦贝谢杯-法语数理词汇大赛", `周三晚上，教室灯比平时亮，黑板上写着 énergie、gradient、rotationnel。按当前法语、数理和一点随机性估算，你的预赛排名约第 ${playerRank}。前 10 名进入个人决赛。`, [
    {
      label: "模拟过去",
      result: "按数值和随机性直接生成名次",
      run: () => simulateSchlumbergerCup(ranking)
    },
    {
      label: "自己玩个人决赛",
      result: playerRank <= 10 ? "进入 5 秒三选一答题" : "数值未进前 10，会在预赛淘汰",
      run: () => startSchlumbergerPlayerMode(ranking, playerRank)
    }
  ]);
  els.choicePanel.classList.add("schlumberger-choice");
  render(false);
}

function showBesanconSignupChoice() {
  showChoice("假期贝桑松游学报名", "大一下第 9 周，群里开始统计假期 Besançon 游学。年级大约会有 50 人报名。报名后，大一下结算结束会进入 4 周贝桑松模式；2024 年正好赶上巴黎奥运会。", [
    {
      label: "报名",
      result: "大一下后进入 4 周贝桑松模式",
      run: () => {
        state.projects.besancon.joined = true;
        state.mood = clamp(state.mood + 4);
        log("你报了贝桑松游学。名单里大约 50 人，群公告开始出现航班、住宿、保险和工坊报名。");
        hideChoice();
        render();
      }
    },
    {
      label: "不报名",
      result: "暑假留在国内",
      run: () => {
        log("你没有报名贝桑松游学。暑假会安静一些，但也少一段全法语环境。");
        hideChoice();
        render();
      }
    }
  ]);
  render(false);
}

function startBesanconMode() {
  state.mode = "besancon";
  state.plan = null;
  state.week = 1;
  state.day = 0;
  state.actionSlots = 0;
  state.classesToday = [];
  state.skippedClasses = {};
  state.stamina = clamp(maxStamina() * 0.86, 0, maxStamina());
  state.mood = clamp(state.mood + 12);
  log("刚到贝桑松，公寓前台递给你一把钥匙和一张折好的地图。");
  important("贝桑松游学", "每周可选一次工坊。前三个周末可跟团去洛桑、斯特拉斯堡，或自己去巴黎。最后一个周末集体回国。", { key: "besancon:start", level: "urgent" });
  enterDay(true);
}

function checkBesanconGates() {
  if (state.week > 4) {
    finishBesanconMode();
    return true;
  }
  if (state.week === 4 && state.day === 5) {
    important("返程通知", "周六退房，下午乘车前往机场。周日落地北京，记得带齐护照和行李。");
  } else if (state.week < 4 && state.day === 5 && state.projects.besancon.tripWeek !== state.week) {
    showBesanconTripChoice();
    render();
    return true;
  }
  return false;
}

function finishBesanconMode() {
  state.projects.besancon.completed = true;
  state.mode = "freshman";
  state.term = 1;
  state.week = finalFinishWeek();
  state.day = 6;
  summerApplication();
}

function showBesanconWorkshopChoice() {
  showChoice("贝桑松工坊", "每周一次自主报名项目。不同工坊给的收益不一样，但都会把你从课堂法语拽到真实表达里。", [
    { label: "唱歌工坊", result: "语音和情绪收益", run: () => doBesanconWorkshop("唱歌工坊", { language: 0.8, social: 0.25 }, -3, 8) },
    { label: "读报纸", result: "阅读和时事词汇", run: () => doBesanconWorkshop("读报纸", { language: 1.0, research: 0.15 }, -4, 3) },
    { label: "城市采访", result: "社交和口语压力更大", run: () => doBesanconWorkshop("城市采访", { language: 0.7, social: 0.8 }, -6, 5) },
    { label: "取消", result: "返回", run: () => { hideChoice(); render(); } }
  ]);
}

function doBesanconWorkshop(name, stats, stamina, mood) {
  if (state.projects.besancon.workshopWeek === state.week) return;
  state.projects.besancon.workshopWeek = state.week;
  state.projects.besancon.workshop = name;
  changeStats(stats, stamina, mood);
  bumpPrep("language", 1);
  log(`你报名了${name}。课堂上学到的句型第一次被迫拿到真实场景里用。`);
  hideChoice();
  nextWeek("city");
}

function doBesanconCityWalk() {
  const olympic = !state.projects.besancon.olympicSeen && Math.random() < 0.35;
  if (olympic) {
    state.projects.besancon.olympicSeen = true;
    changeStats({ language: 0.8, social: 0.3 }, -4, 14);
    log("你在城里看到了 2024 巴黎奥运会相关活动的转播和海报。法国人的讨论速度很快，但你居然听懂了一些关键词。");
  } else {
    changeStats({ language: 0.45, social: 0.2 }, -3, 9);
    log("你在 Besançon 城里闲逛，买东西、问路、看菜单，零碎法语比听力材料更不讲武德。");
  }
  nextWeek("city");
}

function showBesanconTripChoice() {
  if (state.week >= 4 || state.day < 5 || state.projects.besancon.tripWeek === state.week) return;
  showChoice("贝桑松周末", "大巴明早从公寓门口出发。你在群里翻了翻两条路线，又看了一眼去巴黎的车票。", [
    { label: "集体出游 · 洛桑", result: "去湖边野餐，练口语，心情 +12", run: () => doBesanconTrip("lausanne") },
    { label: "集体出游 · 斯特拉斯堡", result: "沿河逛老城，增进友谊，心情 +12", run: () => doBesanconTrip("strasbourg") },
    { label: "去巴黎", result: "去看奥运，体力 −10，心情 +18", run: () => doBesanconTrip("paris") },
    { label: "留在城里", result: "体力 +6，心情 +10", run: () => doBesanconTrip("local") }
  ]);
}

function doBesanconTrip(kind) {
  if (state.week >= 4 || state.day < 5 || state.projects.besancon.tripWeek === state.week) return;
  (state.projects.besancon.trips ??= {})[state.week] = kind;
  state.projects.besancon.tripWeek = state.week;
  if (kind === "paris") {
    state.projects.besancon.olympicSeen = true;
    changeStats({ language: 0.9, social: 0.5 }, -10, 18);
    log("你去了巴黎。2024 奥运会让地铁、警戒线和游客都变得夸张，但真实法语密度也直接拉满。");
  } else if (kind === "lausanne" || kind === "strasbourg") {
    const lake = kind === "lausanne";
    changeStats({ language: lake ? 1 : 0.5, social: lake ? 0.5 : 1 }, -6, 12);
    log(lake ? "在洛桑，大家坐在湖边分一条法棍。对岸山顶的雪亮得睁不开眼。" : "在斯特拉斯堡，大家为拍全教堂的尖顶，一路退到了广场另一头。");
  } else {
    changeStats({ language: 0.25 }, 6, 10);
    log("你留在 Besançon 城里慢慢走。没有大事件，但状态稳了下来。");
  }
  hideChoice();
  nextWeek("city");
}

function schlumbergerScore(student) {
  const prep = student.isPlayer ? state.prep.mixed * 1.5 : 0;
  return student.stats.language * 0.48 + student.stats.math * 0.45 + prep + (student.aiQuality || 0.9) * 5 + rand(-8, 10);
}

function schlumbergerRanking() {
  return state.cohort
    .filter((student) => !student.transferred && !student.isExchangeFrench)
    .map((student) => ({ id: student.id, name: student.name, player: student.isPlayer, score: schlumbergerScore(student) }))
    .sort((a, b) => b.score - a.score);
}

function simulateSchlumbergerCup(ranking) {
  const playerRank = ranking.findIndex((entry) => entry.player) + 1;
  const rank = playerRank <= 10 ? Math.max(1, Math.min(10, Math.round(playerRank + rand(-2, 3)))) : playerRank;
  finishSchlumbergerCup(rank, rank <= 10 ? "模拟决赛" : "预赛淘汰");
}

function startSchlumbergerPlayerMode(ranking, playerRank) {
  if (playerRank > 10) {
    finishSchlumbergerCup(playerRank, "预赛淘汰");
    return;
  }
  const finalists = ranking.slice(0, 10).filter((entry) => !entry.player);
  state.projects.schlumberger.mode = "play";
  state.projects.schlumberger.round = 1;
  state.projects.schlumberger.alive = finalists;
  state.projects.schlumberger.playerScore = ranking.find((entry) => entry.player)?.score || 60;
  state.projects.schlumberger.totalTime = 0;
  showSchlumbergerQuestion();
}

function showSchlumbergerQuestion() {
  const event = state.projects.schlumberger;
  const word = schlumbergerWords[rand(0, schlumbergerWords.length - 1)];
  const options = shuffle([word.zh, ...word.wrong]).map((label) => ({
    label,
    run: () => resolveSchlumbergerAnswer(label === word.zh)
  }));
  event.questionStartedAt = Date.now();
  clearTimeout(event.timer);
  event.timer = setTimeout(() => resolveSchlumbergerAnswer(false, true), 5000);
  showChoice(`个人决赛第 ${event.round} 轮`, `5 秒内选择 “${word.fr}” 的中文释义。当前场上：你 + ${event.alive.length} 人。`, options);
  els.choiceText.insertAdjacentHTML("beforeend", '<div class="clock"></div>');
  els.choicePanel.classList.add("schlumberger-choice");
  render(false);
}

function resolveSchlumbergerAnswer(correct, timeout = false) {
  const event = state.projects.schlumberger;
  if (event.done) return;
  clearTimeout(event.timer);
  const elapsed = Math.min(5, Math.max(0.1, (Date.now() - (event.questionStartedAt || Date.now())) / 1000));
  event.totalTime += elapsed;
  const npcCorrect = event.alive.filter((entry) => {
    const chance = clamp(0.34 + entry.score / 135, 0.28, 0.92);
    return Math.random() < chance;
  });
  if (!correct) {
    const sameRoundWorse = event.alive.length - npcCorrect.length;
    const rank = 1 + npcCorrect.length + Math.max(0, Math.floor(sameRoundWorse * 0.45));
    finishSchlumbergerCup(rank, timeout ? "超时淘汰" : "答错淘汰");
    return;
  }
  event.alive = npcCorrect;
  log(`斯伦贝谢杯个人决赛第 ${event.round} 轮：你答对了，用时 ${fmt(elapsed)} 秒；场上还剩你和 ${event.alive.length} 人。`);
  if (!event.alive.length) {
    finishSchlumbergerCup(1, "个人决赛冠军");
    return;
  }
  if (event.round >= 6) {
    const rank = 1 + event.alive.filter((entry) => entry.score > event.playerScore).length;
    finishSchlumbergerCup(rank, "多轮后按总用时和数值判定");
    return;
  }
  event.round += 1;
  showSchlumbergerQuestion();
}

function finishSchlumbergerCup(rank, reason) {
  const event = state.projects.schlumberger;
  clearTimeout(event.timer);
  event.done = true;
  event.rank = Math.max(1, Math.min(academicCohortSize(), rank));
  const award = event.rank <= 3 ? ["一等奖", "二等奖", "三等奖"][event.rank - 1] : event.rank <= 10 ? "个人决赛入围" : "未入围决赛";
  const gain = event.rank === 1 ? 2.4 : event.rank === 2 ? 1.8 : event.rank === 3 ? 1.3 : event.rank <= 10 ? 0.55 : 0.15;
  changeStats({ math: gain, language: gain * 0.85, social: gain * 0.45 }, event.rank <= 10 ? -2 : 0, event.rank <= 3 ? 10 : event.rank <= 10 ? 5 : 1);
  if (event.rank <= 3) {
    state.honors.competition += 4 - event.rank;
    state.honors.social += 1;
  } else if (event.rank <= 10) {
    state.honors.competition += 0.5;
  }
  log(`斯伦贝谢杯结果：${reason}，第 ${event.rank} 名，${award}。数理、法语、社交和情绪按名次获得加成。`);
  important("斯伦贝谢杯", `结果：第 ${event.rank} 名，${award}。`, { level: event.rank <= 10 ? "urgent" : "normal" });
  hideChoice();
  render();
}

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function showFengruJoinChoice() {
  showChoice("冯如杯-创意赛道", "第 3 周通知。2 人一组，期中后交论文，两周后校答辩，期末前出结果。", [
    {
      label: "找搭档参赛",
      run: () => {
        const partner = pickFengruPartner();
        state.projects.fengru.joined = true;
        state.projects.fengru.partner = partner.name;
        state.stamina = clamp(state.stamina - 8, 0, maxStamina());
        state.mood = clamp(state.mood - 3);
        bumpPrep("essay", 1);
        log(`你和 ${partner.name} 报了冯如杯创意赛道。接下来要把 idea 写成论文。`);
        hideChoice();
        advanceCalendar();
      }
    },
    {
      label: "不参加",
      run: () => {
        log("你没有参加冯如杯。省下的时间会回到课表里，不会出现在荣誉栏。");
        hideChoice();
        advanceCalendar();
      }
    }
  ]);
}

function pickFengruPartner() {
  const player = getPlayer();
  return state.cohort
    .filter((student) => student.id !== state.playerId)
    .sort((a, b) => {
      const aScore = getRelationship(a.id) + (a.originalClass === player.originalClass ? 10 : 0) + a.stats.research * 0.2 + rand(-4, 4);
      const bScore = getRelationship(b.id) + (b.originalClass === player.originalClass ? 10 : 0) + b.stats.research * 0.2 + rand(-4, 4);
      return bScore - aScore;
    })[0];
}

function runFengruSubmission() {
  if (!state.projects.fengru.joined || state.projects.fengru.submitted) return;
  state.projects.fengru.submitted = true;
  state.stamina = clamp(state.stamina - 10, 0, maxStamina());
  state.mood = clamp(state.mood - 4);
  bumpPrep("essay", 1);
  log(`冯如杯论文提交。你和 ${state.projects.fengru.partner} 把创意赛道的想法压进了格式模板。`);
  important("冯如杯论文提交", `你和 ${state.projects.fengru.partner} 已提交论文。`, { level: "urgent" });
}

function runFengruDefense() {
  if (!state.projects.fengru.gregoryAwarded) {
    state.projects.fengru.gregoryAwarded = true;
    log("冯如杯创意赛道校答辩：Grégory 获得一等奖。这个结果毫不意外。");
  }
  if (!state.projects.fengru.submitted || state.projects.fengru.award) return;
  const score = state.stats.research * 0.34 + state.stats.social * 0.22 + state.stats.math * 0.18 + state.prep.essay * 1.4 + rand(-8, 12);
  let award = "";
  if (score >= 78) award = "一等奖";
  else if (score >= 69) award = "二等奖";
  else if (score >= 60) award = "三等奖";
  else award = "未获奖";
  state.projects.fengru.award = award;
  if (award !== "未获奖") {
    state.honors.competition += award === "一等奖" ? 3 : award === "二等奖" ? 2 : 1;
    state.honors.social += 1;
  }
  log(`冯如杯校答辩结束：${award}。这个结果会作为一小部分进入国奖和三好评选。`);
  important("冯如杯校答辩", `答辩结果：${award}。`, { level: "urgent" });
}

function rankStudents(entries) {
  const sorted = entries.sort((a, b) => b.avg - a.avg || a.id.localeCompare(b.id));
  return {
    rank: sorted.findIndex(entry => entry.player) + 1,
    top10: sorted.slice(0, 10).map((entry, i) => ({ ...entry, rank: i + 1 }))
  };
}

function buildTermRanking(avg, playerFailed) {
  // Retain every opponent's result so annual rankings never reroll a semester.
  const projected = getNpcs().filter(s => !s.isExchangeFrench)
    .map(student => ({ student, strength: npcAcademicScore(student) + rand(-2, 2) + (student.termAverages?.[0] === 90.5 ? 7 : 0) }))
    .sort((a, b) => b.strength - a.strength);
  const failers = rand(2, 4);
  const entries = projected.map(({ student, strength }, index) => {
    const lastTerm = student.termAverages?.[0] || 0;
    // The sophomore benchmark already includes mechanics. Don't subtract its
    // difficulty a second time from a completed, credit-weighted result.
    const best = state.term === 2 && index === 0 ? 92.1 + rand(-2,2)/10 : 92;
    const score = index === 0 ? best : index === 1 ? 90.5 :
      clamp(89.5 - index * 0.19 + (strength - 71) * 0.18 + rand(-2, 2) / 5, 65, lastTerm >= 90 ? 89.8 : 89.3);
    const avg = Number(score.toFixed(1));
    student.termAverages ??= [];
    student.termAverages[state.term] = avg;
    return { id: student.id, name: student.name, avg, failed: index >= projected.length - failers };
  });
  entries.push({ id: state.playerId, name: state.name, avg, player: true, failed: playerFailed > 0 });
  const result = rankStudents(entries);
  state.cohortSummary = {
    rank: result.rank,
    topAvg: result.top10[0].avg,
    above90: entries.filter(entry => entry.avg >= 90).length,
    failers: entries.filter(entry => entry.failed).length
  };
  return result;
}

function academicCohortSize() {
  return state?.cohort?.filter((student) => !student.isExchangeFrench && !student.transferred).length || 72;
}

function npcAcademicScore(student) {
  return student.stats.language * 0.38 + student.stats.math * 0.28 + student.stats.social * 0.12 + student.stats.research * 0.1 + student.aiQuality * 8 + (student.name === "Grégory" ? 20 : 0);
}

function buildYearRanking() {
  if (state.records.length < 2) return null;
  const entries = state.cohort.filter(s => !s.isExchangeFrench && !s.transferred).map(student => {
    const terms = state.records.map((record, i) => {
      const credits = termCreditSum(i);
      if (student.isPlayer) return { score: Math.max(0, weightedAverage(record.scores) - record.penalty), credits };
      const historical = record.top10.find(entry => entry.id === student.id);
      const score = student.termAverages?.[i] ?? historical?.avg ?? clamp(npcAcademicScore(student) + 20, 65, 83);
      return { score, credits };
    });
    return { id: student.id, name: student.name, player: student.isPlayer, avg: Number(weightedAverage(terms).toFixed(1)) };
  });
  return { avg: entries.find(entry => entry.player).avg, ...rankStudents(entries) };
}

function termCreditSum(termIndex) {
  return termCourses[termIndex].courses.reduce((sum, course) => sum + course.credits, 0);
}

function semesterGrades() {
  if (!state.pe.theory) {
    state.pe.theory = true;
    bumpPrep("pe", 1);
    log("体育理论作业交上去了。标题很大，内容很水，但系统显示已提交。");
  }

  let scores = currentCourses().map(course => finalizeCourseScore(scoreCourse(course)));
  if (state.term < 2) scores = curveScoresIfNeeded(scores);
  if (state.term === 2) {
    for (const c of scores) {
      const bonus = state.projects.physics.allocation?.[c.name];
      if (bonus && !c.attendanceFail) {
        c.bonus = Math.min(100 - c.score, bonus);
        c.score += c.bonus;
      }
    }
  }
  let avg = weightedAverage(scores) - state.gradePenalty;
  avg = Math.max(0, Number(avg.toFixed(1)));
  return { scores, avg };
}

function finishTerm() {
  const { scores, avg } = semesterGrades();
  const failed = scores.filter((course) => course.score < 60);
  const deficit = failed.reduce((sum, course) => sum + (60 - course.score), 0);
  const bigOfficeBonus = officerPrestigePotential();
  if (playerOffices().some((office) => office.scope === "big") && bigOfficeBonus > 0) {
    state.honors.social += bigOfficeBonus;
    log(`大班干部荣誉评选加成：基础表现够用，加成 ${fmt(bigOfficeBonus)}；这个加成不是保底。`);
  }

  const ranking = buildTermRanking(avg, failed.length);
  const record = {
    term: currentTerm().name,
    avg,
    scores,
    failed: failed.length,
    deficit,
    penalty: state.gradePenalty,
    rank: ranking.rank,
    top10: ranking.top10
  };
  record.exams = { ...state.assessments.sittings };
  if (state.term===2) record.colles = colleRounds().map(r=>({index:r.index,score:r.score}));
  state.records.push(record);
  if (state.term === 2) {
    state.overall = buildYearRanking();
    publishCET(2);
  }

  const cohortSummary = state.cohortSummary;
  log(`${currentTerm().name}期末结算：按学分加权 ${avg.toFixed(1)}，挂科 ${failed.length} 门${state.gradePenalty ? `，点名/签到扣了 ${fmt(state.gradePenalty)} 分` : ""}。`);
  log(`年级分布：第一名约 ${cohortSummary.topAvg.toFixed(1)}，90+ 有 ${cohortSummary.above90} 人，挂科人数 ${cohortSummary.failers} 人。`);

  showTermReport(record, () => continueAfterTerm(scores, failed, deficit));
}

function continueAfterTerm(scores, failed, deficit) {
  if (state.term === 0) {
    applyLayeredFrench(scores);
    startNextTerm();
    return;
  }
  if (state.term === 2) {
    if (deficit > 20 || failed.length > 5) return showEnding(deficit > 20 ? "退学" : "重修", "请在档案里查看本学期各科成绩。", false);
    return showEnding("大二上 · 寒假", "收拾行李时，你翻到了大一第一堂课的姓名牌。三个学期过去了，你还留着它。大二上第 " + state.records[2].rank + " 名，三个学期总排名第 " + state.overall.rank + " 名。", true);
  }
  state.yearRanking = buildYearRanking();
  if (state.yearRanking) {
    important("大一学年成绩", `学年加权 ${state.yearRanking.avg.toFixed(1)}，年级约第 ${state.yearRanking.rank}。`, { level: "urgent" });
  }
  if (deficit > 20) {
    showEnding("退学", "大一下挂科差额超过 20 分。教务系统给出的结果很短，没有旁白。", false);
    return;
  }
  if (failed.length > 5) {
    state.recommendation = false;
    state.repeated = true;
    showEnding("重修", "挂科超过 5 门。你重新开始这一学期，保研资格随之消失。", false);
    return;
  }
  settleFreshmanTransfers();
  if (state.transferApplied) {
    showEnding(
      "逃离中法",
      `你走完了大一下的结算，学年加权 ${state.yearRanking?.avg.toFixed(1) || "--"}，年级约第 ${state.yearRanking?.rank || "--"}。转专业申请在期末后生效；后来听说牌子换了，学费数字也换了。`,
      true
    );
    return;
  }
  if (state.projects.besancon.joined && !state.projects.besancon.completed) {
    startBesanconMode();
    return;
  }
  summerApplication();
}

function currentTerm() {
  if (state?.mode === "besancon") return { id: "besancon", name: "贝桑松游学", courses: [] };
  return termCourses[state.term];
}

function showTermReport(record, onContinue) {
  important(`${record.term}成绩单`, `加权 ${record.avg.toFixed(1)}，年级约第 ${record.rank}，挂科 ${record.failed} 门。`, { key: `grade:${record.term}`, level: "urgent" });
  showChoice(`${record.term}成绩单`, termReportText(record), [
    {
      label: "查看前10名",
      result: state.term === 2 ? "学期及累计前 10 名" : "显示本学期年级前10名",
      run: () => showRankingDetail(record, () => showTermReport(record, onContinue))
    },
    {
      label: state.term === 2 ? "进入寒假" : state.term === 1 ? "继续到学年结算" : "进入下一学期",
      result: "确认成绩并继续",
      run: () => {
        hideChoice();
        onContinue();
      }
    }
  ]);
  render(false);
}

function termReportText(record) {
  const courses = record.scores.map(c => `${c.name} · ${c.credits} 学分    ${c.score} 分${c.bonus ? "（含拔尖 +" + c.bonus + "）" : ""}${c.score < 60 ? "（挂科）" : ""}`);
  const summary = `学分加权 ${record.avg.toFixed(1)}，年级第 ${record.rank}，挂科 ${record.failed} 门。`;
  const tail = [];
  if (record.term === "大二上" && state.overall) {
    if (record.colles?.length) {
      const avg = record.colles.reduce((n,r)=>n+r.score,0)/record.colles.length;
      tail.push("Colle："+record.colles.map(r=>"第 "+(r.index+1)+" 轮 "+r.score+"/20").join(" · ")+
        "，数分和代数各计 "+fmt(avg*.5,2)+"/10。");
    }
    const cet = state.projects.cet.entries[2];
    if (cet?.published) tail.push(cet.level + "级 " + cet.score + "（不计入排名）");
    tail.push("三个学期累计加权 " + fmt(state.overall.avg) + "，在读学生中第 " + state.overall.rank + " 名。");
  }
  return [summary, ...courses, `签到扣分：${fmt(record.penalty)}`, ...tail].join("\n");
}

function showRankingDetail(record, back) {
  const rows = record.top10.map(entry => `${entry.rank}. ${entry.name}${entry.player ? "（你）" : ""}    ${fmt(entry.avg)}`).join("\n");
  const overall = record.term === "大二上" && state.overall;
  const total = overall ? "\n\n三个学期总排名（在读）\n" + overall.top10.map(e => e.rank + ". " + e.name + "   " + fmt(e.avg)).join("\n") : "";
  showChoice(`${record.term}前10名`, rows + total, [
    { label: "返回成绩单", result: "继续查看各科成绩", run: back }
  ]);
}

function currentCourses() {
  const courses = currentTerm().courses;
  return state.isExchangeFrench ? courses.filter(c => !["essay","socialExam"].includes(c.type)) : courses;
}

function isFinalBannedCourse(course, midtermOnly) {
  return !midtermOnly &&
    state.attendance.finalBanTerm === state.term &&
    course.type !== "pe" &&
    !course.noExam &&
    course.final !== false;
}

function queueMakeup(course) {
  const key = `${state.term}:${course.name}`;
  if (state.makeupQueue.some((item) => item.key === key)) return;
  state.makeupQueue.push({
    key,
    course: course.name,
    sourceTerm: state.term,
    targetTerm: state.term + 1,
    resolved: false,
    passed: false
  });
}

function showMakeupChoice() {
  const pending = state.makeupQueue.filter((item) => !item.resolved && item.targetTerm === state.term);
  showChoice("开学第一周补考", `你有 ${pending.length} 门课因为免去期末考试资格进入补考。补考会按当前能力和假期残余准备重新判定。`, [
    {
      label: "参加补考",
      result: "通过则清掉挂科；不通过会失去保研资格",
      run: () => {
        const results = pending.map((item) => resolveMakeup(item));
        const failed = results.filter((item) => !item.passed);
        if (failed.length) state.recommendation = false;
        log(`补考结果：${results.map((item) => `${item.course}${item.passed ? "通过" : "未过"}`).join("；")}。`);
        hideChoice();
        render();
      }
    }
  ]);
}

function resolveMakeup(item) {
  const course = termCourses[item.sourceTerm]?.courses.find((entry) => entry.name === item.course);
  const base = state.stats.language * 0.22 + state.stats.math * 0.22 + state.stats.social * 0.08 + state.stats.research * 0.1 + state.stamina * 0.08 + rand(18, 38);
  const typeBonus = course?.type === "language" || course?.type === "listening" || course?.type === "techFrench"
    ? state.stats.language * 0.18
    : course?.type === "math" || course?.type === "mixed"
      ? state.stats.math * 0.18
      : state.stats.research * 0.08;
  const score = markPaper(course,base + typeBonus);
  item.resolved = true;
  item.score = score;
  item.passed = score >= 60;
  return item;
}

function leagueResponsibilityModifier() {
  if (!state.league) return 0;
  const readiness = state.stats.social * 0.38 + state.relationship * 0.24 + state.prep.social * 1.6 + state.mood * 0.08;
  if (readiness >= 62) return 1.6;
  if (readiness <= 48) return -2.2;
  return 0.4;
}

function scoreSciencePhysicsCourse(baseScore) {
  const project = getSciencePhysicsProject();
  return clamp(baseScore * 0.9 + project.translation * 0.05 + project.presentation * 0.05);
}

function scorePresentationCourse(course, finalExamScore) {
  const presentation = getPresentationScore(course.presentation);
  if (course.presentation === "xigai") {
    return clamp(presentation + finalExamScore * 0.6, 55, 93);
  }
  if (course.presentation === "sizheng") {
    return scoreBand(presentation + finalExamScore * 0.7, 70, 93);
  }
  if (course.presentation === "english1" || course.presentation === "english2") {
    return clamp(presentation + finalExamScore * 0.6);
  }
  if (course.presentation === "gangyao") {
    return scoreBand(presentation + finalExamScore * 0.6, 70, 93);
  }
  return finalExamScore;
}

function getPresentationScore(kind) {
  if (!state.assessments.presentations) state.assessments.presentations = {};
  if (!state.assessments.presentations[kind]) {
    state.assessments.presentations[kind] = Math.round(buildPresentationScore(kind));
  }
  return state.assessments.presentations[kind];
}

function getNpcPresentationScore(kind, groupIndex) {
  if (!state.assessments.npcPresentations) state.assessments.npcPresentations = {};
  const key = `${kind}:${groupIndex}`;
  if (state.assessments.npcPresentations[key]) return state.assessments.npcPresentations[key];
  const group = state.presentations[kind]?.[groupIndex] || [];
  const members = group.map((id) => state.cohort.find((student) => student.id === id)).filter(Boolean);
  const avg = (field) => members.reduce((sum, student) => sum + (student.stats[field] || 0), 0) / Math.max(1, members.length);
  let score = 72 + avg("social") * 0.1 + avg("research") * 0.05 + rand(-5, 7);
  if (kind === "xigai") score = clamp(18 + avg("social") * 0.1 + avg("research") * 0.06 + rand(-3, 5), 14, 38);
  if (kind === "sizheng") score = clamp(14 + avg("social") * 0.11 + avg("research") * 0.07 + rand(-3, 4), 12, 30);
  if (kind === "english1" || kind === "english2") score = clamp(18 + avg("english") * 0.08 + avg("social") * 0.12 + rand(-3, 5), 16, 40);
  if (kind === "gangyao") score = clamp(20 + avg("social") * 0.1 + avg("research") * 0.08 + rand(-3, 6), 16, 40);
  state.assessments.npcPresentations[key] = Math.round(score);
  return state.assessments.npcPresentations[key];
}

function buildPresentationScore(kind) {
  const { social, research, language } = state.stats;
  const teamwork = state.relationship * 0.045 + state.mood * 0.025 + Math.min(state.prep.social, 24) * 0.13;
  const practice = [0, 2, 3][rehearsalCount(kind)];
  const base = teamwork + practice + rand(-3, 3);
  if (kind === "xigai") {
    const innovation = research * 0.09 + language * 0.035;
    return clamp(10 + social * 0.105 + innovation + base, 8, 40);
  }
  if (kind === "sizheng") return clamp(11 + social * 0.09 + research * 0.05 + base, 12, 30);
  if (kind === "gangyao") {
    const project = state.projects.gangyao;
    const projectBonus = (project.video ? 4 : 0) - (project.mode === "assigned" ? 3 : 0);
    return clamp(16 + social * 0.11 + research * 0.08 + base + projectBonus, 12, 40);
  }
  return clamp(15 + state.stats.english * 0.11 + social * 0.1 + base, 14, 40);
}

function isFrenchCourse(course) {
  return ["language", "listening", "techFrench", "reading"].includes(course.type);
}

function weightedAverage(scores) {
  const credits = scores.reduce((sum, course) => sum + course.credits, 0);
  return scores.reduce((sum, course) => sum + course.score * course.credits, 0) / credits;
}

function finalizeCourseScore(course) {
  return { ...course, score: Math.round(clamp(course.score, 0, 100)) };
}

function curveScoresIfNeeded(scores, target = 91.8) {
  if (weightedAverage(scores) <= target) return scores;
  const curved = scores.map(course => ({ ...course }));
  const film = state.projects.gangyao;
  let rounds = 0;
  while (weightedAverage(curved) > target) {
    for (const course of curved) {
      const floor = course.presentation === "gangyao" && film.video && film.topic.includes("西南联大") ? 90 : 60;
      if (course.score > floor && !course.attendanceFail) course.score--;
    }
    rounds++;
  }
  log(`期末统一调分：各科最多下调 ${rounds} 分，按调整后的整数成绩重新加权。`);
  return curved;
}

function applyLayeredFrench(scores) {
  const frenchNamesForLayer = new Set(["综法1", "视听说1", "科法1"]);
  const playerFrench = weightedAverage(scores.filter((course) => frenchNamesForLayer.has(course.name)));
  const player = getPlayer();
  player.frenchFallScore = playerFrench;
  layerFrenchCohort(state.cohort);
  state.teachingClass = player.layerClass;
  state.flags.springLayered = true;
  log(`大一上法语加权 ${playerFrench.toFixed(1)}，中国学生年级第 ${player.frenchRank}。前 48 名进入 1-4 快班，后 24 名进入 5-6 慢班；你在分层 ${player.layerClass} 班。`);
}

function layerFrenchCohort(cohort) {
  cohort.filter((student) => student.isExchangeFrench).forEach((student) => {
    student.layerClass = 0;
    student.frenchRank = 0;
  });
  const ranked = cohort.filter((student) => !student.isExchangeFrench).sort((a, b) => b.frenchFallScore - a.frenchFallScore);
  ranked.forEach((student, index) => {
    student.frenchRank = index + 1;
    student.layerClass = index < 48 ? 0 : 5;
  });
  ranked
    .slice(0, 48)
    .sort((a, b) => a.id.localeCompare(b.id))
    .forEach((student, index) => {
      student.layerClass = Math.floor(index / 12) + 1;
  });
  ranked
    .slice(48)
    .sort((a, b) => a.id.localeCompare(b.id))
    .forEach((student, index) => {
      student.layerClass = Math.floor(index / 12) + 5;
    });
}

function settleFreshmanTransfers() {
  const gregory = state.cohort.find(s => s.name === "Grégory");
  const quota = state.flags.transferQuota ??= Math.round(state.cohort.length / 6) + rand(-1,1);
  const npcQuota = quota - Number(state.transferApplied);
  const targets = ["电子信息工程学院", "软件学院", "人工智能学院", "自动化学院"];
  const pool = shuffle(getNpcs().filter(s => !s.isExchangeFrench && s !== gregory));
  const moved = state.cohort.filter(s => s.transferred && s !== gregory);
  // Keep the six teaching groups viable, including old saves with earlier transfers.
  for (const student of pool) {
    if (moved.length + Number(Boolean(gregory)) >= npcQuota) break;
    if (pool.filter(s => s.layerClass === student.layerClass && !moved.includes(s)).length > 5) moved.push(student);
  }
  if (gregory) moved.unshift(gregory);
  for (const [i,s] of moved.entries()) {
    s.transferred = true;
    s.destination ??= targets[i % targets.length];
    s.layerClass = 0;
  }
  state.flags.freshmanTransfersSettled = true;
  state.studentUnion = state.studentUnion.filter(m => !moved.some(s => s.id === m.id));
  const committees = state.classCommittees;
  const used = new Set(state.cohort.filter(s => s.offices.length).map(s => s.id).concat(state.studentUnion.map(m => m.id)));
  for (const [no, roles] of Object.entries({0: committees.big, ...committees.small})) {
    for (const [kind, member] of Object.entries(roles)) {
      if (!member || !moved.some(s => s.id === member.id)) continue;
      const eligible = getNpcs().filter(s => (!+no || s.originalClass === +no) && (kind !== "secretary" || s.league));
      roles[kind] = pickOfficer(eligible, kind, used, { leagueOnly: kind === "secretary", role: member.role });
    }
  }
  applyOfficerFlags(state.cohort, committees);
  important("转专业名单", (moved.length + Number(state.transferApplied)) + " 位同学转出。你仍然可以在同学录找到他们。\n" +
    targets.map(d => d + "：" + moved.filter(s => s.destination === d).map(s => s.name).join("、")).join("\n"), {key:"transfers"});
}

function startNextTerm(term = 1) {
  state.term = term;
  state.mode = term === 1 ? "freshman" : "sophomore";
  state.plan = null;
  state.week = 1;
  state.day = 0;
  state.gradePenalty = 0;
  state.assessments = {};
  state.prep = { language: 0, listening: 0, math: 0, mixed: 0, general: 0, computer: 0, social: 0, essay: 0, pe: 0 };
  state.pe = { corridor: 0, corridorToday: 0, self: 0, selfWeek: 0, selfToday: false, proxy: 0, theory: false };
  state.attendance = { caught: 0, finalBanTerm: null };
  state.organization.nextBigMeetingWeek = rand(2, 3);
  state.organization.nextSmallLeagueWeek = rand(2, 3);
  if (term === 1) ensureEnglish2Groups();
  if (term === 2 && state.projects.lab.joined) state.projects.lab.stage = "实验助理";
  transitionLanguageLevel(term === 1 ? "A2" : "B1");
  state.prep.english = 0;
  publishCET(term - 1);
  announceTerm();
  state.stamina = clamp(maxStamina() * 0.82, 0, maxStamina());
  state.mood = clamp(state.mood + 8);
  log(term === 1 ? "换了教室，换了同桌，黑板上还是那句 Bonjour。" : "又到九月。二号楼门口贴了一张新课表。");
  enterDay(true);
}

function transitionLanguageLevel(level) {
  if (state.languageLevel === level) return;
  state.cohort.forEach((student) => {
    const oldLanguage = student.stats.language;
    const coefficient = clamp(0.5 + oldLanguage * 0.0045, 0.55, 0.9);
    student.stats.language = Number(clamp(oldLanguage * coefficient).toFixed(2));
  });
  state.stats = getPlayer().stats;
  state.languageLevel = level;
  log("这学期的法语课开始用 " + level + " 教材。上学期的基础越扎实，换级时保留的进度越多。");
}

function runResearchAction() {
  if (state.projects.lab.joined) {
    doLabChores();
    return;
  }
  showResearchEmailChoice();
}

function showResearchEmailChoice() {
  showChoice("发邮件找老师", "刚进组一般从读论文、翻译文档、整理数据和复现实验开始。邮件写得越具体，越容易收到回复。", [
    {
      label: "认真读方向后写",
      run: () => applyResearchEmail("careful")
    },
    {
      label: "找学长引荐",
      run: () => applyResearchEmail("intro")
    },
    {
      label: "群发模板邮件",
      run: () => applyResearchEmail("template")
    },
    {
      label: "取消",
      run: () => { hideChoice(); render(); }
    }
  ], "lab");
}

function applyResearchEmail(mode) {
  const lab = state.projects.lab;
  lab.emails += 1;
  const modeBonus = { careful: 18, intro: 12, template: -8 }[mode];
  const socialBonus = mode === "intro" ? state.relationship * 0.18 : 0;
  const score = state.stats.research * 0.42 + state.stats.math * 0.2 + state.stats.language * 0.1 + state.stats.social * 0.14 + socialBonus + modeBonus + rand(-12, 14);
  state.stamina = clamp(state.stamina - (mode === "template" ? 3 : 7), 0, maxStamina());
  state.mood = clamp(state.mood - (mode === "template" ? 1 : 4));
  if (score >= 58) {
    const advisors = ["材料与结构课题组", "飞行器总体小组", "智能制造实验室", "计算物理方向"];
    lab.joined = true;
    lab.advisor = advisors[rand(0, advisors.length - 1)];
    lab.stage = "实验助理";
    lab.progress = 1;
    changeStats({ research: 0.6, social: 0.2 }, 0, 2);
    log(`邮件有回音：你进了${lab.advisor}。老师说先从读论文和整理数据开始，不急着谈论文。`);
  } else {
    changeStats({ research: 0.2 }, 0, -2);
    log(mode === "template" ? "模板邮件像群发通知一样沉进了老师邮箱。" : "邮件发出去了，但暂时没有回音。你至少知道下次要把问题写得更具体。");
  }
  hideChoice();
  nextWeek();
}

function showMentorChoice() {
  const mentor = state.mentor;
  const special = mentor.name === "Mathéo"
    ? "Mathéo 会把你现在最薄弱的学习项拆成一周计划。"
    : "Inès 更懂学生工作、展示分工和答辩该怎么说。";
  showChoice(`梦拓 ${mentor.name}`, `${mentor.id}，负责 ${mentor.dorm}，${mentor.strength}。${special}`, [
    {
      label: "问游戏机制",
      run: () => {
        mentor.helpUsed += 1;
        changeStats({}, -2, 5);
        log(`${mentor.name} 的建议：“点课表能单独复习一门课。展示前约人排练两次，比临上台再背稿子有用。”`);
        hideChoice();
        nextWeek();
      }
    },
    {
      label: mentor.name === "Mathéo" ? "请他辅导学习" : "请她指导社会工作",
      run: () => {
        mentor.helpUsed += 1;
        if (mentor.name === "Mathéo") {
          const weak = state.stats.language < state.stats.math ? "language" : "math";
          const label = weak === "language" ? "法语" : "数理";
          changeStats({ [weak]: 1.2, research: 0.2 }, -4, 3);
          bumpPrep(weak === "language" ? "language" : "math", 1);
          log(`Mathéo 帮你梳理了${label}复习路线。你第一次觉得梦拓不是只会发通知。`);
        } else {
          changeStats({ social: 1.2, research: 0.2 }, -4, 4);
          bumpPrep("social", 1.2);
          state.honors.social += 0.25;
          log("Inès 帮你改了展示分工和答辩措辞。她说学生工作最怕“没人负责但人人有意见”。");
        }
        hideChoice();
        nextWeek();
      }
    },
    {
      label: "一起出去玩",
      result: "恢复体力和情绪，增加社交；消耗一个行动槽",
      run: () => {
        mentor.helpUsed += 1;
        const socialGain = mentor.name === "Inès" ? 0.7 : 0.45;
        changeStats({ social: socialGain }, 10, 14);
        state.honors.social += 0.12;
        log(`你和梦拓 ${mentor.name} 出去转了一圈。TA 没讲太多大道理，只把几个坑提前指给你看；状态回来了不少。`);
        hideChoice();
        nextWeek();
      }
    },
    { label: "取消", run: () => { hideChoice(); render(); } }
  ], "pavilion");
}

function runLeagueAction() {
  if (state.league) return partyMenu();
  if (state.leagueApplication.submitted) {
    log("入团申请书已经交了。第 10 周会统一答辩，名额一般只有 2-3 个。");
    render();
    return;
  }
  state.leagueApplication.submitted = true;
  state.leagueApplication.term = state.term;
  state.leagueApplication.attempts += 1;
  changeStats({ social: 0.2 }, -2, 1);
  log("你交了入团申请书。后面不是自动通过，第 10 周要看成绩、社交、展示和答辩。");
  nextWeek();
}

function doLabChores() {
  const lab = state.projects.lab;
  lab.progress += 1;
  const tasks = [
    "你把一批实验数据整理成表格，第一次发现命名规范能拯救周末。",
    "你复现了师兄脚本的一小段，输出图像终于不是空白。",
    "你读完一篇英文论文摘要，真正看懂的部分比标黄的部分少。",
    "你帮忙翻译了几页说明文档，法语和科研能力都被迫见面。"
  ];
  bumpPrep("computer", 0.8);
  bumpPrep("essay", 0.5);
  changeStats({ research: 1.0, math: 0.25, language: 0.15 }, -7, -2);
  if (lab.progress >= 5) state.honors.competition += 0.2;
  log(tasks[rand(0, tasks.length - 1)]);
  nextWeek();
}

function showCorridorChoice() {
  const availableToday = Math.min(3 - state.pe.corridorToday, 32 - state.pe.corridor);
  if (availableToday <= 0) {
    log(state.pe.corridor >= 32 ? "体能锻炼走廊已经刷满 32 次。" : "今天的体能锻炼走廊已经走满 3 次。");
    render();
    return;
  }
  showChoice("体能锻炼走廊", `走廊最多计 32 次，每天最多 3 次。今天还能计 ${availableToday} 次；如果专门去刷，一般会走满。`, [
    {
      label: `自己走 ${availableToday} 次`,
      run: () => {
        const add = availableToday;
        state.pe.corridor += add;
        state.pe.corridorToday += add;
        bumpPrep("pe", 1);
        changeStats({ fitness: 2 }, -6, 2);
        log(add > 0 ? `你自己走了 ${add} 次体能锻炼走廊。` : "走廊次数已经刷满。");
        hideChoice();
        nextWeek("sport");
      }
    },
    {
      label: "找人代刷",
      run: () => {
        const helper = bestFavorStudent();
        const chance = state.stats.social * 0.5 + getRelationship(helper.id) * 0.42 + rand(-15, 15);
        if (chance >= 55) {
          const add = availableToday;
          state.pe.corridor += add;
          state.pe.corridorToday += add;
          state.pe.proxy += add;
          adjustRelationship(helper.id, -3);
          log(`${helper.name} 帮你代刷了 ${add} 次走廊。人情账没有显示在体育系统里。`);
        } else {
          adjustRelationship(helper.id, -2);
          state.mood = clamp(state.mood - 4);
          log(`你去找 ${helper.name} 代刷，但对方没接这个活。`);
        }
        hideChoice();
        nextWeek();
      }
    },
    backToDay()
  ]);
}

function skipLecture() {
  if (state.day >= 5 || isHolidayWeek()) {
    goOutWeekend();
    return;
  }
  const skippable = state.classesToday.filter((course) => !state.skippedClasses[classKey(course)]);
  if (!skippable.length) {
    log("今天已经没有课可翘了。再点这个按钮只会显得你很想不上课。");
    render();
    return;
  }
  showChoice("选择要翘的课", "翘掉一节课会撤销这节课已经给你的所有加成和消耗，在课表上划掉，并额外获得 1 个行动槽。法语三大课必点名。", [
    ...skippable.map((course) => ({
      label: course.name,
      result: skipRiskText(course),
      run: () => applySkipCourse(course)
    })),
    { label: "取消", result: "不改变今天安排", run: () => { hideChoice(); render(); } }
  ]);
  render(false);
}

function applySkipCourse(course) {
  undoClassEffect(course);
  const key = classKey(course);
  state.skippedClasses[key] = true;
  state.actionSlots += 1;
  log(`你翘掉了 ${course.name}。这节课的加成和消耗都从今天记录里划掉，课余行动槽 +1。`);
  const called = isMandatoryRollCall(course) || (isRollCallCourse(course) && Math.random() < 0.28);
  if (!called) {
    hideChoice();
    render();
    return;
  }
  showAttendanceChoice(course);
  render(false);
}

function undoClassEffect(course) {
  const effect = state.classEffectsToday[classKey(course)];
  if (!effect) return;
  Object.entries(effect.prepDelta || {}).forEach(([key, value]) => bumpPrep(key, -value));
  Object.entries(effect.statsDelta || {}).forEach(([key, value]) => adjustAbilityDirect(key, -value));
  if (effect.quizDelta) state.assessments.frenchQuizBonus = clamp((state.assessments.frenchQuizBonus || 0) - effect.quizDelta, -3, 5);
  state.stamina = clamp(state.stamina - (effect.staminaDelta || 0), 0, maxStamina());
  state.mood = clamp(state.mood - (effect.moodDelta || 0));
}

function showAttendanceChoice(course) {
  const french = isMandatoryRollCall(course);
  showChoice(
    french ? "法语课点名" : "大课点名",
    `${course.name} ${french ? "必点名，老师发现你不在。" : "点名/签到，恰好点到你。"}`,
    [
      {
        label: "找人代签到",
        result: french ? "法语小班很难糊弄，只有小概率不被发现" : "看社交和好感，失败会被记一次",
        run: () => resolveProxySign(course)
      },
      {
        label: "交假条",
        result: "不记被发现，但会消耗体力、情绪和一点行动槽",
        run: () => {
          state.stamina = clamp(state.stamina - 8, 0, maxStamina());
          state.mood = clamp(state.mood - 6);
          state.actionSlots = Math.max(0, state.actionSlots - 1);
          log(`你给 ${course.name} 补了一张假条。没有记缺勤，但省下的时间还回去了一部分。`);
          hideChoice();
          render();
        }
      },
      {
        label: "接受结果",
        result: "记一次翘课被发现，并扣总评",
        run: () => {
          registerAttendanceCaught(course, "你接受了点名结果");
          hideChoice();
          render();
        }
      }
    ]
  );
}

function resolveProxySign(course) {
  const helper = bestFavorStudent();
  const french = isMandatoryRollCall(course);
  const pass = state.stats.social * 0.48 + getRelationship(helper.id) * 0.36 + rand(-18, 18);
  const caughtChance = french ? 0.82 : 0.16;
  if (pass >= 56 && Math.random() >= caughtChance) {
    adjustRelationship(helper.id, -3);
    log(`${helper.name} 帮你代签 ${course.name}，这次没有被发现。`);
  } else {
    adjustRelationship(helper.id, french ? -8 : -4);
    registerAttendanceCaught(course, `${helper.name} 代签 ${course.name} 没糊弄过去`);
  }
  hideChoice();
  render();
}

function registerAttendanceCaught(course, prefix) {
  const penalty = state.league ? 1.5 : 1;
  state.attendance.caught += 1;
  state.gradePenalty += penalty;
  log(`${prefix}，${course.name} 总评扣 ${fmt(penalty)} 分。翘课被发现 ${state.attendance.caught}/6。`);
  if (state.attendance.caught > 5 && state.attendance.finalBanTerm === null) {
    state.attendance.finalBanTerm = state.term;
    log("翘课被发现超过五次：本学期直接免去期末考试资格，相关课程记为挂科，等下一学期开学第一周补考。");
  }
}

function skipRiskText(course) {
  if (isMandatoryRollCall(course)) return "必点名；代签只有小概率不被发现";
  if (isRollCallCourse(course)) return "可能点名；被发现会扣分并累计缺勤";
  return "通常不点名；仍会划掉这节课收益";
}

function isMandatoryRollCall(course) {
  return ["综合法语", "科法", "视听说", "法语读写1"].includes(course.name);
}

function isRollCallCourse(course) {
  if (isMandatoryRollCall(course)) return true;
  const todayName = course.name;
  return currentCourses().some((item) => item.rollCall && courseNameMatchesSchedule(item.name, todayName));
}

function courseNameMatchesSchedule(courseName, scheduleName) {
  const aliases = {
    综法1: ["综合法语"], 综法2: ["综合法语"], 综法3: ["综合法语"],
    数分2: ["数学分析2", "数分TD"], 代数: ["代数TD"], 信号1: ["信号TD"],
    工化2: ["工业化学2"], 理论力学1: ["理论力学"],
    数分1: ["数学分析", "数学分析习题"],
    航概: ["航空航天概论"],
    导论: ["工程师导论"],
    工化1: ["工业化学"],
    柯基: ["科学基础大课", "科学基础习题"]
  };
  return courseName === scheduleName || scheduleName.includes(courseName) || courseName.includes(scheduleName) || aliases[courseName]?.includes(scheduleName);
}

function goOutWeekend() {
  const options = [
    "你出校吃了一顿不用看课表的饭，手机里暂时没有未读作业。",
    "你去市区逛了一圈，回来时北航东门的风也没那么像 ddl。",
    "你把周末完整留给自己。没有翘课，因为本来就没有课。"
  ];
  changeStats({ social: 0.3 }, 30, 24);
  state.honors.social += 0.1;
  log(options[rand(0, options.length - 1)]);
  nextWeek();
}

function scorePE() {
  const fit = state.stats.fitness;
  const jitter = state.assessments.peJitter ??= rand(-4, 5);
  const effective = clamp(fit + state.prep.pe * 2 + state.pe.self * 0.35 + state.pe.corridor * 0.18 + jitter);
  const gender = state.gender;
  const test = gender === "male" ? {
    runName: "1000 米",
    runSeconds: Math.round(345 - effective * 1.48),
    jump: Math.round(170 + effective * 1.05),
    strengthName: "引体向上",
    strength: Math.round(-2 + effective * 0.2),
    sprint: Number((10.3 - effective * 0.04).toFixed(1))
  } : {
    runName: "800 米",
    runSeconds: Math.round(335 - effective * 1.37),
    jump: Math.round(120 + effective * 0.9),
    strengthName: "仰卧起坐",
    strength: Math.round(-5 + effective * 0.56),
    sprint: Number((11.2 - effective * 0.04).toFixed(1))
  };
  const testScore = clamp(effective + (state.pe.self >= 12 ? 4 : 0));
  const skill = clamp(90 + fit * 0.06 + state.prep.pe * 0.65 + (state.assessments.peSkill ??= rand(-1, 5)), 90, 100);
  const theory = state.pe.theory ? 88 : 60;
  const routine = state.pe.corridor >= 32 && state.pe.self >= 16 ? 100 : 0;
  const total = clamp(testScore * 0.4 + skill * 0.4 + theory * 0.1 + routine * 0.1);
  return { total, testScore, skill, theory, routine, metrics: test };
}

function showChoice(title, text, choices, photo = null) {
  if (freshmanReplay) {
    freshmanReplay.pending = choices;
    return;
  }
  showDialog(title, text, choices, photo);
}

function showDialog(title, text, choices, photo) {
  els.choicePanel.classList.remove("hidden", "schlumberger-choice");
  const scene = $("#choicePhoto");
  scene.hidden = !photo;
  if (photo) setCampusPhoto(scene, photo);
  els.choiceTitle.textContent = cleanNumberText(title);
  els.choiceText.textContent = cleanNumberText(text);
  els.choiceButtons.replaceChildren();
  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    const label = document.createElement("strong");
    label.textContent = cleanNumberText(choice.label);
    button.append(label);
    if (choice.result) {
      const result = document.createElement("span");
      result.textContent = cleanNumberText(choice.result);
      button.append(result);
    }
    button.addEventListener("click", choice.run);
    els.choiceButtons.appendChild(button);
  });
  els.choicePanel.showModal();
  els.choicePanel.scrollTop = 0;
}

function hideChoice() {
  if (freshmanReplay || state?.isFreshmanAI) return;
  els.choicePanel.close();
  els.choicePanel.classList.add("hidden");
  els.choicePanel.classList.remove("schlumberger-choice");
}

function showEnding(title, text, success) {
  hideChoice();
  $("#endingFreshmen").hidden = !state.projects.mentoring?.students;
  els.gameScreen.classList.add("hidden");
  els.setupScreen.classList.add("hidden");
  els.endingScreen.classList.remove("hidden");
  els.endingScreen.querySelector("small").textContent = success ? state.term === 2 ? "FIN · 2024 / 2025" : "FIN · 2023 / 2024" : "FIN · 学籍变动";
  els.endingTitle.textContent = cleanNumberText(title);
  els.endingText.textContent = cleanNumberText(text);
  els.endingStats.innerHTML = "";
  const rows = [
    ["大一上加权", state.records[0]?.avg.toFixed(1) || "--"],
    ["大一下加权", state.records[1]?.avg.toFixed(1) || "--"],
    ["法语分层", `${state.teachingClass} 班`],
    ["体育走廊", `${state.pe.corridor}/32`],
    ["自主锻炼", `${state.pe.self}/16`],
    ["点名扣分", fmt(state.records.reduce((sum, record) => sum + record.penalty, 0))],
    ["完成周目标", state.goalsCompleted || 0],
    ["大一加权", state.yearRanking ? fmt(state.yearRanking.avg) : "--"],
    ["大一排名", state.yearRanking?.rank || "--"],
    ...(state.overall ? [["大二上加权",fmt(state.records[2].avg)],["大二上排名",state.records[2].rank],["总加权",fmt(state.overall.avg)],["总排名",state.overall.rank]] : [])
  ];
  rows.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.innerHTML = `<strong>${label}</strong><br><span>${value}</span>`;
    els.endingStats.appendChild(item);
  });
  renderStaticPanels();
  cleanRenderedNumbers();
}

function render() {
  if (!state || freshmanReplay) return;
  els.playerName.textContent = state.name;
  els.avatar.textContent = state.name.slice(0, 1).toUpperCase();
  els.termLabel.textContent = state.mode === "besancon" ? "Été 2024" : isHolidayWeek() ? "国庆假期" :
    state.week >= finalStartWeek() ? "期末考试" : state.week === midtermWeek() ? "期中考试" : "距期末 " + (finalStartWeek() - state.week) + " 周";
  els.semesterName.textContent = currentTerm().name;
  els.weekName.textContent = `第 ${state.week} 周 · ${dayNames[state.day]}`;
  els.weekNarrative.textContent = narrative();
  setCampusPhoto($("#profileScene"), dailyCampusPhoto());
  $("#momentsButton").classList.toggle("unread", Boolean(state.flags.unread));
  $("#examPlan").hidden = state.mode === "besancon";
  renderStatus();
  renderCourses();
  renderActions();
  renderRecords();
  renderLogs();
  renderImportantEvents();
  renderStaticPanels();
  renderRelationships();
  renderPlan();
  renderUpcoming();
  snapshotMeters();
  lucide.createIcons();
}

function renderStatus() {
  const player = getPlayer();
  els.recommendStatus.textContent = state.recommendation ? "仍保留" : "已失去";
  els.leagueStatus.textContent = `${player.id} · ${state.teachingClass} 班${state.league ? " · 团员" : ""}`;
  const rows = [
    { name: "体力", key: "math", icon: "zap", value: state.stamina, max: maxStamina() },
    { name: "情绪", key: "social", icon: "heart", value: state.mood },
    ...statDefs.map(stat => ({ ...stat, name: stat.key === "language" ? "法语 " + state.languageLevel : stat.name, value: state.stats[stat.key] })),
    { name: "英语", key: "english", icon: "book-a", value: state.stats.english },
    { name: "人缘", key: "language", icon: "users", value: state.relationship }
  ];
  els.meters.innerHTML = rows.map(row => {
    const pct = clamp(100 * row.value / (row.max || 100));
    return `<div class="meter-row" data-tone="${row.key}">
      <div class="meter-meta">${icon(row.icon)}${row.name}<span>${fmt(row.value)}${row.max ? "/" + fmt(row.max) : ""}</span></div>
      <div class="bar"><span style="width:${pct}%"></span></div>
    </div>`;
  }).join("");
}

function renderCourses() {
  els.courses.innerHTML = "";
  const exams = semesterExams();
  dayNames.forEach((_, dayIndex) => {
    const day = document.createElement("div");
    day.className = `schedule-day ${dayIndex === state.day ? "is-today" : ""}`;
    const activeCourses = lessonsOn(dayIndex,exams);
    const events = scheduleDayEvents(dayIndex,exams);
    day.innerHTML = `<strong>${dayNames[dayIndex]}</strong>`;
    if (!events.length && !activeCourses.length) {
      const empty = document.createElement("span");
      empty.className = "schedule-empty";
      empty.innerHTML = icon(isExamPeriod() ? "pen-line" : "sun") + (isHolidayWeek() ? "国庆" : isExamPeriod() ? "自习" : "休息");
      day.appendChild(empty);
    } else {
      activeCourses.forEach((course) => {
        const skipped = Boolean(state.skippedClasses[classKey(course, state.term, state.week, dayIndex)]);
        const badges = scheduleEventBadges(course, dayIndex);
        const button = document.createElement("button");
        button.type = "button";
        button.className = `schedule-course ${skipped ? "is-skipped" : ""} ${badges.some((badge) => badge.urgent) ? "has-event" : ""}`;
        button.style.order = course.start || 0;
        button.dataset.tone = course.prep?.mixed || course.prep?.math ? "math" : course.prep?.pe ? "fitness" : course.prep?.social ? "social" : course.prep?.language || course.prep?.listening ? "language" : "research";
        const short = { 科学基础大课: "柯基大课", 科学基础习题: "柯基习题", 航空航天概论: "航概", 工程师导论: "导论", 数学分析习题: "数分习题", 法数法物习题: "法数物习题", 综合法语小班: "综法小班" }[course.name] || course.name;
        button.innerHTML = `<b class="long-name">${course.name}</b><b class="short-name">${short}</b><span>${course.start ? course.start + (course.periods > 1 ? "–" + (course.start + course.periods - 1) : "") : course.periods} 节${skipped ? " / 已翘" : ""}</span>${badges.map((badge) => `<em>${badge.label}</em>`).join("")}`;
        button.addEventListener("click", () => showScheduleCourseDetail(course, dayIndex));
        day.appendChild(button);
      });
      events.forEach((event) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "schedule-course schedule-event-only has-event";
        button.style.order = event.order || 0;
        button.innerHTML = `<b>${event.title}</b> <span>${event.time}</span><em>${event.badge}</em>`;
        button.addEventListener("click", event.run || (() => showChoice(event.title, event.detail, [
          { label: "知道了", result: "返回课表", run: () => { hideChoice(); render(); } }
        ])));
        day.appendChild(button);
      });
    }
    els.courses.appendChild(day);
  });
}

function scheduleDayEvents(dayIndex, exams = semesterExams()) {
  if (state.mode === "besancon") {
    return state.week === 4 && dayIndex >= 5 ? [{title: dayIndex === 5 ? "退房" : "抵达北京",time:"返程",badge:"回国",detail:"最后一个周末集体回国，不再安排出游。"}] : [];
  }
  const events = exams.filter(e => e.week === state.week && e.day === dayIndex).map(e => {
    const result = state.assessments.sittings?.[e.key];
    return { title:e.name, time:e.time, order:e.time.includes("晚") ? 10 : e.time.includes("下午") ? 6 : e.name === "工化2" ? 3 : 1, badge:e.phase + (result != null ? " · 已考" : ""),
      detail:e.time + " · " + e.phase + (e.course ? "\n" + weightText(e.course) : "") + (result != null ? "\n结果：" + result : "") };
  });
  if (state.term===2) events.push(...colleCalendar(dayIndex));
  if ([0,2].includes(state.term) && state.week===14 && dayIndex===0) {
    events.push({title:"新年晚会",time:"晚上",order:10,badge:"小礼堂",
      detail:state.importantEvents.find(e=>e.key==="gala:"+state.term)?.detail || "节目报名和观演。"});
  }
  if (state.term === 1 && state.week === 4 && dayIndex === 2 && !state.projects.schlumberger.done) {
    events.push({
      title: "斯伦贝谢杯",
      time: "周三晚",
      badge: "单独事件",
      detail: "法语数理词汇大赛安排在周三晚上，不占白天课程。可以模拟过去，也可以进入个人决赛答题。"
    });
  }
  return events;
}

function showScheduleCourseDetail(scheduleCourse, dayIndex = state.day) {
  const matched = currentCourses().find(course => courseNameMatchesSchedule(course.name, scheduleCourse.name))
    || currentCourses().find(course => course.type === courseTypeFromPrep(scheduleCourse));
  const exams = matched ? weightText(matched) : "课表课程";
  const prepKeys = Object.keys(scheduleCourse.prep || {});
  const prepText = prepKeys.length ? prepKeys.map((key) => `${prepLabel(key)} ${Math.round(state.prep[key] || 0)}`).join(" / ") : "无";
  const badges = scheduleEventBadges(scheduleCourse, dayIndex);
  const eventText = badges.length ? `本周节点：${badges.map((badge) => badge.detail || badge.label).join("；")}。` : "";
  const skipped = state.skippedClasses[classKey(scheduleCourse, state.term, state.week, dayIndex)];
  const detail = matched
    ? `${matched.credits} 学分，${matched.group}。${exams}。${eventText}当前准备：${prepText}。${skipped ? "今天这节已经翘掉，收益和消耗都已撤销。" : "上课收益会受体力、情绪和准备程度影响。"}`
    : `${scheduleCourse.periods} 节。${eventText}当前准备：${prepText}。${skipped ? "今天这节已经翘掉。" : ""}`;
  const options = matched ? studyOption(matched) : [];
  if (matched && usesColle(matched)) options.unshift({label:"数学 Colle",result:"冲刺复习与查看分组",run:colleDesk});
  if (matched?.type === "project") options.push({label:"准备英语 Project", run: englishDesk});
  const event = upcomingPresentations().find(e => e.course === scheduleCourse.name && e.week === state.week);
  if (event) options.unshift({ label: "准备展示", result: event.label, run: () => rehearse(event) });
  if (matched?.type === "pe") options.push({ label: "体育详情", run: showPEDetail });
  if (matched && dayIndex === state.day && !skipped) options.push({ label: "翘掉这节课", result: skipRiskText(scheduleCourse), run: () => applySkipCourse(scheduleCourse) });
  const notes = matched && !["pe","project","openBook"].includes(matched.type) ? `\n专项复习：${reviewCount(matched)}/3，之后的原始分 +${reviewCount(matched) * 2}。` : "";
  showChoice(scheduleCourse.name, detail + notes, [...options, backToDay()]);
}

function scheduleEventBadges(course, dayIndex) {
  const labels = [];
  const name = course.name;
  const week = state.week;
  const ownPresentationKinds = ["xigai", "sizheng", "english1", "english2", "gangyao", "sciencePhysics"];
  ownPresentationKinds.forEach((kind) => {
    const groupIndex = kind === "sciencePhysics" ? 0 : findPlayerGroupIndex(kind);
    if (kind !== "sciencePhysics" && groupIndex < 0) return;
    const slot = presentationSlot(kind, groupIndex);
    if (!slot || slot.term !== state.term || slot.week !== week || slot.day !== dayIndex) return;
    if (slot.course !== name) return;
    labels.push({ label: presentationLabel(kind), detail: `${presentationLabel(kind)}：你的组/班今天展示`, urgent: true });
  });
  if (week === 10 && dayIndex === 0 && name === "综合法语" && state.leagueApplication.submitted) labels.push({ label: "入团答辩", detail: "入团申请者统一答辩", urgent: true });
  return labels;
}

function courseTypeFromPrep(scheduleCourse) {
  if (scheduleCourse.prep?.listening) return "listening";
  if (scheduleCourse.prep?.mixed) return "mixed";
  if (scheduleCourse.prep?.math) return "math";
  if (scheduleCourse.prep?.language) return "language";
  if (scheduleCourse.prep?.pe) return "pe";
  return "";
}

function prepLabel(key) {
  return {
    language: "法语",
    english: "英语",
    listening: "听力",
    math: "数理",
    mixed: "法数法物",
    general: "大课",
    computer: "计算机",
    social: "展示",
    essay: "写作",
    pe: "体育"
  }[key] || key;
}

function presentationWeightLabel(kind) {
  return {
    xigai: "展示 40 分",
    sizheng: "展示 30 分",
    english1: "展示 40 分",
    english2: "小班展示 40 分",
    gangyao: "展示 40 分"
  }[kind] || "展示";
}

function projectWeightLabel(kind) {
  return {
    sciencePhysics: "bac翻译 5% + 物理展示 5%"
  }[kind] || "项目";
}

function renderActions() {
  els.actionGrid.replaceChildren();
  const sourceActions = state.mode === "besancon"
    ? besanconActionDefs.filter(a => state.week !== 4 || state.day < 5 || ["besancon-rest","besancon-study"].includes(a.id))
    : [...actionDefs];
  if (state.term === 2 && state.mode !== "besancon" && state.projects.physics.selected)
    sourceActions.push({id:"physics",title:"物理拔尖",desc:"翻译资料、研究、准备答辩",run:physicsDesk});
  if (state.term === 2 && state.mode !== "besancon")
    sourceActions.push({id:"freshmen",title:"新生名册",desc:"查看 2024 级名单和梦拓分组",run:openFreshmen});
  sourceActions.forEach((action) => {
    const view = actionDisplay(action);
    const button = document.createElement("button");
    button.className = "action-card";
    button.dataset.tone = view.tone;
    button.dataset.action = action.id;
    button.title = action.id === "language" && frenchBoostActive() ? "写在扉页的约定：法语成长速度翻倍，持续至大三下。体力 −6。" :
      view.run ? "选择一门课做专项复习" : actionView(action).desc;
    button.disabled = Boolean(view.disabled);
    button.innerHTML = `<span class="action-icon">${icon(view.symbol)}</span>
      <span><strong>${view.title}</strong><small>${view.subtitle}</small></span>`;
    button.addEventListener("click", view.run || action.run);
    els.actionGrid.appendChild(button);
  });
}

function actionView(action) {
  if (action.id === "skip" && (state?.day >= 5 || isHolidayWeek())) {
    return {
      title: "出去玩",
      desc: "体力 +30，情绪 +24，略涨社交。"
    };
  }
  if (action.id === "research" && state?.projects.lab.joined) {
    return {
      title: "课题组打杂",
      desc: `${state.projects.lab.advisor} 组：读论文、整理数据、复现实验；大一不发论文。`
    };
  }
  if (action.id === "mentor" && state?.mentor) {
    return {
      title: `找梦拓 ${state.mentor.name}`,
      desc: `${state.mentor.strength}；可问机制，也可获得一次针对性指导。`
    };
  }
  if (action.id === "league" && state) {
    return {
      title: state.league ? "团员事务" : state.leagueApplication.submitted ? "等待入团答辩" : "交入团申请书",
      desc: state.league ? "团员会有更多机会，也会承担更多惩罚和责任。" : "第 10 周答辩，年级一般新增 2-3 人。"
    };
  }
  if (action.id === "committee" && state) {
    return {
      title: "班委/学生工作",
      desc: playerOrganizationSummary() === "普通同学" ? "暂无组织身份；可查看说明。" : `${playerOrganizationSummary()}：可组织活动或处理事务。`
    };
  }
  if (action.id === "corridor" && state) {
    const left = Math.max(0, Math.min(3 - state.pe.corridorToday, 32 - state.pe.corridor));
    return {
      title: action.title,
      desc: `最多 32 次；今天还能计 ${left} 次，通常一次走满 3 次。`
    };
  }
  if (action.id === "workout" && state) {
    return {
      title: action.title,
      desc: `总计 16 次；本周 ${state.pe.selfWeek}/4，今天行动一次计 1 次。`
    };
  }
  return action;
}

function renderRecords() {
  els.records.innerHTML = "";
  if (!state.records.length) {
    els.records.innerHTML = `<div class="record-item"><strong>暂无</strong><span>等待期末</span></div>`;
    return;
  }
  state.records.forEach((record, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "record-item record-button";
    item.innerHTML = `<strong>${record.term}</strong><span>${record.avg.toFixed(1)} / 第 ${record.rank} / 挂 ${record.failed}</span>`;
    item.addEventListener("click", () => { $("#archivePanel").close(); showStoredRecordDetail(index); });
    els.records.appendChild(item);
  });
  if (state.yearRanking) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "record-item record-button";
    item.innerHTML = `<strong>大一学年</strong><span>${state.yearRanking.avg.toFixed(1)} / 第 ${state.yearRanking.rank}</span>`;
    item.addEventListener("click", () => { $("#archivePanel").close(); showYearRankingDetail(); });
    els.records.appendChild(item);
  }
}

function showStoredRecordDetail(index) {
  const record = state.records[index];
  if (!record) return;
  showChoice(`${record.term}成绩详情`, termReportText(record), [
    { label: "查看前10名", result: "显示本学期排名", run: () => showRankingDetail(record, () => showStoredRecordDetail(index)) },
    { label: "关闭", result: "返回日程", run: () => { hideChoice(); render(); } }
  ]);
}

function showYearRankingDetail() {
  if (!state.yearRanking) return;
  const rows = state.yearRanking.top10.map((entry) => `${entry.rank}. ${entry.name}${entry.player ? "（你）" : ""}    ${fmt(entry.avg)}`).join("\n");
  showChoice("大一学年前10名", `学年加权 ${state.yearRanking.avg.toFixed(1)}，年级第 ${state.yearRanking.rank}。\n${rows}`, [
    { label: "关闭", result: "返回日程", run: () => { hideChoice(); render(); } }
  ]);
}

function renderLogs() {
  els.logList.innerHTML = "";
  state.logs.forEach((entry) => {
    const item = document.createElement("li");
    const [stamp, ...rest] = entry.replace("听说：","：").split("：");
    const time = document.createElement("time");
    time.textContent = stamp;
    item.append(time, rest.join("："));
    els.logList.appendChild(item);
  });
}

function renderImportantEvents() {
  if (!els.importantEvents) return;
  if (!state.importantEvents.length) {
    els.importantEvents.innerHTML = `<div class="mini-row"><strong>暂无</strong><span>展示、答辩、补考、成绩结算会出现在这里</span></div>`;
    return;
  }
  els.importantEvents.innerHTML = state.importantEvents
    .map((event) => `<div class="mini-row important-row ${event.level === "urgent" ? "is-urgent" : ""}"><strong>${escapeHtml(event.title)}</strong><span>${escapeHtml(event.week)} / ${escapeHtml(event.detail)}</span></div>`)
    .join("");
  els.importantEvents.scrollTop = 0;
}

function showFeedModal(title, type) {
  if (!els.feedModal || !state) return;
  els.feedModalTitle.textContent = title;
  if (type === "important") {
    els.feedModalBody.innerHTML = state.importantEvents.length
      ? state.importantEvents
        .map((event) => `<div class="modal-feed-row ${event.level === "urgent" ? "is-urgent" : ""}"><strong>${escapeHtml(event.title)}</strong><span>${escapeHtml(event.week)} / ${escapeHtml(event.detail)}</span></div>`)
        .join("")
      : `<div class="modal-feed-row"><strong>暂无</strong><span>展示、答辩、补考、成绩结算会出现在这里</span></div>`;
  } else {
    els.feedModalBody.innerHTML = state.logs.length
      ? `<ol>${state.logs.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ol>`
      : "<p>暂无日志。</p>";
  }
  els.feedModal.showModal();
  cleanRenderedNumbers(els.feedModal);
}

function hideFeedModal() {
  els.feedModal.close();
}

function renderStaticPanels() {
  const player = getPlayer();
  const roommates = state.cohort.filter((student) => student.dorm === player.dorm && student.id !== player.id);
  els.dormList.innerHTML = `
    <div class="mini-row"><strong>${player.dorm}</strong><span>${player.bed} 床 / ${genderLabel(player.gender)}${player.dormLeader ? " / 宿舍长" : ""}</span></div>
    ${roommates.map((mate) => `<div class="mini-row"><strong>${mate.name}</strong><span>${mate.id} / ${mate.originalClass}班${mate.dormLeader ? " / 宿舍长" : ""}${mate.name === "Simon" ? " / 晚上打瓦" : ""}</span></div>`).join("")}
  `;

  const classSource = state.term === 0
    ? state.cohort.filter((student) => student.originalClass === player.originalClass && !student.transferred)
    : state.cohort.filter((student) => student.layerClass === state.teachingClass && !student.transferred);
  els.rosterList.innerHTML = classSource
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((student) => `<div class="mini-row ${student.isPlayer ? "is-player" : ""}"><strong>${escapeHtml(student.name)}</strong><span>${student.id} / ${genderLabel(student.gender)}${state.term === 1 ? ` / 法语${student.frenchRank || "--"}名` : ""}</span></div>`)
    .join("");

  const pe = scorePE();
  els.pePanel.innerHTML = `
    <button class="panel-button" type="button" id="peDetailButton">
      <strong>体育估分 ${fmt(pe.total)}</strong>
      <span>走廊 ${state.pe.corridor}/32 · 自主 ${state.pe.self}/16</span>
    </button>
  `;
  els.pePanel.querySelector("#peDetailButton")?.addEventListener("click", showPEDetail);

  els.exchangeList.innerHTML = `
    ${frenchBoostActive() ? '<div class="mini-row"><strong>写在扉页的约定</strong><span>法语成长速度翻倍，持续至大三下。</span></div>' : ""}
    <div class="mini-row"><strong>荣誉</strong><span>${["merit","excellent","national"].map((k,i)=>state.honors[k]?.includes(state.name) ? ["三好学生","优秀团员","国家奖学金"][i] : "").filter(Boolean).join("、") || "暂无"}</span></div>
    <div class="mini-row"><strong>四六级</strong><span>${Object.values(state.projects.cet.entries).map(c=>c.level+"级 "+(c.published ? c.score : "已报名")).join(" · ") || "暂无"}</span></div>
    <div class="mini-row"><strong>年级规模</strong><span>${state.cohort.filter(s => !s.transferred).length} 人 / ${cohortConfig.classes} 班</span></div>
    <div class="mini-row"><strong>原始班级</strong><span>${player.originalClass} 班，每班 9 男 3 女 + 1 法国交换生</span></div>
    <div class="mini-row"><strong>法国交换生</strong><span>${state.cohort.filter((student) => student.isExchangeFrench).length} 人 / 不入团不参评 / 语言槽为中文能力</span></div>
    <div class="mini-row"><strong>交换生课程</strong><span>不上法语、思政、习概、纲要、导论；语言课为 HSK 辅导、汉语听力、汉语科技术语</span></div>
    <div class="mini-row"><strong>初始团员</strong><span>${state.cohort.filter((student) => student.league).length} 人 / 第 10 周可发展 2-3 人</span></div>
    <div class="mini-row"><strong>梦拓</strong><span>${state.mentor.name} / ${state.mentor.id} / ${state.mentor.dorm} / ${state.mentor.strength}</span></div>
    <div class="mini-row"><strong>学生会</strong><span>${state.studentUnion.map((member) => escapeHtml(member.role + member.name)).join("；")}</span></div>
    <div class="mini-row"><strong>大班班委</strong><span>${committeeSummary(state.classCommittees.big)}</span></div>
    <div class="mini-row"><strong>本班班委</strong><span>${committeeSummary(state.classCommittees.small[player.originalClass])}</span></div>
    <div class="mini-row"><strong>我的组织身份</strong><span>${playerOrganizationSummary()}</span></div>
    <div class="mini-row"><strong>法语分层</strong><span>${state.flags.springLayered ? `${state.teachingClass} 班` : "大一下 4 个快班 + 2 个慢班"}</span></div>
    <div class="mini-row"><strong>习题课</strong><span>两个小班合上</span></div>
    ${renderPresentationRows()}
  `;
}

function committeeSummary(committee) {
  if (!committee) return "--";
  return escapeHtml([`班长${committee.monitor?.name || "--"}`, `团支书${committee.secretary?.name || "--"}`, `学委${committee.academic?.name || "--"}`].join("；"));
}

function playerOrganizationSummary() {
  const offices = playerOffices().map((office) => office.role);
  const union = state.studentUnion.find((member) => member.id === state.playerId);
  if (union) offices.push(union.role);
  return offices.length ? offices.join("；") : "普通同学";
}

function showPEDetail() {
  const pe = scorePE();
  showChoice("体育详情", `体测 40%，技评 40%，理论作业 10%，平时锻炼 10%。当前估计：体测 ${fmt(pe.testScore)}，技评 ${fmt(pe.skill)}，理论 ${fmt(pe.theory)}，平时 ${fmt(pe.routine)}，总评 ${fmt(pe.total)}。${pe.metrics.runName} ${formatRun(pe.metrics.runSeconds)}，立定跳远 ${pe.metrics.jump} cm，50 米 ${pe.metrics.sprint}s，${pe.metrics.strengthName} ${pe.metrics.strength}。`, [
    { label: "知道了", result: "返回当前日程", run: () => { hideChoice(); render(); } }
  ]);
}

function renderRelationships() {
  if (!els.relationshipList) return;
  const player = getPlayer();
  els.relationshipList.innerHTML = getAllNpcs()
    .sort((a, b) => getRelationship(b.id) - getRelationship(a.id))
    .map((student) => {
      const value = getRelationship(student.id);
      const tags = relationshipTags(student, player).join(" / ");
      const className = state.romanceId === student.id ? "mini-row is-romance" : value >= 70 ? "mini-row is-close" : "mini-row";
      return `<div class="${className}"><strong>${student.name}</strong><span>${fmt(value)} / ${tags}</span></div>`;
    })
    .join("");
}

function relationshipTags(student, player) {
  const tags = [];
  if (state.romanceId === student.id) tags.push("恋人");
  const npcPair = npcRomancePartner(student.id);
  if (npcPair) {
    const partnerId = npcPair.ids.find((id) => id !== student.id);
    const partner = state.cohort.find((entry) => entry.id === partnerId);
    tags.push(`恋爱中${partner ? `:${partner.name}` : ""}`);
  }
  if (student.transferred) tags.push("已转系 · " + (student.destination || "外院"));
  if (student.isExchangeFrench) tags.push(`法国交换生/${state.term === 0 ? "HSK1" : "HSK2"}`);
  if (student.dormLeader) tags.push("宿舍长");
  if (student.dorm === player.dorm) tags.push("室友");
  if (student.originalClass === player.originalClass) tags.push("原班");
  if (student.league) tags.push("团员");
  if (student.isExchangeFrench) tags.push("不参评");
  if (state.term >= 1 && student.layerClass === state.teachingClass) tags.push("分层同班");
  if (!tags.length) tags.push(student.gender === "male" ? "男生" : "女生");
  return tags;
}

function renderPresentationRows() {
  const xigai = findPlayerGroupIndex("xigai");
  const sizheng = findPlayerGroupIndex("sizheng");
  const english1 = findPlayerGroupIndex("english1");
  const english2 = state.presentations.english2.length ? findPlayerGroupIndex("english2") : -1;
  const gangyao = state.projects.gangyao.grouped ? escapeHtml(state.projects.gangyao.topic) : "大一下自由组队";
  const fengru = state.projects.fengru.joined ? `${state.projects.fengru.partner || "搭档"} / ${state.projects.fengru.award || "进行中"}` : "第 3 周通知";
  const lab = state.projects.lab.joined ? `${state.projects.lab.advisor} / ${state.projects.lab.stage} / ${state.projects.lab.progress} 次` : `未进组 / 已发 ${state.projects.lab.emails} 封`;
  const cohort = state.cohortSummary ? `第一 ${state.cohortSummary.topAvg.toFixed(1)} / 90+ ${state.cohortSummary.above90} 人 / 挂科 ${state.cohortSummary.failers} 人` : "期末后生成";
  const slotText = (kind, index) => {
    if (index < 0) return "未排期";
    const slot = presentationSlot(kind, index);
    return slot ? `第 ${slot.week} 周${dayNames[slot.day]}` : "未排期";
  };
  return `
    <div class="mini-row"><strong>习概展示</strong><span>第 ${xigai + 1} 组 / ${slotText("xigai", xigai)} / 40 分</span></div>
    <div class="mini-row"><strong>思政展示</strong><span>第 ${sizheng + 1} 组 / ${slotText("sizheng", sizheng)} / 30 分</span></div>
    <div class="mini-row"><strong>英语1展示</strong><span>第 ${english1 + 1} 组 / ${slotText("english1", english1)} / 2 人 / 40 分</span></div>
    <div class="mini-row"><strong>英语2展示</strong><span>${english2 >= 0 ? `第 ${english2 + 1} 组 / ${slotText("english2", english2)} / 小班共做 / 40 分` : "大一下生成"}</span></div>
    <div class="mini-row"><strong>纲要展示</strong><span>${gangyao} / 40 分</span></div>
    <div class="mini-row"><strong>冯如杯</strong><span>${fengru}</span></div>
    <div class="mini-row"><strong>课题组</strong><span>${lab}</span></div>
    <div class="mini-row"><strong>年级分布</strong><span>${cohort}</span></div>
    <div class="mini-row"><strong>其他方面</strong><span>竞赛 ${fmt(state.honors.competition)} / 社交 ${fmt(state.honors.social)}</span></div>
  `;
}


function getPlayer() {
  return state.cohort.find((student) => student.isPlayer);
}

function genderLabel(gender) {
  return gender === "male" ? "男" : "女";
}

function formatRun(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}'${String(sec).padStart(2, "0")}"`;
}

function narrative() {
  if (state.mode === "besancon" && state.week === 4 && state.day >= 5) return state.day === 5 ? "行李箱还差一点就能拉上。下午去机场，别落下护照。" : "落地北京。手机连上网，消息响了一路。";
  if (state.stamina < 25 || state.mood < 25) return "有点撑不住了。先歇一会儿，明天上课才能集中精神。";
  if (state.mode === "besancon") return state.day >= 5 ? "奥运年的夏天，去巴黎还是留下来逛逛？" : "法语小班下课了。杜河边的旧书摊还没收。";
  if (isHolidayWeek()) return "国庆放假。宿舍一下空了大半，今天的时间全归你。";
  if (isExamPeriod()) return "考试周，每天只有一次行动。趁考前还有时间，翻翻复习笔记。";
  if (state.day >= 5) return "周末没有课。室友在群里问，有没有人想一起进城？";
  const attended = state.classesToday.filter(c => !state.skippedClasses[classKey(c)]);
  const names = attended.map(c => c.name);
  return names.length ? `已上完${names.join("、")}，共 ${attended.reduce((sum,c) => sum + c.periods, 0)} 节。` : "今天的课都划掉了。别忘了留意签到消息。";
}

// ========== 存档系统（后端持久化） ==========

const SAVE_API = "/api/saves";

function collectSaveData() {
  if (!state) return null;
  return { ...state, termLabel: `${currentTerm().name} 第 ${state.week} 周 ${dayNames[state.day]}` };
}

function restoreSaveData(data) {
  if (!data?.cohort?.some(s => s.isPlayer) || !data.stats) return false;
  data = migrateRetiredCharacter(data);
  state = {
    plan: data.plan,
    goalsCompleted: data.goalsCompleted,
    name: data.name,
    gender: data.gender,
    stats: data.stats,
    stamina: data.stamina,
    mood: data.mood,
    languageLevel: data.languageLevel,
    term: data.term,
    mode: data.mode,
    week: data.week,
    day: data.day,
    actionSlots: data.actionSlots,
    classesToday: data.classesToday,
    classEffectsToday: data.classEffectsToday || {},
    skippedClasses: data.skippedClasses || {},
    attendance: data.attendance || { caught: 0, finalBanTerm: null },
    makeupQueue: data.makeupQueue || [],
    makeupResults: data.makeupResults || [],
    cohort: data.cohort,
    playerId: data.playerId,
    teachingClass: data.teachingClass,
    socialMap: data.socialMap,
    mentor: data.mentor,
    studentUnion: data.studentUnion,
    classCommittees: data.classCommittees,
    organization: data.organization,
    romanceId: data.romanceId || "",
    npcRomances: data.npcRomances || [],
    presentations: data.presentations,
    records: data.records || [],
    importantEvents: data.importantEvents || [],
    logs: data.logs || [],
    assessments: data.assessments || {},
    projects: data.projects,
    honors: data.honors || { competition: 0, social: 0 },
    leagueApplication: data.leagueApplication || { submitted: false, term: null, attempts: 0 },
    prep: data.prep || { language: 0, listening: 0, math: 0, mixed: 0, general: 0, computer: 0, social: 0, essay: 0, pe: 0 },
    gradePenalty: data.gradePenalty || 0,
    relationship: data.relationship || 45,
    league: data.league || false,
    recommendation: data.recommendation !== false,
    repeated: data.repeated || false,
    transferApplied: data.transferApplied || false,
    pe: data.pe || { corridor: 0, corridorToday: 0, self: 0, selfWeek: 0, proxy: 0, theory: false },
    flags: data.flags || {},
    cohortSummary: data.cohortSummary || null,
    overall: data.overall || null,
    yearRanking: data.yearRanking || null
  };
  // Older saves could lose a permanent social point on every low-mood action.
  state.stats.social = Math.max(baseAbility, state.stats.social);
  getPlayer().stats = state.stats;
  const oldTribute = state.importantEvents.find(e=>e.title === "第一课的录音");
  if (oldTribute) {
    Object.assign(oldTribute, teacherTribute);
    state.logs = state.logs.map(line=>line.replace(/【重要】第一课的录音：.*/, "【重要】"+teacherTribute.title+"："+teacherTribute.detail));
  }
  initProgress();
  if (state.term === 2) syncFreshmen();
  syncRelationshipState();
  els.setupScreen.classList.add("hidden");
  els.gameScreen.classList.remove("hidden");
  els.endingScreen.classList.add("hidden");
  hideChoice();
  hideSocialModal();
  $("#savePanel").close();
  render();
  const record = state.records[state.term];
  if (state.mode !== "besancon" && record && state.flags[`final-finish-${state.term}`]) {
    showTermReport(record, () => continueAfterTerm(record.scores, record.scores.filter(c => c.score < 60), record.deficit));
  } else if (state.term === 0 && state.week === 1 && !state.organization.electionDone) showOpeningElectionChoice();
  return true;
}

async function saveGame(slot) {
  if (!state || els.choicePanel.open || $("#colleSheet").open) return;
  try {
    const resp = await fetch(SAVE_API + "/" + slot, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(collectSaveData())
    });
    if (!resp.ok) throw new Error();
    $("#saveHint").textContent = "已保存至槽位 " + slot;
    await refreshSaveSlots();
  } catch {
    $("#saveHint").textContent = "保存失败，请检查本地游戏服务。";
  }
}

async function loadGame(slot) {
  try {
    const resp = await fetch(SAVE_API + "/" + slot);
    if (!resp.ok || !restoreSaveData(await resp.json())) throw new Error();
    notifyPlayer("已读取存档 " + slot);
  } catch {
    $("#saveHint").textContent = "读取失败，存档不存在或已损坏。";
  }
}

async function deleteSave(slot) {
  try {
    const resp = await fetch(SAVE_API + "/" + slot, { method: "DELETE" });
    if (!resp.ok) throw new Error();
    $("#saveHint").textContent = "已删除存档 " + slot;
    await refreshSaveSlots();
  } catch {
    $("#saveHint").textContent = "删除失败。";
  }
}

async function refreshSaveSlots() {
  const container = $("#saveSlots");
  try {
    const resp = await fetch(SAVE_API);
    const { saves } = await resp.json();
    container.replaceChildren();
    for (let slot = 1; slot <= 9; slot++) {
      const save = saves.find(entry => entry.slot === slot);
      const row = document.createElement("div");
      row.className = "save-slot-row";
      const stamp = save?.savedAt ? new Date(save.savedAt).toLocaleString("zh-CN") : "";
      row.innerHTML = `<div><strong>${slot} · ${escapeHtml(save?.name || "空存档")}</strong>
        <span>${escapeHtml(save?.termLabel || save?.term || "")} ${stamp}</span></div>`;
      function addButton(label, run, danger = false) {
        const button = document.createElement("button");
        button.classList.toggle("danger", danger);
        button.textContent = label;
        button.onclick = run;
        row.append(button);
      }
      if (state) addButton("保存", () => {
        if (!save || confirm("覆盖存档 " + slot + "？")) saveGame(slot);
      });
      if (save) {
        addButton("读取", () => {
          if (!state || confirm("读取此存档？当前未保存的进度会丢失。")) loadGame(slot);
        });
        addButton("删除", () => {
          if (confirm("确定删除存档 " + slot + "？")) deleteSave(slot);
        }, true);
      }
      container.append(row);
    }
  } catch {
    container.textContent = "无法连接本地游戏服务。";
  }
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function resetAll() {
  setupPoints = { language: 0, social: 0, math: 0, research: 0, fitness: 0 };
  state = null;
  els.nameInput.value = "";
  els.leagueToggle.checked = false;
  els.genderInputs.forEach((input) => {
    input.checked = input.value === "male";
  });
  els.setupScreen.classList.remove("hidden");
  els.gameScreen.classList.add("hidden");
  els.endingScreen.classList.add("hidden");
  els.choicePanel.classList.add("hidden");
  hideSocialModal();
  els.playerName.textContent = "未命名";
  els.avatar.textContent = "?";
  els.termLabel.textContent = "综合法语第一课";
  els.recommendStatus.textContent = "未判定";
  els.leagueStatus.textContent = "待填写";
  els.records.innerHTML = "";
  els.logList.innerHTML = "";
  els.courses.innerHTML = "";
  els.exchangeList.innerHTML = "";
  els.rosterList.innerHTML = "";
  if (els.relationshipList) els.relationshipList.innerHTML = "";
  els.dormList.innerHTML = "";
  els.pePanel.innerHTML = "";
  renderSetup();
}

els.pointGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const key = button.dataset.key;
  const delta = Number(button.dataset.delta);
  const next = setupPoints[key] + delta;
  if (next < 0 || next > 8) return;
  setupPoints[key] = next;
  if (setupCost() > 12) setupPoints[key] -= delta;
  renderSetup();
});

els.leagueToggle.addEventListener("change", () => {
  if (setupCost() > 12) {
    fitBudget();
    notifyPlayer("团员占用 2 点，已从较高的能力中调出点数。");
  }
  renderSetup();
});
els.genderInputs.forEach((input) => input.addEventListener("change", () => {
  if (els.nameInput.value) randomName();
}));
els.randomNameButton.addEventListener("click", randomName);
els.startButton.addEventListener("click", () => startGame());
document.querySelector("#directStart").addEventListener("click", () => startGame(true));
els.restartButton.addEventListener("click", () => { if (confirm("重新开档？尚未保存的进度会丢失。")) resetAll(); });
els.endingRestartButton.addEventListener("click", resetAll);
els.expandImportantButton?.addEventListener("click", () => showFeedModal("重要事件", "important"));
els.expandLogButton?.addEventListener("click", () => showFeedModal("传闻与日志", "logs"));
els.feedModalClose?.addEventListener("click", hideFeedModal);
els.socialModalClose?.addEventListener("click", hideSocialModal);
els.socialSearchInput?.addEventListener("input", showSocialModal);
els.socialFilterSelect?.addEventListener("change", showSocialModal);

