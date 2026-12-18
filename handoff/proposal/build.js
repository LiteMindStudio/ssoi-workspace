const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/e9dcafa8-7fa6-46c9-b5e2-44e48114130c_3d8cb5cf-12f2-4993-b1ff-cf3060514711/pptx/scripts/apply_theme.js");

// ---- Editable details (placeholders until confirmed) ----
const D = {
  from: process.env.FROM || "Amit  |  LiteMind Studio",
  contactName: process.env.CNAME || "Amit, LiteMind Studio",
  phone: process.env.PHONE || "WhatsApp: +91-9205142770",
  email: process.env.EMAIL || "amit@litemindstudio.com",
  web: process.env.WEB || "litemindstudio.com",
  gst: process.env.GST || "No GST applicable.",
  date: "December 2026",
  offerTill: process.env.OFFER || "15 December 2026",
  validity: "Quote valid for 15 days",
};

const NAVY = "16163F", STEEL = "2E2E6E", AMBER = "EE6C2A", ICE = "EEF0F8", INK = "1F2937", GREY = "6B7280", WHITE = "FFFFFF";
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
  T(s, "A new website that shows your 36 years of work");
  box(s, `For AD Structural Solutions (OPC) Pvt. Ltd.\nPrepared by ${D.from}  |  ${D.date}`, { x: 0.6, y: 3.4, w: 8, h: 0.8, fontSize: 16, color: "C8C8E0" });
  s.addImage({ path: __dirname + "/brand/litemind-lockup-horizontal-reversed-1280.png", x: 0.6, y: 4.35, w: 2.4, h: 0.6, altText: "LiteMind Studio logo" });
  const bl = (arr) => arr.map((t, j, a) => ({ text: t, options: { bullet: true, breakLine: j < a.length - 1 } }));
  const RUST = "B64A14";

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.6, y: 4.4, w: 3.8, h: 0.55, rectRadius: 0.12, fill: { color: AMBER }, line: { color: AMBER } });
  box(s, "Pay once.  \u20b90 server cost every year.", { x: 5.6, y: 4.4, w: 3.8, h: 0.55, fontSize: 15, bold: true, color: NAVY, align: "center", valign: "middle" });

  // 2. Current site
  pres.addSection({ title: "Current site" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Current site" });
  T(s, "A few quick fixes your website needs");
  box(s, "These small issues are common on template websites, and they are easy to fix. This is what a visitor sees today:", { x: 0.5, y: 1.0, w: 9, h: 0.35, fontSize: 13 });
  const issues = [
    ["Main banner", "“There are many variations of passages orem psum...”", "Sample text left from the template"],
    ["Numbers section", "0 Best Engineers · 0 Happy Customers · 0 Completed Projects", "Counters show zero"],
    ["Projects section", "Cat-1  Cat-3  Cat-9  Cat-11", "Sample categories, no real projects yet"],
    ["Reviews", "Same sample review repeated under 8 names", "No genuine client reviews yet"],
    ["Menu and headings", "“Bolgs” · “The Leader in The Architectura!”", "Small spelling mistakes"],
    ["Contact button", "Opens the About Us page", "Visitors cannot reach you in one click"],
  ];
  for (let i = 0; i < 6; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.5 + col * 3.05, y = 1.5 + row * 1.5;
    card(s, x, y, 2.85, 1.35);
    box(s, issues[i][0], { x: x + 0.15, y: y + 0.1, w: 2.5, h: 0.25, fontSize: 11, bold: true, color: GREY });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: y + 0.38, w: 2.55, h: 0.5, rectRadius: 0.05, fill: { color: WHITE }, line: { color: "D5D8E8", width: 0.75 } });
    box(s, issues[i][1], { x: x + 0.25, y: y + 0.38, w: 2.35, h: 0.5, fontSize: 10, italic: true, color: INK, valign: "middle", fontFace: "Courier New" });
    box(s, issues[i][2], { x: x + 0.15, y: y + 0.95, w: 2.55, h: 0.3, fontSize: 11.5, bold: true, color: RUST });
  }
  box(s, "Builders, consultants and project engineers often check a company's website before calling. A fresh site makes sure your 36 years of work shows clearly.", { x: 0.5, y: 4.6, w: 9, h: 0.5, fontSize: 11.5, italic: true, color: C.text2 });

  // 2b. Speed and Google score
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Current site" });
  T(s, "Speed and Google score: today vs new site");
  box(s, "Google checks speed and quality when deciding which websites to show first. This is where your site stands today, and what the new site will aim for.", { x: 0.5, y: 1.0, w: 9, h: 0.5, fontSize: 12.5 });
  const cols = ["Speed", "Easy to use", "Good practices", "Google search (SEO)"];
  const cx = [4.35, 5.6, 6.85, 8.1];
  cols.forEach((c, k) => box(s, c, { x: cx[k] - 0.2, y: 1.48, w: 1.3, h: 0.32, fontSize: 11, bold: true, color: GREY, align: "center", valign: "middle" }));
  const rowsS = [
    ["Your site today, mobile", [57, 79, 88, 62], false],
    ["Your site today, desktop", [56, 79, 92, 62], false],
    ["My own site, built the same way, mobile", [99, 100, 100, 100], true],
    ["My own site, built the same way, desktop", [100, 100, 100, 100], true],
  ];
  rowsS.forEach((r, i) => {
    const y = 1.85 + i * 0.52;
    card(s, 0.5, y, 9, 0.45, r[2] ? "E7F6EC" : ICE);
    box(s, r[0], { x: 0.7, y, w: 3.4, h: 0.45, fontSize: 12.5, bold: r[2], color: C.text2, valign: "middle" });
    r[1].forEach((v, k) => {
      const col = v >= 90 ? "0C8A3E" : v >= 50 ? "C2560C" : "C0262D";
      s.addShape(pres.shapes.OVAL, { x: cx[k] + 0.24, y: y + 0.025, w: 0.4, h: 0.4, fill: { color: WHITE }, line: { color: col, width: 2.25 } });
      box(s, String(v), { x: cx[k] + 0.24, y: y + 0.025, w: 0.4, h: 0.4, fontSize: 11, bold: true, color: col, align: "center", valign: "middle" });
    });
  });
  card(s, 0.5, 3.98, 9, 0.46, NAVY);
  box(s, [{ text: "Target for your new site:  ", options: { color: AMBER, bold: true } }, { text: "90+ on all four, on both mobile and desktop.", options: { color: WHITE, bold: true } }], { x: 0.7, y: 3.98, w: 8.6, h: 0.46, fontSize: 14, valign: "middle" });
  box(s, [{ text: "Check it yourself: open pagespeed.web.dev and enter ssoi.co.in or litemindstudio.com.", options: { bold: true, color: C.text2, fontSize: 11.5, breakLine: true } }, { text: "Source: Google PageSpeed Insights, tested 29 Nov 2026. Scores are out of 100 and vary by a few points on each run.", options: { color: GREY, fontSize: 9.5 } }], { x: 0.5, y: 4.55, w: 9, h: 0.55 });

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
    [fa.FaBuilding, "About Us", "Your 36-year journey, your leadership team, and your certificates and approval letters."],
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
  T(s, "How your home page will look, top to bottom");
  const flow = ["A thin strip showing your certificates and approvals", "A sliding banner with 3 to 4 big photos (services, a recent project, certificates), each with one line and a button", "Your key numbers: projects done, years of work, tests carried out", "Boxes for each service, with a photo and short description", "Three of your best projects with photos", "Logos of your clients and your certificates", "Reviews from clients, common questions, and an enquiry form"];
  flow.forEach((t, i) => {
    const y = 1.15 + i * 0.55;
    s.addShape(pres.shapes.OVAL, { x: 0.5, y, w: 0.38, h: 0.38, fill: { color: i === 0 ? AMBER : NAVY }, line: { color: i === 0 ? AMBER : NAVY } });
    box(s, String(i + 1), { x: 0.5, y, w: 0.38, h: 0.38, fontSize: 12, bold: true, color: WHITE, align: "center", valign: "middle" });
    box(s, t, { x: 1.05, y: y - 0.03, w: 4.4, h: 0.48, fontSize: 12.5, valign: "middle" });
  });
  card(s, 5.8, 1.15, 3.7, 3.75, NAVY);
  box(s, "Look and feel", { x: 6.1, y: 1.4, w: 3.1, h: 0.4, fontSize: 18, bold: true, color: AMBER, fontFace: "Cambria" });
  box(s, bl(["Clean and professional, like a serious engineering firm", "Your own colours, with bright buttons that are easy to spot", "Gentle movement as you scroll, and numbers that count up", "WhatsApp button always visible on every page", "Opens fast even on mobile data"]), { x: 6.1, y: 1.9, w: 3.15, h: 2.9, fontSize: 13, color: WHITE, paraSpaceAfter: 6 });

  // 6. How built
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Plan" });
  T(s, "How it's built, and why it saves money");
  box(s, "I will build a modern, fast static website: no server, and no monthly hosting fee. It will be hosted on Cloudflare Pages, run by one of the world's largest internet companies. Its free plan includes unlimited visitors.", { x: 0.5, y: 1.1, w: 9, h: 0.75, fontSize: 13.5 });
  const tech = [
    [fa.FaRupeeSign, "Pay once", "\u20b90 server cost every year. You only keep renewing your domain, as you do today."],
    [fa.FaBolt, "Opens fast", "Pages load quickly on phones, and Google prefers fast websites."],
    [fa.FaLock, "Safe", "There is no plugin or database that hackers can attack, and nothing to update every month."],
    [fa.FaKey, "Fully yours", "The domain, website files and accounts stay in your company's name."],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.3;
    card(s, x, 2.0, 2.1, 2.65);
    await iconDot(s, tech[i][0], x + 0.2, 2.2, 0.55, STEEL);
    box(s, tech[i][1], { x: x + 0.2, y: 2.9, w: 1.75, h: 0.4, fontSize: 16, bold: true, color: C.text2, fontFace: "Cambria" });
    box(s, tech[i][2], { x: x + 0.2, y: 3.35, w: 1.75, h: 1.25, fontSize: 12 });
  }
  box(s, "Source: cloudflare.com/products/pages (\"unlimited sites, seats, requests and bandwidth\"), checked 28 Nov 2026.", { x: 0.5, y: 4.8, w: 9, h: 0.3, fontSize: 10, color: GREY });

  // 7. Packages
  pres.addSection({ title: "Pricing" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Choose your package");
  const pk = [
    ["Starter", "₹19,999", "₹16,999", "15% launch discount", "Ready-made WordPress design", ["Up to 6 pages", "Ready-made design, small changes", "You can edit text and photos", "Contact form and WhatsApp button", "1 round of changes", "Yearly hosting bill extra (approx. ₹5,400 + GST)"]],
    ["Growth", "₹32,999", "₹27,999", "15% launch discount", "Custom design + easy admin page", ["Up to 15 pages, every service", "Custom design, like your references", "You can edit projects, news and reviews", "Enquiry form with email alert", "Google search setup"]],
    ["Enterprise", "₹64,999", "₹54,999", "15% launch discount", "Custom website + software", ["Up to 25 pages", "Videos and advanced animations", "Enquiry alerts on WhatsApp + AI chat assistant", "Login page for clients to download test reports", "3 rounds of changes", "Yearly server bill extra (approx. ₹12,000 + GST)"]],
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
    box(s, [{ text: pk[i][1], options: { strike: "sngStrike", color: rec ? "9A9AC0" : GREY, fontSize: 13 } }, { text: "   " + pk[i][3], options: { bold: true, color: rec ? AMBER : RUST, fontSize: 11 } }], { x: x + 0.2, y: 1.6, w: 2.5, h: 0.28 });
    box(s, pk[i][2], { x: x + 0.2, y: 1.88, w: 2.5, h: 0.5, fontSize: 26, bold: true, color: rec ? WHITE : NAVY, fontFace: "Cambria" });
    box(s, pk[i][4], { x: x + 0.2, y: 2.38, w: 2.5, h: 0.28, fontSize: 11, italic: true, color: rec ? "C8C8E0" : GREY });
    box(s, bl(pk[i][5]), { x: x + 0.2, y: 2.7, w: 2.5, h: 1.95, fontSize: 10.5, color: fg, paraSpaceAfter: 2 });
    if (rec) {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 4.22, w: 2.55, h: 0.38, rectRadius: 0.08, fill: { color: AMBER }, line: { color: AMBER } });
      box(s, "Pay once \u00b7 \u20b90 server cost yearly", { x: x + 0.15, y: 4.22, w: 2.55, h: 0.38, fontSize: 11.5, bold: true, color: NAVY, align: "center", valign: "middle" });
    }
  }
  box(s, [{ text: `Launch offer for referred clients: valid till ${D.offerTill}.  `, options: { bold: true, color: RUST } }, { text: "Growth is a one-time payment with no yearly server bill. Only your domain renewal (GoDaddy) and email fees continue, paid by you as today. AMC is optional. " + D.gst, options: { color: GREY } }], { x: 0.5, y: 4.76, w: 9, h: 0.4, fontSize: 9.5 });

  // 8. 3-year cost
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "What you really pay over 3 years");
  box(s, "The cheapest package today is not the cheapest over time, because of the yearly hosting bill.", { x: 0.5, y: 1.05, w: 9, h: 0.4, fontSize: 14 });
  const yrs = [["Starter", 16999, 5388, "₹33,163"], ["Growth", 27999, 0, "₹27,999"], ["Enterprise", 54999, 11988, "₹90,963"]];
  const maxV = 90963, barX = 2.0, barW = 5.6;
  yrs.forEach((r, i) => {
    const y = 1.75 + i * 0.95, total = r[1] + 3 * r[2], rec = i === 1;
    box(s, r[0], { x: 0.5, y, w: 1.4, h: 0.55, fontSize: 15, bold: true, color: rec ? RUST : C.text2, valign: "middle" });
    const w1 = barW * r[1] / maxV, w2 = barW * 3 * r[2] / maxV;
    s.addShape(pres.shapes.RECTANGLE, { x: barX, y, w: w1, h: 0.55, fill: { color: rec ? AMBER : NAVY }, line: { color: rec ? AMBER : NAVY } });
    if (w2 > 0) s.addShape(pres.shapes.RECTANGLE, { x: barX + w1, y, w: w2, h: 0.55, fill: { color: "B8BCD8" }, line: { color: "B8BCD8" } });
    box(s, r[3], { x: barX + w1 + w2 + 0.12, y, w: 1.4, h: 0.55, fontSize: 16, bold: true, color: rec ? RUST : NAVY, valign: "middle" });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 2.0, y: 4.65, w: 0.2, h: 0.2, fill: { color: NAVY }, line: { color: NAVY } });
  box(s, "Website price", { x: 2.3, y: 4.62, w: 1.4, h: 0.26, fontSize: 11, color: GREY });
  s.addShape(pres.shapes.RECTANGLE, { x: 3.8, y: 4.65, w: 0.2, h: 0.2, fill: { color: "B8BCD8" }, line: { color: "B8BCD8" } });
  box(s, "3 years of hosting", { x: 4.1, y: 4.62, w: 1.8, h: 0.26, fontSize: 11, color: GREY });
  box(s, "Hosting as per Hostinger India renewal prices seen on 28 Nov 2026: web hosting Premium ₹449/month, VPS KVM 1 ₹999/month, both plus 18% GST. Prices can change. Domain renewal not counted, as it is the same for all.", { x: 0.5, y: 4.88, w: 9, h: 0.3, fontSize: 9.5, color: GREY });

  // 9. Zero risk
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "You see it first, then you decide");
  const promise = [
    [fa.FaEye, "Free home page demo", "I first make your home page with your real details. You see it on your phone before paying anything."],
    [fa.FaThumbsUp, "Pay only after you like it", "The first payment is due only after you approve the design. If you don't like it, you owe nothing."],
    [fa.FaKey, "Everything in your name", "Domain, website files and logins belong to your company. No lock-in."],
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
  box(s, bl(["Google Search Console setup: I connect your site to Google so it shows up properly in search, with monthly search reports", "3 months of free support after launch", "Google Workspace email setup (info@ssoi.co.in). Mailbox fee paid by you to Google"]), { x: 0.75, y: 3.84, w: 5.5, h: 1.0, fontSize: 11, color: WHITE, paraSpaceAfter: 3 });
  box(s, "Built personally by Amit (LiteMind Studio), with 10+ years of building business software, automation and websites. You deal with one person from start to finish.", { x: 6.4, y: 3.55, w: 2.9, h: 0.9, fontSize: 11, italic: true, color: "C8C8E0" });
  box(s, "Also available on request: Google Maps business listing setup.", { x: 6.4, y: 4.45, w: 2.9, h: 0.45, fontSize: 10.5, bold: true, color: AMBER });

  // 10. Scope
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Not in the price, and what I need");
  card(s, 0.5, 1.15, 4.35, 3.8);
  box(s, "Not included in the price", { x: 0.75, y: 1.3, w: 3.9, h: 0.35, fontSize: 15, bold: true, color: C.text2 });
  box(s, bl(["Content: all text, photos, logos, certificates and project details come from you. I place them neatly on the site.", "Writing new page text for you (available at ₹500 per page, if needed).", "Making a new logo or changing your company colours.", "Buying paid photos or fonts from stock websites.", "Domain renewal (GoDaddy) and any paid email plan. You pay these directly.", "Hindi or Bengali version of the website.", "Changes beyond the agreed rounds, at ₹500 per hour."]), { x: 0.75, y: 1.72, w: 3.95, h: 3.15, fontSize: 11, paraSpaceAfter: 3 });
  card(s, 5.15, 1.15, 4.35, 3.8, NAVY);
  box(s, "Please share with me", { x: 5.4, y: 1.3, w: 3.9, h: 0.35, fontSize: 15, bold: true, color: AMBER });
  box(s, bl(["Your logo file (best quality you have)", "Real numbers: projects done, piles tested, years, team size", "6 to 10 projects, with 2 to 4 site photos each", "Names of clients I can show, and your certificates and approval letters", "3 to 6 genuine reviews from clients", "Names, roles and photos of your key people", "Domain login, and the phone numbers and email to show"]), { x: 5.4, y: 1.72, w: 3.95, h: 3.15, fontSize: 11, color: WHITE, paraSpaceAfter: 3 });

  // 11. Timeline
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Timeline and payments");
  const steps = [
    ["Week 0", "Free demo", "I make your home page and share a link. You check it and tell me what to change.", "No payment"],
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
  box(s, `Example for Growth: ₹11,200 + ₹11,200 + ₹5,599.  ${D.gst}`, { x: 0.5, y: 4.85, w: 9, h: 0.3, fontSize: 10.5, color: GREY });

  // 11b. Key terms
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Pricing" });
  T(s, "Key terms, in simple words");
  const terms = [
    ["Payments", "40% advance after you approve the demo and sign, 40% after you review the full site, 20% on launch."],
    ["Changes", "Rounds of changes as per your package (Growth: 2 rounds). Extra rounds, new pages or new features are quoted separately."],
    ["Ownership", "The website, code and content become yours after full payment. Until then they stay on my accounts. At handover I move them to your accounts and give you admin access."],
    ["Support plan", "The AMC covers the work I delivered. If someone else changes the code, fixing it is charged separately."],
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
  box(s, "Pay monthly", { x: 0.8, y: 1.35, w: 3, h: 0.3, fontSize: 13, color: "C8C8E0" });
  box(s, [{ text: "₹600", options: { bold: true, fontSize: 24, color: WHITE } }, { text: " / month  =  ₹7,200 a year", options: { fontSize: 13, color: "C8C8E0" } }], { x: 0.8, y: 1.65, w: 3.2, h: 0.5, fontFace: "Cambria" });
  s.addShape(pres.shapes.LINE, { x: 0.8, y: 2.35, w: 3.0, h: 0, line: { color: STEEL, width: 1 } });
  box(s, "Pay yearly", { x: 0.8, y: 2.5, w: 3, h: 0.3, fontSize: 13, color: AMBER, bold: true });
  box(s, [{ text: "₹6,000", options: { bold: true, fontSize: 34, color: WHITE } }, { text: " / year", options: { fontSize: 13, color: "C8C8E0" } }], { x: 0.8, y: 2.8, w: 3.2, h: 0.65, fontFace: "Cambria" });
  box(s, "2 months free. You save ₹1,200.", { x: 0.8, y: 3.5, w: 3.1, h: 0.35, fontSize: 13, bold: true, color: AMBER });
  box(s, "Without a plan, changes are ₹500 per hour (minimum 1 hour).", { x: 0.8, y: 4.0, w: 3.1, h: 0.7, fontSize: 11, color: "C8C8E0", italic: true });
  card(s, 4.4, 1.15, 5.1, 3.75);
  await iconDot(s, fa.FaTools, 4.65, 1.35, 0.55, AMBER);
  box(s, "What the plan covers", { x: 5.35, y: 1.4, w: 4, h: 0.45, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
  box(s, bl(["Up to 2 hours of changes every month: new projects, photos, text", "Keeping the website safe and up to date", "Monthly backup of your website", "If anything stops working, I fix it", "Help for your staff with the admin page"]), { x: 4.65, y: 2.1, w: 4.6, h: 2.6, fontSize: 13, paraSpaceAfter: 6 });

  // 13. Future
  pres.addSection({ title: "Next" });
  s = pres.addSlide({ masterName: "Content", sectionTitle: "Next" });
  T(s, "After the website: all under one roof");
  const adds = [
    [fa.FaBell, "Instant enquiry alerts", "Every website enquiry comes to your WhatsApp and email at once, saved in one list.", "Starting ₹4,999"],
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
  box(s, "Not part of the website price. Website clients get priority and a special rate on these.", { x: 0.5, y: 4.85, w: 9, h: 0.3, fontSize: 10.5, color: GREY });

  // 14. Next steps
  s = pres.addSlide({ masterName: "Dark", sectionTitle: "Next" });
  box(s, "NEXT STEPS", { x: 0.6, y: 0.55, w: 8, h: 0.4, fontSize: 14, bold: true, color: AMBER, charSpacing: 3 });
  box(s, [
    { text: "1.  See the free home page demo", options: { breakLine: true } },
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
