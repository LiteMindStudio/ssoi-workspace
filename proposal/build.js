const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const fs = require("fs");
const JSZip = require("jszip");

// Local replacement for the old cloud-only apply_theme.js: writes our colours and
// fonts into ppt/theme/theme1.xml so scheme colours (title navy etc.) come out right.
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

// ---- Editable details (placeholders until confirmed) ----
const D = {
  from: process.env.FROM || "Amit  |  LiteMind Studio",
  contactName: process.env.CNAME || "Amit, LiteMind Studio",
  phone: process.env.PHONE || "WhatsApp: +91-9205142770",
  email: process.env.EMAIL || "amit@litemindstudio.com",
  web: process.env.WEB || "litemindstudio.com",
  gst: process.env.GST || "No GST applicable.",
  date: "December 2026",
  offerTill: process.env.OFFER || "31 December 2026",
  validity: "Quote valid for 15 days",
};
const DEMO_URL = "https://ssoi-website.litemindstudio.workers.dev/";
const DEMO_HOST = "ssoi-website.litemindstudio.workers.dev";

// Colours: navy family matches the website navy (#12294D, D68). The LiteMind logo PNGs keep their own navy.
const NAVY = "12294D", STEEL = "224474", AMBER = "EE6C2A", ICE = "EEF2F8", INK = "1F2937", GREY = "6B7280", WHITE = "FFFFFF";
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
  pres.title = "Website Revamp Proposal - AD Structural Solutions";
  pres.author = D.contactName;
  const C = pres.SchemeColor;

  pres.defineSlideMaster({
    title: "Dark", background: { color: NAVY },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.6, w: 8.8, h: 1.4, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria", valign: "bottom" }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "Content", background: { color: WHITE },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.75, fontSize: 30, bold: true, color: C.text2, fontFace: "Cambria", valign: "middle", margin: 0 }, text: "" } },
      { image: { path: __dirname + "/brand/litemind-lockup-horizontal-color-1280.png", x: 7.75, y: 5.17, w: 1.0, h: 0.25 } },
      { text: { text: "AD Structural Solutions  |  New Website Proposal", options: { x: 0.5, y: 5.2, w: 6, h: 0.3, fontSize: 10, color: GREY, margin: 0 } } },
    ],
    // logo added below
    slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: GREY, align: "right" },
  });

  const T = (s, text) => s.addText(text, { placeholder: "title" });
  const box = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontSize: 14, color: C.text1, valign: "top", margin: 0 }, o));
  const card = (s, x, y, w, h, fill = ICE) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill } });
  async function iconDot(s, Comp, x, y, d = 0.5, bg = NAVY) {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg } });
    s.addImage({ data: await icon(Comp), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  }

  // 1. Cover
  pres.addSection({ title: "Intro" });
  let s = pres.addSlide({ masterName: "Dark", sectionTitle: "Intro" });
  box(s, "NEW WEBSITE PROPOSAL AND PRICE QUOTE", { x: 0.6, y: 1.05, w: 8, h: 0.4, fontSize: 14, bold: true, color: AMBER, charSpacing: 3 });
  T(s, "A new website that shows your years of work");
  box(s, `For AD Structural Solutions (OPC) Pvt. Ltd.\nPrepared by ${D.from}  |  ${D.date}`, { x: 0.6, y: 3.4, w: 8, h: 0.8, fontSize: 16, color: "C5D0E0" });
  s.addImage({ path: __dirname + "/brand/litemind-lockup-horizontal-reversed-1280.png", x: 0.6, y: 4.35, w: 2.4, h: 0.6, altText: "LiteMind Studio logo" });
  const bl = (arr) => arr.map((t, j, a) => ({ text: t, options: { bullet: true, breakLine: j < a.length - 1 } }));
  const blTight = (arr) => arr.map((t, j, a) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < a.length - 1 } }));
  const RUST = "B64A14";

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.6, y: 4.4, w: 3.8, h: 0.55, rectRadius: 0.12, fill: { color: AMBER }, line: { color: AMBER } });
  box(s, "Pay once.  \u20b90 server cost every year.", { x: 5.6, y: 4.4, w: 3.8, h: 0.55, fontSize: 15, bold: true, color: NAVY, align: "center", valign: "middle" });

  // 2. Current site
  pres.addSection({ title: "Current site" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Current site" });
  T(s, "A few quick fixes your website needs");
  box(s, "These are common on unfinished template websites. What a visitor sees today:", { x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 13 });
  // Lead item: only the home page opens (full-width, navy)
  card(s, 0.5, 1.45, 9, 0.98, NAVY);
  box(s, "Only the home page opens", { x: 0.7, y: 1.53, w: 5.3, h: 0.26, fontSize: 12, bold: true, color: AMBER });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 1.83, w: 5.3, h: 0.5, rectRadius: 0.05, fill: { color: WHITE }, line: { color: "D3DCE9", width: 0.75 } });
  box(s, "About, Services, each test page, Projects, Contact: all show the home page again", { x: 0.8, y: 1.83, w: 5.1, h: 0.5, fontSize: 10, italic: true, color: INK, valign: "middle", fontFace: "Courier New" });
  box(s, "So visitors can't reach a contact page, and Google sees only one page.", { x: 6.25, y: 1.53, w: 3.1, h: 0.8, fontSize: 13, bold: true, color: WHITE, valign: "middle" });
  // Two smaller items (v13: spelling slips and logo popup left out, D59)
  const issues = [
    ["Template sample text", "“There are many variations of passages orem psum...”", "Also 8 sample reviews and an empty “Our Best Work”"],
    ["Social media icons", "5 icons in the top bar", "Clicking them goes nowhere"],
  ];
  for (let i = 0; i < 2; i++) {
    const x = 0.5 + i * 4.6, y = 2.55;
    card(s, x, y, 4.4, 1.42);
    box(s, issues[i][0], { x: x + 0.15, y: y + 0.08, w: 4.1, h: 0.25, fontSize: 11, bold: true, color: GREY });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: y + 0.36, w: 4.1, h: 0.5, rectRadius: 0.05, fill: { color: WHITE }, line: { color: "D3DCE9", width: 0.75 } });
    box(s, issues[i][1], { x: x + 0.25, y: y + 0.36, w: 3.9, h: 0.5, fontSize: 10, italic: true, color: INK, valign: "middle", fontFace: "Courier New" });
    box(s, issues[i][2], { x: x + 0.15, y: y + 0.95, w: 4.1, h: 0.4, fontSize: 12, bold: true, color: RUST, valign: "middle" });
  }
  // Positive close: real strengths are hidden
  card(s, 0.5, 4.1, 9, 0.88, "FDEFE6");
  await iconDot(s, fa.FaStar, 0.7, 4.29, 0.5, AMBER);
  box(s, [
    { text: "Your real strengths are hidden today.  ", options: { bold: true, color: NAVY } },
    { text: "Your own site photos, your client logos, and your work for NHAI, RVNL, Indian Railways, IRCON and others. The new site puts them first, where builders and consultants will see them.", options: { color: INK } },
  ], { x: 1.4, y: 4.14, w: 7.95, h: 0.8, fontSize: 12, valign: "middle" });

  // 2b. Speed and Google score
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Current site" });
  T(s, "Speed and Google score: today vs new site");
  box(s, "Google checks speed and quality when deciding which websites to show first. I tested your current site and your new home page demo with Google's own tool.", { x: 0.5, y: 1.0, w: 9, h: 0.5, fontSize: 12.5 });
  const cols = ["Speed", "Easy to use", "Good practices", "Google search"];
  const cx = [2.55, 3.33, 4.11, 4.89];
  cols.forEach((c, k) => box(s, c, { x: cx[k] - 0.05, y: 1.5, w: 0.78, h: 0.4, fontSize: 9, bold: true, color: GREY, align: "center", valign: "bottom" }));
  const rowsS = [
    ["Your site today, mobile", [58, 79, 88, 62], false],
    ["Your site today, desktop", [48, 79, 92, 62], false],
    ["Your new site (demo), mobile", [100, 100, 100, 69], true],
    ["Your new site (demo), desktop", [100, 100, 100, 69], true],
  ];
  rowsS.forEach((r, i) => {
    const y = 1.97 + i * 0.5;
    card(s, 0.5, y, 5.2, 0.44, r[2] ? "E7F6EC" : ICE);
    box(s, r[0], { x: 0.62, y, w: 1.95, h: 0.44, fontSize: 10.5, bold: r[2], color: C.text2, valign: "middle" });
    r[1].forEach((v, k) => {
      const col = v >= 90 ? "0C8A3E" : v >= 50 ? "C2560C" : "C0262D";
      s.addShape(pres.shapes.OVAL, { x: cx[k] + 0.18, y: y + 0.03, w: 0.38, h: 0.38, fill: { color: WHITE }, line: { color: col, width: 2.25 } });
      box(s, r[2] && k === 3 ? v + "*" : String(v), { x: cx[k] + 0.1, y: y + 0.03, w: 0.54, h: 0.38, fontSize: 10.5, bold: true, color: col, align: "center", valign: "middle" });
    });
  });
  box(s, "* 69 only because the test link is hidden from Google on purpose, so nobody finds an unfinished site. I switch this off at launch.", { x: 0.5, y: 3.97, w: 5.2, h: 0.42, fontSize: 9.5, italic: true, color: GREY });
  // Proof: Google's report for the demo
  s.addShape(pres.shapes.RECTANGLE, { x: 5.95, y: 1.75, w: 3.55, h: 1.36, fill: { color: WHITE }, line: { color: "D3DCE9", width: 1 }, shadow: { type: "outer", blur: 4, offset: 1.5, angle: 90, color: "000000", opacity: 0.15 } });
  s.addImage({ path: __dirname + "/shots/psi-demo-mobile.png", x: 6.05, y: 1.85, w: 3.35, h: 1.154, altText: "Google PageSpeed Insights report for the new home page demo: 100 performance, 100 accessibility, 100 best practices, 69 SEO" });
  box(s, "Google's report for your new home page on a phone. The computer result is the same.", { x: 5.95, y: 3.17, w: 3.55, h: 0.45, fontSize: 9.5, italic: true, color: GREY, align: "center" });
  card(s, 0.5, 4.42, 9, 0.42, NAVY);
  box(s, [{ text: "Target was 90+.  ", options: { color: AMBER, bold: true } }, { text: "Your new home page already scores 100 for speed on both phone and computer.", options: { color: WHITE, bold: true } }], { x: 0.7, y: 4.42, w: 8.6, h: 0.42, fontSize: 13, valign: "middle" });
  box(s, "Source: Google PageSpeed Insights (pagespeed.web.dev). Your site tested 2 Dec, new page 3 Dec 2026. Scores vary a little per run.", { x: 0.5, y: 4.88, w: 7.1, h: 0.28, fontSize: 9, color: GREY });

  // 3. Goals
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "What the new website will do for you");
  const goals = [
    [fa.FaShieldAlt, "Win trust in the first few seconds", "Your real numbers, certificates, approvals, client names and genuine reviews, right on the first screen."],
    [fa.FaPhoneAlt, "Bring you more enquiries", "Call, WhatsApp and Get a Quote buttons on every page, so a visitor can reach you in one tap."],
    [fa.FaEdit, "Easy for your office to update", "A simple admin page to change text, photos and projects yourself. No coding, no need to call anyone."],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.3, 2.85, 3.6);
    await iconDot(s, goals[i][0], x + 0.25, 1.55, 0.7, AMBER);
    box(s, goals[i][1], { x: x + 0.25, y: 2.45, w: 2.4, h: 0.8, fontSize: 17, bold: true, color: C.text2, fontFace: "Cambria" });
    box(s, goals[i][2], { x: x + 0.25, y: 3.3, w: 2.4, h: 1.5, fontSize: 13.5 });
  }

  // 4. Pages
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "Pages on your new website");
  const pages = [
    [fa.FaHome, "Home", "The first page visitors see: a sliding banner, your main tests, your key numbers and a quick enquiry form."],
    [fa.FaBuilding, "About Us", "Your journey, your leadership team, and your certificates and approval letters."],
    [fa.FaVial, "Services", "One page for each test (pile load test, pile integrity test, etc.): what it is, when it is needed, how you do it."],
    [fa.FaImages, "Projects", "Photos and details of your completed work. Visitors can filter by type of test or by city."],
    [fa.FaHandshake, "Clients", "Logos of the companies you have worked with. This builds trust quickly."],
    [fa.FaNewspaper, "News and Articles", "Optional. Site photos, company news and short technical notes. Helps you show up on Google."],
    [fa.FaTools, "Equipment", "Your testing instruments (PDA, PIT, CSL and others) with photos, so clients see you have the right tools."],
    [fa.FaPhoneAlt, "Contact / Get a Quote", "Enquiry form, phone numbers, WhatsApp button and your office location on Google Maps."],
  ];
  for (let i = 0; i < 8; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6, y = 1.15 + row * 0.98;
    card(s, x, y, 4.4, 0.88);
    await iconDot(s, pages[i][0], x + 0.15, y + 0.19, 0.5, i === 0 ? AMBER : NAVY);
    box(s, pages[i][1], { x: x + 0.8, y: y + 0.08, w: 3.45, h: 0.28, fontSize: 13, bold: true, color: C.text2 });
    box(s, pages[i][2], { x: x + 0.8, y: y + 0.36, w: 3.5, h: 0.5, fontSize: 10.5 });
  }

  // 5. Home page look
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "Your new home page is ready to see");
  // Desktop screenshot in a simple browser frame
  const dx = 0.5, dy = 1.12, dw = 5.2, dh = dw / 1.6;
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: dw, h: 0.2, fill: { color: "E5E7EB" }, line: { color: "D1D5DB", width: 0.75 } });
  ["F87171", "FBBF24", "34D399"].forEach((c, k) => s.addShape(pres.shapes.OVAL, { x: dx + 0.1 + k * 0.13, y: dy + 0.055, w: 0.09, h: 0.09, fill: { color: c }, line: { color: c } }));
  box(s, DEMO_HOST, { x: dx + 0.6, y: dy + 0.02, w: 3.4, h: 0.16, fontSize: 7, color: GREY, valign: "middle" });
  s.addImage({ path: __dirname + "/shots/demo-desktop.jpg", x: dx, y: dy + 0.2, w: dw, h: dh, altText: "Home page demo on a computer screen" });
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: dw, h: dh + 0.2, fill: { type: "none" }, line: { color: "D1D5DB", width: 0.75 }, shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "000000", opacity: 0.18 } });
  // Phone screenshot in a phone frame, overlapping the desktop's right edge
  const pw = 1.5, ph = pw * 2532 / 1170, px = 5.1, py = 1.4;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px - 0.07, y: py - 0.12, w: pw + 0.14, h: ph + 0.24, rectRadius: 0.16, fill: { color: "111827" }, line: { color: "111827" }, shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "000000", opacity: 0.25 } });
  s.addImage({ path: __dirname + "/shots/demo-phone.jpg", x: px, y: py, w: pw, h: ph, altText: "Home page demo on a phone" });
  // Right column: link, QR and what else is on the page
  const rx = 7.0, rw = 2.5;
  box(s, "On a computer", { x: dx, y: dy + dh + 0.27, w: 2, h: 0.25, fontSize: 10, bold: true, color: GREY });
  box(s, "On a phone", { x: px - 0.07, y: py + ph + 0.17, w: pw + 0.14, h: 0.25, fontSize: 10, bold: true, color: GREY, align: "center" });
  box(s, "Try it on your phone", { x: rx, y: 1.1, w: rw, h: 0.32, fontSize: 14, bold: true, color: C.text2 });
  s.addImage({ path: __dirname + "/shots/qr-demo.png", x: rx, y: 1.47, w: 1.15, h: 1.15, altText: "QR code for the home page demo test link" });
  box(s, "Point your phone camera at this code, or tap the link below.", { x: rx + 1.25, y: 1.5, w: 1.25, h: 0.9, fontSize: 9.5, color: GREY });
  box(s, [{ text: DEMO_HOST, options: { hyperlink: { url: DEMO_URL, tooltip: "Open the home page demo" }, color: RUST, bold: true } }], { x: rx, y: 2.68, w: rw, h: 0.25, fontSize: 9.5 });
  box(s, "A test link for now. At launch the site moves to ssoi.co.in.", { x: rx, y: 2.93, w: rw, h: 0.35, fontSize: 8.5, italic: true, color: GREY });
  box(s, blTight(["Made for you, with photos from your current website", "Scroll down to see your client logos, all 12 tests, certificates, projects and an enquiry form", "Anything marked “Sample” just shows where your real details will go"]), { x: rx, y: 3.38, w: rw, h: 1.6, fontSize: 10, paraSpaceAfter: 4 });

  // 5b. Admin page (v13): real screenshot of the site's admin page with the demo content
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "Update your website yourself");
  const ax = 0.5, ay = 1.12, aw = 5.6, ah = aw / 1.6;
  s.addShape(pres.shapes.RECTANGLE, { x: ax, y: ay, w: aw, h: 0.2, fill: { color: "E5E7EB" }, line: { color: "D1D5DB", width: 0.75 } });
  ["F87171", "FBBF24", "34D399"].forEach((c, k) => s.addShape(pres.shapes.OVAL, { x: ax + 0.1 + k * 0.13, y: ay + 0.055, w: 0.09, h: 0.09, fill: { color: c }, line: { color: c } }));
  box(s, "Your admin page", { x: ax + 0.6, y: ay + 0.02, w: 3.4, h: 0.16, fontSize: 7, color: GREY, valign: "middle" });
  s.addImage({ path: __dirname + "/shots/admin-banner.jpg", x: ax, y: ay + 0.2, w: aw, h: ah, altText: "The website's admin page: editing a home page banner slide (headline, text and photo)" });
  s.addShape(pres.shapes.RECTANGLE, { x: ax, y: ay, w: aw, h: ah + 0.2, fill: { type: "none" }, line: { color: "D1D5DB", width: 0.75 }, shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "000000", opacity: 0.18 } });
  const adm = [
    [fa.FaEdit, "Change any text", "Click, type and press Save. The website updates by itself in a few minutes."],
    [fa.FaImage, "Change photos", "Upload a new site photo. It is resized automatically, so pages stay fast."],
    [fa.FaPlusCircle, "Add new projects", "Fill a simple form and press Save. New projects, tests and client logos appear on the website."],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 1.12 + i * 1.07;
    await iconDot(s, adm[i][0], 6.4, y, 0.45, i === 0 ? AMBER : NAVY);
    box(s, adm[i][1], { x: 7.0, y: y + 0.02, w: 2.5, h: 0.3, fontSize: 13, bold: true, color: C.text2 });
    box(s, adm[i][2], { x: 7.0, y: y + 0.34, w: 2.5, h: 0.66, fontSize: 10.5 });
  }
  box(s, "Real screenshot of your new website's admin page, with your demo content. Only people you give a login can make changes. I train your staff at launch (30 minutes).", { x: 6.4, y: 4.32, w: 3.1, h: 0.6, fontSize: 9, italic: true, color: GREY });

  // 6. How built
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "How it's built, and why it saves money");
  box(s, "I will build a modern, fast static website: no server, and no monthly hosting fee. It will be hosted on Cloudflare, run by one of the world's largest internet companies. Its free plan includes unlimited visitors.", { x: 0.5, y: 1.1, w: 9, h: 0.75, fontSize: 13.5 });
  const tech = [
    [fa.FaRupeeSign, "Pay once", "\u20b90 server cost every year. You only keep renewing your domain, as you do today."],
    [fa.FaBolt, "Opens fast", "Your home page demo scores 100 out of 100 for speed on Google's test. Google prefers fast websites."],
    [fa.FaLock, "Safe", "There is no plugin or database that hackers can attack, and nothing to update every month."],
    [fa.FaKey, "Fully yours", "After the final payment, the website, files and logins move to your company's name."],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.3;
    card(s, x, 2.0, 2.1, 2.65);
    await iconDot(s, tech[i][0], x + 0.2, 2.2, 0.55, STEEL);
    box(s, tech[i][1], { x: x + 0.2, y: 2.9, w: 1.75, h: 0.4, fontSize: 16, bold: true, color: C.text2, fontFace: "Cambria" });
    box(s, tech[i][2], { x: x + 0.2, y: 3.35, w: 1.75, h: 1.25, fontSize: 12 });
  }
  box(s, "Source: developers.cloudflare.com/workers/static-assets/billing-and-limitations (static website requests are \"free and unlimited\"), checked 29 Nov 2026.", { x: 0.5, y: 4.8, w: 9, h: 0.3, fontSize: 9.5, color: GREY });

  // 7. Packages
  pres.addSection({ title: "Pricing" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Choose your package");
  const pk = [
    ["Starter", "₹22,499", "₹18,999", "15% launch discount", "Ready-made WordPress design", ["Up to 6 pages", "Small changes to the design", "You can edit text and photos", "Contact form and WhatsApp button", "1 round of changes", "Yearly hosting bill extra (approx. ₹5,400 + GST)"]],
    ["Growth", "₹29,499", "₹24,999", "15% launch discount", "Custom design + easy admin page", ["Up to 15 pages, every service", "Custom design, like your references", "Edit projects and news yourself", "Enquiries by email and WhatsApp, all saved in your Google Sheet", "Google search setup", "2 rounds of changes"]],
    ["Enterprise", "₹64,999", "₹54,999", "15% launch discount", "Custom website + software", ["Up to 25 pages", "Videos and advanced animations", "Instant enquiry alerts + AI chat assistant", "Login page for clients to download test reports", "3 rounds of changes", "Yearly server bill extra (approx. ₹12,000 + GST)"]],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 3.05, rec = i === 1;
    const fill = rec ? NAVY : ICE, fg = rec ? WHITE : INK, hd = rec ? AMBER : NAVY;
    card(s, x, 1.1, 2.85, 3.6, fill);
    if (rec) {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 1.45, y: 1.22, w: 1.28, h: 0.3, rectRadius: 0.06, fill: { color: AMBER }, line: { color: AMBER } });
      box(s, "MOST POPULAR", { x: x + 1.45, y: 1.22, w: 1.28, h: 0.3, fontSize: 10, bold: true, color: NAVY, align: "center", valign: "middle" });
    }
    box(s, pk[i][0], { x: x + 0.2, y: 1.25, w: 1.3, h: 0.32, fontSize: 15, bold: true, color: hd });
    box(s, [{ text: pk[i][1], options: { strike: "sngStrike", color: rec ? "93A6C2" : GREY, fontSize: 13 } }, { text: "   " + pk[i][3], options: { bold: true, color: rec ? AMBER : RUST, fontSize: 11 } }], { x: x + 0.2, y: 1.6, w: 2.5, h: 0.28 });
    box(s, pk[i][2], { x: x + 0.2, y: 1.88, w: 2.5, h: 0.5, fontSize: 26, bold: true, color: rec ? WHITE : NAVY, fontFace: "Cambria" });
    box(s, pk[i][4], { x: x + 0.2, y: 2.38, w: 2.5, h: 0.28, fontSize: 11, italic: true, color: rec ? "C5D0E0" : GREY });
    box(s, bl(pk[i][5]), { x: x + 0.2, y: 2.7, w: 2.5, h: 1.95, fontSize: 10.5, color: fg, paraSpaceAfter: 2 });
    if (rec) {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 4.22, w: 2.55, h: 0.38, rectRadius: 0.08, fill: { color: AMBER }, line: { color: AMBER } });
      box(s, "Pay once \u00b7 \u20b90 server cost yearly", { x: x + 0.15, y: 4.22, w: 2.55, h: 0.38, fontSize: 11.5, bold: true, color: NAVY, align: "center", valign: "middle" });
    }
  }
  box(s, [{ text: `Launch offer for referred clients: valid till ${D.offerTill}.  `, options: { bold: true, color: RUST } }, { text: "Growth is a one-time payment with no yearly server bill. Only your domain renewal (GoDaddy) and email fees continue, paid by you as today. AMC is optional. " + D.gst, options: { color: GREY } }], { x: 0.5, y: 4.76, w: 9, h: 0.4, fontSize: 9.5 });

  // 7b. Everything in Growth (v13, Amit 2 Dec: show how much comes with it). Every item must stay true for Growth.
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Everything you get with Growth");
  box(s, "One price, paid once. Items marked FREE come with the package at no extra cost.", { x: 0.5, y: 0.98, w: 9, h: 0.3, fontSize: 12, color: GREY });
  const inc = [
    [fa.FaDesktop, "Your website", [["Custom design, like your references"], ["Up to 15 pages, a page for every test"], ["Works on phones, tablets and computers"], ["Opens fast: your demo scores 100/100 on Google's speed test"], ["Secure padlock (https)", 1], ["Hosting, every year", 1]]],
    [fa.FaEnvelopeOpenText, "Your enquiries", [["Enquiry form on every page"], ["Email alert for every enquiry", 1], ["Every enquiry saved in your own Google Sheet", 1], ["“Send on WhatsApp”: the enquiry arrives typed out", 1], ["Call and WhatsApp buttons on every page"]]],
    [fa.FaEdit, "Easy to manage", [["Admin page: change text and photos yourself"], ["Add new projects and news yourself"], ["30-minute training for your staff", 1], ["2 rounds of changes"], ["Website and logins in your company's name"]]],
    [fa.FaSearch, "Google and support", [["Google search setup", 1], ["Monthly Google search reports for 3 months", 1], ["3 months of support after launch", 1], ["Company email setup (info@ssoi.co.in)", 1]]],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.28, rec = i === 1;
    card(s, x, 1.38, 2.16, 3.2, rec ? NAVY : ICE);
    await iconDot(s, inc[i][0], x + 0.15, 1.5, 0.42, rec ? AMBER : NAVY);
    box(s, inc[i][1], { x: x + 0.65, y: 1.5, w: 1.45, h: 0.42, fontSize: 12.5, bold: true, color: rec ? AMBER : NAVY, valign: "middle" });
    const runs = [];
    inc[i][2].forEach(([t, free], j, a) => {
      runs.push({ text: t, options: { bullet: { code: "2714", indent: 12 }, color: rec ? WHITE : INK } });
      if (free) runs.push({ text: "  FREE", options: { bold: true, color: rec ? AMBER : RUST, fontSize: 9 } });
      if (j < a.length - 1) runs[runs.length - 1].options.breakLine = true;
    });
    box(s, runs, { x: x + 0.15, y: 2.05, w: 1.92, h: 2.5, fontSize: 10.5, paraSpaceAfter: 4 });
  }
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.68, w: 9, h: 0.4, rectRadius: 0.08, fill: { color: AMBER }, line: { color: AMBER } });
  box(s, "All of this for ₹24,999, paid once  ·  ₹0 server cost every year", { x: 0.5, y: 4.68, w: 9, h: 0.4, fontSize: 13, bold: true, color: NAVY, align: "center", valign: "middle" });

  // 8. 3-year cost
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "What you really pay over 3 years");
  box(s, "The cheapest package today is not the cheapest over time, because of the yearly hosting bill.", { x: 0.5, y: 1.05, w: 9, h: 0.4, fontSize: 14 });
  // [name, website price, hosting per month (before GST)]. 3 years of hosting = monthly x 36 x 1.18 (18% GST).
  const inr = (n) => "₹" + n.toLocaleString("en-IN");
  const yrs = [["Starter", 18999, 449], ["Growth", 24999, 0], ["Enterprise", 54999, 999]].map(r => [r[0], r[1], Math.round(r[2] * 36 * 1.18)]);
  const maxV = Math.max(...yrs.map(r => r[1] + r[2])), barX = 2.0, barW = 5.6;
  yrs.forEach((r, i) => {
    const y = 1.75 + i * 0.95, total = r[1] + r[2], rec = i === 1;
    box(s, r[0], { x: 0.5, y, w: 1.4, h: 0.55, fontSize: 15, bold: true, color: rec ? RUST : C.text2, valign: "middle" });
    const w1 = barW * r[1] / maxV, w2 = barW * r[2] / maxV;
    s.addShape(pres.shapes.RECTANGLE, { x: barX, y, w: w1, h: 0.55, fill: { color: rec ? AMBER : NAVY }, line: { color: rec ? AMBER : NAVY } });
    if (w2 > 0) s.addShape(pres.shapes.RECTANGLE, { x: barX + w1, y, w: w2, h: 0.55, fill: { color: "B5C3D9" }, line: { color: "B5C3D9" } });
    box(s, inr(total), { x: barX + w1 + w2 + 0.12, y, w: 1.4, h: 0.55, fontSize: 16, bold: true, color: rec ? RUST : NAVY, valign: "middle" });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 2.0, y: 4.45, w: 0.2, h: 0.2, fill: { color: NAVY }, line: { color: NAVY } });
  box(s, "Website price", { x: 2.3, y: 4.42, w: 1.4, h: 0.26, fontSize: 11, color: GREY });
  s.addShape(pres.shapes.RECTANGLE, { x: 3.8, y: 4.45, w: 0.2, h: 0.2, fill: { color: "B5C3D9" }, line: { color: "B5C3D9" } });
  box(s, "3 years of hosting, with GST", { x: 4.1, y: 4.42, w: 2.6, h: 0.26, fontSize: 11, color: GREY });
  box(s, "Hosting as per Hostinger India renewal prices seen on 28–29 Nov 2026: web hosting Premium ₹449/month, VPS KVM 1 ₹999/month, both plus 18% GST (GST included in the totals above). Prices can change. Domain renewal not counted, as it is the same for all.", { x: 0.5, y: 4.72, w: 9, h: 0.4, fontSize: 9.5, color: GREY });

  // 9. Zero risk
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "You see it first, then you decide");
  const promise = [
    [fa.FaEye, "Free home page demo", "Your home page is already made and online. Open it on your phone and tell me what to change, before paying anything."],
    [fa.FaThumbsUp, "Pay only after you like it", "The first payment is due only after you approve the design. If you don't like it, you owe nothing."],
    [fa.FaKey, "Yours after final payment", "Website files and logins move to your company's name at handover. Your domain is already yours. No lock-in after that."],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.15, 2.85, 2.1);
    await iconDot(s, promise[i][0], x + 0.2, 1.33, 0.5, AMBER);
    box(s, promise[i][1], { x: x + 0.85, y: 1.33, w: 1.9, h: 0.5, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
    box(s, promise[i][2], { x: x + 0.2, y: 1.95, w: 2.5, h: 1.25, fontSize: 12 });
  }
  card(s, 0.5, 3.4, 9, 1.55, NAVY);
  box(s, "Free with the Growth package", { x: 0.75, y: 3.52, w: 5, h: 0.35, fontSize: 15, bold: true, color: AMBER });
  box(s, bl(["Google search setup, plus a one-page report each month for 3 months: pages on Google, times you showed up, clicks, top search words, speed score, enquiries", "3 months of free support after launch", "Company email setup (info@ssoi.co.in); mailbox fee paid by you to Google"]), { x: 0.75, y: 3.84, w: 5.5, h: 1.08, fontSize: 11, color: WHITE, paraSpaceAfter: 3 });
  box(s, "Built personally by Amit (LiteMind Studio): 11 years in business systems and automation, and 10+ web applications built and in daily use at companies. One person, start to finish.", { x: 6.4, y: 3.5, w: 2.95, h: 0.92, fontSize: 10.5, italic: true, color: "C5D0E0" });
  box(s, "Also available on request: Google Maps business listing setup.", { x: 6.4, y: 4.47, w: 2.9, h: 0.45, fontSize: 10.5, bold: true, color: AMBER });

  // 10. Scope
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Not in the price, and what I need");
  card(s, 0.5, 1.15, 4.35, 3.8);
  box(s, "Not included in the price", { x: 0.75, y: 1.3, w: 3.9, h: 0.35, fontSize: 15, bold: true, color: C.text2 });
  box(s, bl(["Content: all text, photos, logos, certificates and project details come from you. I place them neatly on the site.", "Brand-new page text: ₹500 per page. (I draft the 12 test pages from your current site, and you check them.)", "Making a new logo or changing your company colours.", "Buying paid photos or fonts from stock websites.", "Domain renewal (GoDaddy) and any paid email plan. You pay these directly.", "Hindi or Bengali version of the website.", "Changes beyond the agreed rounds, at ₹500 per hour."]), { x: 0.75, y: 1.72, w: 3.95, h: 3.15, fontSize: 11, paraSpaceAfter: 3 });
  card(s, 5.15, 1.15, 4.35, 3.8, NAVY);
  box(s, "Once you go ahead, I’ll need:", { x: 5.4, y: 1.3, w: 3.9, h: 0.35, fontSize: 15, bold: true, color: AMBER });
  box(s, bl(["Your logo file (best quality you have)", "Real numbers: projects done, piles tested, years, team size", "6 to 10 projects, with 2 to 4 site photos each", "Names of clients I can show, and your certificates and approval letters", "3 to 6 genuine reviews from clients", "Names, roles and photos of your key people", "Domain login, and the phone numbers and email to show"]), { x: 5.4, y: 1.72, w: 3.95, h: 3.15, fontSize: 11, color: WHITE, paraSpaceAfter: 3 });

  // 11. Timeline
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Timeline and payments");
  const steps = [
    ["Week 0", "Free demo", "Your home page is ready on a test link. You check it and tell me what to change.", "No payment"],
    ["Week 1 to 2", "Building all pages", "I build every page with your text and photos.", "40% advance"],
    ["Week 3", "You check everything", "You review the full site on a test link. I make your changes.", "40% after review"],
    ["Week 4", "Website goes live", "Site goes live on ssoi.co.in. I set up Google and train your staff (30 minutes).", "20% on launch"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 1.75, w: 7.9, h: 0, line: { color: "9CA3AF", width: 2 } });
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.3;
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.55, w: 0.4, h: 0.4, fill: { color: i === 0 ? AMBER : NAVY }, line: { color: WHITE, width: 2 } });
    box(s, steps[i][0], { x, y: 1.15, w: 2.1, h: 0.3, fontSize: 12, bold: true, color: GREY });
    card(s, x, 2.2, 2.1, 2.1);
    box(s, steps[i][1], { x: x + 0.15, y: 2.32, w: 1.85, h: 0.4, fontSize: 14, bold: true, color: C.text2 });
    box(s, steps[i][2], { x: x + 0.15, y: 2.75, w: 1.85, h: 1.45, fontSize: 12 });
    box(s, steps[i][3], { x, y: 4.42, w: 2.1, h: 0.35, fontSize: 14, bold: true, color: i === 0 ? RUST : NAVY, align: "center" });
  }
  box(s, `Example for Growth: ₹10,000 + ₹10,000 + ₹4,999.  ${D.gst}`, { x: 0.5, y: 4.85, w: 9, h: 0.3, fontSize: 10.5, color: GREY });

  // 11b. Key terms
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Key terms, in simple words");
  const terms = [
    ["Payments", "40% advance after you approve the demo and sign, 40% after you review the full site, 20% on launch."],
    ["Changes", "Rounds of changes as per your package (Growth: 2 rounds). Extra rounds, new pages or new features are quoted separately."],
    ["Ownership", "The website, code and content become yours after full payment. Until then they stay on my accounts. At handover I move them to your accounts and give you admin access."],
    ["Support plan", "The support plan covers the work I delivered. If someone else changes the code, fixing it is charged separately."],
    ["Footer credit", "A small “Designed by LiteMind Studio” line goes in the footer. It can be removed for a one-time ₹1,500."],
    ["Your content", "You provide all content (text, photos, logo, certificates, project details) on time and are responsible for its accuracy. Late content moves the launch date."],
    ["Validity", `This quote and the launch offer are valid till ${D.offerTill}. A simple written agreement is signed before the advance.`],
  ];
  for (let i = 0; i < 7; i++) {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 0.5 + col * 4.6, y = 1.1 + row * 0.95;
    card(s, x, y, 4.4, 0.85, i === 6 ? NAVY : ICE);
    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: y + 0.22, w: 0.4, h: 0.4, fill: { color: i === 6 ? AMBER : NAVY }, line: { color: i === 6 ? AMBER : NAVY } });
    box(s, String(i + 1), { x: x + 0.15, y: y + 0.22, w: 0.4, h: 0.4, fontSize: 12, bold: true, color: WHITE, align: "center", valign: "middle" });
    box(s, terms[i][0], { x: x + 0.7, y: y + 0.07, w: 3.55, h: 0.26, fontSize: 12.5, bold: true, color: i === 6 ? AMBER : C.text2 });
    box(s, terms[i][1], { x: x + 0.7, y: y + 0.33, w: 3.6, h: 0.5, fontSize: 10, color: i === 6 ? WHITE : INK });
  }
  box(s, "No GST applicable.", { x: 5.1, y: 4.05, w: 4.4, h: 0.3, fontSize: 11, color: GREY, italic: true });

  // 12. AMC
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Yearly support plan (AMC), optional");
  card(s, 0.5, 1.15, 3.6, 3.75, NAVY);
  box(s, "Pay monthly", { x: 0.8, y: 1.35, w: 3, h: 0.3, fontSize: 13, color: "C5D0E0" });
  box(s, [{ text: "₹600", options: { bold: true, fontSize: 24, color: WHITE } }, { text: " / month  =  ₹7,200 a year", options: { fontSize: 13, color: "C5D0E0" } }], { x: 0.8, y: 1.65, w: 3.2, h: 0.5, fontFace: "Cambria" });
  s.addShape(pres.shapes.LINE, { x: 0.8, y: 2.35, w: 3.0, h: 0, line: { color: STEEL, width: 1 } });
  box(s, "Pay yearly", { x: 0.8, y: 2.5, w: 3, h: 0.3, fontSize: 13, color: AMBER, bold: true });
  box(s, [{ text: "₹6,000", options: { bold: true, fontSize: 34, color: WHITE } }, { text: " / year", options: { fontSize: 13, color: "C5D0E0" } }], { x: 0.8, y: 2.8, w: 3.2, h: 0.65, fontFace: "Cambria" });
  box(s, "2 months free. You save ₹1,200.", { x: 0.8, y: 3.5, w: 3.1, h: 0.35, fontSize: 13, bold: true, color: AMBER });
  box(s, "Without a plan, changes are ₹500 per hour (minimum 1 hour).", { x: 0.8, y: 4.0, w: 3.1, h: 0.7, fontSize: 11, color: "C5D0E0", italic: true });
  card(s, 4.4, 1.15, 5.1, 3.75);
  await iconDot(s, fa.FaTools, 4.65, 1.35, 0.55, AMBER);
  box(s, "What the plan covers", { x: 5.35, y: 1.4, w: 4, h: 0.45, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
  box(s, bl(["Up to 2 hours of changes every month: new projects, photos, text", "Checking the website stays fast and working", "Monthly backup of your website", "If anything stops working, I fix it", "Help for your staff with the admin page"]), { x: 4.65, y: 2.1, w: 4.6, h: 2.6, fontSize: 13, paraSpaceAfter: 6 });

  // 13. Future
  pres.addSection({ title: "Next" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Next" });
  T(s, "After the website: all under one roof");
  const adds = [
    [fa.FaBell, "Instant enquiry alerts", "Each website enquiry pops up on your phone within seconds, on Telegram or WhatsApp, so your team can call back while the client is still keen.", "Starting ₹4,999"],
    [fa.FaRobot, "AI chat assistant", "Answers common questions on your website day and night, and takes the visitor's details.", "Starting ₹9,999"],
    [fa.FaProjectDiagram, "Your own business software (ERP)", "Enquiries, quotations, site schedules, test reports, staff and billing in one system built around how your office works. One part at a time.", "Price after a free discussion"],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 1.15 + i * 1.22;
    card(s, 0.5, y, 9, 1.08, i === 2 ? NAVY : ICE);
    await iconDot(s, adds[i][0], 0.72, y + 0.24, 0.6, i === 2 ? AMBER : STEEL);
    box(s, adds[i][1], { x: 1.55, y: y + 0.12, w: 5.2, h: 0.35, fontSize: 15, bold: true, color: i === 2 ? AMBER : C.text2 });
    box(s, adds[i][2], { x: 1.55, y: y + 0.48, w: 5.4, h: 0.55, fontSize: 11.5, color: i === 2 ? WHITE : INK });
    box(s, adds[i][3], { x: 7.1, y: y + 0.2, w: 2.2, h: 0.65, fontSize: 13, bold: true, color: i === 2 ? WHITE : NAVY, align: "right", valign: "middle" });
  }
  box(s, "Not part of the website price. Website clients get priority and a special rate on these. WhatsApp alerts use your company's own WhatsApp Business account with Meta: I set it up with you, and Meta charges a few paise per alert.", { x: 0.5, y: 4.74, w: 9, h: 0.44, fontSize: 10, color: GREY });

  // 14. Next steps
  s = pres.addSlide({ masterName: "Dark", sectionTitle: "Next" });
  box(s, "NEXT STEPS", { x: 0.6, y: 0.55, w: 8, h: 0.4, fontSize: 14, bold: true, color: AMBER, charSpacing: 3 });
  box(s, [
    { text: "1.  Open your free home page demo on your phone", options: { breakLine: true } },
    { text: "2.  Choose your package", options: { breakLine: true } },
    { text: "3.  Share your logo, photos and numbers", options: { breakLine: true } },
    { text: "4.  Pay 40% advance, and I start" },
  ], { x: 0.6, y: 1.05, w: 5.4, h: 2.0, fontSize: 18, color: WHITE, paraSpaceAfter: 8 });
  box(s, `Launch offer valid till ${D.offerTill}.`, { x: 0.6, y: 3.2, w: 5.3, h: 0.7, fontSize: 13, italic: true, color: AMBER });
  card(s, 6.3, 1.05, 3.1, 2.4, STEEL);
  box(s, [
    { text: D.contactName, options: { bold: true, fontSize: 16, breakLine: true } },
    { text: D.phone, options: { breakLine: true } },
    { text: D.email, options: { breakLine: true } },
    { text: D.web },
  ], { x: 6.55, y: 1.3, w: 2.75, h: 2.0, fontSize: 13, color: WHITE, paraSpaceAfter: 6 });
  s.addImage({ path: __dirname + "/brand/litemind-lockup-horizontal-reversed-1280.png", x: 6.55, y: 4.15, w: 2.4, h: 0.6, altText: "LiteMind Studio logo" });
  box(s, "Thank you", { x: 0.6, y: 4.15, w: 5, h: 0.7, fontSize: 32, bold: true, color: WHITE, fontFace: "Cambria" });

  const out = process.argv[2] || "SSOI-Website-Proposal.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("wrote", out);
})();
