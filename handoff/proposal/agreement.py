from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

NAVY=RGBColor(0x16,0x16,0x3F); RUST=RGBColor(0xB6,0x4A,0x14); GREY=RGBColor(0x6B,0x72,0x80)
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
    r=p.add_run(f"{n}. {text}"); r.bold=True; r.font.size=Pt(12); r.font.color.rgb=NAVY
def P(text):
    return d.add_paragraph(text)
def B(items):
    for it in items:
        p=d.add_paragraph(it, style='List Bullet'); p.paragraph_format.space_after=Pt(1)

P("This agreement is dated ______________ and is between:")
B(["Amit ______________, trading as LiteMind Studio, Kolkata (“I” or “me”), and",
   "AD Structural Solutions (OPC) Private Limited, Kolkata (“you” or “the client”), represented by ______________ (name and designation)."])
P("It is based on my proposal dated ______________. If anything in the proposal and this agreement differs, this agreement applies.")

H(1,"What I will build")
P("Package chosen (tick one):   ☐ Starter ₹16,999     ☐ Growth ₹27,999     ☐ Enterprise ₹54,999")
tbl=d.add_table(rows=1, cols=4); tbl.style='Light Grid Accent 1'; tbl.alignment=WD_TABLE_ALIGNMENT.CENTER
hdr=["", "Starter", "Growth", "Enterprise"]
for i,h in enumerate(hdr): tbl.rows[0].cells[i].text=h
rows=[["Pages","Up to 6","Up to 15","Up to 25"],
      ["Design","Ready-made WordPress design","Custom design","Custom design with advanced animations"],
      ["Admin page","Text and photos","Text, photos, projects, news, reviews","Everything, plus client login for test reports"],
      ["Rounds of changes","1","2","3"],
      ["Hosting","WordPress hosting, paid by you","Cloudflare Pages free plan","Cloud server, paid by you"],
      ["Approx. timeline","2 weeks","3 to 4 weeks","4 to 5 weeks"]]
for row in rows:
    c=tbl.add_row().cells
    for i,v in enumerate(row): c[i].text=v
for row in tbl.rows:
    for c in row.cells:
        for pp in c.paragraphs:
            pp.paragraph_format.space_after=Pt(0)
            for r in pp.runs: r.font.size=Pt(9.5)
P("")
P("The full list of pages and features is as shown in the proposal for the chosen package.")

H(2,"Timeline")
P("The timeline starts when I receive the 40% advance and your content (see section 5). I will share a test link for your review before launch. If your content, feedback or payment comes late, the launch date moves by the same number of days.")

H(3,"Price and payments")
B(["Total price: ₹______________ (as per the package above). No GST is charged, as I am not GST registered.",
   "40% advance: after you approve the free home page demo and sign this agreement. Work starts after this.",
   "40%: when the full website is ready for your review on a test link.",
   "20%: on launch, before final handover.",
   "Payment by bank transfer or UPI. If a payment is more than 7 days late, I may pause work until it is received."])

H(4,"Ownership and handover")
P("After full payment, the website, its code and its content belong to you. Until full payment, everything stays on my accounts. At handover I will move the code and hosting to your accounts, or add you as owner, and give you admin access. The domain (ssoi.co.in) always stays in your name.")

H(5,"Your responsibilities")
B(["Share your text, photos, logo, numbers and client details within 7 days of the advance.",
   "Give feedback or approval within 3 working days of each review link.",
   "Provide all content: text, photos, logos, certificates and project details. You are responsible for its accuracy and for having the right to use it. I am not responsible for the content itself, only for placing it on the website.",
   "Pay third-party costs directly: domain renewal (GoDaddy), Google Workspace mailboxes, and any hosting or server for Starter or Enterprise."])

H(6,"Changes")
P("The rounds of changes in your package are included. A round means one combined list of changes sent together. Extra rounds, new pages or new features are quoted separately, either as a fixed price or at ₹500 per hour, and I will start only after you agree.")

H(7,"Footer credit and portfolio")
P("A small “Designed by LiteMind Studio” line will appear in the website footer. You can ask me to remove it at any time for a one-time charge of ₹1,500. I may show the finished website in my portfolio, without sharing any private information about your business.")

H(8,"Support and AMC")
B(["Growth package: 3 months of free support after launch, covering fixes to the work I delivered.",
   "After that, the optional AMC is ₹600 a month or ₹6,000 a year (paid in advance). It covers up to 2 hours of changes a month, keeping the website safe and up to date, monthly backups, and fixing anything that stops working.",
   "Support and AMC cover only the code I delivered. If anyone else changes the code, fixing it is charged separately.",
   "Without AMC, changes are ₹500 per hour (minimum 1 hour)."])

H(9,"Third-party services")
P("The website uses outside services such as Cloudflare, GoDaddy and Google. I will set them up with care, but I am not responsible for their outages, policy changes or price changes.")

H(10,"Cancellation")
P("Either of us can end this agreement with written notice (email or WhatsApp is fine). Once work has started, the 40% advance is non-refundable. If work beyond the first stage is done, you pay for that work, and I hand over the files for whatever has been paid for.")

H(11,"Confidentiality")
P("I will keep your business information, logins and client details private and use them only for this project.")

H(12,"Limit of responsibility and disputes")
P("My total responsibility under this agreement is limited to the amount you have paid me. If any disagreement comes up, we will first try to settle it by talking. If that does not work, the courts of Kolkata will have jurisdiction.")

H(13,"Signatures")
P("By signing below, both of us agree to the terms above.")
sig=d.add_table(rows=4, cols=2)
L=[("For LiteMind Studio","For AD Structural Solutions (OPC) Pvt. Ltd."),("Signature: ____________________","Signature: ____________________"),("Name: Amit ______________","Name: ____________________"),("Date: ____________________","Designation: ______________   Date: ________")]
for i,(a,b) in enumerate(L):
    sig.rows[i].cells[0].text=a; sig.rows[i].cells[1].text=b
    if i==0:
        for c in sig.rows[i].cells:
            for r in c.paragraphs[0].runs: r.bold=True; r.font.color.rgb=NAVY
for row in sig.rows:
    for c in row.cells: c.paragraphs[0].paragraph_format.space_before=Pt(10)
d.save('SSOI-Website-Agreement.docx')
print('ok')
