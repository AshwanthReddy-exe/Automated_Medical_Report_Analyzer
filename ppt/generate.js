const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

// Icon imports
const { FaUpload, FaSearch, FaBrain, FaShieldAlt, FaCheckCircle, FaExclamationTriangle,
        FaCode, FaServer, FaDatabase, FaRobot, FaMicroscope, FaHospital,
        FaGlobe, FaChartBar, FaLightbulb, FaUsers, FaLock, FaClock,
        FaFileAlt, FaRegChartBar } = require("react-icons/fa");
const { MdHealthAndSafety } = require("react-icons/md");

async function iconPng(IconComponent, color = "#FFFFFF", size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ---- COLOR PALETTE (Medical Teal + Deep Navy) ----
const C = {
  navy:    "0B2447",   // deep navy – primary bg
  teal:    "19A7CE",   // vivid teal – accent
  seafoam: "146C94",   // mid teal
  white:   "FFFFFF",
  offwhite:"E8F4F8",
  light:   "A5F3FC",   // pale cyan text
  muted:   "94A3B8",
  card:    "112E52",   // card bg (slightly lighter navy)
  green:   "10B981",
  amber:   "F59E0B",
  red:     "EF4444",
  darkCard:"0D2137",
};

const makeShadow = () => ({ type: "outer", color: "000000", blur: 10, offset: 3, angle: 45, opacity: 0.2 });

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625 inches
  pres.title = "Automated Medical Report Analyzer";

  // ========== SLIDE 1: TITLE SLIDE ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    // Top accent block
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });

    // Diagonal decorative shape (right side)
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.8, y: 0, w: 3.2, h: 5.625,
      fill: { color: C.seafoam, transparency: 82 },
      line: { color: C.seafoam, transparency: 90 }
    });

    // College name
    s.addText("NEIL GOGTE INSTITUTE OF TECHNOLOGY", {
      x: 0.4, y: 0.18, w: 9.2, h: 0.38,
      fontSize: 11, fontFace: "Calibri", bold: true,
      color: C.light, align: "center", charSpacing: 2
    });

    // Department
    s.addText("Department of CSE (Artificial Intelligence & Machine Learning)", {
      x: 0.4, y: 0.56, w: 9.2, h: 0.3,
      fontSize: 9.5, fontFace: "Calibri", color: C.muted, align: "center", italic: true
    });

    // Horizontal rule
    s.addShape(pres.shapes.RECTANGLE, { x: 1.2, y: 0.95, w: 7.6, h: 0.025, fill: { color: C.teal }, line: { color: C.teal } });

    // Brain icon area — decorative circle
    s.addShape(pres.shapes.OVAL, {
      x: 4.3, y: 1.1, w: 1.4, h: 1.4,
      fill: { color: C.teal, transparency: 85 },
      line: { color: C.teal, transparency: 60 }
    });
    const brainIcon = await iconPng(FaBrain, "#19A7CE");
    s.addImage({ data: brainIcon, x: 4.55, y: 1.22, w: 0.9, h: 0.9 });

    // Main title
    s.addText("Automated Medical\nReport Analyzer", {
      x: 0.5, y: 2.58, w: 9, h: 1.4,
      fontSize: 34, fontFace: "Cambria", bold: true,
      color: C.white, align: "center", valign: "middle"
    });

    // Tagline
    s.addText("AI-Powered Patient-Centric Health Report Simplification", {
      x: 0.5, y: 3.98, w: 9, h: 0.35,
      fontSize: 12, fontFace: "Calibri", color: C.light, align: "center", italic: true
    });

    // Bottom rule
    s.addShape(pres.shapes.RECTANGLE, { x: 1.2, y: 4.38, w: 7.6, h: 0.025, fill: { color: C.seafoam }, line: { color: C.seafoam } });

    // Students & guide
    s.addText("B. Ashwanth Reddy (245323748013)   |   A. Sai Preetham Reddy (245323748006)", {
      x: 0.5, y: 4.48, w: 9, h: 0.3,
      fontSize: 10, fontFace: "Calibri", color: C.white, align: "center", bold: true
    });
    s.addText("Under the Guidance of Mrs. Neena Sudheera, Assistant Professor   |   2025–2026", {
      x: 0.5, y: 4.78, w: 9, h: 0.3,
      fontSize: 9, fontFace: "Calibri", color: C.muted, align: "center"
    });

    // Bottom accent
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 2: INTRODUCTION ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("Introduction", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });
    const hospitalIcon = await iconPng(FaHospital, "#19A7CE");
    s.addImage({ data: hospitalIcon, x: 8.8, y: 0.12, w: 0.55, h: 0.55 });

    // Three info cards
    const cards = [
      { title: "Healthcare Gap", body: "Medical reports use complex clinical language, abbreviations, and structured data designed for professionals — not patients.", icon: await iconPng(FaUsers, "#19A7CE") },
      { title: "Patient Challenge", body: "Patients struggle to interpret their own health data, leading to anxiety, misinformation, and poor health decisions.", icon: await iconPng(FaExclamationTriangle, "#F59E0B") },
      { title: "Our Solution", body: "An AI-powered system that translates complex medical reports into simple, patient-friendly explanations using NLP & Transformer models.", icon: await iconPng(FaRobot, "#10B981") },
    ];

    for (let i = 0; i < 3; i++) {
      const cx = 0.3 + i * 3.25;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: cx, y: 1.0, w: 3.1, h: 3.8,
        fill: { color: C.navy }, rectRadius: 0.12,
        shadow: makeShadow()
      });
      s.addImage({ data: cards[i].icon, x: cx + 1.2, y: 1.2, w: 0.7, h: 0.7 });
      s.addText(cards[i].title, { x: cx + 0.1, y: 2.05, w: 2.9, h: 0.4, fontSize: 13, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
      s.addText(cards[i].body, { x: cx + 0.15, y: 2.5, w: 2.8, h: 2.1, fontSize: 10.5, fontFace: "Calibri", color: C.offwhite, align: "center", valign: "top" });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 3: OBJECTIVES ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Objectives", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.navy, valign: "middle" });

    const objectives = [
      { num: "01", text: "Translate complex clinical reports into simple, patient-friendly language using NLP" },
      { num: "02", text: "Extract key medical terms, diagnose abnormalities, and flag critical findings automatically" },
      { num: "03", text: "Provide Explainable AI (XAI) transparency so users understand how conclusions are reached" },
      { num: "04", text: "Map medical data to ICD-11 & SNOMED CT frameworks for standardization" },
      { num: "05", text: "Empower patients with health literacy, reducing dependency on professional consultations for basic understanding" },
    ];

    for (let i = 0; i < objectives.length; i++) {
      const y = 1.0 + i * 0.86;
      s.addShape(pres.shapes.OVAL, { x: 0.35, y: y, w: 0.55, h: 0.55, fill: { color: C.teal }, line: { color: C.teal } });
      s.addText(objectives[i].num, { x: 0.35, y: y, w: 0.55, h: 0.55, fontSize: 11, fontFace: "Calibri", bold: true, color: C.navy, align: "center", valign: "middle" });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: 1.05, y: y + 0.02, w: 8.6, h: 0.5,
        fill: { color: C.card }, rectRadius: 0.06, line: { color: C.seafoam, transparency: 60 }
      });
      s.addText(objectives[i].text, { x: 1.2, y: y + 0.02, w: 8.35, h: 0.5, fontSize: 11, fontFace: "Calibri", color: C.white, valign: "middle" });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.seafoam }, line: { color: C.seafoam } });
  }

  // ========== SLIDE 4: PROBLEM STATEMENT ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("Problem Statement", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });

    // Left: problem visual
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.3, y: 1.0, w: 4.5, h: 4.2, fill: { color: C.navy }, rectRadius: 0.15, shadow: makeShadow() });
    const warnIcon = await iconPng(FaExclamationTriangle, "#F59E0B");
    s.addImage({ data: warnIcon, x: 1.75, y: 1.2, w: 1.0, h: 1.0 });
    s.addText("The Core Problem", { x: 0.5, y: 2.3, w: 4.1, h: 0.4, fontSize: 14, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
    s.addText([
      { text: "Medical reports are designed for ", options: { breakLine: false } },
      { text: "clinicians", options: { bold: true, color: C.teal, breakLine: false } },
      { text: ", not patients. Complex terminology, abbreviations, and clinical data create a ", options: { breakLine: false } },
      { text: "significant communication gap", options: { bold: true, color: C.amber, breakLine: false } },
      { text: " between doctors and patients.", options: {} },
    ], { x: 0.5, y: 2.75, w: 4.1, h: 2.2, fontSize: 11, fontFace: "Calibri", color: C.offwhite, align: "center" });

    // Right: pain points
    const points = [
      { label: "Misinformation", detail: "Patients turn to unreliable online sources", color: C.red },
      { label: "Anxiety & Confusion", detail: "Inability to understand reports causes unnecessary stress", color: C.amber },
      { label: "Time Constraints", detail: "Doctors lack time to explain every detail", color: C.teal },
      { label: "Poor Decisions", detail: "Misinterpretation leads to bad health choices", color: C.red },
    ];

    for (let i = 0; i < points.length; i++) {
      const y = 1.05 + i * 1.02;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: 5.1, y, w: 4.55, h: 0.85, rectRadius: 0.08,
        fill: { color: C.card }, shadow: makeShadow()
      });
      s.addShape(pres.shapes.OVAL, { x: 5.2, y: y + 0.15, w: 0.55, h: 0.55, fill: { color: points[i].color }, line: { color: points[i].color } });
      s.addText(points[i].label, { x: 5.85, y: y + 0.05, w: 3.7, h: 0.35, fontSize: 12, fontFace: "Cambria", bold: true, color: points[i].color });
      s.addText(points[i].detail, { x: 5.85, y: y + 0.4, w: 3.7, h: 0.35, fontSize: 9.5, fontFace: "Calibri", color: C.muted });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 5: METHODOLOGY ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Methodology / Approach", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.navy, valign: "middle" });

    const steps = [
      { step: "1", label: "Report Upload", detail: "PNG/PDF via web interface", icon: await iconPng(FaUpload, "#19A7CE") },
      { step: "2", label: "OCR Pipeline", detail: "Tesseract 5.3 + preprocessing", icon: await iconPng(FaSearch, "#19A7CE") },
      { step: "3", label: "NLP Analysis", detail: "Entity extraction & abnormality detection", icon: await iconPng(FaBrain, "#19A7CE") },
      { step: "4", label: "LLM Inference", detail: "Fine-tuned Llama 3.2 3B + LoRA", icon: await iconPng(FaRobot, "#19A7CE") },
      { step: "5", label: "Output", detail: "Patient-friendly JSON → React UI", icon: await iconPng(FaFileAlt, "#19A7CE") },
    ];

    const arrowW = 0.3;
    const cardW = 1.72;
    for (let i = 0; i < steps.length; i++) {
      const cx = 0.2 + i * (cardW + arrowW);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: cx, y: 1.0, w: cardW, h: 3.8,
        fill: { color: C.card }, rectRadius: 0.12, shadow: makeShadow()
      });
      s.addImage({ data: steps[i].icon, x: cx + 0.51, y: 1.2, w: 0.7, h: 0.7 });
      s.addShape(pres.shapes.OVAL, { x: cx + 0.66, y: 2.05, w: 0.4, h: 0.4, fill: { color: C.teal }, line: { color: C.teal } });
      s.addText(steps[i].step, { x: cx + 0.66, y: 2.05, w: 0.4, h: 0.4, fontSize: 10, fontFace: "Calibri", bold: true, color: C.navy, align: "center", valign: "middle" });
      s.addText(steps[i].label, { x: cx + 0.08, y: 2.55, w: cardW - 0.16, h: 0.45, fontSize: 11, fontFace: "Cambria", bold: true, color: C.white, align: "center" });
      s.addText(steps[i].detail, { x: cx + 0.1, y: 3.05, w: cardW - 0.2, h: 1.55, fontSize: 9.5, fontFace: "Calibri", color: C.muted, align: "center", valign: "top" });

      if (i < steps.length - 1) {
        s.addShape(pres.shapes.LINE, {
          x: cx + cardW, y: 2.9, w: arrowW, h: 0,
          line: { color: C.teal, width: 2 }
        });
      }
    }

    // Tech stack row
    s.addText("Tech Stack: FastAPI · React.js · PyTorch · HuggingFace Transformers · Tesseract OCR · OpenCV", {
      x: 0.3, y: 5.05, w: 9.4, h: 0.35,
      fontSize: 9.5, fontFace: "Calibri", color: C.light, align: "center", italic: true
    });
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.seafoam }, line: { color: C.seafoam } });
  }

  // ========== SLIDE 6: MATERIALS / TOOLS ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("Materials & Tools Used", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });

    // Software column
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.3, y: 0.95, w: 4.3, h: 4.4, fill: { color: C.navy }, rectRadius: 0.12, shadow: makeShadow() });
    const softIcon = await iconPng(FaCode, "#19A7CE");
    s.addImage({ data: softIcon, x: 2.05, y: 1.08, w: 0.6, h: 0.6 });
    s.addText("Software", { x: 0.5, y: 1.72, w: 3.9, h: 0.4, fontSize: 14, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
    const softItems = [
      "Python 3.10 · PyTorch 2.1",
      "HuggingFace Transformers 4.38",
      "PEFT / LoRA 0.10 (Fine-tuning)",
      "Tesseract OCR 5.3.1",
      "OpenCV 4.8 (Image Preprocessing)",
      "FastAPI 0.109 · React.js 18.2",
      "Google Colab (NVIDIA T4 GPU)",
    ];
    for (let i = 0; i < softItems.length; i++) {
      s.addText([
        { text: "▸  ", options: { color: C.teal, bold: true } },
        { text: softItems[i], options: { color: C.offwhite } }
      ], { x: 0.55, y: 2.18 + i * 0.4, w: 3.9, h: 0.35, fontSize: 10.5, fontFace: "Calibri" });
    }

    // Hardware column
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.0, y: 0.95, w: 4.7, h: 4.4, fill: { color: C.navy }, rectRadius: 0.12, shadow: makeShadow() });
    const hwIcon = await iconPng(FaServer, "#19A7CE");
    s.addImage({ data: hwIcon, x: 6.95, y: 1.08, w: 0.6, h: 0.6 });
    s.addText("Hardware & Dataset", { x: 5.2, y: 1.72, w: 4.3, h: 0.4, fontSize: 14, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
    const hwItems = [
      "Processor: Intel Core i3+ (2.0 GHz+)",
      "RAM: 4 GB minimum",
      "GPU: NVIDIA T4 (Google Colab)",
      "Storage: 5 GB free disk space",
      "OS: Windows 11 (22H2)",
      "Dataset: 500 PNG Medical Reports",
      "Source: Kaggle — Bajaj Dataset",
    ];
    for (let i = 0; i < hwItems.length; i++) {
      s.addText([
        { text: "▸  ", options: { color: C.teal, bold: true } },
        { text: hwItems[i], options: { color: C.offwhite } }
      ], { x: 5.2, y: 2.18 + i * 0.4, w: 4.3, h: 0.35, fontSize: 10.5, fontFace: "Calibri" });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 7: IMPLEMENTATION ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Implementation Highlights", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.navy, valign: "middle" });

    // Left: pipeline summary
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.3, y: 0.95, w: 4.4, h: 4.35, fill: { color: C.card }, rectRadius: 0.12 });
    s.addText("LoRA Fine-Tuning Config", { x: 0.5, y: 1.05, w: 4.0, h: 0.4, fontSize: 13, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });

    const loraRows = [
      ["Base Model", "Llama 3.2 3B"],
      ["Method", "LoRA (PEFT)"],
      ["LoRA Rank (r)", "16"],
      ["LoRA Alpha", "32"],
      ["Learning Rate", "2e-4"],
      ["Epochs", "3"],
      ["Batch Size", "4"],
      ["Max Seq Length", "512 tokens"],
    ];
    for (let i = 0; i < loraRows.length; i++) {
      const y = 1.52 + i * 0.46;
      const bg = i % 2 === 0 ? "112E52" : "0D2137";
      s.addShape(pres.shapes.RECTANGLE, { x: 0.38, y, w: 4.24, h: 0.42, fill: { color: bg }, line: { color: bg } });
      s.addText(loraRows[i][0], { x: 0.48, y: y + 0.04, w: 2.0, h: 0.34, fontSize: 9.5, fontFace: "Calibri", color: C.muted });
      s.addText(loraRows[i][1], { x: 2.5, y: y + 0.04, w: 2.0, h: 0.34, fontSize: 9.5, fontFace: "Calibri", bold: true, color: C.white });
    }

    // Right: challenges solved
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.0, y: 0.95, w: 4.7, h: 4.35, fill: { color: C.card }, rectRadius: 0.12 });
    s.addText("Key Engineering Challenges", { x: 5.15, y: 1.05, w: 4.4, h: 0.4, fontSize: 13, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
    const challenges = [
      { prob: "PNG-only dataset", sol: "OCR preprocessing pipeline" },
      { prob: "OCR misrecognitions", sol: "Domain regex correction rules" },
      { prob: "Clinical jargon in output", sol: "Patient-oriented prompt redesign" },
      { prob: "512-token limit", sol: "Chunking + hierarchical summary" },
      { prob: "Borderline abnormalities", sol: "Deterministic reference-range module" },
    ];
    for (let i = 0; i < challenges.length; i++) {
      const y = 1.52 + i * 0.74;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.1, y, w: 4.5, h: 0.64, fill: { color: "0B2447" }, rectRadius: 0.08 });
      s.addText("⚠ " + challenges[i].prob, { x: 5.2, y: y + 0.04, w: 4.3, h: 0.25, fontSize: 9.5, fontFace: "Calibri", bold: true, color: C.amber });
      s.addText("✓ " + challenges[i].sol, { x: 5.2, y: y + 0.32, w: 4.3, h: 0.25, fontSize: 9.5, fontFace: "Calibri", color: C.green });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.seafoam }, line: { color: C.seafoam } });
  }

  // ========== SLIDE 8: RESULTS / FINDINGS ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("Results & Findings", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });

    // Big metric cards
    const metrics = [
      { value: "94.2%", label: "OCR Accuracy", sub: "Clean-scan reports", color: C.teal },
      { value: "91.7%", label: "Classification", sub: "Anomaly detection accuracy", color: C.green },
      { value: "0.68", label: "BLEU Score", sub: "LLM explanation quality", color: C.amber },
      { value: "0.72", label: "ROUGE-L", sub: "Summary alignment", color: C.teal },
      { value: "5.9s", label: "E2E Latency", sub: "Full pipeline response", color: C.green },
    ];
    for (let i = 0; i < metrics.length; i++) {
      const cx = 0.2 + i * 1.94;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: cx, y: 0.9, w: 1.78, h: 1.6, rectRadius: 0.1,
        fill: { color: C.navy }, shadow: makeShadow()
      });
      s.addText(metrics[i].value, { x: cx, y: 1.0, w: 1.78, h: 0.72, fontSize: 24, fontFace: "Cambria", bold: true, color: metrics[i].color, align: "center" });
      s.addText(metrics[i].label, { x: cx, y: 1.72, w: 1.78, h: 0.3, fontSize: 9.5, fontFace: "Calibri", bold: true, color: C.white, align: "center" });
      s.addText(metrics[i].sub, { x: cx, y: 2.02, w: 1.78, h: 0.35, fontSize: 8.5, fontFace: "Calibri", color: C.muted, align: "center" });
    }

    // Sample CBC table
    s.addText("Sample CBC Analysis", { x: 0.3, y: 2.72, w: 9.4, h: 0.35, fontSize: 13, fontFace: "Cambria", bold: true, color: C.navy });

    const tableData = [
      [
        { text: "Parameter", options: { bold: true, color: C.white, fill: { color: C.navy } } },
        { text: "Result", options: { bold: true, color: C.white, fill: { color: C.navy } } },
        { text: "Reference", options: { bold: true, color: C.white, fill: { color: C.navy } } },
        { text: "Status", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      ],
      ["Hemoglobin", "9.10 g/dL", "13.0–17.0", { text: "LOW", options: { bold: true, color: "EF4444", fill: { color: "FEF2F2" } } }],
      ["WBC Count", "10,560 /uL", "4500–9000", { text: "HIGH", options: { bold: true, color: "D97706", fill: { color: "FFFBEB" } } }],
      ["Neutrophils", "87.7%", "40–70%", { text: "HIGH", options: { bold: true, color: "D97706", fill: { color: "FFFBEB" } } }],
      ["Platelet Count", "2,25,000 /uL", "1,50,000–4,10,000", { text: "NORMAL", options: { bold: true, color: "059669", fill: { color: "ECFDF5" } } }],
    ];
    s.addTable(tableData, {
      x: 0.3, y: 3.1, w: 9.4, h: 2.1,
      fontSize: 10, fontFace: "Calibri",
      colW: [2.8, 2.0, 2.5, 2.1],
      border: { pt: 0.5, color: "CBD5E1" },
      rowH: 0.4
    });

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 9: DISCUSSION / ANALYSIS ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Discussion & Analysis", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.navy, valign: "middle" });

    // Bar chart: performance metrics
    s.addChart(pres.charts.BAR, [{
      name: "Achieved (%)",
      labels: ["OCR Accuracy", "Classification", "Precision", "Recall", "F1-Score", "User Satisfaction×20"],
      values: [94.2, 91.7, 89.4, 93.1, 91.2, 86]
    }, {
      name: "Benchmark (%)",
      labels: ["OCR Accuracy", "Classification", "Precision", "Recall", "F1-Score", "User Satisfaction×20"],
      values: [90, 85, 80, 80, 80, 80]
    }], {
      x: 0.3, y: 0.9, w: 5.8, h: 4.3,
      barDir: "col",
      chartColors: [C.teal, "334155"],
      chartArea: { fill: { color: C.card }, roundedCorners: true },
      catAxisLabelColor: C.muted,
      valAxisLabelColor: C.muted,
      valGridLine: { color: "1E3A5F", size: 0.5 },
      catGridLine: { style: "none" },
      showLegend: true, legendPos: "b", legendColor: C.muted,
      showValue: true, dataLabelColor: "FFFFFF",
      title: "Performance vs Benchmark", showTitle: true, titleColor: C.light
    });

    // Key insights
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.4, y: 0.9, w: 3.3, h: 4.3, fill: { color: C.card }, rectRadius: 0.1 });
    s.addText("Key Insights", { x: 6.55, y: 1.0, w: 3.0, h: 0.38, fontSize: 13, fontFace: "Cambria", bold: true, color: C.teal });
    const insights = [
      { icon: "✓", text: "All benchmarks exceeded — proof of production viability", color: C.green },
      { icon: "✓", text: "65% GPU memory reduction via LoRA makes it feasible on consumer hardware", color: C.green },
      { icon: "✓", text: "Zero false-negatives on abnormality detection in test set", color: C.green },
      { icon: "✓", text: "4.3/5 user satisfaction score from non-medical volunteers", color: C.green },
      { icon: "!", text: "OCR degrades on handwritten or low-DPI scans — key limitation", color: C.amber },
    ];
    for (let i = 0; i < insights.length; i++) {
      s.addText(`${insights[i].icon}  ${insights[i].text}`, {
        x: 6.55, y: 1.5 + i * 0.64, w: 3.0, h: 0.55,
        fontSize: 9.5, fontFace: "Calibri", color: insights[i].color
      });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.seafoam }, line: { color: C.seafoam } });
  }

  // ========== SLIDE 10: CONCLUSION ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("Conclusion", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });

    // Summary block
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.3, y: 0.95, w: 9.4, h: 1.5, fill: { color: C.navy }, rectRadius: 0.12, shadow: makeShadow() });
    s.addText(
      "The Automated Medical Report Analyzer successfully bridges the gap between complex clinical data and patient understanding. Using OCR, fine-tuned Llama 3.2 3B with LoRA, and a deterministic reference-range classifier, the system delivers accurate, patient-friendly explanations on consumer-grade hardware.",
      { x: 0.5, y: 1.0, w: 9.0, h: 1.38, fontSize: 11, fontFace: "Calibri", color: C.offwhite, valign: "middle", align: "center" }
    );

    // Outcome cards
    const outcomes = [
      { title: "Health Literacy", body: "Patients gain confidence understanding their own reports without medical expertise", icon: await iconPng(FaUsers, "#19A7CE") },
      { title: "Accuracy", body: "91.7% classification accuracy, BLEU 0.68, all benchmarks met or exceeded", icon: await iconPng(FaCheckCircle, "#10B981") },
      { title: "Accessibility", body: "Consumer-grade GPU (NVIDIA T4) sufficient; 65% less VRAM via LoRA adapters", icon: await iconPng(FaLock, "#F59E0B") },
    ];
    for (let i = 0; i < 3; i++) {
      const cx = 0.3 + i * 3.25;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: 2.6, w: 3.1, h: 2.7, fill: { color: C.navy }, rectRadius: 0.1, shadow: makeShadow() });
      s.addImage({ data: outcomes[i].icon, x: cx + 1.2, y: 2.78, w: 0.7, h: 0.7 });
      s.addText(outcomes[i].title, { x: cx + 0.1, y: 3.55, w: 2.9, h: 0.38, fontSize: 12, fontFace: "Cambria", bold: true, color: C.teal, align: "center" });
      s.addText(outcomes[i].body, { x: cx + 0.15, y: 3.96, w: 2.8, h: 1.24, fontSize: 10, fontFace: "Calibri", color: C.offwhite, align: "center", valign: "top" });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 11: FUTURE SCOPE ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.teal }, line: { color: C.teal } });
    s.addText("Future Scope", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.navy, valign: "middle" });

    const future = [
      { icon: await iconPng(FaMicroscope, "#19A7CE"), title: "Medical Image Analysis", body: "Integrate radiology & pathology image interpretation alongside text reports" },
      { icon: await iconPng(FaGlobe, "#19A7CE"), title: "Multilingual Support", body: "Expand to regional languages (Telugu, Hindi, Tamil) for wider patient reach" },
      { icon: await iconPng(FaDatabase, "#19A7CE"), title: "EHR Integration", body: "Connect with Electronic Health Record systems for seamless clinical workflows" },
      { icon: await iconPng(FaLightbulb, "#F59E0B"), title: "Larger Dataset", body: "Train on 50,000+ reports across diverse hospital systems and specializations" },
      { icon: await iconPng(FaShieldAlt, "#10B981"), title: "Clinical Validation", body: "Partner with hospitals for real-world validation and regulatory compliance" },
      { icon: await iconPng(FaClock, "#19A7CE"), title: "Real-Time Alerts", body: "Push critical finding notifications directly to patient mobile applications" },
    ];

    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = 0.3 + col * 3.22;
      const cy = 1.0 + row * 2.2;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: 3.05, h: 2.0, fill: { color: C.card }, rectRadius: 0.1 });
      s.addImage({ data: future[i].icon, x: cx + 0.15, y: cy + 0.15, w: 0.55, h: 0.55 });
      s.addText(future[i].title, { x: cx + 0.8, y: cy + 0.18, w: 2.15, h: 0.45, fontSize: 11, fontFace: "Cambria", bold: true, color: C.teal });
      s.addText(future[i].body, { x: cx + 0.12, y: cy + 0.78, w: 2.85, h: 1.1, fontSize: 9.5, fontFace: "Calibri", color: C.muted });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.seafoam }, line: { color: C.seafoam } });
  }

  // ========== SLIDE 12: REFERENCES ==========
  {
    const s = pres.addSlide();
    s.background = { color: "F0F7FA" };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.8, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText("References", { x: 0.5, y: 0, w: 9, h: 0.8, fontSize: 26, fontFace: "Cambria", bold: true, color: C.white, valign: "middle" });

    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.3, y: 0.92, w: 9.4, h: 4.35, fill: { color: C.navy }, rectRadius: 0.12 });

    const refs = [
      { cat: "Models", text: "Lee, J. et al. (2020). BioBERT: A Pre-trained Biomedical Language Model. Bioinformatics." },
      { cat: "Models", text: "Alsentzer, E. et al. (2019). Publicly Available Clinical BERT Embeddings. ACL Workshop." },
      { cat: "Fine-tuning", text: "Hu, E. et al. (2022). LoRA: Low-Rank Adaptation of Large Language Models. ICLR." },
      { cat: "Dataset", text: "Kaggle Dataset: Diksha Singh — Bajaj Medical Report Images. kaggle.com/datasets/dikshaasinghhh/bajaj" },
      { cat: "Framework", text: "ICD-11 Implementation Guide. World Health Organization, 2022." },
      { cat: "Framework", text: "SNOMED CT — Systematized Nomenclature of Medicine. IHTSDO, 2023." },
      { cat: "NLP", text: "Spasic, I. & Nenadic, G. (2020). Clinical Text Mining: A Systematic Review. Reviews in Chemistry." },
      { cat: "Tools", text: "Meta AI — Llama 3.2 Model Card & Technical Report. ai.meta.com/llama, 2024." },
    ];

    const catColors = { Models: C.teal, "Fine-tuning": C.green, Dataset: C.amber, Framework: C.light, NLP: C.teal, Tools: C.green };
    for (let i = 0; i < refs.length; i++) {
      const y = 1.02 + i * 0.51;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.45, y: y + 0.04, w: 1.05, h: 0.3, fill: { color: C.seafoam, transparency: 30 }, rectRadius: 0.05, line: { color: C.seafoam, transparency: 50 } });
      s.addText(refs[i].cat, { x: 0.47, y: y + 0.04, w: 1.02, h: 0.3, fontSize: 7.5, fontFace: "Calibri", bold: true, color: catColors[refs[i].cat] || C.teal, align: "center", valign: "middle" });
      s.addText(`[${i+1}]  ${refs[i].text}`, { x: 1.6, y: y + 0.04, w: 7.9, h: 0.38, fontSize: 9, fontFace: "Calibri", color: C.offwhite });
    }

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

  // ========== SLIDE 13: THANK YOU ==========
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });

    // Big decorative oval
    s.addShape(pres.shapes.OVAL, { x: 3.0, y: 0.6, w: 4.0, h: 4.0, fill: { color: C.teal, transparency: 88 }, line: { color: C.teal, transparency: 70 } });

    const brainBig = await iconPng(FaBrain, "#19A7CE");
    s.addImage({ data: brainBig, x: 4.25, y: 1.5, w: 1.5, h: 1.5 });

    s.addText("Thank You", {
      x: 0.5, y: 3.05, w: 9, h: 1.1,
      fontSize: 52, fontFace: "Cambria", bold: true,
      color: C.white, align: "center"
    });

    s.addText("Questions & Discussion", {
      x: 0.5, y: 4.15, w: 9, h: 0.45,
      fontSize: 15, fontFace: "Calibri", italic: true,
      color: C.teal, align: "center"
    });

    s.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 4.68, w: 5, h: 0.025, fill: { color: C.seafoam }, line: { color: C.seafoam } });

    s.addText("B. Ashwanth Reddy (245323748013)   ·   A. Sai Preetham Reddy (245323748006)", {
      x: 0.5, y: 4.77, w: 9, h: 0.3,
      fontSize: 10, fontFace: "Calibri", color: C.muted, align: "center"
    });
    s.addText("Guided by: Mrs. Neena Sudheera, Assistant Professor  |  Neil Gogte Institute of Technology", {
      x: 0.5, y: 5.07, w: 9, h: 0.28,
      fontSize: 9, fontFace: "Calibri", color: C.muted, align: "center"
    });

    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });
  }

    // Save presentation to a local output directory
  const fs = require("fs");
  const path = require("path");

  const outputDir = path.join(__dirname, "output");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputFile = path.join(
    outputDir,
    "Medical_Report_Analyzer.pptx"
  );

  await pres.writeFile({ fileName: outputFile });

  console.log("✅ PPT generated successfully!");
  console.log(`📄 File saved at: ${outputFile}`);
}

build().catch((err) => {
  console.error("❌ Error generating PPT:");
  console.error(err);
  process.exit(1);
});
