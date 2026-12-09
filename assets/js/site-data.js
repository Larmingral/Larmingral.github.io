/**
 * Single source of truth for website content (Bilingual EN / ZH).
 * Privacy-first configuration: all direct personal identifiers
 * (full name, photo, university name, student ID, phone, address, exact GPA/rank)
 * are intentionally omitted.
 */

window.SITE_DATA = {
  config: {
    defaultLang: "en",
    handle: "Larmingral",
    displayName: {
      en: "M. Luo",
      zh: "M. Luo"
    },
    links: {
      // Replace with your public GitHub URL and public alias email (avoid school ID emails)
      github: "https://github.com/Larmingral",
      email: "", // e.g. "mailto:your-public-alias@example.com"
      scholar: "" // optional Google Scholar / ORCID URL
    }
  },

  ui: {
    en: {
      nav: {
        about: "About",
        projects: "Projects",
        background: "Academic",
        skills: "Skills"
      },
      hero: {
        badge: "Microelectronics · Computer Architecture · Signal Processing",
        title: "Bridging Silicon Architecture, Mixed-Signal IC & Intelligent Signal Processing.",
        subtitle:
          "Undergraduate researcher pursuing a double degree in Microelectronics Science & Engineering and Applied Physics. Focused on LLM hardware accelerators, mixed-signal control ICs, real-time FPGA vision systems, and reconfigurable metasurface tracking.",
        ctaPrimary: "Explore Projects",
        ctaSecondary: "Research Interests",
        privacyNote: "Privacy-first profile · Personal identifiers omitted",
        githubLabel: "GitHub",
        emailLabel: "Contact (Configure in site-data.js)",
        pillarsTitle: "Core Research Directions",
        pillars: [
          {
            code: "01",
            title: "AI Accelerators & Arch",
            desc: "End-to-end LLM inference co-design, operator tiling, cycle-accurate modeling, and RTL differential verification."
          },
          {
            code: "02",
            title: "Mixed-Signal & FPGA",
            desc: "Top-down mixed-signal IC design in CMOS process, multi-clock-domain streaming ISP, and on-chip INT8 CNN inference."
          },
          {
            code: "03",
            title: "Array Signal Processing",
            desc: "1-bit spacetime-coding metasurface beam modulation, streaming VSS-NLMS channel estimation, and adaptive DoA tracking."
          }
        ]
      },
      sections: {
        projects: {
          eyebrow: "Selected Work",
          title: "Research & Engineering Projects",
          subtitle: "Filter by domain or open any project for technical architecture and verification details.",
          viewDetails: "Technical Details",
          filters: [
            { id: "all", label: "All" },
            { id: "ic", label: "IC & Architecture" },
            { id: "fpga", label: "FPGA & Embedded" },
            { id: "rf", label: "RF & Signal Processing" },
            { id: "eda", label: "AI for EDA" }
          ]
        },
        background: {
          eyebrow: "Academic Profile",
          title: "Education & Honors",
          eduTitle: "Education",
          honorsTitle: "Selected Honors"
        },
        skills: {
          eyebrow: "Capabilities",
          title: "Technical Stack"
        }
      },
      modal: {
        role: "Role",
        period: "Timeline",
        domain: "Domain",
        highlights: "Key Engineering & Research Contributions",
        architecture: "System Architecture & Verification Specs",
        close: "Close"
      },
      footer: {
        text: "Maintained as a lightweight static academic site for GitHub Pages.",
        privacy: "Desensitized public edition — no photo, student ID, phone, or physical address.",
        backToTop: "Back to top"
      }
    },
    zh: {
      nav: {
        about: "关于",
        projects: "研究与项目",
        background: "学术背景",
        skills: "技术栈"
      },
      hero: {
        badge: "微电子与固体电子 · 体系结构 · 阵列信号处理",
        title: "连接专用芯片架构、数模混合集成电路与智能信号处理。",
        subtitle:
          "微电子科学与工程与应用物理学双学士学位在读本科生。主要研究与工程方向涵盖大语言模型硬件加速器、数模混合控制芯片、实时 FPGA 视觉加速及可重构超表面动态追踪。",
        ctaPrimary: "浏览项目经历",
        ctaSecondary: "研究方向",
        privacyNote: "已做去敏处理 · 隐藏照片、学号邮箱与个人定位信息",
        githubLabel: "GitHub",
        emailLabel: "公开联系邮箱（可在配置文件中补充）",
        pillarsTitle: "核心研究与工程方向",
        pillars: [
          {
            code: "01",
            title: "AI 加速器与体系结构",
            desc: "面向 LLM 推理的软硬件协同设计、算子二级分块优化、周期级行为建模与跨层级差分验证。"
          },
          {
            code: "02",
            title: "数模混合 IC 与 FPGA",
            desc: "CMOS 工艺下数模混合控制芯片自顶向下设计、跨时钟域流式图像处理与片上 INT8 CNN 加速。"
          },
          {
            code: "03",
            title: "阵列与智能信号处理",
            desc: "1-bit 时空编码可调控超表面主动波束调控、流式 VSS-NLMS 信道估计与自适应波达角追踪。"
          }
        ]
      },
      sections: {
        projects: {
          eyebrow: "研究与工程实践",
          title: "代表性项目经历",
          subtitle: "支持按领域筛选，点击任意项目卡片可查看详细架构参数与验证指标。",
          viewDetails: "查看技术详情",
          filters: [
            { id: "all", label: "全部" },
            { id: "ic", label: "芯片与体系结构" },
            { id: "fpga", label: "FPGA 与嵌入式" },
            { id: "rf", label: "射频与信号处理" },
            { id: "eda", label: "AI for EDA" }
          ]
        },
        background: {
          eyebrow: "学术履历",
          title: "教育背景与竞赛荣誉",
          eduTitle: "教育背景",
          honorsTitle: "竞赛荣誉"
        },
        skills: {
          eyebrow: "工程能力",
          title: "专业技能矩阵"
        }
      },
      modal: {
        role: "担任角色",
        period: "项目周期",
        domain: "所属方向",
        highlights: "核心工作与技术贡献",
        architecture: "架构规格与验证细节",
        close: "关闭"
      },
      footer: {
        text: "基于极简静态架构构建，专为 GitHub Pages 托管与持续维护设计。",
        privacy: "去敏公开版本：不包含个人照片、真实姓名全称、学号、手机号及详细地址。",
        backToTop: "返回顶部"
      }
    }
  },

  projects: [
    {
      id: "opentpu",
      category: "ic",
      featured: true,
      period: { en: "2025.10 – Present", zh: "2025.10 – 至今" },
      role: { en: "Core Contributor", zh: "核心开发者" },
      domain: { en: "Digital Architecture & HW/SW Co-Design", zh: "数字体系结构 · 软硬件协同" },
      title: {
        en: "OpenTPU: Full-Stack AI Accelerator & Operator Optimization for LLM Inference",
        zh: "OpenTPU：大语言模型端到端专用硬件加速器与算子性能优化"
      },
      summary: {
        en: "Co-designed an end-to-end open-source AI accelerator pipeline for Qwen-3.x LLM inference, bridging vLLM scheduling, RV32 host control, and custom systolic TPU microarchitecture.",
        zh: "面向千问（Qwen-3.x）等大语言模型高吞吐推理需求，参与全栈 AI 加速器研发，打通 vLLM 调度引擎、RV32 控制核指令分发与底层自定义 TPU 脉动阵列微架构。"
      },
      metrics: [
        { label: { en: "Cycle Reduction", zh: "关键算子周期" }, value: "30%+" },
        { label: { en: "Verification", zh: "验证粒度" }, value: "Bit-Accurate" },
        { label: { en: "Stack", zh: "全栈链路" }, value: "vLLM → RV32 → TPU" }
      ],
      tags: ["RISC-V (RV32)", "Systolic Array", "GEMM / Softmax", "C++ CModel", "Python Verification"],
      bullets: {
        en: [
          "Two-Level Tiling (Tile Twice): Analyzed memory/compute bottlenecks for GEMM, RMSNorm, and Softmax; restructured data layout across DRAM -> SRAM -> array registers with double buffering and operator fusion, cutting key operator cycles by 30%+.",
          "Cycle-Approximate Modeling & Profiling: Built a C++ hardware behavior model (CModel) and Instruction Set Simulator (ISS) supporting ELF trace replay to pinpoint pipeline stalls and memory contention.",
          "Automated Differential Verification: Developed a Python regression suite comparing PyModel, CModel, and RTL logic for bit-accurate numerical consistency and performance regression tracking."
        ],
        zh: [
          "算子性能调优与二级分块（Tile Twice）：剖析 GEMM、RMSNorm 与 Softmax 在软硬件边界的访存与算力瓶颈，实现“片外存储 → 片上缓存 → 阵列寄存器”二级分块、双缓冲复用与算子融合，关键算子执行周期降低 30%+。",
          "周期级建模与性能定位：基于 C++ 搭建硬件行为模型（CModel）与指令集仿真器（ISS），支持 ELF 指令轨迹回放与多维 Profiling，精准定位并消除流水线停顿与访存冲突。",
          "跨层级自动化差分验证：构建 Python 自动化回归测试框架，实现算法黄金模型（PyModel）、CModel 与 RTL 逻辑之间的逐位精确（Bit-accurate）一致性比对与性能回归检测。"
        ]
      },
      specs: {
        en: [
          { k: "Target Workload", v: "Qwen-3.x LLM inference operators (GEMM, RMSNorm, Softmax)" },
          { k: "Hierarchy", v: "vLLM Runtime → RV32 Control Core → Custom TPU Systolic Array" },
          { k: "Optimization", v: "Two-level tiling (Off-chip ↔ On-chip SRAM ↔ Register), double buffering, op fusion" },
          { k: "Tooling", v: "C++ CModel & ISS (ELF replay), Python PyModel/RTL differential regression" }
        ],
        zh: [
          { k: "目标负载", v: "Qwen-3.x 大语言模型推理核心算子（GEMM、RMSNorm、Softmax）" },
          { k: "系统分层", v: "vLLM 调度层 → RV32 控制核 → 自定义 TPU 脉动阵列" },
          { k: "核心优化", v: "二级分块（片外 ↔ 片上 SRAM ↔ 寄存器）、双缓冲数据复用、算子融合" },
          { k: "验证工具链", v: "C++ CModel 与 ISS（ELF 轨迹回放）、Python 跨层级逐位差分回归" }
        ]
      }
    },
    {
      id: "scr-mixed-signal",
      category: "ic",
      featured: true,
      period: { en: "2026.03 – Present", zh: "2026.03 – 至今" },
      role: { en: "Core Architect", zh: "核心设计者" },
      domain: { en: "Mixed-Signal IC Design & Verification", zh: "数模混合芯片设计与仿真" },
      title: {
        en: "Three-Phase SCR Trigger Control Mixed-Signal IC Architecture & Optimization",
        zh: "三相可控硅触发控制数模混合芯片设计与架构优化"
      },
      summary: {
        en: "Top-down mixed-signal design based on industrial TMD688 architecture and Belling 1.2 μm CMOS PDK, upgrading fixed-frequency triggering to wide-frequency adaptive phase control.",
        zh: "基于经典工业级芯片 TMD688 架构与上海贝岭 1.2 μm CMOS 工艺模型，开展从规格定义（SPEC）、基线复现到数字内核重构与数模混合闭环仿真的自顶向下设计。"
      },
      metrics: [
        { label: { en: "Grid Drift Range", zh: "自适应频偏范围" }, value: "40–60 Hz" },
        { label: { en: "Trigger Angle Error", zh: "移相触发误差" }, value: "< 0.5°" },
        { label: { en: "Process PDK", zh: "工艺平台" }, value: "1.2 μm CMOS" }
      ],
      tags: ["Cadence Virtuoso", "SpectreVerilog", "Verilog RTL", "9-bit SAR ADC", "Belling 1.2μm"],
      bullets: {
        en: [
          "Wide-Frequency Adaptive Phase Control: Designed a half-cycle dynamic period estimator and normalized phase-shift calculator, compressing trigger-angle error under 40–60 Hz grid drift from ±20% down to <0.5° (within 9-bit ADC quantization limit).",
          "Noise-Immune Digital Front-End & Protection: Rebuilt configurable all-digital debounce filtering against commutation transients; added single/dual/wide pulse modes, phase-loss lockup, and phase-sequence auto-diagnosis.",
          "Closed-Loop Mixed-Signal Co-Simulation: Integrated analog front-end (zero-crossing comparator, 9-bit SAR ADC) with Verilog digital core via Cadence Virtuoso/SpectreVerilog across multi-corner transient scenarios."
        ],
        zh: [
          "宽频自适应移相控制（核心改进）：设计半周期动态测量与归一化移相计算模块，在 40Hz–60Hz 电网频偏下将触发角误差由基线的 ±20% 压降至 ADC 量化极限以内（<0.5°）。",
          "抗噪数字前端与多模式保护逻辑：重构可配置全数字滤波消抖模块抑制换相高频干扰；扩展单/双/宽脉冲可配置触发模式，集成三相缺相闭锁保护与相序自诊断。",
          "数模混合闭环仿真验证：打通模拟前端（过零比较器、9-bit SAR ADC）与数字控制内核接口，基于 Cadence Virtuoso/SpectreVerilog 完成全芯片多工况瞬态时序验证。"
        ]
      },
      specs: {
        en: [
          { k: "Baseline vs. Optimized", v: "Fixed 50 Hz (±20% error under drift) → 40–60 Hz adaptive (<0.5°)" },
          { k: "Control Interface", v: "VCON 0.25 V–4.75 V mapped via 9-bit SAR ADC (512 steps, ~0.35°/LSB)" },
          { k: "Digital Core Modules", v: "scr_phase_tracker, scr_digital_debounce, scr_pulse_gen, scr_protect" },
          { k: "EDA Flow", v: "Cadence IC5141, Spectre, SpectreVerilog AMS, Python reference models" }
        ],
        zh: [
          { k: "基线 vs 优化对比", v: "固定 50Hz（频偏误差 ±20%）→ 40–60Hz 自适应补偿（误差 <0.5°）" },
          { k: "控制精度口径", v: "VCON (0.25V–4.75V) 经 9-bit SAR ADC 量化（512 级，步长约 0.35°）" },
          { k: "数字内核模块", v: "自适应移相跟踪、全数字消抖、多模式脉冲发生器、缺相与相序保护" },
          { k: "仿真流程", v: "Cadence IC5141 / Spectre / SpectreVerilog 混合仿真 + Python 参考建模" }
        ]
      }
    },
    {
      id: "fpga-gesture",
      category: "fpga",
      featured: true,
      period: { en: "2026.03 – 2026.08", zh: "2026.03 – 2026.08" },
      role: { en: "Core Developer", zh: "核心开发者" },
      domain: { en: "FPGA Embedded Vision & On-Chip AI", zh: "FPGA 实时视觉与片上推理" },
      title: {
        en: "Real-Time Image Enhancement & On-Chip INT8 CNN Gesture Recognition on FPGA",
        zh: "基于国产 FPGA 的智能图像处理与神经网络手势识别系统"
      },
      summary: {
        en: "Built a 720p@60fps embedded vision system on a domestic FPGA platform integrating streaming image enhancement, dynamic ROI tracking, and an 8-layer pure-Verilog INT8 CNN accelerator.",
        zh: "基于国产中科亿海微 FPGA 平台，构建集 720p@60fps 实时视频采集、流式画质增强、动态 ROI 提取与纯 Verilog 片上 INT8 CNN 推理于一体的嵌入式视觉系统。"
      },
      metrics: [
        { label: { en: "Video Pipeline", zh: "视频流吞吐" }, value: "720p@60fps" },
        { label: { en: "CNN Accuracy", zh: "手势识别率" }, value: "90.44%" },
        { label: { en: "Quantization", zh: "推理精度" }, value: "INT8 Pure RTL" }
      ],
      tags: ["Verilog HDL", "CDC / SDRAM", "Streaming ISP", "INT8 CNN", "Gigabit Ethernet", "STM32 FSMC"],
      bullets: {
        en: [
          "Dual-Path Decoupled Video Architecture: Employed async FIFOs and dual independent SDRAM ping-pong buffers to isolate display and AI inference clock domains, guaranteeing zero-tearing 60fps video output.",
          "Streaming ISP & Dynamic ROI Extraction: Built a pixel-parallel pipeline with blanking-period histogram/Gamma/WDR updates, lightweight edge-preserving filtering, and chroma-based temporal ROI tracking.",
          "On-Chip 8-Layer INT8 CNN Engine: Implemented pure-Verilog inference with BatchNorm folding, INT8 fixed-point quantization, serial MAC reuse, and dual-bank activation SRAM (90.44% accuracy), coordinated via Gigabit Ethernet and STM32 FSMC."
        ],
        zh: [
          "双通路存储解耦与零撕裂视频架构：采用异步 FIFO 与双路独立 SDRAM 乒乓缓存架构，实现主视频显示链路与推理链路的跨时钟域隔离与帧级对齐，确保 60fps 无感流畅输出。",
          "流式图像增强与动态 ROI 提取：构建逐像素并行流水线，利用消隐期更新机制实现自适应 Gamma/WDR 增强、直方图均衡与边缘保持滤波；基于色度特征与时域平滑提取手部动态 ROI。",
          "片上 INT8 CNN 硬件加速与异构交互：纯 Verilog 实现 8 层卷积神经网络推理引擎，采用 BN 算子折叠、INT8 定点量化与双 Bank 激活缓存交替读写，分类准确率达 90.44%，支持千兆以太网与 STM32 FSMC 协同控制。"
        ]
      },
      specs: {
        en: [
          { k: "Award Backing", v: "Core project for Provincial 2nd Prize in National IC Innovation Competition" },
          { k: "Memory Subsystem", v: "Dual independent SDRAM ping-pong controllers + Async FIFO CDC" },
          { k: "CNN Optimization", v: "8-layer ConvNet, BatchNorm folding, INT8 quantization, serial MAC reuse" },
          { k: "Interfaces", v: "HDMI, Gigabit Ethernet, STM32 FSMC parallel bus, I2C/SCCB" }
        ],
        zh: [
          { k: "竞赛依托", v: "全国大学生集成电路创新创业大赛省级二等奖核心依托项目" },
          { k: "存储子系统", v: "双路独立 SDRAM 乒乓缓存控制器 + 异步 FIFO 跨时钟域同步" },
          { k: "CNN 硬件优化", v: "8 层卷积网络、BN 算子折叠、INT8 量化、串行 MAC 复用与双 Bank SRAM" },
          { k: "系统接口", v: "HDMI、千兆以太网远程控制、STM32 FSMC 并行总线、I2C/SCCB" }
        ]
      }
    },
    {
      id: "metasurface-doa",
      category: "rf",
      featured: true,
      period: { en: "2025.10 – Present", zh: "2025.10 – 至今" },
      role: { en: "Core Researcher", zh: "核心研究员" },
      domain: { en: "Metasurface & Array Signal Processing", zh: "可重构超表面 · 阵列信号处理" },
      title: {
        en: "Dynamic Source Tracking & DoA Estimation via Spacetime-Coding Metasurface",
        zh: "基于时空编码可调控超表面的动态信源追踪与波达角估计系统"
      },
      summary: {
        en: "Formulated a streaming active-beam-modulation framework combining 1-bit reconfigurable metasurface control, VSS-NLMS channel estimation, and innovation-adaptive Kalman filtering for moving emitters.",
        zh: "利用 1-bit 可调控超表面主动伪随机波束编码能力，构建“硬件状态调控—流式信道估计—卡尔曼轨迹平滑”协同框架，解决传统最小二乘块处理在移动信源场景下失配失效的难题。"
      },
      metrics: [
        { label: { en: "2D Simulation", zh: "二维阵列仿真" }, value: "64 Elements (8×8)" },
        { label: { en: "Hardware Testbed", zh: "硬件实测验证" }, value: "17-Col 1-bit" },
        { label: { en: "Estimator", zh: "核心算法" }, value: "VSS-NLMS + KF" }
      ],
      tags: ["Metasurface", "VSS-NLMS", "Kalman Filter", "DoA Estimation", "MATLAB", "Hardware Impairments"],
      bullets: {
        en: [
          "Variable-Step Streaming Channel Estimation (VSS-NLMS): Proposed an error-power-smoothed variable step-size normalized LMS estimator for frame-by-frame complex channel updates, balancing fast maneuver response with low steady-state jitter.",
          "Dual-Mode Spatial Spectrum Search & Adaptive Kalman Tracking: Combined local-window tracking with confidence-triggered wide-area reacquisition, fused with innovation-adaptive Kalman filtering over 2D (theta, phi) trajectories.",
          "Non-Ideal Hardware Modeling & Experimental Validation: Quantified phase-amplitude coupling, spatial unit-to-unit manufacturing variations, and 1/2/3-bit quantization effects across 64-element 2D simulations and 17-column 1-bit hardware IQ datasets."
        ],
        zh: [
          "变步长流式信道估计（VSS-NLMS）：提出基于预测误差能量平滑控制的变步长归一化自适应滤波算法，实现时变复数信道向量的单帧流式迭代更新，兼顾高机动快速收敛与稳态低抖动。",
          "双模空间谱搜索与卡尔曼轨迹跟踪：设计“局部小窗跟踪 + 失锁全域重捕获”双模二维空间谱搜索策略大幅降低计算开销；结合新息自适应卡尔曼滤波完成运动状态预测与平滑。",
          "非理想硬件建模与阵列实验验证：深入建模超表面单元幅相耦合、空间制造散布及 1/2/3-bit 量化对定位精度的影响，完成 64 单元二维阵列仿真及 17 列 1-bit 超表面实测数据验证。"
        ]
      },
      specs: {
        en: [
          { k: "Observation Model", v: "y_t = w_t^T h_t(theta, phi) + v_t (streaming IQ modulation)" },
          { k: "Algorithm Pipeline", v: "VSS-NLMS Channel Update → Local/Global Spectrum Peak → Adaptive Q_t Kalman" },
          { k: "Hardware Impairments", v: "State-dependent coupling, spatial unit variation, relative phase tolerance" },
          { k: "Validation Scope", v: "8×8 planar array 2D DoA simulation + 17-column 1-bit Stop-and-Go lab data" }
        ],
        zh: [
          { k: "接收观测模型", v: "y_t = w_t^T h_t(θ, φ) + v_t（流式伪随机波束编码采样）" },
          { k: "处理链路", v: "VSS-NLMS 信道迭代 → 局部/全域双模空间谱搜峰 → 新息自适应卡尔曼平滑" },
          { k: "非理想效应建模", v: "幅相耦合畸变、空间单元制造散布、量化比特（1/2/3-bit）误差分析" },
          { k: "验证规模", v: "8×8 二维平面阵列理论仿真 + 17 列 1-bit 超表面硬件实测数据验证" }
        ]
      }
    },
    {
      id: "ai-for-eda-spice",
      category: "eda",
      featured: false,
      period: { en: "2025.09 – 2026.09", zh: "2025.09 – 2026.09" },
      role: { en: "Technical Lead", zh: "技术负责人" },
      domain: { en: "AI for EDA & Computer Vision", zh: "AI for EDA · 跨界交叉项目" },
      title: {
        en: "Intelligent Analog Schematic Parser & Automated HSPICE Netlist Platform",
        zh: "智能模拟电路分析器与 SPICE 网表自动生成平台"
      },
      summary: {
        en: "Built an end-to-end schematic-to-SPICE platform converting hand-drawn or printed analog circuit diagrams into standard HSPICE netlists and symbolic small-signal transfer functions.",
        zh: "开发面向模拟电路辅助设计与教学的智能解析平台，实现手绘/印刷电路图自动识别、拓扑提取、标准 HSPICE 网表生成及小信号传输特性符号化推导。"
      },
      metrics: [
        { label: { en: "Vision Backbone", zh: "识别模型" }, value: "YOLOv8 + ResNet" },
        { label: { en: "Output Format", zh: "输出标准" }, value: "HSPICE Netlist" },
        { label: { en: "Interface", zh: "交互部署" }, value: "Gradio Web App" }
      ],
      tags: ["YOLOv8", "ResNet", "HSPICE", "Symbolic Derivation", "Gradio", "LLM API"],
      bullets: {
        en: [
          "Schematic Visual Parsing & Netlist Synthesis: Fine-tuned YOLOv8 and ResNet models to detect components, terminals, and net connectivity, compiling extracted topology directly into standard HSPICE netlists.",
          "Symbolic Small-Signal Derivation & Deployment: Automated symbolic transfer function derivation combined with LLM-assisted explanation in an interactive Gradio web service."
        ],
        zh: [
          "原理图视觉解析与网表生成：微调 YOLOv8 与 ResNet 模型完成元器件检测与连接节点拓扑提取，自动转换生成标准 HSPICE 网表。",
          "符号化推导与平台部署：结合小信号等效模型自动推导关键传递函数，基于 Gradio 与大模型 API 构建交互式 Web 分析平台并完成服务端部署。"
        ]
      },
      specs: {
        en: [
          { k: "Input Modalities", v: "Hand-drawn sketches & printed analog circuit schematics" },
          { k: "CV Pipeline", v: "YOLOv8 component/node localization + ResNet classification + topology graph" },
          { k: "Analysis Output", v: "Executable HSPICE netlist + symbolic small-signal transfer function" }
        ],
        zh: [
          { k: "支持输入", v: "手绘模拟电路草图与标准印刷版原理图" },
          { k: "视觉解析链", v: "YOLOv8 器件/节点定位 + ResNet 分类 + 拓扑图重建" },
          { k: "输出产物", v: "可执行 HSPICE 网表 + 小信号传递函数符号推导结果" }
        ]
      }
    }
  ],

  education: [
    {
      period: { en: "2024 – 2028 (Expected)", zh: "2024 – 2028（预计）" },
      degree: {
        en: "B.Eng. in Microelectronics Science & Engineering",
        zh: "微电子科学与工程（工学学士）"
      },
      secondary: {
        en: "Double Degree in Applied Physics (B.Sc.)",
        zh: "兼修 应用物理学（双学士学位）"
      },
      institution: {
        en: "Research University in China (Details omitted for privacy)",
        zh: "国内双一流重点研究型高校（校名与成绩细节已做去敏处理）"
      },
      focus: {
        en: "Core Coursework: CMOS Analog & Digital IC Design, Semiconductor Physics, Computer Architecture, Signals & Systems, Electrodynamics, Quantum & Statistical Physics.",
        zh: "核心修读方向：CMOS 模拟与数字集成电路设计、半导体物理与器件、计算机体系结构、信号与系统、电动力学及数理基础课程。"
      }
    }
  ],

  honors: [
    {
      year: "2026",
      award: { en: "Provincial Second Prize", zh: "省级二等奖" },
      title: {
        en: "National College Integrated Circuit Innovation & Entrepreneurship Competition",
        zh: "全国大学生集成电路创新创业大赛"
      },
      note: { en: "Core Team Contributor", zh: "核心主力成员" }
    },
    {
      year: "2025 / 2026",
      award: { en: "Silver & Bronze Medals", zh: "银奖 / 铜奖" },
      title: {
        en: "The University Physics Competition (APS / AAS)",
        zh: "国际大学生物理竞赛（University Physics Competition）"
      },
      note: { en: "Individual / Team Modeling", zh: "物理建模竞赛" }
    },
    {
      year: "2024 / 2025",
      award: { en: "First & Second Prizes", zh: "一等奖 / 二等奖" },
      title: {
        en: "University Cybersecurity Competition",
        zh: "校级网络安全竞赛"
      },
      note: { en: "Individual Contestant", zh: "个人参赛" }
    },
    {
      year: "2025",
      award: { en: "Third Prize", zh: "三等奖" },
      title: {
        en: "Asia and Pacific Mathematical Contest in Modeling (APMCM)",
        zh: "亚太地区大学生数学建模竞赛"
      },
      note: { en: "Team Contestant", zh: "团队参赛" }
    },
    {
      year: "2024",
      award: { en: "Third Prize", zh: "三等奖" },
      title: {
        en: "The Chinese Mathematics Competitions (CMC)",
        zh: "全国大学生数学竞赛"
      },
      note: { en: "Individual Contestant", zh: "个人参赛" }
    }
  ],

  skills: [
    {
      category: { en: "IC Design & EDA Toolchain", zh: "芯片设计与 EDA 工具链" },
      items: [
        "Verilog HDL / SystemVerilog",
        "AI Accelerator Microarchitecture",
        "Cycle-Accurate Modeling (CModel / ISS)",
        "Cadence Virtuoso & Spectre",
        "SpectreVerilog Mixed-Signal Sim",
        "Synopsys HSPICE"
      ]
    },
    {
      category: { en: "FPGA & Embedded Systems", zh: "FPGA 与嵌入式系统" },
      items: [
        "Xilinx & Domestic FPGA Flows",
        "Multi-Clock Domain (CDC) Design",
        "SDRAM Ping-Pong Buffering",
        "Streaming ISP & INT8 CNN RTL",
        "Gigabit Ethernet / HDMI / I2C",
        "STM32 & FSMC Parallel Bus"
      ]
    },
    {
      category: { en: "Programming & Algorithms", zh: "编程与算法建模" },
      items: [
        "C / C++ & Python",
        "MATLAB Signal Simulation",
        "PyTorch (Quantization & Folding)",
        "Adaptive Filtering (VSS-NLMS)",
        "Kalman Filter & DoA Tracking",
        "Linux / Shell / Git Automation"
      ]
    },
    {
      category: { en: "Academic & Languages", zh: "学术交流与语言" },
      items: [
        "English (CET-6 Certified)",
        "Datasheet & EDA Spec Reading",
        "Academic Paper Writing (LaTeX)",
        "Mandarin Chinese (Native)"
      ]
    }
  ]
};
