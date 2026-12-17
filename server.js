const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json({ limit: "2mb" }));
app.use("/assets/campus", express.static(path.join(__dirname, "assets", "campus")));
for (const file of ["app.js", "academics.js", "events.js", "mentors.js", "colle.js", "campus.js", "style.css", "classroom.png", "beihang-emblem.jpg", "ecpkn-logo.png", "node_modules/lucide/dist/umd/lucide.min.js"]) {
  app.get("/" + file, (_req, res) => res.sendFile(path.join(__dirname, file)));
}

// 存档目录
const SAVE_DIR = path.join(__dirname, "saves");
if (!fs.existsSync(SAVE_DIR)) {
  fs.mkdirSync(SAVE_DIR, { recursive: true });
}

function parseSaveSlot(rawSlot) {
  return /^[1-9]$/.test(rawSlot) ? Number(rawSlot) : null;
}

// ---------- API 路由 ----------

// 健康检查
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 获取所有存档列表
app.get("/api/saves", (_req, res) => {
  try {
    const files = fs.readdirSync(SAVE_DIR).filter((f) => f.endsWith(".json"));
    const saves = files.flatMap((f) => {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(SAVE_DIR, f), "utf-8"));
        const termLabel = data.termLabel || "综合法语第一课";
        return [{
          slot: data.slot,
          name: data.name || "未命名",
          term: termLabel,
          termLabel,
          week: data.week || 1,
          savedAt: data.savedAt || "",
          stats: data.stats || {}
        }];
      } catch (_err) {
        return [];
      }
    });
    saves.sort((a, b) => a.slot - b.slot);
    res.json({ saves });
  } catch (err) {
    res.status(500).json({ error: "读取存档列表失败", detail: err.message });
  }
});

// 保存游戏
app.post("/api/saves/:slot", (req, res) => {
  try {
    const slot = parseSaveSlot(req.params.slot);
    if (slot === null) {
      return res.status(400).json({ error: "存档槽位号需为 1-9" });
    }
    const saveData = {
      ...req.body,
      slot,
      savedAt: new Date().toISOString()
    };
    const filePath = path.join(SAVE_DIR, `slot_${slot}.json`);
    fs.writeFileSync(filePath, JSON.stringify(saveData, null, 2), "utf-8");
    res.json({ success: true, slot, savedAt: saveData.savedAt });
  } catch (err) {
    res.status(500).json({ error: "保存失败", detail: err.message });
  }
});

// 加载存档
app.get("/api/saves/:slot", (req, res) => {
  try {
    const slot = parseSaveSlot(req.params.slot);
    if (slot === null) {
      return res.status(400).json({ error: "存档槽位号需为 1-9" });
    }
    const filePath = path.join(SAVE_DIR, `slot_${slot}.json`);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "该存档不存在" });
    }
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "读取存档失败", detail: err.message });
  }
});

// 删除存档
app.delete("/api/saves/:slot", (req, res) => {
  try {
    const slot = parseSaveSlot(req.params.slot);
    if (slot === null) {
      return res.status(400).json({ error: "存档槽位号需为 1-9" });
    }
    const filePath = path.join(SAVE_DIR, `slot_${slot}.json`);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "该存档不存在" });
    }
    fs.unlinkSync(filePath);
    res.json({ success: true, slot });
  } catch (err) {
    res.status(500).json({ error: "删除失败", detail: err.message });
  }
});

// 所有其他请求走静态文件
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ---------- 启动 ----------
app.listen(PORT, "127.0.0.1", () => {
  console.log(`\n  🎓 ECPKN 模拟器 服务已启动`);
  console.log(`  📡 地址: http://localhost:${PORT}`);
  console.log(`  💾 存档目录: ${SAVE_DIR}`);
  console.log(`  ⌨️  按 Ctrl+C 停止服务\n`);
});
