/**
 * Single source of truth for website content (Bilingual EN / ZH).
 * Academic Standard Edition: aligned with CV timelines while omitting
 * personal photo, phone, street address, and exact GPA/rank.
 */

window.SITE_DATA = {
  config: {
    defaultLang: "en",
    handle: "Larmingral",
    displayName: {
      en: "Mingrui Luo",
      zh: "罗明睿"
    },
    links: {
      github: "https://github.com/Larmingral",
      website: "https://larmingral.github.io",
      emailParts: ["2452846", "tongji.edu.cn"],
      scholar: ""
    }
  },

  ui: {
    en: {
      nav: {
        about: "About",
        projects: "Projects",
        publications: "Publications",
        background: "Academic",
        skills: "Skills"
      },
      hero: {
        badge: "Tongji University · Digital IC · AI Hardware Accelerators · Architecture",
        title: "Designing Efficient Silicon from Microarchitecture to Mixed-Signal SoCs.",
        subtitle:
          "Undergraduate researcher at Tongji University pursuing a dual degree in Microelectronics Science & Engineering and Applied Physics. Focused on LLM hardware accelerators, digital/mixed-signal IC design, real-time FPGA vision systems, and EDA automation.",
        ctaPrimary: "Explore Projects",
        statusNote:
          "Open to Summer 2027 Research Internships & Fall 2028 Graduate Positions (Digital IC · AI Accelerators · Architecture)",
        githubLabel: "GitHub",
        emailCopyLabel: "Copy Email",
        emailSendLabel: "Mailto",
        emailCopiedMsg: "Email copied to clipboard",
        pillarsTitle: "Core Research Directions",
        pillars: [
          {
            code: "01",
            title: "AI Accelerators & Arch",
            desc: "End-to-end LLM inference HW/SW co-design, two-level operator tiling, cycle-level C++ modeling, and RTL differential verification."
          },
          {
            code: "02",
            title: "Digital & Mixed-Signal IC",
            desc: "Top-down CMOS digital control core redesign with Cadence SpectreVerilog co-sim, plus pure-Verilog FPGA streaming vision & INT8 CNNs."
          },
          {
            code: "03",
            title: "EDA & Low-Bit Modeling",
            desc: "Vision-driven schematic-to-HSPICE generation alongside streaming adaptive filtering and 1/2/3-bit hardware-impairment modeling."
          }
        ]
      },
      sections: {
        projects: {
          eyebrow: "Selected Work",
          title: "Research & Engineering Projects",
          subtitle: "Filter by domain or open any card for full system architecture diagrams, technical contributions, and verification specs.",
          viewDetails: "Architecture & Specs",
          filters: [
            { id: "all", label: "All" },
            { id: "ic", label: "IC & Architecture" },
            { id: "fpga", label: "FPGA & Vision" },
            { id: "modeling", label: "Signal & Modeling" },
            { id: "eda", label: "AI for EDA" }
          ]
        },
        publications: {
          eyebrow: "Research Output",
          title: "Manuscripts & Publications"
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
        diagram: "System Architecture Overview",
        highlights: "Key Engineering & Research Contributions",
        architecture: "Verification & Implementation Specs",
        close: "Close"
      },
      footer: {
        text: "Maintained as a zero-build static academic homepage on GitHub Pages.",
        privacy: "Academic Standard Edition — public academic profile for research & graduate admissions.",
        backToTop: "Back to top"
      }
    },
    zh: {
      nav: {
        about: "关于",
        projects: "代表性项目",
        publications: "论文成果",
        background: "学术背景",
        skills: "技术栈"
      },
      hero: {
        badge: "同济大学 · 数字集成电路 · AI 硬件加速器 · 体系结构",
        title: "深耕从微架构、数字后端接口到数模混合芯片的高效硅基设计。",
        subtitle:
          "同济大学微电子科学与工程（兼修应用物理学双学士学位）在读本科生。聚焦大语言模型专用硬件加速器、数字与数模混合集成电路设计、实时 FPGA 视觉加速及 AI for EDA 自动化方法学。",
        ctaPrimary: "浏览项目经历",
        statusNote:
          "欢迎交流 2027 暑期科研实习及 2028 级数字 IC / AI 加速器 / 体系结构方向深造机会",
        githubLabel: "GitHub",
        emailCopyLabel: "复制邮箱",
        emailSendLabel: "发邮件",
        emailCopiedMsg: "已复制邮箱至剪贴板",
        pillarsTitle: "核心研究与工程方向",
        pillars: [
          {
            code: "01",
            title: "AI 加速器与体系结构",
            desc: "面向 LLM 推理的软硬件协同设计、二级算子分块优化、C++ 周期级行为建模与跨层级逐位差分验证。"
          },
          {
            code: "02",
            title: "数字与数模混合 IC / FPGA",
            desc: "CMOS 工艺下数模混合控制内核重构与 SpectreVerilog 混仿，以及跨时钟域实时视觉流水线与纯 Verilog INT8 CNN。"
          },
          {
            code: "03",
            title: "EDA 自动化与低比特硬件建模",
            desc: "视觉驱动的原理图转 HSPICE 网表生成平台，以及面向可重构阵列的流式自适应算法与 1/2/3-bit 非理想硬件建模。"
          }
        ]
      },
      sections: {
        projects: {
          eyebrow: "研究与工程实践",
          title: "代表性项目经历",
          subtitle: "支持按领域筛选，点击任意项目卡片可查看系统架构框图、关键技术贡献与验证规格。",
          viewDetails: "查看架构与详情",
          filters: [
            { id: "all", label: "全部" },
            { id: "ic", label: "芯片与体系结构" },
            { id: "fpga", label: "FPGA 与视觉加速" },
            { id: "modeling", label: "信号处理与硬件建模" },
            { id: "eda", label: "AI for EDA" }
          ]
        },
        publications: {
          eyebrow: "学术产出",
          title: "论文与手稿进展"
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
        diagram: "系统架构框图",
        highlights: "核心工作与技术贡献",
        architecture: "架构规格与验证细节",
        close: "关闭"
      },
      footer: {
        text: "基于零构建纯静态架构构建，托管于 GitHub Pages。",
        privacy: "公开学术版本：面向科研交流与研究生招生展示。",
        backToTop: "返回顶部"
      }
    }
  },

  projects: [
    {
      id: "opentpu",
      diagramId: "opentpu",
      category: "ic",
      featured: true,
      period: { en: "2026.03 – Present", zh: "2026.03 – 至今" },
      role: { en: "Core Developer", zh: "核心开发者" },
      domain: { en: "Digital Architecture & HW/SW Co-Design", zh: "数字体系结构 · 软硬件协同" },
      title: {
        en: "OpenTPU: End-to-End Hardware Accelerator & Operator Optimization for LLM Inference",
        zh: "OpenTPU：大语言模型端到端专用硬件加速器与算子性能优化"
      },
      summary: {
        en: "Co-designed an end-to-end open-source AI accelerator pipeline for Qwen-3.x LLM inference, bridging vLLM scheduling, RV32 control-core dispatch, and custom systolic TPU microarchitecture.",
        zh: "面向千问（Qwen-3.x）等大语言模型高吞吐推理需求，参与开源全栈 AI 加速器研发，打通 vLLM 调度引擎、RV32 控制核指令分发与底层自定义 TPU 脉动阵列微架构。"
      },
      metrics: [
        { label: { en: "Cycle Reduction", zh: "关键算子周期" }, value: "30%+" },
        { label: { en: "Verification", zh: "验证粒度" }, value: "Bit-Accurate" },
        { label: { en: "Stack", zh: "全栈链路" }, value: "vLLM → RV32 → TPU" }
      ],
      tags: ["RISC-V (RV32)", "Systolic Array", "Tile Twice", "C++ CModel / ISS", "Python Verification"],
      bullets: {
        en: [
          "Two-Level Tiling (Tile Twice): Profiled memory-wall and compute bottlenecks across GEMM, RMSNorm, and Softmax; restructured data layout across off-chip memory → on-chip buffer → array registers with double buffering and operator fusion, cutting key operator cycles by 30%+.",
          "Cycle-Level Modeling & Bottleneck Diagnosis: Built a C++ hardware behavioral model (CModel) and Instruction Set Simulator (ISS) supporting ELF instruction trace replay and multi-dimensional profiling to eliminate pipeline stalls and memory bank conflicts.",
          "Cross-Level Differential Verification: Developed an automated Python regression suite verifying bit-accurate numerical equivalence across PyModel, CModel, and RTL with performance regression detection."
        ],
        zh: [
          "算子性能调优与二级分块（Tile Twice）：剖析 GEMM、RMSNorm 与 Softmax 在软硬件边界的访存与算力瓶颈，实现“片外存储 → 片上缓存 → 阵列寄存器”二级分块、片上双缓冲复用与算子融合，关键算子执行周期降低 30%+。",
          "周期级建模与性能瓶颈定位：基于 C++ 搭建硬件行为模型（CModel）与指令集仿真器（ISS），支持 ELF 指令轨迹回放与多维性能 Profiling，精准定位并消除流水线停顿（Stall）及访存冲突。",
          "跨层级自动化差分验证：构建 Python 自动化回归测试框架，实现算法黄金模型（PyModel）、CModel 与 RTL 逻辑之间的逐位精确（Bit-accurate）一致性比对与性能回归检测。"
        ]
      },
      specs: {
        en: [
          { k: "Target Workload", v: "Qwen-3.x LLM inference operators (GEMM, RMSNorm, Softmax)" },
          { k: "Hierarchy", v: "vLLM Runtime → RV32 Control Core → Custom TPU Systolic Array" },
          { k: "Optimization", v: "Two-level tiling (Off-chip ↔ On-chip Buffer ↔ Register), double buffering, op fusion" },
          { k: "Tooling", v: "C++ CModel & ISS (ELF replay), Python PyModel/CModel/RTL differential regression" }
        ],
        zh: [
          { k: "目标负载", v: "Qwen-3.x 大语言模型推理核心算子（GEMM、RMSNorm、Softmax）" },
          { k: "系统分层", v: "vLLM 调度层 → RV32 控制核 → 自定义 TPU 脉动阵列" },
          { k: "核心优化", v: "二级分块（片外 ↔ 片上缓存 ↔ 寄存器）、双缓冲数据复用、算子融合" },
          { k: "验证工具链", v: "C++ CModel 与 ISS（ELF 轨迹回放）、Python 跨层级逐位差分回归" }
        ]
      }
    },
    {
      id: "scr-mixed-signal",
      diagramId: "scr",
      category: "ic",
      featured: true,
      period: { en: "2026.09 – Present", zh: "2026.09 – 至今" },
      role: { en: "Core Designer", zh: "核心设计者" },
      domain: { en: "Mixed-Signal IC Design & Verification", zh: "数模混合芯片设计与仿真" },
      title: {
        en: "Three-Phase SCR Trigger Control Mixed-Signal IC Design & Architecture Optimization",
        zh: "三相可控硅触发控制数模混合芯片设计与架构优化"
      },
      summary: {
        en: "Top-down mixed-signal redesign based on industrial TMD688 architecture and Belling 1.2 μm CMOS PDK, upgrading fixed-frequency triggering to wide-frequency adaptive digital control.",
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
          "Wide-Frequency Adaptive Phase-Shift Control: Designed a half-period dynamic estimator and normalized phase-shift calculator, reducing trigger-angle error over 40–60 Hz from ±20% down to the ADC quantization limit (<0.5°).",
          "Noise-Resilient Digital Front-End & Protection: Re-architected configurable all-digital debouncing to suppress high-frequency commutation noise; implemented single/dual/wide-pulse trigger modes, phase-loss lockout, and phase-sequence self-diagnosis.",
          "Closed-Loop Mixed-Signal Verification: Interfaced the analog front-end (zero-crossing comparator, 9-bit SAR ADC) with the redesigned Verilog digital core via Cadence Virtuoso/SpectreVerilog across multi-corner transients."
        ],
        zh: [
          "宽频自适应移相控制（核心改进）：设计半周期动态测量与归一化移相计算模块，在 40Hz–60Hz 频偏下将触发角误差由基线的 ±20% 压降至 ADC 量化极限以内（<0.5°）。",
          "抗噪数字前端与多模式保护逻辑：重构可配置全数字滤波消抖模块抑制换相火花高频干扰；扩展单/双/宽脉冲可配置触发模式，集成三相缺相闭锁保护与相序自诊断。",
          "数模混合闭环仿真验证：打通模拟前端（过零比较器、9-bit SAR ADC）与数字控制内核接口，基于 Cadence Virtuoso/Spectre 与 Verilog 完成全芯片多工况瞬态时序验证。"
        ]
      },
      specs: {
        en: [
          { k: "Baseline vs. Optimized", v: "Fixed 50 Hz (±20% drift error) → 40–60 Hz adaptive (<0.5°)" },
          { k: "Control Interface", v: "VCON 0.25 V–4.75 V quantized via 9-bit SAR ADC (512 steps)" },
          { k: "Digital Core Modules", v: "Half-period phase tracker, digital debouncer, programmable pulse gen, protection" },
          { k: "EDA Flow", v: "Cadence Virtuoso / Spectre / SpectreVerilog mixed-signal co-simulation" }
        ],
        zh: [
          { k: "基线 vs 优化对比", v: "固定 50Hz（频偏误差 ±20%）→ 40–60Hz 自适应补偿（误差 <0.5°）" },
          { k: "控制精度口径", v: "VCON (0.25V–4.75V) 经 9-bit SAR ADC 量化（512 级）" },
          { k: "数字内核模块", v: "半周期移相跟踪、全数字消抖、多模式脉冲发生器、缺相与相序诊断" },
          { k: "仿真流程", v: "Cadence Virtuoso / Spectre / SpectreVerilog 闭环混合仿真" }
        ]
      }
    },
    {
      id: "fpga-gesture",
      diagramId: "fpga",
      category: "fpga",
      featured: true,
      period: { en: "2026.03 – 2026.08", zh: "2026.03 – 2026.08" },
      role: { en: "Core Developer", zh: "核心开发者" },
      domain: { en: "FPGA Embedded Vision & On-Chip AI", zh: "FPGA 实时视觉与片上推理" },
      title: {
        en: "FPGA Real-Time Image Processing & On-Chip INT8 CNN Gesture Recognition System",
        zh: "基于中科亿海微 FPGA 的智能图像处理与神经网络手势识别系统"
      },
      summary: {
        en: "Built a 720p@60fps embedded vision system on a domestic FPGA platform integrating streaming image enhancement, dynamic ROI tracking, and an 8-layer pure-Verilog INT8 CNN accelerator.",
        zh: "基于国产中科亿海微 FPGA 平台，构建集 720p@60fps 实时视频采集、自适应画质增强、动态目标检测与纯 Verilog 片上 INT8 CNN 手势识别于一体的嵌入式视觉系统。"
      },
      metrics: [
        { label: { en: "Video Pipeline", zh: "视频流吞吐" }, value: "720p@60fps" },
        { label: { en: "CNN Accuracy", zh: "手势识别率" }, value: "90.44%" },
        { label: { en: "Quantization", zh: "推理精度" }, value: "INT8 Pure RTL" }
      ],
      tags: ["Verilog HDL", "CDC / SDRAM", "Streaming ISP", "INT8 CNN", "Gigabit Ethernet", "STM32 FSMC"],
      bullets: {
        en: [
          "Zero-Tearing Dual-Path Video Architecture: Engineered async FIFOs and dual independent SDRAM ping-pong buffers to isolate display and CNN inference clock domains, guaranteeing tear-free 720p@60fps output.",
          "Streaming Image Enhancement & Dynamic ROI: Built a pixel-wise parallel pipeline with blanking-interval updates for adaptive Gamma/WDR, histogram equalization, edge-preserving filtering, and chroma-based hand ROI tracking.",
          "Pure-Verilog 8-Layer INT8 CNN Engine: Implemented BatchNorm folding, INT8 fixed-point quantization, serial MAC reuse, and dual-bank activation SRAM (90.44% accuracy), interfaced via Gigabit Ethernet and STM32 FSMC."
        ],
        zh: [
          "双通路存储解耦与零撕裂视频架构：采用异步 FIFO 与双路独立 SDRAM 乒乓缓存架构，实现主视频显示链路与手势识别链路的跨时钟域物理隔离与帧级对齐，确保高负载下 60fps 流畅输出。",
          "流式图像增强与动态 ROI 提取：构建逐像素并行流水线，利用旁路亮度统计与消隐期更新机制实现自适应 Gamma/WDR、直方图均衡及轻量边缘保持滤波，结合色度特征实现手部动态 ROI 跟踪。",
          "片上 INT8 CNN 硬件加速与异构交互：纯 Verilog 实现 8 层卷积推理引擎，采用 BatchNorm 折叠、INT8 量化、串行 MAC 复用与双 Bank 激活缓存，分类准确率达 90.44%，支持千兆以太网与 STM32 FSMC 协同。"
        ]
      },
      specs: {
        en: [
          { k: "Award Backing", v: "Provincial 2nd Prize, 10th China National College IC Innovation Contest" },
          { k: "Memory Subsystem", v: "Dual independent SDRAM ping-pong controllers + Async FIFO CDC" },
          { k: "CNN Optimization", v: "8-layer ConvNet, BatchNorm folding, INT8 quantization, serial MAC reuse" },
          { k: "Interfaces", v: "HDMI, Gigabit Ethernet, STM32 FSMC parallel bus, I2C/SCCB" }
        ],
        zh: [
          { k: "竞赛依托", v: "第十届全国大学生集成电路创新创业大赛省级二等奖依托项目" },
          { k: "存储子系统", v: "双路独立 SDRAM 乒乓缓存控制器 + 异步 FIFO 跨时钟域同步" },
          { k: "CNN 硬件优化", v: "8 层卷积网络、BN 算子折叠、INT8 定点量化、串行 MAC 复用与双 Bank SRAM" },
          { k: "系统接口", v: "HDMI、千兆以太网远程指令、STM32 FSMC 并行总线、I2C/SCCB" }
        ]
      }
    },
    {
      id: "array-hardware-modeling",
      diagramId: "modeling",
      category: "modeling",
      featured: true,
      period: { en: "2025.10 – Present", zh: "2025.10 – 至今" },
      role: { en: "Core Researcher · Sole 1st Author", zh: "核心研究员 · 独立一作" },
      domain: { en: "Streaming Signal Processing & Hardware Modeling", zh: "流式信号处理 · 低比特硬件建模" },
      title: {
        en: "Streaming Adaptive Estimation & Hardware-Impairment Modeling for 1-Bit Reconfigurable Arrays",
        zh: "面向 1-bit 可调控阵列的流式自适应信号处理与非理想硬件建模"
      },
      summary: {
        en: "Sole-first-author research formulating streaming VSS-NLMS channel tracking, dual-mode DoA search with adaptive Kalman filtering, and 1/2/3-bit hardware-impairment analysis.",
        zh: "聚焦独立一作英文会议论文工作：构建流式变步长自适应估计（VSS-NLMS）、双模二维空间谱与自适应卡尔曼追踪框架，并深入量化 1/2/3-bit 非理想硬件缺陷对精度的影响。"
      },
      metrics: [
        { label: { en: "2D Simulation", zh: "二维阵列仿真" }, value: "64 Elements (8×8)" },
        { label: { en: "Hardware Dataset", zh: "硬件实测验证" }, value: "17-Col 1-bit" },
        { label: { en: "Output Status", zh: "成果状态" }, value: "Sole 1st-Author MS" }
      ],
      tags: ["Low-Bit Quantization", "VSS-NLMS", "Kalman Filter", "Hardware Impairments", "MATLAB"],
      bullets: {
        en: [
          "Streaming Channel Estimation (VSS-NLMS): Formulated a prediction-error-energy-controlled variable-step-size normalized adaptive filter for frame-by-frame complex channel updates, overcoming block least-squares mismatch.",
          "Low-Overhead Dual-Mode Search & Kalman Tracking: Designed a local-window + lock-loss global re-acquisition 2D search paired with innovation-adaptive Kalman filtering for smooth continuous DoA tracking.",
          "Non-Ideal Hardware & Quantization Modeling: Quantified amplitude-phase coupling, spatial manufacturing variations, and 1/2/3-bit quantization ceilings across 64-element 2D simulations and 17-column 1-bit hardware data."
        ],
        zh: [
          "变步长流式信道估计（VSS-NLMS）：提出基于预测误差能量平滑控制的变步长归一化自适应滤波算法，实现时变复数向量的单帧流式迭代更新，解决传统块处理在移动场景下的失配问题。",
          "低开销双模空间谱搜索与卡尔曼跟踪：设计“局部小窗跟踪 + 失锁全域重捕获”双模二维搜索策略大幅削减算力开销；结合新息自适应卡尔曼滤波对 DoA 序列进行状态预测与平滑。",
          "非理想硬件与量化位数建模：深入分析单元幅相耦合、制造散布及 1/2/3-bit 量化位数对估计精度的制约边界，完成 64 单元二维阵列仿真与 17 列 1-bit 硬件实测数据闭环验证。"
        ]
      },
      specs: {
        en: [
          { k: "Observation Model", v: "y_t = w_t^T h_t(theta, phi) + v_t (streaming 1-bit modulation)" },
          { k: "Algorithm Pipeline", v: "VSS-NLMS Streaming Update → Dual-Mode Spectrum Peak → Adaptive Kalman" },
          { k: "Hardware Impairments", v: "Amplitude-phase coupling, spatial unit variations, 1/2/3-bit quantization" },
          { k: "Publication Target", v: "Sole first-author IEEE conference manuscript in preparation (2027)" }
        ],
        zh: [
          { k: "离散观测模型", v: "y_t = w_t^T h_t(θ, φ) + v_t（流式 1-bit 编码采样）" },
          { k: "流式计算链路", v: "VSS-NLMS 帧级迭代 → 局部/全域双模搜峰 → 新息自适应卡尔曼平滑" },
          { k: "硬件非理想建模", v: "幅相耦合畸变、空间单元制造散布、1/2/3-bit 量化容差分析" },
          { k: "论文进度", v: "独立一作英文会议手稿整理准备中（拟投 2027 IEEE 国际会议）" }
        ]
      }
    },
    {
      id: "ai-for-eda-spice",
      diagramId: "eda",
      category: "eda",
      featured: false,
      period: { en: "2025.09 – 2026.09", zh: "2025.09 – 2026.09" },
      role: { en: "Technical Lead", zh: "技术负责人" },
      domain: { en: "AI for EDA & Schematic Parsing", zh: "AI for EDA · 原理图自动化解析" },
      title: {
        en: "Intelligent Analog Circuit Analyzer & Automated HSPICE Netlist Platform",
        zh: "智能模拟电路分析器与 SPICE 网表自动生成平台"
      },
      summary: {
        en: "Built an end-to-end schematic-to-SPICE platform converting hand-drawn or printed circuit diagrams into standard HSPICE netlists and symbolic small-signal transfer functions.",
        zh: "开发面向电路辅助设计与教学的智能解析平台，实现手绘/印刷电路图自动识别、拓扑提取、标准 HSPICE 网表生成及小信号传输特性符号化推导。"
      },
      metrics: [
        { label: { en: "Vision Backbone", zh: "识别模型" }, value: "YOLOv8 + ResNet" },
        { label: { en: "Output Format", zh: "输出标准" }, value: "HSPICE Netlist" },
        { label: { en: "Interface", zh: "交互部署" }, value: "Gradio Web App" }
      ],
      tags: ["YOLOv8", "ResNet", "HSPICE", "Symbolic Derivation", "Gradio", "LLM API"],
      bullets: {
        en: [
          "Schematic Visual Parsing & Netlist Synthesis: Fine-tuned YOLOv8 and ResNet models to detect components, terminals, and node connectivity, automatically compiling topology into standard HSPICE netlists.",
          "Symbolic Small-Signal Derivation & Deployment: Automated symbolic transfer-function derivation integrated with Gradio and LLM APIs into a deployed interactive web analysis platform."
        ],
        zh: [
          "原理图视觉解析与网表生成：微调 YOLOv8 与 ResNet 模型完成元器件与连接节点的拓扑提取，自动转换生成标准 HSPICE 网表。",
          "符号化推导与平台部署：结合小信号模型自动推导电路关键传递函数，基于 Gradio 与大模型 API 构建交互式 Web 分析系统并完成服务端部署。"
        ]
      },
      specs: {
        en: [
          { k: "Input Modalities", v: "Hand-drawn sketches & printed analog circuit schematics" },
          { k: "CV Pipeline", v: "YOLOv8 component/node localization + ResNet classification + netlist graph" },
          { k: "Analysis Output", v: "Executable HSPICE netlist + symbolic small-signal transfer function" }
        ],
        zh: [
          { k: "支持输入", v: "手绘电路草图与标准印刷版原理图" },
          { k: "视觉解析链", v: "YOLOv8 器件/节点定位 + ResNet 分类 + 拓扑图重建" },
          { k: "输出产物", v: "可执行 HSPICE 网表 + 小信号传递函数符号推导结果" }
        ]
      }
    }
  ],

  publications: [
    {
      status: { en: "Manuscript in Preparation · Sole First Author", zh: "在稿准备中 · 独立第一作者" },
      year: "2027 Target",
      title: "Streaming Adaptive Channel Estimation and Dynamic Source Tracking for 1-Bit Space-Time-Coding Reconfigurable Arrays under Hardware Impairments",
      authors: "Mingrui Luo (Sole First Author)",
      venue: {
        en: "Target: IEEE International Conference (IEEE IWS / ICMMT / IEEE AP-S)",
        zh: "拟投会议：IEEE 国际会议（IEEE IWS / ICMMT / IEEE AP-S）"
      },
      summary: {
        en: "Proposes a low-overhead VSS-NLMS streaming framework paired with adaptive Kalman DoA tracking and quantitative 1/2/3-bit hardware-impairment analysis, validated on 64-element simulations and 17-column hardware IQ measurements.",
        zh: "提出低开销 VSS-NLMS 流式估计与自适应卡尔曼跟踪框架，定量建模 1/2/3-bit 量化与非理想幅相耦合误差边界，并完成 64 单元仿真与 17 列硬件实测验证。"
      },
      tags: ["Low-Bit Quantization", "Streaming Algorithm", "Hardware-in-the-Loop", "Sole 1st Author"]
    }
  ],

  education: [
    {
      period: { en: "Sep 2024 – Jul 2028 (Expected)", zh: "2024年09月 – 2028年07月（预计）" },
      degree: {
        en: "B.Eng. in Microelectronics Science & Engineering",
        zh: "微电子科学与工程（工学学士）"
      },
      secondary: {
        en: "Dual Bachelor's Degree in Applied Physics (B.S.)",
        zh: "兼修 应用物理学（双学士学位）"
      },
      institution: {
        en: "Tongji University · School of Electronic and Information Engineering (Shanghai, China)",
        zh: "同济大学 · 电子与信息工程学院（中国·上海）"
      },
      focus: {
        en: "Coursework & Training: Digital & Mixed-Signal CMOS IC Design, Computer Architecture, Semiconductor Physics, Signals & Systems, Electrodynamics, Quantum & Statistical Physics.",
        zh: "核心训练：数字与数模混合 CMOS 集成电路设计、计算机体系结构、半导体物理、信号与系统、电动力学及应用物理高阶数理基础。"
      }
    }
  ],

  honors: [
    {
      year: "2026.08",
      award: { en: "Provincial 2nd Prize", zh: "省级二等奖" },
      title: {
        en: "China National College IC Innovation & Entrepreneurship Contest (10th)",
        zh: "第十届全国大学生集成电路创新创业大赛"
      },
      note: { en: "Core Developer · FPGA Vision & CNN", zh: "核心开发者 · FPGA 视觉与片上 CNN" }
    },
    {
      year: "2025 / 2026",
      award: { en: "Silver & Bronze Medals", zh: "银奖 / 铜奖" },
      title: {
        en: "The University Physics Competition (APS / AAS)",
        zh: "国际大学生物理竞赛（APS / AAS）"
      },
      note: { en: "Physical Modeling", zh: "物理建模" }
    },
    {
      year: "2024 / 2025",
      award: { en: "1st & 2nd Prizes", zh: "一等奖 / 二等奖" },
      title: {
        en: "Tongji University Cybersecurity Competition",
        zh: "同济大学网络安全竞赛"
      },
      note: { en: "Individual Contestant", zh: "个人参赛" }
    },
    {
      year: "2025.01",
      award: { en: "3rd Prize", zh: "三等奖" },
      title: {
        en: "Asia and Pacific Mathematical Contest in Modeling (APMCM)",
        zh: "亚太地区大学生数学建模竞赛"
      },
      note: { en: "Team Contestant", zh: "团队参赛" }
    },
    {
      year: "2024.12",
      award: { en: "3rd Prize", zh: "三等奖" },
      title: {
        en: "Chinese Mathematics Competition (CMS)",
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
        "Operator Tiling & Profiling",
        "Cycle-Level CModel / ISS",
        "Cadence Virtuoso & Spectre",
        "SpectreVerilog Mixed-Signal Sim",
        "Synopsys HSPICE"
      ]
    },
    {
      category: { en: "FPGA & Embedded Systems", zh: "FPGA 与嵌入式系统" },
      items: [
        "Xilinx & Domestic FPGA Flows",
        "Multi-Clock Domain (CDC) Sync",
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
        "Kalman Filter & Tracking",
        "Linux / Shell / Git Automation"
      ]
    },
    {
      category: { en: "Academic & Languages", zh: "学术交流与语言" },
      items: [
        "English (CET-6 567)",
        "IELTS Planned Mar–Apr 2027",
        "Datasheet & EDA Spec Reading",
        "Academic Writing (LaTeX)",
        "Mandarin Chinese (Native)"
      ]
    }
  ]
};
