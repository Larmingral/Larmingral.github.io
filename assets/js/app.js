(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var state = {
    lang: getInitialLang(),
    filter: "all",
    lastTrigger: null,
    toastTimer: null
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem("site-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) {}
    return data.config.defaultLang || "en";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function t(val) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[state.lang] !== undefined ? val[state.lang] : val.en;
    }
    return val;
  }

  function setText(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text;
  }

  function getEmailAddress() {
    var links = data.config.links || {};
    if (Array.isArray(links.emailParts) && links.emailParts.length === 2) {
      return links.emailParts[0] + "@" + links.emailParts[1];
    }
    return links.email || "";
  }

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg);
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* Theme-aware inline SVG architecture schematics (uses CSS variables) */
  var DIAGRAMS = {
    opentpu: function (lang) {
      var zh = lang === "zh";
      return (
        '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OpenTPU Architecture">' +
        '<defs><marker id="arr-tpu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="var(--accent)"/></marker></defs>' +
        '<rect x="16" y="22" width="136" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="84" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">vLLM Runtime</text>' +
        '<text x="84" y="67" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "Qwen-3.x 调度" : "Qwen-3.x Schedule") + "</text>" +
        '<line x1="152" y1="55" x2="188" y2="55" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr-tpu)"/>' +
        '<rect x="192" y="22" width="146" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="265" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">RV32 Control Core</text>' +
        '<text x="265" y="67" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "指令分发 · DMA" : "Dispatch · DMA") + "</text>" +
        '<line x1="338" y1="55" x2="374" y2="55" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr-tpu)"/>' +
        '<rect x="378" y="16" width="286" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="521" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">Custom TPU Systolic Array</text>' +
        '<text x="521" y="56" text-anchor="middle" font-size="10.5" fill="var(--text)">' + (zh ? "二级分块: DRAM → SRAM → Reg" : "Tile Twice: DRAM → SRAM → Reg") + "</text>" +
        '<text x="521" y="74" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "双缓冲 + 算子融合 (-30%+ 周期)" : "Double Buffer + Fusion (-30%+ Cycles)") + "</text>" +
        '<rect x="16" y="116" width="648" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>' +
        '<text x="340" y="138" text-anchor="middle" font-size="11.5" font-weight="650" fill="var(--text)">' + (zh ? "跨层级建模与差分验证闭环" : "Cross-Level Modeling & Bit-Accurate Verification Loop") + "</text>" +
        '<text x="340" y="157" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">PyModel (Golden)  ⇄  C++ CModel &amp; ISS (ELF Replay / Stall Profiling)  ⇄  RTL</text>' +
        "</svg>"
      );
    },
    scr: function (lang) {
      var zh = lang === "zh";
      return (
        '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mixed-Signal SCR IC Architecture">' +
        '<defs><marker id="arr-scr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="var(--accent)"/></marker></defs>' +
        '<rect x="14" y="20" width="176" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="102" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Analog Front-End (1.2μm)</text>' +
        '<rect x="28" y="54" width="148" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)"/>' +
        '<text x="102" y="71" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Zero-Cross Comp (A/B/C)</text>' +
        '<rect x="28" y="88" width="148" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)"/>' +
        '<text x="102" y="105" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">9-bit SAR ADC (VCON)</text>' +
        '<line x1="190" y1="67" x2="226" y2="67" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-scr)"/>' +
        '<line x1="190" y1="101" x2="226" y2="101" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-scr)"/>' +
        '<rect x="230" y="16" width="270" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="365" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">Verilog Digital Control Core</text>' +
        '<text x="365" y="58" text-anchor="middle" font-size="10.5" fill="var(--text)">1. Digital Debouncer (Anti-Spark)</text>' +
        '<text x="365" y="76" text-anchor="middle" font-size="10.5" fill="var(--text)">2. Half-Period Tracker (40–60 Hz)</text>' +
        '<text x="365" y="94" text-anchor="middle" font-size="10.5" fill="var(--text)">3. Normalized Delay &lt;0.5° Error</text>' +
        '<text x="365" y="112" text-anchor="middle" font-size="10.5" fill="var(--text)">4. Phase-Loss &amp; Sequence Lockout</text>' +
        '<line x1="500" y1="72" x2="534" y2="72" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-scr)"/>' +
        '<rect x="538" y="28" width="128" height="88" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="602" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Pulse Driver</text>' +
        '<text x="602" y="78" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">G1–G6 SCR</text>' +
        '<text x="602" y="96" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Single/Dual/Wide</text>' +
        '<text x="340" y="160" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "Cadence Virtuoso / SpectreVerilog 全芯片闭环瞬态混合仿真" : "Closed-loop Co-Simulation via Cadence Virtuoso / SpectreVerilog") + "</text>" +
        "</svg>"
      );
    },
    fpga: function (lang) {
      var zh = lang === "zh";
      return (
        '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FPGA Dual-Path Vision & CNN">' +
        '<defs><marker id="arr-fpga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="var(--accent)"/></marker></defs>' +
        '<rect x="14" y="42" width="112" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="70" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">720p@60fps</text>' +
        '<text x="70" y="86" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Streaming ISP</text>' +
        '<text x="70" y="102" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Gamma / WDR</text>' +
        '<line x1="126" y1="62" x2="170" y2="45" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-fpga)"/>' +
        '<line x1="126" y1="92" x2="170" y2="112" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-fpga)"/>' +
        '<rect x="174" y="18" width="220" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="284" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Path A: Display SDRAM Ping-Pong</text>' +
        '<text x="284" y="57" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Async FIFO CDC → Zero-Tearing HDMI</text>' +
        '<rect x="174" y="88" width="220" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>' +
        '<text x="284" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">Path B: Dynamic ROI + SDRAM #2</text>' +
        '<text x="284" y="128" text-anchor="middle" font-size="10.5" fill="var(--text)">' + (zh ? "跨时钟域物理隔离帧缓存" : "Physically Isolated Frame Buffer") + "</text>" +
        '<line x1="394" y1="117" x2="430" y2="117" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-fpga)"/>' +
        '<rect x="434" y="76" width="232" height="76" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="550" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">8-Layer INT8 CNN (Verilog)</text>' +
        '<text x="550" y="117" text-anchor="middle" font-size="10.5" fill="var(--text)">BN Folding · Serial MAC Reuse</text>' +
        '<text x="550" y="135" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Dual-Bank SRAM · 90.44% Acc.</text>' +
        '<text x="340" y="170" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "异构控制接口：千兆以太网远程指令 + STM32 FSMC 并行总线 + 物理按键" : "Control Plane: Gigabit Ethernet + STM32 FSMC Parallel Bus + Physical Keys") + "</text>" +
        "</svg>"
      );
    },
    modeling: function (lang) {
      var zh = lang === "zh";
      return (
        '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Streaming Signal & Hardware Modeling">' +
        '<defs><marker id="arr-mod" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="var(--accent)"/></marker></defs>' +
        '<rect x="14" y="24" width="142" height="78" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="85" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">1-Bit Array + Impairments</text>' +
        '<text x="85" y="67" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">y_t = w_t^T h_t + v_t</text>' +
        '<text x="85" y="85" text-anchor="middle" font-size="10" fill="var(--text-secondary)">1/2/3-bit &amp; Coupling</text>' +
        '<line x1="156" y1="63" x2="188" y2="63" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-mod)"/>' +
        '<rect x="192" y="24" width="150" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="267" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">VSS-NLMS Stream</text>' +
        '<text x="267" y="67" text-anchor="middle" font-size="10.5" fill="var(--text)">Frame-by-Frame Update</text>' +
        '<text x="267" y="85" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Error-Energy Step Size</text>' +
        '<line x1="342" y1="63" x2="374" y2="63" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-mod)"/>' +
        '<rect x="378" y="24" width="146" height="78" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="451" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Dual-Mode Search</text>' +
        '<text x="451" y="67" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Local Tracking Window</text>' +
        '<text x="451" y="85" text-anchor="middle" font-size="10" fill="var(--text-secondary)">+ Global Re-Capture</text>' +
        '<line x1="524" y1="63" x2="554" y2="63" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-mod)"/>' +
        '<rect x="558" y="24" width="108" height="78" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="612" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Adaptive KF</text>' +
        '<text x="612" y="72" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Smooth DoA</text>' +
        '<text x="612" y="88" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Trajectory</text>' +
        '<rect x="14" y="122" width="652" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>' +
        '<text x="340" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "验证闭环：64 单元 (8×8) 二维阵列仿真 + 17 列 1-bit 硬件实测数据集 → 独立一作 IEEE 会议论文" : "Validation: 64-Element (8×8) 2D Array Sim + 17-Column 1-Bit Hardware Data → Sole 1st-Author MS") + "</text>" +
        "</svg>"
      );
    },
    eda: function (lang) {
      var zh = lang === "zh";
      return (
        '<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI for EDA Schematic to HSPICE Pipeline">' +
        '<defs><marker id="arr-eda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="var(--accent)"/></marker></defs>' +
        '<rect x="14" y="32" width="132" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="80" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Circuit Schematic</text>' +
        '<text x="80" y="79" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Hand-Drawn / Printed</text>' +
        '<line x1="146" y1="69" x2="178" y2="69" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-eda)"/>' +
        '<rect x="182" y="32" width="154" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="259" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">YOLOv8 + ResNet</text>' +
        '<text x="259" y="75" text-anchor="middle" font-size="10.5" fill="var(--text)">Component &amp; Net</text>' +
        '<text x="259" y="92" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Topology Graph</text>' +
        '<line x1="336" y1="69" x2="368" y2="69" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-eda)"/>' +
        '<rect x="372" y="32" width="142" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="443" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">HSPICE Netlist</text>' +
        '<text x="443" y="77" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">+ Symbolic Small-</text>' +
        '<text x="443" y="93" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Signal H(s)</text>' +
        '<line x1="514" y1="69" x2="544" y2="69" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-eda)"/>' +
        '<rect x="548" y="32" width="118" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
        '<text x="607" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Gradio UI</text>' +
        '<text x="607" y="79" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">+ LLM API Server</text>' +
        '<text x="340" y="142" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">' + (zh ? "全自动端到端：图像识别 → 节点拓扑抽取 → 网表生成与传递函数推导" : "End-to-End Flow: Visual Detection → Topology Extraction → Netlist &amp; Transfer Function") + "</text>" +
        "</svg>"
      );
    }
  };

  function renderHeader() {
    var ui = data.ui[state.lang];
    setText("brand-name", t(data.config.displayName));
    setText("brand-handle", "@" + data.config.handle);

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });

    document.querySelectorAll("[data-lang-opt]").forEach(function (opt) {
      var isCurrent = opt.getAttribute("data-lang-opt") === state.lang;
      opt.classList.toggle("active", isCurrent);
    });

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title =
      t(data.config.displayName) +
      (state.lang === "zh"
        ? " · 数字 IC 与 AI 硬件架构主页"
        : " · Digital IC & AI Hardware Architecture");
  }

  function renderHero() {
    var hero = data.ui[state.lang].hero;
    setText("hero-badge", hero.badge);
    setText("hero-title", hero.title);
    setText("hero-subtitle", hero.subtitle);
    setText("hero-cta-primary", hero.ctaPrimary);
    setText("hero-status-note", hero.statusNote);
    setText("pillars-title", hero.pillarsTitle);

    var linksWrap = document.getElementById("hero-links");
    linksWrap.innerHTML = "";

    var links = data.config.links;
    if (links.github) {
      var gh = el("a", "link-chip");
      gh.href = links.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.6c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.17s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.3 4.3 0 0 1 .12 3.17 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92a2.86 2.86 0 0 1 .82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>';
      gh.appendChild(el("span", "", hero.githubLabel));
      linksWrap.appendChild(gh);
    }

    var emailAddr = getEmailAddress();
    if (emailAddr) {
      var emailGroup = el("div", "email-group");

      var copyBtn = el("button", "link-chip copy-btn");
      copyBtn.type = "button";
      copyBtn.title = hero.emailCopyLabel;
      copyBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
      copyBtn.appendChild(el("span", "", emailAddr));
      copyBtn.appendChild(el("span", "copy-tag", hero.emailCopyLabel));
      copyBtn.addEventListener("click", function () {
        copyToClipboard(emailAddr, hero.emailCopiedMsg + ": " + emailAddr);
      });

      var mailtoLink = el("a", "link-chip mailto-icon-btn");
      mailtoLink.href = "mai" + "lto:" + emailAddr;
      mailtoLink.title = hero.emailSendLabel;
      mailtoLink.setAttribute("aria-label", hero.emailSendLabel);
      mailtoLink.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>';

      emailGroup.appendChild(copyBtn);
      emailGroup.appendChild(mailtoLink);
      linksWrap.appendChild(emailGroup);
    }

    if (links.scholar) {
      var sch = el("a", "link-chip");
      sch.href = links.scholar;
      sch.target = "_blank";
      sch.rel = "noopener noreferrer";
      sch.appendChild(el("span", "", "Scholar"));
      linksWrap.appendChild(sch);
    }

    var pillarsGrid = document.getElementById("pillars-grid");
    pillarsGrid.innerHTML = "";
    hero.pillars.forEach(function (item) {
      var card = el("article", "pillar-card");
      card.appendChild(el("span", "pillar-code", item.code));
      card.appendChild(el("h3", "pillar-title", item.title));
      card.appendChild(el("p", "pillar-desc", item.desc));
      pillarsGrid.appendChild(card);
    });
  }

  function renderProjects() {
    var sec = data.ui[state.lang].sections.projects;
    setText("projects-eyebrow", sec.eyebrow);
    setText("projects-title", sec.title);
    setText("projects-subtitle", sec.subtitle);

    var filterBar = document.getElementById("filter-bar");
    filterBar.innerHTML = "";
    sec.filters.forEach(function (f) {
      var btn = el("button", "filter-btn" + (state.filter === f.id ? " active" : ""), f.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", state.filter === f.id ? "true" : "false");
      btn.addEventListener("click", function () {
        state.filter = f.id;
        renderProjects();
      });
      filterBar.appendChild(btn);
    });

    var grid = document.getElementById("projects-grid");
    grid.innerHTML = "";

    var list = data.projects.filter(function (p) {
      return state.filter === "all" || p.category === state.filter;
    });

    list.forEach(function (proj, idx) {
      var isLeadCard = state.filter === "all" && idx === 0;
      var card = el("article", "project-card" + (isLeadCard ? " is-hero-card" : ""));

      var top = el("div", "project-top");
      top.appendChild(el("span", "project-domain", t(proj.domain)));

      var meta = el("div", "project-period-role");
      meta.appendChild(el("span", "role-badge", t(proj.role)));
      meta.appendChild(el("span", "", t(proj.period)));
      top.appendChild(meta);
      card.appendChild(top);

      var titleBtn = el("button", "project-title-btn");
      titleBtn.type = "button";
      titleBtn.appendChild(el("h3", "project-title", t(proj.title)));
      titleBtn.addEventListener("click", function () {
        openModal(proj, titleBtn);
      });
      card.appendChild(titleBtn);

      card.appendChild(el("p", "project-summary", t(proj.summary)));

      if (proj.metrics && proj.metrics.length) {
        var metricsRow = el("div", "project-metrics");
        proj.metrics.forEach(function (m) {
          var chip = el("div", "metric-chip");
          chip.appendChild(el("span", "metric-label", t(m.label)));
          chip.appendChild(el("span", "metric-val", m.value));
          metricsRow.appendChild(chip);
        });
        card.appendChild(metricsRow);
      }

      var bottom = el("div", "project-bottom");
      var tags = el("div", "tag-row");
      proj.tags.forEach(function (tag) {
        tags.appendChild(el("span", "tag", tag));
      });
      bottom.appendChild(tags);

      var detailBtn = el("button", "details-btn", sec.viewDetails + " →");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", function () {
        openModal(proj, detailBtn);
      });
      bottom.appendChild(detailBtn);

      card.appendChild(bottom);
      grid.appendChild(card);
    });
  }

  function renderPublications() {
    var sec = data.ui[state.lang].sections.publications;
    setText("pub-eyebrow", sec.eyebrow);
    setText("pub-title", sec.title);

    var wrap = document.getElementById("publications-list");
    wrap.innerHTML = "";
    (data.publications || []).forEach(function (pub) {
      var card = el("article", "pub-card");

      var top = el("div", "pub-top");
      top.appendChild(el("span", "pub-badge", t(pub.status)));
      top.appendChild(el("span", "pub-year", pub.year));
      card.appendChild(top);

      card.appendChild(el("h3", "pub-title", pub.title));
      card.appendChild(el("p", "pub-authors", pub.authors));
      card.appendChild(el("p", "pub-venue", t(pub.venue)));
      card.appendChild(el("p", "pub-summary", t(pub.summary)));

      if (pub.tags && pub.tags.length) {
        var tags = el("div", "tag-row");
        pub.tags.forEach(function (tag) {
          tags.appendChild(el("span", "tag", tag));
        });
        card.appendChild(tags);
      }

      wrap.appendChild(card);
    });
  }

  function renderBackground() {
    var sec = data.ui[state.lang].sections.background;
    setText("bg-eyebrow", sec.eyebrow);
    setText("bg-title", sec.title);
    setText("edu-col-title", sec.eduTitle);
    setText("honors-col-title", sec.honorsTitle);

    var eduWrap = document.getElementById("education-list");
    eduWrap.innerHTML = "";
    data.education.forEach(function (edu) {
      var card = el("div", "edu-card");
      card.appendChild(el("span", "edu-period", t(edu.period)));
      card.appendChild(el("h4", "edu-degree", t(edu.degree)));
      card.appendChild(el("p", "edu-secondary", t(edu.secondary)));
      card.appendChild(el("p", "edu-inst", t(edu.institution)));
      card.appendChild(el("p", "edu-focus", t(edu.focus)));
      eduWrap.appendChild(card);
    });

    var honorsWrap = document.getElementById("honors-list");
    honorsWrap.innerHTML = "";
    data.honors.forEach(function (h) {
      var row = el("div", "honor-item");
      row.appendChild(el("div", "honor-year", h.year));

      var body = el("div");
      body.appendChild(el("h4", "honor-title", t(h.title)));

      var sub = el("div", "honor-sub");
      sub.appendChild(el("span", "honor-award", t(h.award)));
      sub.appendChild(el("span", "", "· " + t(h.note)));
      body.appendChild(sub);

      row.appendChild(body);
      honorsWrap.appendChild(row);
    });
  }

  function renderSkills() {
    var sec = data.ui[state.lang].sections.skills;
    setText("skills-eyebrow", sec.eyebrow);
    setText("skills-title", sec.title);

    var grid = document.getElementById("skills-grid");
    grid.innerHTML = "";
    data.skills.forEach(function (group) {
      var card = el("div", "skill-card");
      card.appendChild(el("h3", "skill-cat", t(group.category)));
      var row = el("div", "tag-row");
      group.items.forEach(function (item) {
        row.appendChild(el("span", "tag", item));
      });
      card.appendChild(row);
      grid.appendChild(card);
    });
  }

  function renderFooter() {
    var f = data.ui[state.lang].footer;
    setText("footer-owner", t(data.config.displayName) + " (@" + data.config.handle + ")");
    setText("footer-text", f.text);
    setText("footer-privacy", f.privacy);
    setText("back-to-top", f.backToTop + " ↑");
  }

  function openModal(proj, triggerEl) {
    state.lastTrigger = triggerEl || null;
    var labels = data.ui[state.lang].modal;
    var modal = document.getElementById("project-modal");

    setText("modal-domain", t(proj.domain));
    setText("modal-period", t(proj.period));
    setText("modal-title", t(proj.title));
    setText("modal-role-label", labels.role);
    setText("modal-role", t(proj.role));
    setText("modal-summary", t(proj.summary));
    setText("modal-diagram-label", labels.diagram);
    setText("modal-highlights-label", labels.highlights);
    setText("modal-arch-label", labels.architecture);

    var metricsWrap = document.getElementById("modal-metrics");
    metricsWrap.innerHTML = "";
    (proj.metrics || []).forEach(function (m) {
      var chip = el("div", "metric-chip");
      chip.appendChild(el("span", "metric-label", t(m.label)));
      chip.appendChild(el("span", "metric-val", m.value));
      metricsWrap.appendChild(chip);
    });

    var diagramWrap = document.getElementById("modal-diagram-wrap");
    var diagramCanvas = document.getElementById("modal-diagram");
    var diagramFn = DIAGRAMS[proj.diagramId];
    if (diagramFn && diagramWrap && diagramCanvas) {
      diagramCanvas.innerHTML = diagramFn(state.lang);
      diagramWrap.hidden = false;
    } else if (diagramWrap) {
      diagramWrap.hidden = true;
    }

    var bulletsWrap = document.getElementById("modal-bullets");
    bulletsWrap.innerHTML = "";
    (t(proj.bullets) || []).forEach(function (b) {
      bulletsWrap.appendChild(el("li", "", b));
    });

    var specsWrap = document.getElementById("modal-specs");
    specsWrap.innerHTML = "";
    (t(proj.specs) || []).forEach(function (s) {
      var row = el("div", "spec-row");
      row.appendChild(el("div", "spec-key", s.k));
      row.appendChild(el("div", "spec-val", s.v));
      specsWrap.appendChild(row);
    });

    var tagsWrap = document.getElementById("modal-tags");
    tagsWrap.innerHTML = "";
    (proj.tags || []).forEach(function (tag) {
      tagsWrap.appendChild(el("span", "tag", tag));
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    var modal = document.getElementById("project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
      state.lastTrigger.focus();
    }
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll("main section[id]");
    var navLinks = document.querySelectorAll(".nav-links a[data-nav]");
    if (!sections.length || !navLinks.length || typeof IntersectionObserver !== "function") return;

    function setActive(id) {
      navLinks.forEach(function (a) {
        var target = a.getAttribute("href").replace(/^#/, "");
        a.classList.toggle("active", target === id);
      });
    }

    setActive("about");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function renderAll() {
    renderHeader();
    renderHero();
    renderProjects();
    renderPublications();
    renderBackground();
    renderSkills();
    renderFooter();
  }

  function bindEvents() {
    document.getElementById("lang-toggle").addEventListener("click", function () {
      state.lang = state.lang === "en" ? "zh" : "en";
      try {
        localStorage.setItem("site-lang", state.lang);
      } catch (e) {}
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("site-theme", next);
      } catch (e) {}
    });

    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    menuBtn.addEventListener("click", function () {
      var isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("project-modal").addEventListener("click", function (e) {
      if (e.target === this) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  bindEvents();
  renderAll();
  initScrollSpy();
})();
