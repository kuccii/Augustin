import json, subprocess
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, HRFlowable

import os
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{REPO}/public/files/Augustin_Kimonyo_CV.pdf"
data = json.loads(subprocess.check_output(
    ["node", "-e", "import('./src/lib/cv-data.js').then(m=>console.log(JSON.stringify(m)))"], cwd=REPO))

BRAND = colors.HexColor("#DA4E1B")
INK = colors.HexColor("#211B17")
MUTED = colors.HexColor("#6B605A")
RULE = colors.HexColor("#E4DCD3")

def st(name, **kw):
    base = dict(fontName="Helvetica", fontSize=9, leading=12, textColor=INK)
    base.update(kw)
    return ParagraphStyle(name, **base)

NAME = st("name", fontName="Helvetica-Bold", fontSize=26, leading=30)
SUB = st("sub", fontSize=11.5, leading=15, textColor=BRAND, fontName="Helvetica-Bold")
SMALL = st("small", fontSize=9, textColor=MUTED)
BODY = st("body", fontSize=9.5, leading=13.5)
H = st("h", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=BRAND, spaceBefore=12, spaceAfter=4)
H2 = st("h2", fontName="Helvetica-Bold", fontSize=9.5, leading=13, spaceBefore=6, spaceAfter=2)
CELL = st("cell", fontSize=8.8, leading=11.5)
CELLB = st("cellb", fontSize=8.8, leading=11.5, fontName="Helvetica-Bold")
CELLM = st("cellm", fontSize=8.4, leading=11, textColor=MUTED)

def P(t, s=CELL):
    return Paragraph(escape(t), s)

def section(title):
    return [Paragraph(title.upper(), H), HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=4)]

def table(rows, widths):
    t = Table(rows, colWidths=widths)
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 2.2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2.2),
        ("LINEBELOW", (0, 0), (-1, -1), 0.25, RULE),
    ]))
    return t

W = A4[0] - 36 * mm
story = []
story += [Paragraph("Augustin Kimonyo", NAME),
          Paragraph("Gender and Social Inclusion Expert and Master Trainer", SUB),
          Paragraph("Kigali, Rwanda", SMALL), Spacer(1, 8)]

story += section("Profile")
story.append(Paragraph(escape(
    "Master Trainer in Gender Mainstreaming, Engaging Men and Boys (Positive Masculinity) and SGBV. "
    "I have led institutional gender audits, national policy formulations and cross-sectoral action plans for governments, "
    "UN agencies and partners including the African Development Bank and Equimundo, grounded in evidence-based research and data triangulation."), BODY))
story.append(Spacer(1, 6))
stats = [[Paragraph(f'<font size="17" color="#DA4E1B"><b>{escape(s["value"])}</b></font><br/>'
                    f'<font size="8" color="#6B605A">{escape(s["label"])}</font>', CELL) for s in data["STATS"]]]
t = Table(stats, colWidths=[W / 4] * 4)
t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("VALIGN", (0, 0), (-1, -1), "TOP")]))
story.append(t)
story.append(Spacer(1, 10))
story.append(Paragraph("<b>Areas of expertise:</b> " + escape(" · ".join(data["SKILL_TAGS"])), BODY))

story += section("Education")
story.append(table([[P(y, CELLM), P(d, CELLB), P(u)] for y, d, u in data["EDUCATION"]], [24 * mm, 80 * mm, W - 104 * mm]))

story += section("Professional experience")
for sec in data["WORKSTREAMS"]:
    story += [Paragraph(escape(sec["title"]), H2),
              table([[P(y, CELLM), P(title, CELLB), P(f"{org} · {role}" if role else org)] for y, title, org, role in sec["projects"]],
                    [18 * mm, 80 * mm, W - 98 * mm])]

story += section("Training and facilitation")
for g in data["TRAINING_GROUPS"]:
    story += [Paragraph(escape(g["title"]), H2),
              table([[P(y, CELLM), P(t), P(c, CELLM)] for y, t, c in g["items"]], [18 * mm, 110 * mm, W - 128 * mm])]

story += section("Certifications")
story.append(table([[P(y, CELLM), P(c)] for y, c in data["CERTS"]], [18 * mm, W - 18 * mm]))

story += section("Languages")
story.append(Paragraph(escape(" · ".join(f"{l} ({v})" for l, v in data["LANGUAGES"])), BODY))

story.append(KeepTogether(section("Memberships") + [Paragraph("• " + escape(m), BODY) for m in data["MEMBERSHIPS"]]))

story += section("Countries of work experience")
story.append(Paragraph(escape(", ".join(data["COUNTRIES"])), BODY))

story += section("Selected partners")
story.append(Paragraph(escape(", ".join(data["PARTNERS"])), BODY))


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(18 * mm, 10 * mm, "Augustin Kimonyo · Curriculum Vitae")
    canvas.drawRightString(A4[0] - 18 * mm, 10 * mm, f"Page {doc.page}")
    canvas.restoreState()


doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm,
                        title="Augustin Kimonyo – Curriculum Vitae", author="Augustin Kimonyo")
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print("wrote", OUT)
