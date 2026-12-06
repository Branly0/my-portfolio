"""
Builds the English and French CVs as PDFs into front/public/.

Run from the repo root:
    python3 -m venv .venv-cv && .venv-cv/bin/pip install reportlab
    .venv-cv/bin/python cv/build_cv.py

Edit the CONTENT dictionaries below to update the CV, then run it again.
"""

from io import BytesIO
from pathlib import Path

from PIL import Image as PILImage, ImageDraw
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Image,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
PHOTO = ROOT / "front/public/images/me.jpg"
OUT_DIR = ROOT / "front/public"

ACCENT = colors.HexColor("#1D4ED8")
INK = colors.HexColor("#111827")
MUTED = colors.HexColor("#4B5563")
RULE = colors.HexColor("#D1D5DB")

# ---------------------------------------------------------------- shared data
CONTACT = {
    "phone": "+237 670 430 279",
    "email": "nkasibranly01@gmail.com",
    "linkedin": "https://www.linkedin.com/in/nkemetia-branly-414356355/",
    "github": "https://github.com/Branly0",
}

# ---------------------------------------------------------------- content
EN = {
    "file": "cv-en.pdf",
    "title": "Software Engineer",
    "location": "Bamenda, Cameroon",
    "h": {
        "profile": "Profile",
        "experience": "Experience",
        "projects": "Projects",
        "skills": "Skills",
        "education": "Education",
        "languages": "Languages",
        "more": "Hackathons & Interests",
    },
    "profile": (
        "Final-year undergraduate at the College of Technology, University of Bamenda, and "
        "full-stack developer specialising in Python and AI. I build agentic, efficient systems "
        "for businesses, from developer tooling published on the VS Code Marketplace to offline "
        "AI assistants running local language models. Co-founder of a tech startup, with "
        "internships in web, desktop (.NET) and AI agent development. Looking for a software "
        "engineering role."
    ),
    "experience": [
        ("AI Agent Developer Intern", "LetsTalk Tech", "Aug 2026",
         ["Building intelligent AI agents that automate tasks with large language models."]),
        ("Financial Secretary (Executive)", "Reshape", "2026 – Present",
         ["Manage the finances of an organisation that protects the environment by fighting plastic waste."]),
        ("Desktop Application Development Intern", "Pefscome", "May 2025",
         ["Developed desktop applications on the .NET framework using Visual Basic and C#."]),
        ("Web Development Intern", "Bitvally, Douala", "Mar 2025",
         ["Built responsive front-end interfaces with HTML, CSS and JavaScript."]),
        ("Co-Founder", "Neanx", "2024 – Present",
         ["Co-founded a tech startup that drives innovation and helps businesses scale digitally."]),
    ],
    "projects": [
        ("FastAPI Async Guard", "VS Code extension · Python, TypeScript, LSP",
         "https://marketplace.visualstudio.com/items?itemName=branly0.fastapi-async-guard",
         "VS Code Marketplace",
         ["Catches blocking calls inside async FastAPI endpoints as you type, follows them across "
          "files and offers one-click fixes.",
          "TypeScript client talking to a Python language server (pygls) that analyses the syntax "
          "tree: 6 rules, 140 automated tests, CI on Linux and Windows, published on the Marketplace."]),
        ("Nova: Local AI Assistant", "Python, llama.cpp, Faster-Whisper",
         "https://github.com/Branly0/Nova", "GitHub",
         ["Offline AI assistant running local language models on modest hardware, with streamed "
          "chat and offline voice commands.",
          "Confidence scoring to catch made-up answers: on 80 questions with Qwen3-8B it flagged "
          "68% of wrong or invented answers while flagging only 3% of correct ones."]),
    ],
    "skills": [
        ("Languages", "Python, JavaScript, TypeScript, C#, VB.NET"),
        ("Frontend", "HTML, CSS, React, Next.js, Tailwind CSS"),
        ("Backend & data", "FastAPI, .NET, PostgreSQL, SQLite, NoSQL, Redis"),
        ("AI", "LLMs, AI agents, llama.cpp, Faster-Whisper, Hugging Face"),
        ("Tools", "Git, GitHub, GitHub Actions, Docker, pytest, Claude Code, Cursor"),
    ],
    "education": [
        ("Undergraduate degree, final year (in progress)",
         "College of Technology (COLTECH), The University of Bamenda", ""),
    ],
    "languages": "English (fluent) · French (GCE O Level)",
    "more": [
        ("Hackathon", "Participant, YOCILAB Hackathon"),
        ("Interests", "Game development, AI, basketball, One Piece"),
    ],
}

FR = {
    "file": "cv-fr.pdf",
    "title": "Ingénieur logiciel",
    "location": "Bamenda, Cameroun",
    "h": {
        "profile": "Profil",
        "experience": "Expérience",
        "projects": "Projets",
        "skills": "Compétences",
        "education": "Formation",
        "languages": "Langues",
        "more": "Hackathons & centres d'intérêt",
    },
    "profile": (
        "Étudiant en dernière année de licence au College of Technology de l'Université de "
        "Bamenda et développeur full-stack spécialisé en Python et en IA. Je conçois des systèmes "
        "agentiques et performants pour les entreprises, des outils pour développeurs publiés sur "
        "le VS Code Marketplace aux assistants IA hors ligne utilisant des modèles de langage "
        "locaux. Cofondateur d'une startup tech, avec des stages en développement web, desktop "
        "(.NET) et agents IA. À la recherche d'un poste d'ingénieur logiciel."
    ),
    "experience": [
        ("Stagiaire développeur d'agents IA", "LetsTalk Tech", "août 2026",
         ["Développement d'agents IA intelligents qui automatisent des tâches à l'aide de grands modèles de langage."]),
        ("Secrétaire financier (bureau exécutif)", "Reshape", "2026 – aujourd'hui",
         ["Gestion des finances d'une organisation qui protège l'environnement en luttant contre les déchets plastiques."]),
        ("Stagiaire en développement d'applications desktop", "Pefscome", "mai 2025",
         ["Développement d'applications desktop sur le framework .NET en Visual Basic et C#."]),
        ("Stagiaire en développement web", "Bitvally, Douala", "mars 2025",
         ["Réalisation d'interfaces front-end responsives en HTML, CSS et JavaScript."]),
        ("Cofondateur", "Neanx", "2024 – aujourd'hui",
         ["Cofondateur d'une startup tech qui innove et aide les entreprises à se développer dans le numérique."]),
    ],
    "projects": [
        ("FastAPI Async Guard", "Extension VS Code · Python, TypeScript, LSP",
         "https://marketplace.visualstudio.com/items?itemName=branly0.fastapi-async-guard",
         "VS Code Marketplace",
         ["Détecte en temps réel les appels bloquants dans les endpoints async de FastAPI, les suit "
          "d'un fichier à l'autre et propose des corrections en un clic.",
          "Client TypeScript relié à un serveur de langage Python (pygls) qui analyse l'arbre "
          "syntaxique : 6 règles, 140 tests automatisés, CI sous Linux et Windows, publiée sur le Marketplace."]),
        ("Nova : assistant IA local", "Python, llama.cpp, Faster-Whisper",
         "https://github.com/Branly0/Nova", "GitHub",
         ["Assistant IA hors ligne exécutant des modèles de langage locaux sur du matériel modeste, "
          "avec chat en streaming et commandes vocales hors ligne.",
          "Score de confiance pour repérer les réponses inventées : sur 80 questions avec Qwen3-8B, "
          "68 % des réponses fausses ou inventées signalées contre seulement 3 % des bonnes."]),
    ],
    "skills": [
        ("Langages", "Python, JavaScript, TypeScript, C#, VB.NET"),
        ("Frontend", "HTML, CSS, React, Next.js, Tailwind CSS"),
        ("Backend & données", "FastAPI, .NET, PostgreSQL, SQLite, NoSQL, Redis"),
        ("IA", "LLM, agents IA, llama.cpp, Faster-Whisper, Hugging Face"),
        ("Outils", "Git, GitHub, GitHub Actions, Docker, pytest, Claude Code, Cursor"),
    ],
    "education": [
        ("Licence, dernière année (en cours)",
         "College of Technology (COLTECH), Université de Bamenda", ""),
    ],
    "languages": "Anglais (courant) · Français (GCE O Level)",
    "more": [
        ("Hackathon", "Participant, hackathon YOCILAB"),
        ("Centres d'intérêt", "Développement de jeux vidéo, IA, basketball, One Piece"),
    ],
}

NAME = "Nkasi Nkemetia Branly"

# ---------------------------------------------------------------- styles
S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=22, leading=26, textColor=INK),
    "title": ParagraphStyle("title", fontName="Helvetica", fontSize=12, leading=15, textColor=ACCENT),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.5, leading=12, textColor=MUTED),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=ACCENT,
                        spaceBefore=9, spaceAfter=2),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9, leading=12.2, textColor=INK),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9.5, leading=12.5, textColor=INK),
    "date": ParagraphStyle("date", fontName="Helvetica", fontSize=8.5, leading=12.5, textColor=MUTED,
                           alignment=2),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9, leading=12, textColor=INK,
                             leftIndent=10, bulletIndent=1),
    "label": ParagraphStyle("label", fontName="Helvetica-Bold", fontSize=9, leading=12.2, textColor=INK),
}


def link(url: str, text: str) -> str:
    return f'<a href="{url}" color="#1D4ED8">{text}</a>'


def circular_photo(size_pt: float) -> Image:
    img = PILImage.open(PHOTO).convert("RGB")
    side = min(img.size)
    img = img.crop((0, 0, side, side)).resize((600, 600), PILImage.LANCZOS)
    mask = PILImage.new("L", img.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 599, 599), fill=255)
    img.putalpha(mask)
    buf = BytesIO()
    img.save(buf, "PNG")
    buf.seek(0)
    return Image(buf, width=size_pt, height=size_pt, mask="auto")


def heading(text: str):
    return [
        Paragraph(text.upper(), S["h"]),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=0, spaceAfter=4),
    ]


def row(left, right, widths):
    t = Table([[left, right]], colWidths=widths)
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return t


def build(c: dict) -> Path:
    out = OUT_DIR / c["file"]
    doc = SimpleDocTemplate(
        str(out), pagesize=A4,
        leftMargin=16 * mm, rightMargin=16 * mm, topMargin=13 * mm, bottomMargin=12 * mm,
        title=f"{NAME} – CV", author=NAME, subject=c["title"],
    )
    W = doc.width
    story = []

    # Header: photo + name, title, contact
    contact = " · ".join([
        CONTACT["phone"],
        link(f"mailto:{CONTACT['email']}", CONTACT["email"]),
        c["location"],
    ]) + "<br/>" + " · ".join([
        link(CONTACT["linkedin"], "linkedin.com/in/nkemetia-branly-414356355"),
        link(CONTACT["github"], "github.com/Branly0"),
    ])
    head = Table(
        [[circular_photo(24 * mm),
          [Paragraph(NAME, S["name"]), Paragraph(c["title"], S["title"]), Spacer(1, 3),
           Paragraph(contact, S["contact"])]]],
        colWidths=[28 * mm, W - 28 * mm],
    )
    head.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
    ]))
    story.append(head)

    # Profile
    story += heading(c["h"]["profile"])
    story.append(Paragraph(c["profile"], S["body"]))

    # Experience
    story += heading(c["h"]["experience"])
    for role, org, date, bullets in c["experience"]:
        block = [row(Paragraph(f"{role} <font color='#4B5563'>· {org}</font>", S["role"]),
                     Paragraph(date, S["date"]), [W * 0.75, W * 0.25])]
        block += [Paragraph(b, S["bullet"], bulletText="•") for b in bullets]
        block.append(Spacer(1, 3.5))
        story.append(KeepTogether(block))

    # Projects
    story += heading(c["h"]["projects"])
    for title, stack, url, url_label, bullets in c["projects"]:
        block = [row(Paragraph(f"{title} <font color='#4B5563' face='Helvetica'>· {stack}</font>", S["role"]),
                     Paragraph(link(url, url_label), S["date"]), [W * 0.75, W * 0.25])]
        block += [Paragraph(b, S["bullet"], bulletText="•") for b in bullets]
        block.append(Spacer(1, 3.5))
        story.append(KeepTogether(block))

    # Skills
    story += heading(c["h"]["skills"])
    for label, items in c["skills"]:
        story.append(row(Paragraph(label, S["label"]), Paragraph(items, S["body"]),
                         [36 * mm, W - 36 * mm]))
        story.append(Spacer(1, 1.5))

    # Education
    story += heading(c["h"]["education"])
    for degree, school, dates in c["education"]:
        story.append(row(Paragraph(f"{degree}", S["role"]), Paragraph(dates, S["date"]),
                         [W * 0.75, W * 0.25]))
        story.append(Paragraph(school, S["body"]))

    # Languages
    story += heading(c["h"]["languages"])
    story.append(Paragraph(c["languages"], S["body"]))

    # Hackathons & interests
    story += heading(c["h"]["more"])
    for label, text in c["more"]:
        story.append(row(Paragraph(label, S["label"]), Paragraph(text, S["body"]),
                         [36 * mm, W - 36 * mm]))
        story.append(Spacer(1, 1.5))

    doc.build(story)
    return out


if __name__ == "__main__":
    for content in (EN, FR):
        path = build(content)
        print("wrote", path.relative_to(ROOT))
