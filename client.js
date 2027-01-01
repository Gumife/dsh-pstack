window.__ModuleLoader__.load({
  id: "dsh-pstack",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState, useEffect } = React;
    const btnStyle = { padding: "4px 10px", borderRadius: 6, cursor: "pointer", border: "1px solid var(--dsh-border, rgba(128,128,128,0.35))", background: "transparent", color: "inherit", fontSize: 12 };
    const smallBtnStyle = { ...btnStyle, padding: "2px 8px" };
    function formatTime(iso) {
      if (!iso) return "-";
      try { return new Date(iso).toLocaleString("zh-CN", { hour12: false }); } catch { return String(iso); }
    }
    function PstackSettings({ subject }) {
      const [check, setCheck] = useState({ busy: false, text: "检测 pstack 上游更新", warn: false });
      const [stats, setStats] = useState({ loading: true, error: null, data: null });
      const pkg = subject && (subject.kind === "bundle" || subject.kind === "row") ? subject.pkg : null;
      const isOurs = !!pkg && pkg.name === "dsh-pstack";
      async function runCheck() {
        if (check.busy) return;
        setCheck({ busy: true, text: "检测中…", warn: false });
        try {
          const r = await fetch("api/dsh-pstack-upstream-check", { method: "POST", headers: { Accept: "application/json" } });
          const d = await r.json();
          if (d.status === "UP_TO_DATE") setCheck({ busy: false, text: "pstack 上游：已是最新", warn: false });
          else if (d.status === "CHANGED") setCheck({ busy: false, text: "pstack 上游：有变化，见 README", warn: true });
          else setCheck({ busy: false, text: "检测失败：" + (d.message || r.status), warn: true });
        } catch (e) {
          setCheck({ busy: false, text: "检测失败：" + String(e?.message || e), warn: true });
        }
      }
      async function loadStats() {
        setStats(s => ({ ...s, loading: true, error: null }));
        try {
          const r = await fetch("api/dsh-pstack-skill-stats", { headers: { Accept: "application/json" } });
          const d = await r.json();
          if (!r.ok || d.error) throw new Error(d.error || d.message || String(r.status));
          setStats({ loading: false, error: null, data: d });
        } catch (e) {
          setStats({ loading: false, error: String(e?.message || e), data: null });
        }
      }
      useEffect(() => { if (isOurs) loadStats(); }, [isOurs]);
      if (!isOurs) return null;
      const body = stats.loading && !stats.data
        ? h("div", { style: { fontSize: 12, opacity: 0.75 } }, "加载中…")
        : stats.error
        ? h("div", { style: { fontSize: 12, color: "var(--dsh-warning, #d97706)" } }, "读取失败：" + stats.error)
        : !stats.data || stats.data.total === 0
        ? h("div", { style: { fontSize: 12, opacity: 0.8 } }, "暂无调用记录。模型用 skill 工具或用户输入 /名字 加载技能后会记录在这里。")
        : h("div", null,
            h("div", { style: { fontSize: 12, marginBottom: 6 } }, "累计 " + stats.data.total + " 次 · 最近 " + formatTime(stats.data.updatedAt)),
            h("table", { style: { fontSize: 12, borderCollapse: "collapse", width: "100%" } },
              h("thead", null, h("tr", null,
                h("th", { style: { textAlign: "left", padding: "2px 6px" } }, "技能"),
                h("th", { style: { textAlign: "right", padding: "2px 6px" } }, "次数"),
                h("th", { style: { textAlign: "left", padding: "2px 6px" } }, "最近调用")
              )),
              h("tbody", null, stats.data.skills.map(s => h("tr", { key: s.name },
                h("td", { style: { padding: "2px 6px" } }, s.name),
                h("td", { style: { padding: "2px 6px", textAlign: "right" } }, String(s.count)),
                h("td", { style: { padding: "2px 6px" } }, formatTime(s.lastUsed))
              )))
            )
          );
      return h("div", { style: { display: "flex", flexDirection: "column", gap: 12, marginBottom: 12 } },
        h("div", null, h("button", { type: "button", disabled: check.busy, onClick: runCheck, title: "检测 cursor/plugins/pstack 与 Minus77/dsh-pstack 是否有更新", style: { ...btnStyle, cursor: check.busy ? "default" : "pointer", color: check.warn ? "var(--dsh-warning, #d97706)" : "inherit" } }, check.text)),
        h("div", { style: { border: "1px solid var(--dsh-border, rgba(128,128,128,0.25))", borderRadius: 8, padding: "10px 12px" } },
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 } },
            h("strong", { style: { fontSize: 13 } }, "技能调用统计"),
            h("button", { type: "button", onClick: loadStats, disabled: stats.loading, style: { ...smallBtnStyle, cursor: stats.loading ? "default" : "pointer" } }, stats.loading ? "刷新中…" : "刷新")
          ),
          body,
          h("div", { style: { fontSize: 11, opacity: 0.65, marginTop: 6 } }, "统计范围：DSH skill 加载（模型 skill 工具 + 用户 /名字）；poteto-mode 内部用 read 直接读取的冷技能文件不计入。")
        )
      );
    }
    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject("plugins.bundle.settings", () => ctx.slots.register({
          name: "plugins.bundle.settings", id: "dsh-pstack-upstream-check", order: 50,
        }, PstackSettings));
      },
    };
  },
});
