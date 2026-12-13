/* ==========================================================================
   VJY Designs - Interactive Landing Page & Portfolio Logic
   Pure static ES6+ (Zero external JS dependencies, GitHub Pages ready)
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Portfolio Dataset (Curated & Optimized from VJY Designs.pptx)
  // --------------------------------------------------------------------------
  const DESIGNS = [
    {
      id: 'design-1',
      code: 'DESIGN-1',
      shortName: 'MPSoC R&D',
      title: 'MPSoC R&D Card',
      domain: 'high-speed',
      domainLabel: 'High-Speed FPGA',
      toolKey: 'allegro',
      tool: 'OrCAD & Allegro',
      featured: true,
      layers: '14 Layers',
      components: '1,300+',
      connections: '3,500+',
      specLine: '14 Layers · 1,300+ Parts · 16 Gbps QSFP · DDR4',
      heroSilicon: 'MPSoC FPGA · 4× 16G QSFP · 2× DDR4',
      summary:
        'High-speed 14-layer low-loss laminate platform featuring a high-density MPSoC FPGA, four 16 Gbps QSFP cages arc-routed within ±20 mils, dual DDR4 banks across four signal layers, back-drilling, and a 50A 0.85V core power module.',
      architecture:
        'Built on high-performance low-loss laminate, the QSFP differential pairs were arc-routed and length-matched within ±20 mils per SI specifications. DDR4 address, command, control, and data lanes span four signal layers with tight group skew control, while a dedicated 0.85V / 50A core power module and 0.85V–12V regulators ensure robust PDN integrity.',
      highlights: [
        'High-density MPSoC FPGA with 2× DDR4 chips, QSPI Flash & EEPROM',
        '4× 16 Gbps QSFP cage connectors — arc-routed & length-matched (±20 mils)',
        '14-layer high-speed laminate stackup with back-drilling for stub removal',
        '50A, 0.85V core power module + multi-rail regulators (0.85V–12V)',
        'Ethernet, USB 2.0, SATA, RS485, SD Card, UART & multiple PLL clock domains'
      ],
      subsystems: [
        'QSFP Connectors', 'MPSoC FPGA', 'DDR4 ×2', '0.85V 50A Reg', 'PLL Clock',
        'Ethernet', 'SATA', 'USB 2.0', 'RS485', 'SD Card', 'UART / JTAG'
      ],
      views: [
        {
          label: '3D Board Assembly',
          img: './assets/images/design1-mpsoc-3d.png',
          badge: '3D CAD Render · 14-Layer High-Speed Laminate',
          hasHotspots: true
        },
        {
          label: 'DDR4 Routing (Layer Set A)',
          img: './assets/images/design1-ddr4-routing-a.png',
          badge: 'CAD Routing · DDR4 Serpentine Skew Tuning',
          hasHotspots: false
        },
        {
          label: 'DDR4 Routing (Layer Set B)',
          img: './assets/images/design1-ddr4-routing-b.png',
          badge: 'CAD Routing · DDR4 Multi-Layer Length Match',
          hasHotspots: false
        },
        {
          label: '16 Gbps QSFP Arc Routing',
          img: './assets/images/design1-qsfp-16g.png',
          badge: 'CAD Routing · ±20 mil Arc-Routed Diff Pairs',
          hasHotspots: false
        }
      ],
      hotspots: [
        { x: 27, y: 24, label: '4× QSFP Cages', detail: '16 Gbps differential channels arc-routed and length-matched to ±20 mils.' },
        { x: 46, y: 44, label: 'MPSoC FPGA', detail: 'Central high-density BGA FPGA with controlled-impedance fan-out.' },
        { x: 57, y: 50, label: '2× DDR4 Memory', detail: 'Address, command, control & data signals distributed across 4 signal layers.' },
        { x: 42, y: 72, label: '0.85V / 50A Reg Module', detail: 'Dedicated core power module with low-impedance PDN planes.' },
        { x: 28, y: 61, label: 'PLL & SMA Clocks', detail: 'Low-jitter reference clock distribution across multiple PLLs.' },
        { x: 64, y: 27, label: 'Ethernet & SD Card', detail: 'High-speed I/O bank featuring RJ45 Ethernet and microSD interface.' },
        { x: 53, y: 17, label: 'SATA Interface', detail: 'Differential SATA host/device routing with ground via shielding.' },
        { x: 13, y: 44, label: 'RS485 & I2C', detail: 'Industrial serial communication and management bus headers.' },
        { x: 87, y: 61, label: 'Power Input & Filters', detail: '12V input terminal block with multi-stage EMI/power filtering.' }
      ]
    },
    {
      id: 'design-2',
      code: 'DESIGN-2',
      shortName: 'PCIe Gen6',
      title: 'PCIe Gen6 SSD Adapter',
      domain: 'high-speed',
      domainLabel: '64 GT/s PCIe Gen6',
      toolKey: 'allegro',
      tool: 'OrCAD & Allegro',
      featured: false,
      layers: '6 Layers',
      components: '250+',
      connections: '600+',
      specLine: '6 Layers · 64 GT/s ×8 PCIe Gen6 · EDSFF',
      heroSilicon: '64 GT/s ×8 PCIe Gen6 · EDSFF · 32-bit MCU',
      summary:
        '6-layer PCIe Gen6 SSD test & adapter platform supporting 64 GT/s ×8 differential lanes between PCIe Gen6 Edge Mount and EDSFF connectors, complete with heat-sink mechanicals and daughter-board panelization.',
      architecture:
        'Engineered for 64 GT/s PCIe Gen6 PAM4 signaling integrity with ultra-clean differential pair symmetry between Edge Mount and EDSFF connectors. Integrates a 32-bit control MCU, USB Type-C, QSPI Flash, DIP configuration switches, and full panelized daughter-board fabrication support.',
      highlights: [
        '64 GT/s ×8 PCIe Gen6 differential lanes with precision phase matching',
        'PCIe Gen6 Edge Mount & EDSFF high-speed connectors',
        '32-bit test controller MCU + digital test support circuitry',
        'SSD thermal heat-sink mechanical integration & fab support',
        'USB Type-C, QSPI Flash, power filtering & daughter-board PCB panel design'
      ],
      subsystems: [
        '64 GT/s ×8 PCIe', 'EDSFF Connector', 'Edge Mount Conn', 'Heat-Sink Assy',
        '32-bit MCU', 'USB Type-C', 'DIP Switches', 'Panel Design'
      ],
      views: [
        {
          label: '3D Adapter + Heat-Sink',
          img: './assets/images/design2-pcie-gen6-3d.png',
          badge: '3D CAD Render · SSD Heat-Sink & EDSFF',
          hasHotspots: true
        },
        {
          label: 'PCIe Gen6 Diff Routing',
          img: './assets/images/design2-pcie-gen6-routing.png',
          badge: 'CAD Routing · 64 GT/s ×8 Differential Lanes',
          hasHotspots: false
        }
      ],
      hotspots: [
        { x: 50, y: 33, label: 'SSD with Heat-Sink', detail: 'Mechanical thermal assembly mounted over high-speed NVMe/EDSFF module.' },
        { x: 66, y: 49, label: 'PCIe Gen6 Edge Mount', detail: '64 GT/s ×8 differential lane breakout with ground via stitching.' },
        { x: 71, y: 63, label: 'EDSFF Connector', detail: 'Enterprise & Datacenter Standard Form Factor SSD interface.' },
        { x: 10, y: 54, label: 'USB Type-C & Control', detail: 'Onboard MCU telemetry and USB-C test interface.' },
        { x: 20, y: 73, label: 'DIP Switch Bank', detail: 'Hardware strap & test-mode configuration switches.' },
        { x: 29, y: 82, label: 'Power-IN & Filtering', detail: 'Dedicated auxiliary power input with noise filtering.' }
      ]
    },
    {
      id: 'design-3',
      code: 'DESIGN-3',
      shortName: 'Sync Time',
      title: 'Sync Time Card',
      domain: 'timing-rf',
      domainLabel: 'Precision Timing',
      toolKey: 'allegro',
      tool: 'OrCAD & Allegro',
      featured: false,
      layers: '10 Layers',
      components: '800+',
      connections: '1,800+',
      specLine: '10 Layers · High-Speed FPGA · Atomic Clock · GNSS',
      heroSilicon: 'High-Speed FPGA · Miniature Atomic Clock · GNSS',
      summary:
        '10-layer standard PCIe half-length synchronization card combining a high-speed FPGA, Miniature Atomic Clock (MAC), OCXO clock module, GNSS receiver, and 4× SMA sync channels.',
      architecture:
        'Designed in a standard PCIe half-length daughter-board form factor with 10 controlled-impedance layers. Isolates sensitive GNSS RF and high-stability atomic/OCXO clock distribution from PCIe ×4 Gen2 data lanes, supporting four front-panel SMA sync outputs, USB-C, and QSPI Flash.',
      highlights: [
        'High-speed FPGA in standard PCIe ×4 half-length form factor',
        'Miniature Atomic Clock (MAC) & OCXO high-stability clock modules',
        'Dedicated GNSS Clock Module with shielded RF path & isolated ground',
        '4× front-bracket SMA connectors for ultra-low-jitter SYNC channels',
        'PCIe Gen2 ×4 differential routing, USB-C & QSPI Flash configuration'
      ],
      subsystems: [
        'Sync FPGA', 'Atomic Clock (MAC)', 'OCXO Module', 'GNSS Clock',
        '4× SMA Sync', 'PCIe ×4 Edge', 'USB Type-C', 'QSPI Flash'
      ],
      views: [
        {
          label: '3D PCIe Sync Card',
          img: './assets/images/design3-synctime-3d.png',
          badge: '3D CAD Render · Half-Length PCIe Form Factor',
          hasHotspots: true
        },
        {
          label: 'PCIe Gen2 Routing',
          img: './assets/images/design3-pcie-gen2-routing.png',
          badge: 'CAD Routing · Serpentine Length-Matched PCIe Lanes',
          hasHotspots: false
        },
        {
          label: 'GNSS Clock Layout',
          img: './assets/images/design3-gnss-clock.png',
          badge: 'CAD Routing · Shielded GNSS RF & Clock Distribution',
          hasHotspots: false
        }
      ],
      hotspots: [
        { x: 77, y: 35, label: 'Miniature Atomic Clock (MAC)', detail: 'Ultra-high-stability miniature atomic clock reference module.' },
        { x: 40, y: 62, label: 'OCXO Clock Module', detail: 'High-precision oven-controlled crystal oscillator.' },
        { x: 59, y: 57, label: 'Synchronization FPGA', detail: 'High-speed FPGA orchestrating timestamping & sync distribution.' },
        { x: 18, y: 55, label: '4× SMA Sync Channels', detail: 'Impedance-matched front-panel SMA outputs for precision timing.' },
        { x: 25, y: 34, label: 'GNSS Clock Module', detail: 'Satellite timing receiver with isolated RF feed and ground stitching.' },
        { x: 56, y: 79, label: 'PCIe ×4 Gold Fingers', detail: 'Half-length PCIe ×4 daughter board host interface.' }
      ]
    },
    {
      id: 'design-4',
      code: 'DESIGN-4',
      shortName: 'Ventilator',
      title: 'Ventilator Control Card',
      domain: 'medical',
      domainLabel: 'Medical IPC Class-3',
      toolKey: 'altium',
      tool: 'Altium Designer',
      featured: false,
      layers: '6 Layers',
      components: '800+',
      connections: '1,600+',
      specLine: '6 Layers · IPC Class-3 · Real-Time MCU · Medical',
      heroSilicon: 'Real-Time Control MCU · Motor & Valve Control · Class-3',
      summary:
        'IPC Class-3 life-critical medical ventilator controller built around a real-time control MCU, integrating precision PWM & analog sensor conditioning, motor/valve drivers, and redundant power management.',
      architecture:
        'Engineered in Altium Designer to strict IPC Class-3 medical reliability specifications. Carefully partitions noisy motor/valve switching currents from sensitive analog pressure/flow signals while coordinating multiple power regulators and bulk energy storage.',
      highlights: [
        'Designed strictly to IPC Class-3 medical reliability specifications',
        'Real-time microcontroller for closed-loop ventilator control',
        'Dedicated Motor Control & proportional Valve Control sections',
        'Mixed-signal isolation separating PWM switching from precision analog sensing',
        'Multiple power regulators, battery/backup management & bulk capacitance'
      ],
      subsystems: [
        'Real-Time MCU', 'IPC Class-3', 'Motor Control', 'Valve Control',
        'PWM & Analog', 'Power Management', 'Sensor Headers'
      ],
      views: [
        {
          label: '3D Medical Controller',
          img: './assets/images/design4-ventilator-3d.png',
          badge: '3D CAD Render · IPC Class-3 Medical Board',
          hasHotspots: true
        }
      ],
      hotspots: [
        { x: 41, y: 63, label: 'Real-Time Control MCU', detail: 'Real-time DSP/MCU executing closed-loop ventilator control algorithms.' },
        { x: 35, y: 33, label: 'Power Regulators & PMIC', detail: 'Multi-rail medical power conditioning and management ICs.' },
        { x: 63, y: 68, label: 'Bulk Capacitance Bank', detail: 'High-reliability holdup & motor bus filtering capacitors.' },
        { x: 80, y: 67, label: 'Motor & Valve Connectors', detail: 'Dedicated actuator & sensor interface headers.' }
      ]
    },
    {
      id: 'design-5',
      code: 'DESIGN-5',
      shortName: 'Main & Flex',
      title: 'Main Board & Flex Cards',
      domain: 'timing-rf',
      domainLabel: 'Medical RF & Flex',
      toolKey: 'altium',
      tool: 'Altium Designer',
      featured: false,
      layers: '4L Rigid + 2L Flex',
      components: '150+',
      connections: '500+',
      specLine: '30×30 mm Form Factor · Wireless RF · Panelized Flex',
      heroSilicon: '30×30 mm RF Main Board · 2-Layer Panelized Flex',
      summary:
        'Ultra-compact 30×30 mm medical wireless RF main board paired with a 2-layer panelized flex interconnect array designed for ergonomic multi-channel wearable/finger-sensor integration.',
      architecture:
        'Combines a dense 4-layer 30×30 mm rigid RF main board with a custom 2-layer flexible PCB panel carrying five articulated finger-sensor flex strips and flat flex interconnect cables—engineered in Altium Designer for medical manufacturability.',
      highlights: [
        'Ultra-compact 30×30 mm small form factor 4-layer rigid main board',
        'Integrated Wireless RF Module with controlled impedance & antenna clearance',
        '2-layer flexible PCB boards with panelized flex cable manufacturing array',
        'Articulated multi-channel flex strips (Thumb through Little Finger sensors)',
        'Medical application engineered end-to-end in Altium Designer'
      ],
      subsystems: [
        '30×30 mm Rigid', 'Wireless RF', '2-Layer Flex', 'Panelized Array',
        'FPC Connectors', 'Medical Wearable'
      ],
      views: [
        {
          label: '30×30 mm RF Main Board',
          img: './assets/images/design5-mainboard-rf-3d.png',
          badge: '3D CAD Render · 4-Layer 30×30 mm RF Main Board',
          hasHotspots: true
        },
        {
          label: 'Panelized Flex Array',
          img: './assets/images/design5-flex-panel.png',
          badge: '3D Panel Render · 2-Layer Flex & Cable Array',
          hasHotspots: false
        }
      ],
      hotspots: [
        { x: 42, y: 28, label: 'Wireless RF Module', detail: 'Compact wireless transceiver module on 30×30 mm 4-layer board.' },
        { x: 14, y: 56, label: 'Data / Charge Connector', detail: 'Low-profile side-entry interface connector.' },
        { x: 79, y: 69, label: 'Flex Ribbon Headers', detail: 'High-density FFC/FPC connectors linking main board to flex sensor array.' }
      ]
    }
  ];

  // Ensure Design-5 also matches medical filter cleanly via helper
  const DOMAIN_MATCH = {
    all: () => true,
    'high-speed': (d) => d.id === 'design-1' || d.id === 'design-2' || d.id === 'design-3',
    medical: (d) => d.id === 'design-4' || d.id === 'design-5',
    'timing-rf': (d) => d.id === 'design-3' || d.id === 'design-5'
  };

  // --------------------------------------------------------------------------
  // 2. Engineering Workflow Pipeline Data (From Slide 2)
  // --------------------------------------------------------------------------
  const WORKFLOW_STAGES = [
    {
      num: 'STAGE 01',
      name: 'Library & 3D STEP',
      title: 'Schematic Symbols, Footprints & 3D Modeling',
      desc: 'Every build begins with IPC-compliant schematic symbols and verified PCB footprints paired with accurate 3D STEP models to guarantee zero mechanical collisions before routing begins.',
      deliverables: ['Verified Symbol Library', 'IPC Land Patterns', '3D STEP Integration', 'Mechanical Keepouts']
    },
    {
      num: 'STAGE 02',
      name: 'Schematic & BOM',
      title: 'Schematic Capture, Drafting & Constraints',
      desc: 'Multi-sheet hierarchical schematic drafting, net-class assignment, differential-pair rules, and structured Bills of Materials aligned with silicon vendor guidelines.',
      deliverables: ['Hierarchical Schematics', 'Netlist & XNets', 'Constraint Manager Rules', 'Production BOM']
    },
    {
      num: 'STAGE 03',
      name: 'Stackup & Placement',
      title: 'Layer Stackup Planning & Critical Placement',
      desc: 'Stackup planning scaled to design complexity—from cost-effective 2-layer FR4 boards to controlled-impedance multi-layer, high-speed laminate, and polyimide flex assemblies with thermal and EMI-aware placement.',
      deliverables: ['Impedance Stackup Table', 'Component Placement', 'Thermal & PDN Zoning', '3D Fit Verification']
    },
    {
      num: 'STAGE 04',
      name: 'Routing & Validation',
      title: 'PCB Routing, Length Tuning & SI/PI',
      desc: 'Constraint-driven routing tailored to project requirements—covering clean everyday digital/analog traces up to length-matched differential buses, RF paths, high-current PDNs, via stitching, and back-drilling.',
      deliverables: ['DRC & Constraint Checks', 'Length/Skew Reports', 'SI / PI & EMI Review', 'Back-Drill Tables']
    },
    {
      num: 'STAGE 05',
      name: 'DFM/CAM & Fab',
      title: 'DFM/DFA Verification & Manufacturing Release',
      desc: 'Comprehensive DRC, DFM/DFA, and CAM review producing complete fabrication and assembly packages plus responsive engineering support for manufacturer queries.',
      deliverables: ['Gerber RS-274X / ODB++', 'Assembly & Fab Drawings', 'IPC-356 Netlist & Pick-Place', 'Fab Query Resolution']
    }
  ];

  // --------------------------------------------------------------------------
  // 3. Theme Management (Light Mode Default, Dark Mode Option)
  // --------------------------------------------------------------------------
  const THEME_STORAGE_KEY = 'vjy_landing_theme_v2';
  const rootEl = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const btnThemeToggle = document.getElementById('btnThemeToggle');
  const themeToggleIcon = document.getElementById('themeToggleIcon');

  function applyTheme(theme, persist = false) {
    const isLight = theme === 'light';
    rootEl.classList.toggle('light-theme', isLight);
    rootEl.classList.toggle('dark-theme', !isLight);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isLight ? '#f8fafc' : '#08080a');
    }
    if (themeToggleIcon) {
      themeToggleIcon.textContent = isLight ? 'dark_mode' : 'light_mode';
    }
    if (btnThemeToggle) {
      btnThemeToggle.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (_) {}
    }
  }

  // Default to light mode unless user explicitly saved a preference
  let initialTheme = 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') initialTheme = saved;
  } catch (_) {}
  applyTheme(initialTheme, false);

  if (btnThemeToggle) {
    btnThemeToggle.addEventListener('click', () => {
      const next = rootEl.classList.contains('light-theme') ? 'dark' : 'light';
      applyTheme(next, true);
      showToast(`Switched to ${next === 'dark' ? 'dark' : 'light'} theme`);
    });
  }

  // --------------------------------------------------------------------------
  // 4. Dynamic PCB Trace & Signal-Pulse Background Canvas
  // --------------------------------------------------------------------------
  function initPcbCanvas() {
    const canvas = document.getElementById('pcbBgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let traces = [];
    let rafId = null;

    function buildTraces() {
      traces = [];
      const count = Math.max(10, Math.min(22, Math.floor(width / 80)));
      const grid = 48;
      for (let i = 0; i < count; i++) {
        const startX = Math.round((Math.random() * width) / grid) * grid;
        const startY = Math.round((Math.random() * height) / grid) * grid;
        const pts = [{ x: startX, y: startY }];
        let cx = startX;
        let cy = startY;
        const segments = 3 + Math.floor(Math.random() * 3);
        for (let s = 0; s < segments; s++) {
          const step = (2 + Math.floor(Math.random() * 4)) * grid;
          const dir = Math.random();
          if (dir < 0.4) cx += (Math.random() > 0.5 ? 1 : -1) * step;
          else if (dir < 0.75) cy += (Math.random() > 0.5 ? 1 : -1) * step;
          else {
            // 45-degree PCB chamfer segment
            const d = (Math.random() > 0.5 ? 1 : -1) * grid * 2;
            cx += d;
            cy += (Math.random() > 0.5 ? 1 : -1) * Math.abs(d);
          }
          pts.push({ x: cx, y: cy });
        }
        // Precompute segment lengths
        let totalLen = 0;
        const segLens = [];
        for (let k = 0; k < pts.length - 1; k++) {
          const len = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
          segLens.push(len);
          totalLen += len;
        }
        if (totalLen > 40) {
          traces.push({
            pts,
            segLens,
            totalLen,
            progress: Math.random(),
            speed: 0.0012 + Math.random() * 0.0018,
            accent: i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'blue' : 'violet'
          });
        }
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTraces();
      if (prefersReducedMotion) drawFrame(false);
    }

    function pointOnTrace(trace, t) {
      let target = t * trace.totalLen;
      for (let i = 0; i < trace.segLens.length; i++) {
        const len = trace.segLens[i];
        if (target <= len || i === trace.segLens.length - 1) {
          const ratio = len > 0 ? target / len : 0;
          const a = trace.pts[i];
          const b = trace.pts[i + 1];
          return {
            x: a.x + (b.x - a.x) * ratio,
            y: a.y + (b.y - a.y) * ratio
          };
        }
        target -= len;
      }
      return trace.pts[0];
    }

    function drawFrame(animate = true) {
      const isLight = rootEl.classList.contains('light-theme');
      ctx.clearRect(0, 0, width, height);

      const traceStroke = isLight ? 'rgba(37, 99, 235, 0.09)' : 'rgba(59, 130, 246, 0.11)';
      const viaFill = isLight ? 'rgba(37, 99, 235, 0.18)' : 'rgba(59, 130, 246, 0.24)';

      for (const tr of traces) {
        // Draw copper trace path
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let i = 1; i < tr.pts.length; i++) {
          ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
        }
        ctx.strokeStyle = traceStroke;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Draw start & end via pads
        const endPt = tr.pts[tr.pts.length - 1];
        [tr.pts[0], endPt].forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = viaFill;
          ctx.fill();
        });

        if (animate) {
          tr.progress = (tr.progress + tr.speed) % 1;
          const pos = pointOnTrace(tr, tr.progress);
          const color =
            tr.accent === 'cyan'
              ? isLight ? 'rgba(8, 145, 178, 0.7)' : 'rgba(6, 182, 212, 0.85)'
              : tr.accent === 'violet'
              ? isLight ? 'rgba(124, 58, 237, 0.65)' : 'rgba(139, 92, 246, 0.85)'
              : isLight ? 'rgba(37, 99, 235, 0.75)' : 'rgba(59, 130, 246, 0.9)';

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.shadowColor = color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      if (animate && !document.hidden) {
        rafId = requestAnimationFrame(() => drawFrame(true));
      }
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      if (!prefersReducedMotion) {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(() => drawFrame(true));
        }
      }
    });

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(() => drawFrame(true));
    }
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Progress, Active Nav & Reveal + Count-Up Animations
  // --------------------------------------------------------------------------
  function initScrollAndReveals() {
    const progressBar = document.getElementById('scrollProgressBar');
    const navLinks = Array.from(document.querySelectorAll('.header-nav .nav-link'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;

      // Active nav link
      const scrollMid = window.scrollY + 140;
      let currentId = sections[0]?.id;
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMid) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // IntersectionObserver for smooth reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Animated KPI Counters
    const counters = document.querySelectorAll('.kpi-val[data-count]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const cObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            cObs.unobserve(el);
            const target = Number(el.dataset.count || 0);
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            const duration = 900;
            const start = performance.now();

            function tick(now) {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              const val = Math.round(target * eased);
              el.textContent = `${prefix}${val.toLocaleString()}${suffix}`;
              if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => cObs.observe(el));
    }
  }

  // --------------------------------------------------------------------------
  // 6. Portfolio Grid, Filtering & Specs Matrix Table
  // --------------------------------------------------------------------------
  let activeDomain = 'all';
  let activeTool = 'all';

  function renderPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    const tbody = document.getElementById('specsMatrixBody');
    if (!grid || !tbody) return;

    grid.innerHTML = '';
    tbody.innerHTML = '';

    DESIGNS.forEach((d, idx) => {
      const matchesDomain = DOMAIN_MATCH[activeDomain] ? DOMAIN_MATCH[activeDomain](d) : true;
      const matchesTool = activeTool === 'all' || d.toolKey === activeTool;
      const visible = matchesDomain && matchesTool;

      // Card
      const card = document.createElement('article');
      card.className = `portfolio-card${d.featured && activeDomain === 'all' && activeTool === 'all' ? ' featured-wide' : ''}${visible ? '' : ' hidden-card'}`;
      card.tabIndex = 0;
      card.setAttribute('aria-label', `${d.title} — click to inspect`);

      const highlightsHtml = d.highlights
        .slice(0, d.featured ? 5 : 3)
        .map(
          (h) =>
            `<li><span class="material-symbols-outlined">check_circle</span><span>${escapeHtml(h)}</span></li>`
        )
        .join('');

      card.innerHTML = `
        <div class="portfolio-media">
          <img src="${d.views[0].img}" alt="${escapeHtml(d.title)} 3D PCB Render" loading="lazy">
          <div class="media-badges-top">
            <span class="design-id-pill">${d.code}</span>
            <span class="view-count-pill">
              <span class="material-symbols-outlined" style="font-size:14px;">photo_library</span>
              <span>${d.views.length} View${d.views.length > 1 ? 's' : ''} &amp; Pins</span>
            </span>
          </div>
        </div>
        <div class="portfolio-body">
          <div class="portfolio-meta-row">
            <span class="type-badge">${escapeHtml(d.domainLabel)}</span>
            <span class="cad-badge">${escapeHtml(d.tool)}</span>
            <span class="status-pill">Production Verified</span>
          </div>
          <h3 class="portfolio-title">${escapeHtml(d.title)}</h3>
          <p class="portfolio-summary">${escapeHtml(d.summary)}</p>
          <div class="spec-mini-grid">
            <div class="spec-mini-box">
              <div class="spec-mini-val">${escapeHtml(d.layers)}</div>
              <div class="spec-mini-lbl">Stackup</div>
            </div>
            <div class="spec-mini-box">
              <div class="spec-mini-val">${escapeHtml(d.components)}</div>
              <div class="spec-mini-lbl">Components</div>
            </div>
            <div class="spec-mini-box">
              <div class="spec-mini-val">${escapeHtml(d.connections)}</div>
              <div class="spec-mini-lbl">Connections</div>
            </div>
          </div>
          <ul class="portfolio-highlights">${highlightsHtml}</ul>
          <div class="portfolio-footer">
            <span style="font-size:12px; color:var(--text-secondary);">
              <strong style="color:var(--text-primary);">${d.hotspots.length}</strong> interactive callouts
            </span>
            <button type="button" class="btn btn-primary" data-inspect-idx="${idx}">
              <span class="material-symbols-outlined" style="font-size:17px;">visibility</span>
              <span>View Design</span>
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openInspector(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInspector(idx);
        }
      });

      grid.appendChild(card);

      // Matrix Row
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="font-weight:700; color:var(--text-primary);">${escapeHtml(d.title)}</div>
          <div class="mono" style="font-size:11px; color:var(--text-secondary);">${d.code}</div>
        </td>
        <td><span class="type-badge">${escapeHtml(d.domainLabel)}</span></td>
        <td><span class="hours-badge">${escapeHtml(d.layers)}</span></td>
        <td class="tabular-nums" style="font-weight:600;">${escapeHtml(d.components)}</td>
        <td class="tabular-nums" style="font-weight:600;">${escapeHtml(d.connections)}</td>
        <td style="color:var(--text-secondary); max-width:260px;">${escapeHtml(d.heroSilicon)}</td>
        <td><span class="cad-badge">${escapeHtml(d.tool)}</span></td>
        <td style="text-align:right;">
          <button type="button" class="btn btn-primary" style="height:30px; padding:0 11px; font-size:11.5px;">
            View
          </button>
        </td>
      `;
      tr.addEventListener('click', () => openInspector(idx));
      tbody.appendChild(tr);
    });
  }

  function initFilters() {
    const domainWrap = document.getElementById('domainFilters');
    const cadSelect = document.getElementById('cadToolFilter');

    if (domainWrap) {
      domainWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-domain]');
        if (!btn) return;
        activeDomain = btn.dataset.domain;
        domainWrap.querySelectorAll('.filter-pill-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderPortfolio();
      });
    }

    if (cadSelect) {
      cadSelect.addEventListener('change', (e) => {
        activeTool = e.target.value;
        renderPortfolio();
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Interactive Design Inspector Modal (Views, Hotspots, Zoom & Pan)
  // --------------------------------------------------------------------------
  const modalInspector = document.getElementById('modalInspector');
  let inspDesignIdx = 0;
  let inspViewIdx = 0;
  let showPins = true;
  let isZoomed = false;

  function renderInspector() {
    const d = DESIGNS[inspDesignIdx];
    const view = d.views[inspViewIdx] || d.views[0];

    document.getElementById('inspCode').textContent = d.code;
    document.getElementById('inspTitle').textContent = d.title;
    document.getElementById('inspCadBadge').textContent = d.tool;
    document.getElementById('inspOverviewText').textContent = d.architecture;

    // Stats Row
    document.getElementById('inspStatsRow').innerHTML = `
      <div class="spec-mini-box">
        <div class="spec-mini-val">${escapeHtml(d.layers)}</div>
        <div class="spec-mini-lbl">Layers</div>
      </div>
      <div class="spec-mini-box">
        <div class="spec-mini-val">${escapeHtml(d.components)}</div>
        <div class="spec-mini-lbl">Parts</div>
      </div>
      <div class="spec-mini-box">
        <div class="spec-mini-val">${escapeHtml(d.connections)}</div>
        <div class="spec-mini-lbl">Nets</div>
      </div>
    `;

    // Highlights
    document.getElementById('inspSpecsList').innerHTML = d.highlights
      .map(
        (h) =>
          `<li><span class="material-symbols-outlined">check_circle</span><span>${escapeHtml(h)}</span></li>`
      )
      .join('');

    // Subsystems
    document.getElementById('inspSubsystemChips').innerHTML = d.subsystems
      .map((s) => `<span class="tech-tag">${escapeHtml(s)}</span>`)
      .join('');

    // View Tabs
    const tabsContainer = document.getElementById('inspViewTabs');
    tabsContainer.innerHTML = '';
    d.views.forEach((v, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `viewer-tab-btn${i === inspViewIdx ? ' active' : ''}`;
      btn.textContent = v.label;
      btn.addEventListener('click', () => {
        inspViewIdx = i;
        isZoomed = false;
        renderInspectorView();
      });
      tabsContainer.appendChild(btn);
    });

    renderInspectorView();
  }

  function renderInspectorView() {
    const d = DESIGNS[inspDesignIdx];
    const view = d.views[inspViewIdx] || d.views[0];
    const imgEl = document.getElementById('inspMainImg');
    const canvasWrap = document.getElementById('inspCanvasWrap');
    const hotspotsLayer = document.getElementById('inspHotspotsLayer');
    const tooltipBar = document.getElementById('inspTooltipBar');
    const btnTogglePins = document.getElementById('btnTogglePins');
    const btnToggleZoom = document.getElementById('btnToggleZoom');

    imgEl.src = view.img;
    imgEl.alt = `${d.title} — ${view.label}`;
    imgEl.style.transformOrigin = 'center center';
    canvasWrap.classList.toggle('zoomed', isZoomed);

    btnToggleZoom.classList.toggle('active', isZoomed);
    btnTogglePins.style.display = view.hasHotspots ? 'inline-flex' : 'none';
    btnTogglePins.classList.toggle('active', showPins);

    // Update active tab highlight
    Array.from(document.getElementById('inspViewTabs').children).forEach((btn, i) => {
      btn.classList.toggle('active', i === inspViewIdx);
    });

    // Hotspots
    hotspotsLayer.innerHTML = '';
    if (view.hasHotspots && showPins && !isZoomed) {
      d.hotspots.forEach((hp, i) => {
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'hotspot-pin';
        pin.style.left = `${hp.x}%`;
        pin.style.top = `${hp.y}%`;
        pin.textContent = String(i + 1);
        pin.title = hp.label;
        pin.addEventListener('click', (e) => {
          e.stopPropagation();
          hotspotsLayer.querySelectorAll('.hotspot-pin').forEach((p) => p.classList.remove('active'));
          pin.classList.add('active');
          tooltipBar.innerHTML = `
            <span><strong>${i + 1}. ${escapeHtml(hp.label)}:</strong> ${escapeHtml(hp.detail)}</span>
            <span class="mono" style="font-size:11px; color:var(--accent-cyan);">${escapeHtml(view.badge)}</span>
          `;
        });
        hotspotsLayer.appendChild(pin);
      });
      tooltipBar.innerHTML = `
        <span>Click any numbered pin (1–${d.hotspots.length}) to inspect PCB subsystems, or use Zoom.</span>
        <span class="mono" style="font-size:11px; color:var(--accent-cyan);">${escapeHtml(view.badge)}</span>
      `;
    } else {
      tooltipBar.innerHTML = `
        <span>${isZoomed ? 'Move cursor across the image to pan zoomed routing details.' : 'High-resolution CAD layout & routing view.'}</span>
        <span class="mono" style="font-size:11px; color:var(--accent-cyan);">${escapeHtml(view.badge)}</span>
      `;
    }
  }

  function openInspector(idx) {
    inspDesignIdx = idx;
    inspViewIdx = 0;
    isZoomed = false;
    renderInspector();
    modalInspector.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeInspector() {
    modalInspector.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initInspectorControls() {
    document.getElementById('btnCloseInspector').addEventListener('click', closeInspector);
    modalInspector.addEventListener('click', (e) => {
      if (e.target === modalInspector) closeInspector();
    });

    document.getElementById('btnInspPrev').addEventListener('click', () => {
      inspDesignIdx = (inspDesignIdx - 1 + DESIGNS.length) % DESIGNS.length;
      inspViewIdx = 0;
      isZoomed = false;
      renderInspector();
    });

    document.getElementById('btnInspNext').addEventListener('click', () => {
      inspDesignIdx = (inspDesignIdx + 1) % DESIGNS.length;
      inspViewIdx = 0;
      isZoomed = false;
      renderInspector();
    });

    document.getElementById('btnTogglePins').addEventListener('click', () => {
      showPins = !showPins;
      renderInspectorView();
    });

    document.getElementById('btnToggleZoom').addEventListener('click', () => {
      isZoomed = !isZoomed;
      renderInspectorView();
    });

    const canvasWrap = document.getElementById('inspCanvasWrap');
    const imgEl = document.getElementById('inspMainImg');
    canvasWrap.addEventListener('mousemove', (e) => {
      if (!isZoomed) return;
      const rect = canvasWrap.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      imgEl.style.transformOrigin = `${x}% ${y}%`;
    });

    canvasWrap.addEventListener('click', (e) => {
      if (e.target.closest('.hotspot-pin')) return;
      isZoomed = !isZoomed;
      renderInspectorView();
    });
  }

  // --------------------------------------------------------------------------
  // 9. Interactive Workflow Pipeline
  // --------------------------------------------------------------------------
  function initWorkflow() {
    const navEl = document.getElementById('workflowStepsNav');
    const titleEl = document.getElementById('wfDetailTitle');
    const descEl = document.getElementById('wfDetailDesc');
    const delivEl = document.getElementById('wfDeliverablesList');
    if (!navEl) return;

    function selectStage(idx) {
      const s = WORKFLOW_STAGES[idx];
      Array.from(navEl.children).forEach((b, i) => b.classList.toggle('active', i === idx));
      titleEl.innerHTML = `<span class="showcase-design-code">${s.num}</span><span>${escapeHtml(s.title)}</span>`;
      descEl.textContent = s.desc;
      delivEl.innerHTML = s.deliverables
        .map((d) => `<span class="tech-tag">${escapeHtml(d)}</span>`)
        .join('');
    }

    navEl.innerHTML = '';
    WORKFLOW_STAGES.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `workflow-step-btn${idx === 0 ? ' active' : ''}`;
      btn.innerHTML = `<span class="wf-step-num">${s.num}</span><span class="wf-step-name">${escapeHtml(s.name)}</span>`;
      btn.addEventListener('click', () => selectStage(idx));
      navEl.appendChild(btn);
    });

    selectStage(0);
  }

  // --------------------------------------------------------------------------
  // 10. Project Inquiry Modal (Mailto Launcher) & Contact Actions
  // --------------------------------------------------------------------------
  const CONTACT_EMAIL = 'vjydesigns@gmail.com';
  const modalInquiry = document.getElementById('modalInquiry');

  function openInquiryModal() {
    modalInquiry.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeInquiryModal() {
    modalInquiry.classList.remove('open');
    document.body.style.overflow = '';
  }

  function buildInquiryPayload() {
    const name = document.getElementById('inquiryProjectName').value.trim() || 'Untitled Hardware Project';
    const cad = document.getElementById('inquiryCadTool').value;
    const layers = document.getElementById('inquiryLayers').value;
    const ipc = document.getElementById('inquiryIpcClass').value;
    const interfaces = document.getElementById('inquiryInterfaces').value.trim() || 'TBD';
    const notes =
      document.getElementById('inquiryNotes').value.trim() ||
      'End-to-end schematic, layout & Gerber/ODB++ package';

    const subject = `PCB Project Inquiry: ${name}`;
    const body = [
      `Hello VJY Designs Team,`,
      ``,
      `I would like to discuss a PCB design project with the following specifications:`,
      ``,
      `Project / Board : ${name}`,
      `EDA Platform    : ${cad}`,
      `Target Stackup  : ${layers}`,
      `IPC Compliance  : ${ipc}`,
      `Key Interfaces  : ${interfaces}`,
      `Scope & Notes   : ${notes}`,
      ``,
      `Best regards,`
    ].join('\n');

    return { subject, body };
  }

  function initInquiryAndContact() {
    document.getElementById('btnHeaderInquiry')?.addEventListener('click', openInquiryModal);
    document.getElementById('btnOpenInquiryFromCta')?.addEventListener('click', openInquiryModal);
    document.getElementById('btnOpenInquiryFromContact')?.addEventListener('click', openInquiryModal);
    document.getElementById('btnCloseInquiry')?.addEventListener('click', closeInquiryModal);
    document.getElementById('btnCancelInquiry')?.addEventListener('click', closeInquiryModal);

    modalInquiry?.addEventListener('click', (e) => {
      if (e.target === modalInquiry) closeInquiryModal();
    });

    document.getElementById('btnCopyInquiryDetails')?.addEventListener('click', async () => {
      const { subject, body } = buildInquiryPayload();
      try {
        await navigator.clipboard.writeText(`${subject}\n\n${body}`);
        showToast('Project inquiry details copied to clipboard');
      } catch (_) {
        showToast('Unable to copy automatically — please use Open Mail App');
      }
    });

    document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildInquiryPayload();
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast(`Opening mail app for ${CONTACT_EMAIL}`);
      closeInquiryModal();
    });

    document.getElementById('btnCopyEmail')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        showToast(`Copied ${CONTACT_EMAIL} to clipboard`);
      } catch (_) {
        showToast(`Email: ${CONTACT_EMAIL}`);
      }
    });
  }

  function initMobileMenuAndKeyboard() {
    const btnMenu = document.getElementById('btnMobileMenu');
    const nav = document.getElementById('headerNav');
    const icon = document.getElementById('mobileMenuIcon');

    if (btnMenu && nav) {
      btnMenu.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        btnMenu.setAttribute('aria-expanded', String(open));
        icon.textContent = open ? 'close' : 'menu';
      });

      nav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('open');
          btnMenu.setAttribute('aria-expanded', 'false');
          icon.textContent = 'menu';
        });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modalInspector.classList.contains('open')) closeInspector();
        if (modalInquiry.classList.contains('open')) closeInquiryModal();
      } else if (modalInspector.classList.contains('open')) {
        if (e.key === 'ArrowLeft') document.getElementById('btnInspPrev').click();
        if (e.key === 'ArrowRight') document.getElementById('btnInspNext').click();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 11. Helpers: Toast & Escaping
  // --------------------------------------------------------------------------
  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="material-symbols-outlined" style="color:var(--accent-green); font-size:19px;">check_circle</span>
      <span>${escapeHtml(msg)}</span>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // Preloader: Wait for all icon & UI fonts + page load before revealing page
  // --------------------------------------------------------------------------
  function waitForIconsAndReveal() {
    const loader = document.getElementById('pageLoader');
    let revealed = false;

    function finishLoading() {
      if (revealed) return;
      revealed = true;
      rootEl.classList.remove('is-loading');
      initScrollAndReveals();
      if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 380);
      }
    }

    const windowLoadPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    const fontsPromise =
      document.fonts && typeof document.fonts.load === 'function'
        ? Promise.allSettled([
            document.fonts.load('24px "Material Symbols Outlined"'),
            document.fonts.load('600 16px "Outfit"'),
            document.fonts.ready
          ])
        : Promise.resolve();

    // Safety fallback timeout (5s) so offline/blocked CDNs never trap the loader
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 5000));

    Promise.race([Promise.all([windowLoadPromise, fontsPromise]), timeoutPromise]).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(finishLoading));
    });
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  initPcbCanvas();
  renderPortfolio();
  initFilters();
  initInspectorControls();
  initWorkflow();
  initInquiryAndContact();
  initMobileMenuAndKeyboard();
  waitForIconsAndReveal();
})();

