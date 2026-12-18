// Deck v14 "Final offer, two plans" (5 Dec 2026; revised 7 Dec: ₹14,999 / ₹19,999, "Revised" cover, file name -Revised). Text: deck-text-v14.md. v13 (build.js) is kept as it was.
// Rules: big text (body 16 pt or more, notes 13 pt or more), plans compared like a hosting plan page,
// no hosting expiry date, hosting "about ₹800 a month".
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const fs = require("fs");
const JSZip = require("jszip");

// Writes our colours and fonts into ppt/theme/theme1.xml (same as build.js).
async function applyTheme(file, theme) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const p = "ppt/theme/theme1.xml";
  let x = await zip.file(p).async("string");
  x = x.replace(/(<a:theme [^>]*name=")[^"]*"/, `$1${theme.name}"`);
  x = x.replace(/<a:clrScheme name="[^"]*">[\s\S]*?<\/a:clrScheme>/, () => {
    const keys = ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];
    return `<a:clrScheme name="${theme.name}">` + keys.map(k => `<a:${k}><a:srgbClr val="${theme.colors[k]}"/></a:${k}>`).join("") + "</a:clrScheme>";
  });
  x = x.replace(/<a:fontScheme name="[^"]*">/, `<a:fontScheme name="${theme.name}">`);
  x = x.replace(/(<a:majorFont><a:latin typeface=")[^"]*"/, `$1${theme.headFontFace}"`);
  x = x.replace(/(<a:minorFont><a:latin typeface=")[^"]*"/, `$1${theme.bodyFontFace}"`);
  zip.file(p, x);
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

const inr = (n) => "₹" + n.toLocaleString("en-IN");

// ---- Editable details ----
const D = {
  from: "Amit  |  LiteMind Studio",
  contactName: "Amit, LiteMind Studio",
  phone: "WhatsApp: +91-9205142770",
  email: "amit@litemindstudio.com",
  web: "litemindstudio.com",
  date: "Revised 7 Dec 2026, after our call",
  offerTill: "31 December 2026",
};
const P1 = { name: "Website only", amount: 14999 };
const P2 = { name: "Complete package", amount: 19999 };
P1.price = inr(P1.amount); P2.price = inr(P2.amount);
const HOSTING_PM = 800; // about ₹800 a month (client's own plan, as the friend read it; no expiry date on slides)
const DEMO_URL = "https://ssoi-website.litemindstudio.workers.dev/";
const DEMO_HOST = "ssoi-website.litemindstudio.workers.dev";
// Google PageSpeed Insights on the test link, 5 Dec 2026 10:53 PM IST
const SPEED = { phone: 98, computer: 100 };

const NAVY = "12294D", STEEL = "224474", AMBER = "EE6C2A", RUST = "B64A14", ICE = "EEF2F8", INK = "1F2937", GREY = "4B5563", LIGHTGREY = "9CA3AF", WHITE = "FFFFFF", GREEN = "0C8A3E", PEACH = "FFF3EA";
const THEME = {
  name: "SSOI Proposal", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: INK, lt1: WHITE, dk2: NAVY, lt2: ICE, accent1: AMBER, accent2: STEEL, accent3: "10B981", accent4: "EF4444", accent5: "8B5CF6", accent6: "0EA5E9", hlink: STEEL, folHlink: "6B21A8" },
};

async function icon(Comp, color = WHITE) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "Website Proposal (two plans) - AD Structural Solutions";
  pres.author = D.contactName;
  const C = pres.SchemeColor;
  const footer = "AD Structural Solutions  |  Revised website proposal";

  pres.defineSlideMaster({
    title: "Dark", background: { color: NAVY },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.45, w: 8.8, h: 1.5, fontSize: 42, bold: true, color: C.background1, fontFace: "Cambria", valign: "bottom", align: "left", margin: 0 }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "Content", background: { color: WHITE },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.25, w: 9, h: 0.75, fontSize: 32, bold: true, color: C.text2, fontFace: "Cambria", valign: "middle", align: "left", margin: 0 }, text: "" } },
      { image: { path: __dirname + "/brand/litemind-lockup-horizontal-color-1280.png", x: 7.6, y: 5.2, w: 1.1, h: 0.275 } },
      { text: { text: footer, options: { x: 0.5, y: 5.22, w: 6.5, h: 0.3, fontSize: 11, color: GREY, margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.22, w: 0.5, h: 0.3, fontSize: 11, color: GREY, align: "right" },
  });
  // Table slide: title higher, no footer, so the plan table can use the full height.
  pres.defineSlideMaster({
    title: "Table", background: { color: WHITE },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.12, w: 6.8, h: 0.66, fontSize: 32, bold: true, color: C.text2, fontFace: "Cambria", valign: "middle", align: "left", margin: 0 }, text: "" } }],
  });

  const T = (s, text) => s.addText(text, { placeholder: "title" });
  const box = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontSize: 16, color: C.text1, valign: "top", margin: 0 }, o));
  const card = (s, x, y, w, h, fill = ICE) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill } });
  async function iconDot(s, Comp, x, y, d = 0.5, bg = NAVY) {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg } });
    s.addImage({ data: await icon(Comp), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  }
  const ticks = (arr, color, tick = AMBER) => arr.map((t, j, a) => ({ text: t, options: { bullet: { code: "2714", indent: 22 }, color, breakLine: j < a.length - 1 } }));

  // 1. Cover
  let s = pres.addSlide({ masterName: "Dark" });
  box(s, "REVISED WEBSITE PROPOSAL", { x: 0.6, y: 0.9, w: 8, h: 0.4, fontSize: 16, bold: true, color: AMBER, charSpacing: 3 });
  T(s, "Your new website:\ntwo simple plans");
  box(s, `For AD Structural Solutions (OPC) Pvt. Ltd.\n${D.from}  |  ${D.date}`, { x: 0.6, y: 3.2, w: 8.8, h: 0.85, fontSize: 18, color: "C5D0E0", paraSpaceAfter: 4 });
  s.addImage({ path: __dirname + "/brand/litemind-lockup-horizontal-reversed-1280.png", x: 0.6, y: 4.4, w: 2.4, h: 0.6, altText: "LiteMind Studio logo" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 4.7, y: 4.4, w: 4.7, h: 0.6, rectRadius: 0.12, fill: { color: AMBER }, line: { color: AMBER } });
  box(s, "One-time price.  ₹0 hosting bill every year.", { x: 4.7, y: 4.4, w: 4.7, h: 0.6, fontSize: 18, bold: true, color: NAVY, align: "center", valign: "middle" });

  // 2. Demo ready
  s = pres.addSlide({ masterName: "Content" });
  T(s, "Your new website is ready to see");
  const dx = 0.5, dy = 1.1, dw = 5.0, dh = dw / 1.6;
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: dw, h: 0.2, fill: { color: "E5E7EB" }, line: { color: "D1D5DB", width: 0.75 } });
  ["F87171", "FBBF24", "34D399"].forEach((c, k) => s.addShape(pres.shapes.OVAL, { x: dx + 0.1 + k * 0.13, y: dy + 0.055, w: 0.09, h: 0.09, fill: { color: c }, line: { color: c } }));
  s.addImage({ path: __dirname + "/shots/demo-desktop.jpg", x: dx, y: dy + 0.2, w: dw, h: dh, altText: "Home page demo on a computer screen" });
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: dw, h: dh + 0.2, fill: { type: "none" }, line: { color: "D1D5DB", width: 0.75 }, shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "000000", opacity: 0.18 } });
  const pw = 1.3, ph = pw * 2532 / 1170, px = 4.85, py = 1.35;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px - 0.07, y: py - 0.12, w: pw + 0.14, h: ph + 0.24, rectRadius: 0.16, fill: { color: "111827" }, line: { color: "111827" }, shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "000000", opacity: 0.25 } });
  s.addImage({ path: __dirname + "/shots/demo-phone.jpg", x: px, y: py, w: pw, h: ph, altText: "Home page demo on a phone" });
  box(s, [
    { text: DEMO_HOST, options: { hyperlink: { url: DEMO_URL, tooltip: "Open the website demo" }, color: RUST, bold: true, fontSize: 15 } },
    { text: "   (test link, for checking)", options: { color: GREY, fontSize: 14 } },
  ], { x: 0.5, y: 4.52, w: 6.1, h: 0.3, valign: "middle" });
  box(s, "Items marked “Sample” will be replaced with your real details.", { x: 0.5, y: 4.85, w: 6.1, h: 0.3, fontSize: 14, color: GREY, italic: true, valign: "middle" });
  const rx = 6.75, rw = 2.75;
  box(s, "Scan to open it on your phone", { x: rx, y: 1.05, w: rw, h: 0.62, fontSize: 18, bold: true, color: C.text2 });
  s.addImage({ path: __dirname + "/shots/qr-demo.png", x: rx, y: 1.72, w: 1.4, h: 1.4, altText: "QR code for the website demo test link" });
  card(s, rx, 3.3, rw, 1.6, NAVY);
  box(s, "Google speed score", { x: rx + 0.2, y: 3.4, w: rw - 0.4, h: 0.32, fontSize: 16, bold: true, color: AMBER });
  box(s, [
    { text: String(SPEED.phone), options: { fontSize: 28, bold: true, color: WHITE } },
    { text: "  on a phone", options: { fontSize: 16, color: WHITE, breakLine: true } },
    { text: String(SPEED.computer), options: { fontSize: 28, bold: true, color: WHITE } },
    { text: "  on a computer", options: { fontSize: 16, color: WHITE } },
  ], { x: rx + 0.2, y: 3.7, w: rw - 0.4, h: 0.85, valign: "middle" });
  box(s, "out of 100", { x: rx + 0.2, y: 4.58, w: rw - 0.4, h: 0.28, fontSize: 14, color: "C5D0E0" });

  // 3. Plans compared, like a hosting plan page (redesigned 7 Dec, Amit: "make the extras look like great value").
  // Shapes and text boxes, not a table: the Complete column is a raised card with an orange outline, and the
  // rows it adds sit in their own block under a navy "COMPLETE PACKAGE EXTRAS" strip, each with an orange icon.
  s = pres.addSlide({ masterName: "Table" });
  T(s, "Choose your plan");
  box(s, "Same fast website in both plans. Complete adds tools to track every enquiry and see your visitors.", { x: 0.5, y: 0.76, w: 4.55, h: 0.46, fontSize: 14, color: GREY });
  const Y = "Y", N = "N";
  // 15 main pages = the demo: Home (About, Clients, Contact are sections on it), Services list, 12 service pages, Projects list.
  // Complete adds separate About, Clients and Equipment pages (18). Project pages are not counted (agreement: 6 / 10 added by Amit).
  // agreement.py section 1 repeats these rows word for word (same order): change both together. Fourth item = row icon.
  const rows = [
    ["Main pages", "15", "18", fa.FaFileAlt],
    ["About us", "On home page", "Full page", fa.FaUsers],
    ["Change text, photos, projects yourself", Y, Y, fa.FaEdit],
    ["Add unlimited service + project pages yourself", Y, Y, fa.FaPlusSquare],
    ["Enquiries come to your email and WhatsApp", Y, Y, fa.FaWhatsapp],
    ["Hosting bill every year", "₹0", "₹0", fa.FaCloud],
    ["Free fixes if something stops working", "3 months", "3 months", fa.FaWrench],
    ["Enquiries saved in your Google Sheet", N, Y, fa.FaTable],
    ["Instant enquiry alert on phone (Telegram)", N, Y, fa.FaTelegramPlane],
    ["Google search setup", N, Y, fa.FaGoogle],
    ["See live visitors + recordings of past visits", N, Y, fa.FaVideo],
    ["Monthly report: Google search + visitors", N, "First 3 months", fa.FaChartLine],
    ["Rounds of changes (1 round = 1 list of changes)", "1", "2", fa.FaRedo],
    ["Small changes after launch (like a new section)", "₹500 each", "Free for 3 months", fa.FaTools],
  ];
  const SPLIT = 7; // rows from here on form the "COMPLETE PACKAGE EXTRAS" block
  const icons = new Map();
  const ic = async (Comp, color) => { const k = Comp.name + color; if (!icons.has(k)) icons.set(k, await icon(Comp, color)); return icons.get(k); };
  const LX = 0.5, TX = 0.9, C1X = 5.3, C1W = 1.95, C2X = 7.4, C2W = 2.1, RH = 0.23;
  const yA = 1.26, yHead = yA + SPLIT * RH + 0.04, HH = 0.28, yB = yHead + HH + 0.03;
  const yEnd = yB + (rows.length - SPLIT) * RH;
  const rowY = (i) => (i < SPLIT ? yA + i * RH : yB + (i - SPLIT) * RH);
  const cardTop = 0.46, cardBot = yEnd + 0.07;
  const XPEACH = "FFE6D3", SOFTPEACH = "FFFAF5";

  // Website only header (light) and the raised Complete card (shadow, orange outline, navy header)
  card(s, C1X, 0.64, C1W, 0.6, ICE);
  box(s, [
    { text: P1.name, options: { fontSize: 16, bold: true, color: NAVY, breakLine: true } },
    { text: P1.price, options: { fontSize: 24, bold: true, color: NAVY, fontFace: "Cambria" } },
  ], { x: C1X, y: 0.64, w: C1W, h: 0.6, align: "center", valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: C2X, y: cardTop, w: C2W, h: cardBot - cardTop, rectRadius: 0.1, fill: { color: SOFTPEACH }, line: { color: AMBER, width: 2 }, shadow: { type: "outer", blur: 10, offset: 3, angle: 90, color: "000000", opacity: 0.22 } });
  s.addShape(pres.shapes.RECTANGLE, { x: C2X + 0.015, y: yHead, w: C2W - 0.03, h: yEnd - yHead + 0.05, fill: { color: XPEACH }, line: { type: "none" } });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: C2X, y: cardTop, w: C2W, h: 0.8, rectRadius: 0.1, fill: { color: NAVY }, line: { color: AMBER, width: 2 } });
  s.addShape(pres.shapes.RECTANGLE, { x: C2X + 0.015, y: cardTop + 0.4, w: C2W - 0.03, h: 0.4, fill: { color: NAVY }, line: { type: "none" } });
  box(s, [
    { text: P2.name, options: { fontSize: 17, bold: true, color: AMBER, breakLine: true } },
    { text: P2.price, options: { fontSize: 26, bold: true, color: WHITE, fontFace: "Cambria" } },
  ], { x: C2X, y: cardTop + 0.13, w: C2W, h: 0.67, align: "center", valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: C2X + 0.25, y: cardTop - 0.15, w: C2W - 0.5, h: 0.28, rectRadius: 0.14, fill: { color: AMBER }, line: { color: WHITE, width: 1.5 } });
  s.addImage({ data: await ic(fa.FaStar, NAVY), x: C2X + 0.42, y: cardTop - 0.08, w: 0.14, h: 0.14 });
  box(s, "BEST VALUE", { x: C2X + 0.56, y: cardTop - 0.15, w: C2W - 0.86, h: 0.28, fontSize: 13, bold: true, color: NAVY, align: "center", valign: "middle", charSpacing: 1 });

  // The strip that opens the extras block, across all three columns
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: LX, y: yHead, w: C2X + C2W - LX, h: HH, rectRadius: 0.05, fill: { color: NAVY }, line: { color: NAVY } });
  s.addImage({ data: await ic(fa.FaPlus, AMBER), x: LX + 0.12, y: yHead + 0.07, w: 0.14, h: 0.14 });
  box(s, "COMPLETE PACKAGE EXTRAS", { x: TX, y: yHead, w: 3.6, h: HH, fontSize: 13, bold: true, color: WHITE, valign: "middle", charSpacing: 2 });
  box(s, "Not included", { x: C1X, y: yHead, w: C1W, h: HH, fontSize: 13, color: "AFC0D8", align: "center", valign: "middle" });
  s.addImage({ data: await ic(fa.FaCheckCircle, AMBER), x: C2X + 0.36, y: yHead + 0.065, w: 0.15, h: 0.15 });
  box(s, "ALL INCLUDED", { x: C2X + 0.5, y: yHead, w: C2W - 0.75, h: HH, fontSize: 13, bold: true, color: AMBER, align: "center", valign: "middle", charSpacing: 1 });

  // Rows: icon, label, Website only value, Complete value
  const sep = (x, w, y, color) => s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: 0.75 } });
  for (let i = 0; i < rows.length; i++) {
    const [label, v1, v2, Comp] = rows[i];
    const y = rowY(i), extra = i >= SPLIT;
    if (extra) {
      const d = 0.2;
      s.addShape(pres.shapes.OVAL, { x: LX + 0.08, y: y + (RH - d) / 2, w: d, h: d, fill: { color: AMBER }, line: { color: AMBER } });
      s.addImage({ data: await ic(Comp, WHITE), x: LX + 0.08 + 0.05, y: y + (RH - d) / 2 + 0.05, w: 0.1, h: 0.1 });
    } else {
      s.addImage({ data: await ic(Comp, "7A8BA6"), x: LX + 0.11, y: y + (RH - 0.14) / 2, w: 0.14, h: 0.14 });
    }
    box(s, label, { x: TX, y, w: C1X - TX - 0.05, h: RH, fontSize: 14, color: INK, valign: "middle" });
    for (const [v, x, w, hi] of [[v1, C1X, C1W, false], [v2, C2X, C2W, true]]) {
      if (v === Y) { const d = hi ? 0.18 : 0.16; s.addImage({ data: await ic(fa.FaCheckCircle, GREEN), x: x + (w - d) / 2, y: y + (RH - d) / 2, w: d, h: d }); }
      else if (v === N) s.addImage({ data: await ic(fa.FaTimes, "AEB6C2"), x: x + (w - 0.12) / 2, y: y + (RH - 0.12) / 2, w: 0.12, h: 0.12 });
      else box(s, v, { x, y, w, h: RH, fontSize: 14, bold: true, color: hi ? RUST : NAVY, align: "center", valign: "middle" });
    }
    const last = i === SPLIT - 1 || i === rows.length - 1;
    if (!last) { sep(LX, C1X + C1W - LX, y + RH, "E5E7EB"); sep(C2X + 0.12, C2W - 0.24, y + RH, extra ? "F5C9A8" : "F3E3D6"); }
  }

  // Value band: "Only ₹5,000 more" (D80)
  const bandY = cardBot + 0.08, bandH = 0.32;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: LX, y: bandY, w: 9, h: bandH, rectRadius: 0.06, fill: { color: PEACH }, line: { color: AMBER, width: 1 } });
  box(s, [
    // "Worth over ₹15,000": Amit's add-on prices if bought later (D80, commercial.md § Add-on prices): 4,500 + 4,999 + 1,500 + 1,500 + 1,000 + 1,000 + 1,000 = 15,499.
    { text: `Only ${inr(P2.amount - P1.amount)} more `, options: { bold: true, color: RUST } },
    { text: "for extras worth ", options: { color: INK } },
    { text: "over ₹15,000", options: { bold: true, color: RUST } },
    { text: " if added later: 3 pages, Google search, phone alerts, visitor recordings.", options: { color: INK } },
  ], { x: LX + 0.1, y: bandY, w: 8.85, h: bandH, fontSize: 13, valign: "middle" });
  box(s, [
    { text: "Both plans: ", options: { bold: true, color: NAVY } },
    { text: "30-minute staff training.  No GST.  Pay half to start, half at launch.", options: { color: GREY } },
  ], { x: LX, y: bandY + bandH + 0.05, w: 9, h: 0.22, fontSize: 13, valign: "middle" });

  // 4. 3-year cost
  s = pres.addSlide({ masterName: "Content" });
  T(s, "What you pay over 3 years");
  box(s, `Your current hosting costs about ${inr(HOSTING_PM)} a month. My website does not need paid hosting.`, { x: 0.5, y: 1.05, w: 9, h: 0.4, fontSize: 18 });
  box(s, "Total cost for 3 years:", { x: 0.5, y: 1.55, w: 9, h: 0.32, fontSize: 16, bold: true, color: GREY });
  const host3 = HOSTING_PM * 36;
  const bars = [[P1.name, P1.amount, NAVY], [P2.name, P2.amount, AMBER], ["A website on paid hosting", host3, "B5C3D9"]];
  const barX = 3.0, barW = 3.5, maxV = host3;
  bars.forEach((b, i) => {
    const y = 1.97 + i * 0.68, w = barW * b[1] / maxV;
    box(s, b[0], { x: 0.5, y, w: 2.4, h: 0.58, fontSize: 17, bold: true, color: i === 1 ? RUST : C.text2, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: barX, y, w, h: 0.58, fill: { color: b[2] }, line: { color: b[2] } });
    if (i < 2) box(s, inr(b[1]), { x: barX + w + 0.15, y, w: 2.0, h: 0.58, fontSize: 22, bold: true, color: i === 1 ? RUST : NAVY, valign: "middle" });
    else box(s, [
      { text: inr(b[1]) + " hosting alone", options: { fontSize: 19, bold: true, color: NAVY, breakLine: true } },
      { text: "website price is extra", options: { fontSize: 15, color: GREY } },
    ], { x: barX + w + 0.15, y: y - 0.04, w: 2.9, h: 0.66, valign: "middle" });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.07, w: 9, h: 0.55, rectRadius: 0.08, fill: { color: NAVY }, line: { color: NAVY } });
  box(s, [
    { text: "₹0 hosting bill.  ", options: { color: AMBER } },
    { text: `You save about ${inr(HOSTING_PM * 12)} every year on hosting.`, options: { color: WHITE } },
  ], { x: 0.5, y: 4.07, w: 9, h: 0.55, fontSize: 20, bold: true, align: "center", valign: "middle" });
  box(s, `Hosting: about ${inr(HOSTING_PM)} a month × 36 months = ${inr(host3)}. Domain renewal (GoDaddy or Hostinger) is paid in every case, so it is left out.`, { x: 0.5, y: 4.68, w: 9, h: 0.48, fontSize: 13, color: GREY });

  // 5. After launch
  s = pres.addSlide({ masterName: "Content" });
  T(s, "After launch: no yearly contract needed");
  card(s, 0.5, 1.12, 4.35, 3.5);
  await iconDot(s, fa.FaCheck, 0.72, 1.27, 0.5, GREEN);
  box(s, "Free", { x: 1.35, y: 1.27, w: 3.3, h: 0.5, fontSize: 22, bold: true, color: C.text2, valign: "middle" });
  box(s, ticks(["Hosting, every year", "Your team's changes, even unlimited new service and project pages", "Fixes if something I built stops working (first 3 months)", "Security padlock (https)"], INK), { x: 0.72, y: 1.95, w: 3.95, h: 2.6, fontSize: 17, paraSpaceAfter: 8 });
  card(s, 5.15, 1.12, 4.35, 3.5, NAVY);
  await iconDot(s, fa.FaRupeeSign, 5.37, 1.27, 0.5, AMBER);
  box(s, "You pay only when needed", { x: 6.0, y: 1.27, w: 3.4, h: 0.5, fontSize: 19, bold: true, color: AMBER, valign: "middle" });
  box(s, [
    "Domain renewal (GoDaddy or Hostinger), as today",
    "A small change you ask me for: ₹500 (Complete package: free for 3 months)",
    "A new kind of page (like Careers): ₹1,500",
    "Bigger work: I tell you the price first",
  ].map((t, j, a) => ({ text: t, options: { bullet: { indent: 18 }, breakLine: j < a.length - 1 } })), { x: 5.37, y: 1.95, w: 3.95, h: 2.6, fontSize: 16, color: WHITE, paraSpaceAfter: 6 });
  box(s, "Small change = one job you can't do yourself on the admin page, like adding a new section.", { x: 0.5, y: 4.7, w: 9, h: 0.4, fontSize: 15, italic: true, color: GREY, valign: "middle" });

  // 6. Simple terms
  s = pres.addSlide({ masterName: "Content" });
  T(s, "Simple terms");
  const terms = [
    ["Payment", "Half to start, half when the website goes live. We sign a short agreement first."],
    ["Fully yours", "After full payment, the website and all logins are moved to your company's name."],
    ["Your content", "You send the text, photos and logo. If they come late, the launch moves later."],
    ["Changes before launch", "You send your changes in one list, I make them all. Website only: 1 list. Complete: 2."],
    ["Footer credit", "A small “Designed by LiteMind Studio” line at the bottom. To remove it: ₹1,500, once."],
    ["Price", `No GST on my price. This offer is valid till ${D.offerTill.replace(/ /g, "\u00a0")}.`],
  ];
  terms.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2), hi = i === 5;
    const x = 0.5 + col * 4.6, y = 1.05 + row * 1.38;
    card(s, x, y, 4.4, 1.3, hi ? NAVY : ICE);
    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: y + 0.14, w: 0.42, h: 0.42, fill: { color: hi ? AMBER : NAVY }, line: { color: hi ? AMBER : NAVY } });
    box(s, String(i + 1), { x: x + 0.15, y: y + 0.14, w: 0.42, h: 0.42, fontSize: 15, bold: true, color: WHITE, align: "center", valign: "middle" });
    box(s, t[0], { x: x + 0.72, y: y + 0.12, w: 3.55, h: 0.36, fontSize: 18, bold: true, color: hi ? AMBER : C.text2, valign: "middle" });
    box(s, t[1], { x: x + 0.72, y: y + 0.5, w: 3.58, h: 0.78, fontSize: 15, color: hi ? WHITE : INK });
  });

  // 7. Next steps
  s = pres.addSlide({ masterName: "Dark" });
  box(s, "NEXT STEPS", { x: 0.6, y: 0.5, w: 8, h: 0.4, fontSize: 16, bold: true, color: AMBER, charSpacing: 3 });
  box(s, [
    "Choose your plan",
    "Pay the first half, and I start work",
    "Send your logo, photos and project details",
    "Check the full website on a test link",
    "Website goes live on ssoi.co.in, and you pay the second half",
  ].map((t, j, a) => ({ text: t, options: { bullet: { type: "number", indent: 26 }, breakLine: j < a.length - 1 } })), { x: 0.6, y: 1.0, w: 5.4, h: 2.6, fontSize: 20, color: WHITE, paraSpaceAfter: 8 });
  box(s, "About 4 weeks from the day I get your content.", { x: 0.6, y: 3.75, w: 5.4, h: 0.4, fontSize: 17, italic: true, color: AMBER });
  card(s, 6.3, 1.0, 3.2, 2.1, STEEL);
  box(s, [
    { text: D.contactName, options: { bold: true, fontSize: 18, breakLine: true } },
    { text: D.phone, options: { breakLine: true } },
    { text: D.email, options: { breakLine: true } },
    { text: D.web },
  ], { x: 6.5, y: 1.2, w: 2.95, h: 1.75, fontSize: 15, color: WHITE, paraSpaceAfter: 8 });
  box(s, "Thank you", { x: 0.6, y: 4.2, w: 5, h: 0.75, fontSize: 34, bold: true, color: WHITE, fontFace: "Cambria" });
  s.addImage({ path: __dirname + "/brand/litemind-lockup-horizontal-reversed-1280.png", x: 6.55, y: 4.2, w: 2.4, h: 0.6, altText: "LiteMind Studio logo" });

  const out = process.argv[2] || "SSOI-Website-Proposal-Revised.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("wrote", out);
})();
