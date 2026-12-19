/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT EVERYTHING FROM THIS SINGLE FILE
 * ============================================================================
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Drop your project photos into `assets/projects/` (JPG, PNG, WebP, or SVG).
 * 2. Copy the template below and paste it into the `projects` array.
 * 3. Save & refresh the page (or push to GitHub Pages).
 *
 * COPY-PASTE PROJECT TEMPLATE:
 * {
 *   id: "unique-project-slug",          // Used in URL: #project/unique-project-slug
 *   featured: false,                    // true = top 3-column showcase row; false = 4-column grid
 *   domain: "Embedded Systems",         // Used for the EE domain filter bar
 *   title: "Project Title",
 *   tagline: "One-sentence summary of what you built and why it matters",
 *   thumbnail: "assets/projects/my-photo.jpg",
 *   specs: [                            // Appears at the bottom of the card AND inside the modal
 *     { label: "Domain", value: "Embedded Systems" },
 *     { label: "Hardware", value: "STM32F405 · 4-Layer PCB" },
 *     { label: "Tools", value: "KiCad 8 · C/C++ · Oscilloscope" }
 *   ],
 *   overview: [
 *     "First paragraph describing the architecture, circuit design, or firmware...",
 *     "Second paragraph describing bring-up, testing, and results..."
 *   ],
 *   highlights: [                       // Optional bullet list in modal (omit or leave [] to hide)
 *     "4-layer impedance-controlled PCB (90Ω USB, 50Ω RF)",
 *     "Measured < 12 mV peak-to-peak rail ripple under 3A load"
 *   ],
 *   gallery: [                          // Images shown in the modal viewer + thumbnail strip
 *     { src: "assets/projects/my-photo.jpg", caption: "Rev 2 assembled board" },
 *     { src: "assets/projects/my-scope.jpg", caption: "Oscilloscope capture" }
 *   ],
 *   links: [
 *     { label: "GitHub Repository", url: "https://github.com/yourusername/repo" },
 *     { label: "Schematic (PDF)", url: "assets/docs/schematic.pdf" }
 *   ]
 * },
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PROFILE & NAVIGATION
  // --------------------------------------------------------------------------
  profile: {
    name: "Andrew Qu",
    pageTitle: "Andrew Qu —  Engineering Portfolio",
    subtitle: "Electrical & Computer Engineering Portfolio",
    resumeUrl: "#contact", // Replace with "assets/resume.pdf" once you add your resume PDF
    showDomainFilters: true, // Set to false if you want no filter pills above Projects
  },

  // --------------------------------------------------------------------------
  // 2. HERO (ENGINEERING DRAWING SHEET)
  // --------------------------------------------------------------------------
  hero: {    bio: "Hi! I'm Andrew, a current High School student passionate about Embedded Systems, Mixed-Signal PCB Design, ASIC, FPGA, Semiconductors, and Power Electronics. This portfolio aims to show off projects I've made over the years.",

    nowBuilding: {
      label: "Now building a custom STM32 flight controller",
      footnoteNumber: "1",
      footnoteText: "Follow the flight controller build log on GitHub",
      footnoteUrl: "https://github.com/yourusername",
    },
    showcase: {
      image: "assets/hero-pcb.svg", // Replace with any transparent PNG/photo of your flagship hardware
      alt: "Custom 4-layer STM32 flight controller PCB render",
      caption: "STM32F405 Mixed-Signal Flight Controller (Rev 2)",
      replayLabel: "Route it again",
    },
  },

  // --------------------------------------------------------------------------
  // 3. PROJECTS (featured: true => top 3-column row; false => 4-column grid)
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "stm32-flight-controller",
      featured: true,
      domain: "Embedded",
      title: "STM32F405 Flight Controller",
      tagline: "Custom 4-layer avionics & sensor-fusion board with dual IMUs, barometer, and blackbox logging",
      thumbnail: "assets/projects/flight-controller-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Embedded & PCB Design" },
        { label: "MCU / Bus", value: "STM32F405 · SPI / CAN-FD" },
      ],
      overview: [
        "Designed a compact 4-layer flight controller from schematic capture through board bring-up to replace off-the-shelf flight stacks with fully inspectable hardware and bare-metal C firmware.",
        "The stackup separates sensitive analog/IMU rails from switching buck converters using dedicated ground return paths and LDO post-regulation. Firmware runs a 4 kHz PID attitude loop using DMA-driven SPI transfers and an Extended Kalman Filter for state estimation.",
      ],
      highlights: [
        "4-layer FR-4 stackup (Signal / GND / Power / Signal) with 90Ω differential USB routing",
        "Dual ICM-42688-P IMUs, BMP390 barometer, 128 Mbit QSPI flash blackbox",
        "TPS54331 5V/3A synchronous buck + ultra-low-noise LP5907 3.3V sensor LDO",
      ],
      gallery: [
        { src: "assets/projects/flight-controller-thumb.svg", caption: "Rev 2 4-layer PCB top copper & silkscreen layout" },
        { src: "assets/projects/flight-controller-scope.svg", caption: "4 kHz SPI DMA timing & 3.3V LDO rail noise measurement" },
        { src: "assets/projects/flight-controller-sch.svg", caption: "Power tree & mixed-signal isolation block diagram" },
      ],
      links: [
        { label: "GitHub Repository (Hardware + Firmware)", url: "https://github.com/yourusername/flight-controller" },
        { label: "Schematic & Stackup PDF", url: "#" },
        { label: "Bring-up Test Report", url: "#" },
      ],
    },
    {
      id: "foc-motor-controller",
      featured: true,
      domain: "Power Electronics",
      title: "48V Brushless FOC Inverter",
      tagline: "High-efficiency 3-phase field-oriented motor controller with inline phase-current sensing",
      thumbnail: "assets/projects/foc-inverter-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Power Electronics & Controls" },
        { label: "Hardware", value: "STM32G474 · DRV8353 · 2 oz Cu" },
      ],
      overview: [
        "Built a 48V / 40A continuous brushless DC inverter implementing sensorless and encoder-based Field-Oriented Control (FOC) for robotics actuators.",
        "Used low-inductance Kelvin-connected shunt resistors with bidirectional current-sense amplifiers sampled synchronously at the PWM center point to minimize switching noise during ADC conversion.",
      ],
      highlights: [
        "2 oz copper power planes with thermal via stitching under 60V MOSFET half-bridges",
        "Hardware cycle-by-cycle overcurrent fault latch (< 1.5 µs shutdown)",
        "25 kHz space-vector PWM loop with Clarke/Park transforms in fixed-point math",
      ],
      gallery: [
        { src: "assets/projects/foc-inverter-thumb.svg", caption: "3-phase power stage and gate-drive PCB layout" },
        { src: "assets/projects/foc-inverter-wave.svg", caption: "Sinusoidal 3-phase current waveforms under 18A dynamic load" },
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/yourusername/foc-inverter" },
        { label: "LTspice Gate-Drive Simulation", url: "#" },
      ],
    },
    {
      id: "lora-telemetry-node",
      featured: true,
      domain: "RF & Wireless",
      title: "915 MHz LoRa Telemetry Node",
      tagline: "Ultra-low-power ESP32-S3 + SX1262 RF transceiver with VNA-tuned pi-matching network",
      thumbnail: "assets/projects/lora-rf-thumb.svg",
      specs: [
        { label: "EE Focus", value: "RF / Wireless & Embedded" },
        { label: "Tools", value: "KiCad 8 · NanoVNA · ESP-IDF" },
      ],
      overview: [
        "Engineered a long-range sub-GHz telemetry node for remote environmental and rocket recovery tracking, achieving 12 µA deep-sleep current and +22 dBm TX output.",
        "Designed a grounded coplanar waveguide (GCPW) 50Ω RF feedline with via fencing and tuned the harmonic filter + pi-matching network on a NanoVNA to better than -18 dB return loss at 915 MHz.",
      ],
      highlights: [
        "50Ω grounded coplanar waveguide feedline with measured S11 = -19.4 dB @ 915 MHz",
        "12 µA sleep draw with solar MPPT LiFePO4 charging circuit",
        "Field-tested 8.4 km line-of-sight packet link at SF10",
      ],
      gallery: [
        { src: "assets/projects/lora-rf-thumb.svg", caption: "RF front-end PCB with shielded transceiver & SMA feed" },
        { src: "assets/projects/lora-rf-vna.svg", caption: "NanoVNA S11 return-loss sweep across 880–950 MHz" },
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/yourusername/lora-node" },
        { label: "RF Layout & VNA Tuning Notes", url: "#" },
      ],
    },
    {
      id: "fpga-audio-dsp",
      featured: false,
      domain: "FPGA / Digital",
      title: "FPGA Real-Time Audio DSP",
      tagline: "Pipelined Verilog FIR equalizer & FFT spectrum engine on Xilinx Artix-7",
      thumbnail: "assets/projects/fpga-dsp-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Digital Design / FPGA" },
        { label: "HDL", value: "SystemVerilog · Artix-7" },
      ],
      overview: [
        "Implemented a 48 kHz 24-bit stereo audio processing pipeline in SystemVerilog on an Artix-7 FPGA, featuring a 64-tap symmetric FIR filter bank and a radix-2 streaming FFT visualizer.",
        "Verified timing closure at 100 MHz with full cocotb testbenches comparing fixed-point RTL outputs against NumPy reference models.",
      ],
      highlights: [
        "Custom I2S master/slave transceiver with zero-jitter PLL clock synthesis",
        "Sub-millisecond end-to-end audio latency with 18-bit fixed-point MAC units",
      ],
      gallery: [
        { src: "assets/projects/fpga-dsp-thumb.svg", caption: "RTL datapath architecture & real-time FFT spectrum output" },
      ],
      links: [
        { label: "GitHub Repository (SystemVerilog)", url: "https://github.com/yourusername/fpga-audio-dsp" },
      ],
    },
    {
      id: "usbc-pd-bench-supply",
      featured: false,
      domain: "Power Electronics",
      title: "USB-C PD Programmable Supply",
      tagline: "100W buck-boost bench supply (1–24V, 0–5A) with OLED telemetry and current limiting",
      thumbnail: "assets/projects/pd-supply-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Power & Analog" },
        { label: "ICs", value: "TPS55288 · INA226 · USB-PD" },
      ],
      overview: [
        "Built a pocket-sized programmable lab power supply powered by any 100W USB-C PD charger, supporting constant-voltage (CV) and constant-current (CC) regulation over I2C.",
        "Bench-characterized load transient recovery and thermal rise at 5A continuous output using an electronic load and thermal camera.",
      ],
      highlights: [
        "94.2% peak conversion efficiency at 12V / 3A output",
        "10 mV voltage resolution and 5 mA programmable current limit",
      ],
      gallery: [
        { src: "assets/projects/pd-supply-thumb.svg", caption: "Compact buck-boost converter board & OLED UI" },
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/yourusername/usbc-pd-supply" },
      ],
    },
    {
      id: "emg-analog-frontend",
      featured: false,
      domain: "Analog & Mixed-Signal",
      title: "Low-Noise EMG Biosensor AFE",
      tagline: "Precision analog front-end for surface muscle biopotentials with driven-right-leg & 60 Hz notch",
      thumbnail: "assets/projects/emg-afe-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Analog / Mixed-Signal" },
        { label: "Tools", value: "LTspice · AD8221 · KiCad" },
      ],
      overview: [
        "Designed a 3-stage analog signal conditioning chain for microvolt-level electromyography (EMG) signals: an AD8221 instrumentation amplifier (110 dB CMRR), a 20–450 Hz 4th-order Butterworth bandpass filter, and an active twin-T 60 Hz mains notch filter.",
        "Validated frequency response on a Bode plot analyzer and streamed digitized muscle envelope signals over isolated USB.",
      ],
      highlights: [
        "Measured 104 dB common-mode rejection at 60 Hz with driven-right-leg feedback",
        "Input-referred noise < 2.1 µVrms across the 20–450 Hz passband",
      ],
      gallery: [
        { src: "assets/projects/emg-afe-thumb.svg", caption: "Analog filter chain Bode plot & clean EMG burst capture" },
      ],
      links: [
        { label: "GitHub Repository & LTspice Files", url: "https://github.com/yourusername/emg-afe" },
      ],
    },
    {
      id: "can-bms-6s",
      featured: false,
      domain: "Embedded",
      title: "6S Smart BMS with Isolated CAN",
      tagline: "Cell balancing, Coulomb counting, and high-side FET protection for 6S Li-ion packs",
      thumbnail: "assets/projects/bms-can-thumb.svg",
      specs: [
        { label: "EE Focus", value: "Embedded & Power" },
        { label: "Hardware", value: "BQ76952 · ISO1042 CAN" },
      ],
      overview: [
        "Created a 6-series Li-ion Battery Management System monitoring individual cell voltages (±2 mV accuracy), pack current, and four NTC thermistors while broadcasting pack health over galvanically isolated CAN 2.0B.",
        "Includes hardware short-circuit discharge protection, passive resistive balancing, and pre-charge sequencing for capacitive motor-controller loads.",
      ],
      highlights: [
        "Galvanically isolated CAN transceiver (ISO1042) with TVS ESD protection",
        "Automated state-of-charge estimation and fault logging over UART/CAN",
      ],
      gallery: [
        { src: "assets/projects/bms-can-thumb.svg", caption: "6S cell-monitoring topology and protection FET stage" },
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/yourusername/can-bms-6s" },
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 4. AWARDS, CERTIFICATES & OPTIONAL SPONSORS
  // --------------------------------------------------------------------------
  awards: [
    {
      year: "2026",
      title: "IEEE Hardware Design Competition",
      organization: "Regional Student Branch",
      recognition: [
        "1st Place — Embedded & Power Systems Track",
        "Best Custom PCB Architecture",
      ],
      links: [
        { label: "Design Paper", url: "#" },
      ],
    },
    {
      year: "2026",
      title: "University Robotics / Avionics Team",
      organization: "Electrical Subteam Lead",
      recognition: [
        "Led 6-student PCB & firmware integration for competition vehicle",
        "Zero electrical faults across 14 flight tests",
      ],
      links: [],
    },
    {
      year: "2025",
      title: "National Science & Engineering Fair",
      organization: "Electrical & Mechanical Engineering Division",
      recognition: [
        "2nd Place — Autonomous Sensor Systems",
        "Special Award for Instrumentation Design",
      ],
      links: [
        { label: "Certificate", url: "#" },
      ],
    },
  ],

  certificates: [
    {
      title: "IPC-A-610 / PCB Design Fundamentals",
      year: "2026",
      subtitle: "4-Layer Mixed-Signal Layout, DFM & Signal Integrity",
      url: "",
    },
    {
      title: "ARM Cortex-M Embedded Systems",
      year: "2025",
      subtitle: "Bare-Metal STM32, RTOS, DMA & Peripheral Drivers",
      url: "",
    },
  ],

  // Leave empty [] to keep this subsection hidden until you want it
  sponsors: [],

  // --------------------------------------------------------------------------
  // 5. ABOUT SECTION
  // --------------------------------------------------------------------------
  about: {
    paragraphs: [
      "Taking a circuit from a blank schematic to a working board on the oscilloscope bench is what got me hooked on electrical engineering. I love building reliable hardware where analog design, clean PCB layout, and real-time firmware have to work together seamlessly.",
      "Outside the electronics lab, I enjoy soldering prototypes, debugging stubborn SPI buses with a logic analyzer, and sharing open-source schematics and build notes.",
    ],
    facts: [
      { label: "Focus", value: "Electrical Engineering" },
      { label: "Specialties", value: "Embedded Systems, PCB Design, Power Electronics" },
      { label: "EDA & Tools", value: "KiCad, Altium Designer, LTspice, STM32Cube, Verilog" },
      { label: "Lab Gear", value: "Oscilloscope, Logic Analyzer, NanoVNA, Hot-Air Rework" },
      {
        label: "GitHub",
        value: "@yourusername",
        url: "https://github.com/yourusername",
      },
    ],
    photo: "assets/about-bench.svg", // Replace with a photo of you or your lab bench (e.g. "assets/me.jpg")
    photoAlt: "Electrical engineering workbench with oscilloscope and custom PCB",
    photoCaption: "Bringing up a Rev 2 power & sensor board on the bench",
  },

  // --------------------------------------------------------------------------
  // 6. CONTACT & FOOTER
  // --------------------------------------------------------------------------
  contact: {
    email: "yourname@example.com",
    links: [
      { label: "GitHub", url: "https://github.com/yourusername" },
      { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
      { label: "Resume", url: "#contact" },
      { label: "Hackaday", url: "https://hackaday.io" },
    ],
  },

  footer: {
    copyright: "© 2026 Andrew Qu",
    rightNote: "Built for GitHub Pages · Open-source hardware & firmware.",
  },
};
