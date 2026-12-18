from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

# Filled for the plan the client chose (15 Dec 2026: Complete package). Set FILLED=False for the blank two-plan version.
FILLED=True
DATE="15 December 2026"
SIGNATORY="Dipankar Modak, Director"   # sole director per MCA data (docs/client.md)

NAVY=RGBColor(0x12,0x29,0x4D); RUST=RGBColor(0xB6,0x4A,0x14); GREY=RGBColor(0x6B,0x72,0x80)
d=Document()
sec=d.sections[0]
sec.page_height=Cm(29.7); sec.page_width=Cm(21.0)
for m in ('left_margin','right_margin'): setattr(sec,m,Cm(2.2))
sec.top_margin=Cm(1.8); sec.bottom_margin=Cm(1.8)
st=d.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(10.5)
st.element.rPr.rFonts.set(qn('w:eastAsia'),'Calibri')
st.paragraph_format.space_after=Pt(4); st.paragraph_format.line_spacing=1.1

# footer
fp=sec.footer.paragraphs[0]; fp.text="LiteMind Studio  |  amit@litemindstudio.com  |  WhatsApp +91-9205142770  |  litemindstudio.com"
fp.alignment=WD_ALIGN_PARAGRAPH.CENTER
for r in fp.runs: r.font.size=Pt(8.5); r.font.color.rgb=GREY

d.add_picture('brand/litemind-lockup-horizontal-color-1280.png', width=Inches(1.7))
t=d.add_paragraph(); r=t.add_run("Website Development Agreement"); r.bold=True; r.font.size=Pt(18); r.font.color.rgb=NAVY; r.font.name='Cambria'
t.paragraph_format.space_after=Pt(2)
p=d.add_paragraph(); r=p.add_run("New website for AD Structural Solutions (OPC) Private Limited"); r.font.color.rgb=GREY; r.font.size=Pt(11)

def H(n,text):
    p=d.add_paragraph(); p.paragraph_format.space_before=Pt(8); p.paragraph_format.space_after=Pt(2)
    p.paragraph_format.keep_with_next=True  # never leave a heading alone at the bottom of a page
    r=p.add_run(f"{n}. {text}"); r.bold=True; r.font.size=Pt(12); r.font.color.rgb=NAVY
def P(text):
    return d.add_paragraph(text)
def B(items):
    for it in items:
        p=d.add_paragraph(it, style='List Bullet'); p.paragraph_format.space_after=Pt(1)

P(f"This agreement is dated {DATE if FILLED else '______________'} and is between:")
B(["Amit Debnath, trading as LiteMind Studio, Kolkata (“I” or “me”), and",
   f"AD Structural Solutions (OPC) Private Limited, Kolkata (“you” or “the client”), represented by {SIGNATORY+'.' if FILLED else '______________ (name and designation).'}"])
P("It is based on my revised proposal dated 7 December 2026. If anything in the proposal and this agreement differs, this agreement applies.")

H(1,"What I will build")
if FILLED:
    p=P("Plan chosen:  "); r=p.add_run("Complete package, ₹19,999"); r.bold=True
    p.add_run(" (the right-hand column below).")
else:
    P("Plan chosen (tick one):     ☐ Website only ₹14,999          ☐ Complete package ₹19,999")
# Same rows, words and order as slide 3 of the proposal (build-v14.js): change both together.
Y, N = "✔", "✕"
rows=[["Main pages","15","18"],
      ["About us","On home page","Full page"],
      ["Change text, photos, projects yourself",Y,Y],
      ["Add unlimited service + project pages yourself",Y,Y],
      ["Enquiries come to your email and WhatsApp",Y,Y],
      ["Hosting bill every year","₹0","₹0"],
      ["Free fixes if something stops working","3 months","3 months"],
      ["Enquiries saved in your Google Sheet",N,Y],
      ["Instant enquiry alert on phone (Telegram)",N,Y],
      ["Google search setup",N,Y],
      ["See live visitors + recordings of past visits",N,Y],
      ["Monthly report: Google search + visitors",N,"First 3 months"],
      ["Rounds of changes (1 round = 1 list of changes)","1","2"],
      ["Small changes after launch (like a new section)","₹500 each","Free for 3 months"]]
tbl=d.add_table(rows=1, cols=3); tbl.style='Light Grid Accent 1'; tbl.alignment=WD_TABLE_ALIGNMENT.CENTER
for i,h in enumerate(["", "Website only  ₹14,999", "Complete package  ₹19,999"]): tbl.rows[0].cells[i].text=h
for row in rows:
    c=tbl.add_row().cells
    for i,v in enumerate(row): c[i].text=v
GREEN=RGBColor(0x0C,0x8A,0x3E); LIGHT=RGBColor(0x9C,0xA3,0xAF)
for k,row in enumerate(tbl.rows):
    for j,c in enumerate(row.cells):
        for pp in c.paragraphs:
            pp.paragraph_format.space_after=Pt(0)
            if j>0: pp.alignment=WD_ALIGN_PARAGRAPH.CENTER
            for r in pp.runs:
                r.font.size=Pt(10)
                r.bold = (k==0 or j==0)  # header row and first column bold; the table style would bold every other row
                if r.text in (Y, N):
                    r.font.name='Segoe UI Symbol'; r.bold=True
                    r.font.color.rgb = GREEN if r.text==Y else LIGHT
for row in tbl.rows:
    for c,w in zip(row.cells,(Cm(7.6),Cm(4.5),Cm(4.5))): c.width=w
P("")
B(["Both plans also include: 30-minute staff training on the admin page.",
   "Main pages: Website only has the 15 pages in the demo: Home (with About us, Clients and Contact sections), Services list, 12 service pages and Projects list. Complete package: the same 15, plus a full About us page, a Clients page and an Equipment page (18).",
   "Project pages are not counted as main pages. Before launch I add up to 6 projects with photos (Complete package: up to 10). After that your team can add unlimited service and project pages on the admin page, free.",
   "Hosting is on the Cloudflare free plan. The website takes about 4 weeks from the day I get your content."])

H(2,"Timeline")
P("The timeline starts when I receive the advance and your content (see section 5). I will share a test link for your review before launch. If your content, feedback or payment comes late, the launch date moves by the same number of days.")

H(3,"Price and payments")
B(["Total price: ₹19,999 (Rupees nineteen thousand nine hundred and ninety-nine only), for the Complete package. No GST is charged, as I am not GST registered." if FILLED else
   "Total price: ₹______________ (as per the plan ticked above). No GST is charged, as I am not GST registered.",
   "50% advance (₹10,000): when you sign this agreement. Work starts after this." if FILLED else
   "50% advance: when you sign this agreement. Work starts after this.",
   "50% balance (₹9,999): when the website goes live on ssoi.co.in, or 14 days after you approve the finished website on the test link, whichever is earlier." if FILLED else
   "50%: when the website goes live on ssoi.co.in, or 14 days after you approve the finished website on the test link, whichever is earlier.",
   "Payment by bank transfer or UPI. If a payment is more than 7 days late, I may pause work until it is received."])

H(4,"Ownership and handover")
B(["Your content, name, logo and brand always belong to you. The domain (ssoi.co.in) always stays in your name.",
   "After full payment, the website is yours to use forever. You get the full code and the right to use and change it for your own company website, yourself or through any developer you choose. There is no lock-in.",
   "The code may not be sold, given to others for their use, or reused to make other websites, by you or by anyone working for you. Giving it to a developer who works on your own website is fine.",
   "I keep the right to reuse my general building blocks (page templates, scripts and admin page setup) in other projects, but never your content, brand or the custom design made for you.",
   "Free public tools used to build the website stay under their own free licences.",
   "Until full payment, everything stays on my accounts. After full payment I will move the code and hosting to your accounts, or add you as owner, and give you admin access."])

H(5,"Your responsibilities")
B(["Share your text, photos, logo, numbers and client details within 7 days of the advance.",
   "Give feedback or approval within 3 working days of each review link.",
   "Provide all content: text, photos, logos, certificates and project details. You are responsible for its accuracy and for having the right to use it. I am not responsible for the content itself, only for placing it on the website.",
   "Pay third-party costs directly: domain renewal (GoDaddy or Hostinger, as today) and any paid service you choose to add later."])

H(6,"Changes")
B(["1 round of changes: you check the finished website and send me one list of changes; I make them all. Website only includes 1 round, Complete package 2.",
   "Small change: one job you can't do yourself on the admin page, like adding a new section. ₹500 each (Complete package: free for 3 months after launch).",
   "A new kind of page (like Careers): ₹1,500. Extra rounds and bigger work: I tell you the price first, and start only after you agree."])

H(7,"Footer credit and portfolio")
P("A small “Designed by LiteMind Studio” line will appear in the website footer. You can ask me to remove it at any time for a one-time charge of ₹1,500. I may show the finished website in my portfolio, without sharing any private information about your business.")

H(8,"After launch")
B(["Both plans: for 3 months after launch I fix, free, anything I built that stops working.",
   "No yearly contract is needed. Changes your team makes on the admin page are always free.",
   "Fixes cover only the work I delivered. If anyone else changes the code, fixing it is charged separately."])

H(9,"Third-party services")
P("The website uses outside services such as Cloudflare, Google and your domain company. I will set them up with care, but I am not responsible for their outages, policy changes or price changes.")

H(10,"Cancellation")
P("Either of us can end this agreement with written notice (email or WhatsApp is fine). Once work has started, the advance is non-refundable. I hand over the files for whatever has been paid for.")

H(11,"Confidentiality")
P("I will keep your business information, logins and client details private and use them only for this project.")

H(12,"Limit of responsibility and disputes")
P("My total responsibility under this agreement is limited to the amount you have paid me. If any disagreement comes up, we will first try to settle it by talking. If that does not work, the courts of Kolkata will have jurisdiction.")

H(13,"Signatures")
P("By signing below, both of us agree to the terms above.")
sig=d.add_table(rows=4, cols=2)
L=[("For LiteMind Studio","For AD Structural Solutions (OPC) Pvt. Ltd."),("Signature: ____________________","Signature: ____________________"),("Name: Amit Debnath","Name: Dipankar Modak" if FILLED else "Name: ____________________"),("Date: ____________________","Designation: Director   Date: ____________" if FILLED else "Designation: ______________   Date: ________")]
for i,(a,b) in enumerate(L):
    sig.rows[i].cells[0].text=a; sig.rows[i].cells[1].text=b
    if i==0:
        for c in sig.rows[i].cells:
            for r in c.paragraphs[0].runs: r.bold=True; r.font.color.rgb=NAVY
for k,row in enumerate(sig.rows):
    for c in row.cells:
        c.paragraphs[0].paragraph_format.space_before=Pt(10)
        c.paragraphs[0].paragraph_format.keep_with_next = k < len(sig.rows)-1
# keep "13. Signatures", its line and the signature table on one page
for p in d.paragraphs[-2:]: p.paragraph_format.keep_with_next=True
d.save('SSOI-Website-Agreement.docx')
print('ok')
