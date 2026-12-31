window.__ModuleLoader__.load({
  id: "dsh-pstack",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState } = React;
    function UpstreamCheckButton({ subject }) {
      const [state, setState] = useState({ busy: false, text: "检测 pstack 上游更新", warn: false });
      const pkg = subject && (subject.kind === "bundle" || subject.kind === "row") ? subject.pkg : null;
      if (!pkg || pkg.name !== "dsh-pstack") return null;
      async function run() {
        if (state.busy) return;
        setState({ busy: true, text: "检测中…", warn: false });
        try {
          const r = await fetch("api/dsh-pstack-upstream-check", { method: "POST", headers: { Accept: "application/json" } });
          const d = await r.json();
          if (d.status === "UP_TO_DATE") setState({ busy: false, text: "pstack 上游：已是最新", warn: false });
          else if (d.status === "CHANGED") setState({ busy: false, text: "pstack 上游：有变化，见 README", warn: true });
          else setState({ busy: false, text: "检测失败：" + (d.message || r.status), warn: true });
        } catch (e) {
          setState({ busy: false, text: "检测失败：" + String(e?.message || e), warn: true });
        }
      }
      return h("button", {
        type: "button",
        disabled: state.busy,
        onClick: run,
        title: "检测 cursor/plugins/pstack 与 Minus77/dsh-pstack 是否有更新",
        style: {
          padding: "4px 10px", borderRadius: 6,
          cursor: state.busy ? "default" : "pointer",
          border: "1px solid var(--dsh-border, rgba(128,128,128,0.35))",
          background: "transparent",
          color: state.warn ? "var(--dsh-warning, #d97706)" : "inherit",
          fontSize: 12,
        },
      }, state.text);
    }
    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject("plugins.bundle.settings", () => ctx.slots.register({
          name: "plugins.bundle.settings", id: "dsh-pstack-upstream-check", order: 50,
        }, UpstreamCheckButton));
      },
    };
  },
});
