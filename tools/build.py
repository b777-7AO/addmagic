#!/usr/bin/env python3
"""Generates the experience pages (home, services, work, case studies) and
keeps the shared header, menu overlay and footer identical on every page.

Run from the repo root:  python3 tools/build.py

Copy lives here in English and German. The script writes the English text into
the HTML and both languages into i18n.js, which app.js merges at runtime.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
V = "29"  # cache-buster for css/js

# --------------------------------------------------------------------------
# Copy: key -> (English, German). Keys in HTML_KEYS may contain markup.
# --------------------------------------------------------------------------
K = {
    # calm home + rabbit guide (12.12.2026)
    "home.lead": ("We set up AI, websites and marketing so your team has less to do by hand. Tell us what you need and we take it from there.",
                  "Wir richten KI, Websites und Marketing so ein, dass Ihr Team weniger von Hand erledigen muss. Sagen Sie uns, was Sie brauchen. Den Rest übernehmen wir."),
    "need.h": ("What do you need?", "Was brauchen Sie?"),
    "need.ai": ("Less repetitive work", "Weniger Routinearbeit"),
    "need.web": ("A new website", "Eine neue Website"),
    "need.seo": ("To be found on Google", "Bei Google gefunden werden"),
    "need.mkt": ("Marketing that keeps running", "Marketing, das läuft"),
    "need.brand": ("A brand that fits", "Eine Marke, die passt"),
    "need.unsure": ("Not sure yet? Ask the rabbit", "Noch unsicher? Fragen Sie den Hasen"),
    "how.h": ("How it works", "So läuft es ab"),
    "how.1.t": ("You tell us", "Sie erzählen"),
    "how.1.p": ("What takes too long, what gets forgotten, what you would rather not do by hand.", "Was zu lange dauert, was liegen bleibt, was Sie nicht mehr von Hand erledigen möchten."),
    "how.2.t": ("We suggest a first step", "Wir schlagen den ersten Schritt vor"),
    "how.2.p": ("One thing to fix first, explained in plain language, before anything is built.", "Eine Sache, die zuerst angegangen wird, verständlich erklärt, bevor etwas gebaut wird."),
    "how.3.t": ("We build it and stay", "Wir setzen um und bleiben"),
    "how.3.p": ("We set it up, test it with you and stay until it runs in your daily work.", "Wir richten es ein, testen es mit Ihnen und bleiben, bis es in Ihrem Alltag läuft."),
    "how.more": ("The process in detail", "Der Ablauf im Detail"),
    "g.tab": ("Need a hand?", "Hilfe gesucht?"),
    "g.title": ("Hi, I'm the addmagic rabbit.", "Hallo, ich bin der addmagic-Hase."),
    "g.hello": ("Tell me what you are looking for and I will take you there.", "Sagen Sie mir, was Sie suchen. Ich bringe Sie hin."),
    "g.found": ("This is where I would look:", "Hier würde ich nachsehen:"),
    "g.none": ("I could not find that on the site. The team can help you directly.", "Dazu finde ich auf der Website nichts. Das Team hilft Ihnen direkt weiter."),
    "g.me": ("That is me. Now, what can I find for you?", "Das bin ich. Und was darf ich für Sie finden?"),
    "g.label": ("What are you looking for?", "Was suchen Sie?"),
    "g.ph": ("For example: website, automation, contact", "Zum Beispiel: Website, Automatisierung, Kontakt"),
    "g.ask": ("Write to the team", "Dem Team schreiben"),
    "g.ask.p": ("A short message is enough. You get a reply from a person.", "Eine kurze Nachricht genügt. Sie bekommen eine Antwort von einem Menschen."),
    "g.close": ("Close the guide", "Hilfe schließen"),
    "g.note": ("The rabbit searches this website. It is not a chatbot and sends nothing anywhere.", "Der Hase durchsucht diese Website. Er ist kein Chatbot und sendet nichts weiter."),
    "g.peek": ("Open the site guide", "Hilfe öffnen"),
    "skip": ("Skip to content", "Zum Inhalt springen"),
    "nav.home": ("Home", "Start"),
    "nav.services": ("Services", "Leistungen"),
    "nav.work": ("Work", "Arbeiten"),
    "nav.process": ("How it works", "So arbeiten wir"),
    "nav.about": ("About", "Über uns"),
    "nav.contact": ("Contact", "Kontakt"),
    "nav.cta": ("Let's talk", "Sprechen wir"),
    "nav.menu": ("Menu", "Menü"),
    "nav.close": ("Close", "Schließen"),
    "menu.note": ("Creative technology and AI marketing. Bensheim, Germany.",
                  "Kreative Technologie und KI-Marketing. Bensheim, Deutschland."),
    "nav.insights": ("Insights", "Einblicke"),
    "nav.solutions": ("Automation examples", "Automatisierungs-Beispiele"),
    "cursor.view": ("View", "Ansehen"),
    "cursor.drag": ("Drag", "Ziehen"),
    "cursor.open": ("Open", "Öffnen"),

    # ---- home: hero + story
    "hero.l1": ("Less manual.", "Weniger Handarbeit."),
    "hero.l2": ("More magic.", "Mehr Magie."),
    "hero.lead": ("addmagic is a creative technology and AI marketing agency. We build the automations, websites, campaigns and brands that take repetitive work off your team.",
                  "addmagic ist eine Agentur für kreative Technologie und KI-Marketing. Wir bauen Automatisierungen, Websites, Kampagnen und Marken, die Ihrem Team wiederkehrende Arbeit abnehmen."),
    "hero.cta1": ("Start a project", "Projekt starten"),
    "hero.cta2": ("See the work", "Arbeiten ansehen"),
    "hero.scroll": ("Scroll", "Scrollen"),
    "s1.t": ("Ideas", "Ideen"),
    "s1.p": ("Every project starts with what your marketing should achieve. The tool comes second.",
             "Am Anfang steht, was Ihr Marketing erreichen soll. Das Werkzeug kommt danach."),
    "s2.t": ("Intelligence", "Intelligenz"),
    "s2.p": ("AI and automation take over the repetitive part, inside the tools you already use.",
             "KI und Automatisierung übernehmen den wiederkehrenden Teil, in den Tools, die Sie schon nutzen."),
    "s3.t": ("Impact", "Wirkung"),
    "s3.p": ("A person decides where it matters. You always see what ran, and why.",
             "Wo es darauf ankommt, entscheidet ein Mensch. Sie sehen jederzeit, was gelaufen ist und warum."),

    # ---- home: constellation
    "co.h": ("Five disciplines, one orbit.", "Fünf Disziplinen, eine Umlaufbahn."),
    "co.lead": ("Select a discipline to see what it covers.", "Wählen Sie eine Disziplin und sehen Sie, was dazugehört."),
    "co.more": ("All services", "Alle Leistungen"),
    "co.includes": ("Typically includes", "Dazu gehört in der Regel"),

    "sv.ai.t": ("AI Integration & Automation", "KI-Integration & Automatisierung"),
    "sv.ai.p": ("Workflows that run inside the tools you already use: lead routing, follow-ups, reporting, content operations. A person approves where it matters.",
                "Abläufe, die in Ihren bestehenden Tools laufen: Lead-Verteilung, Nachfassen, Reporting, Content-Prozesse. Wo es darauf ankommt, gibt ein Mensch frei."),
    "sv.ai.l": ("Process map|Built and tested automations|Human review steps|Run log and handover",
                "Prozesslandkarte|Gebaute und getestete Automatisierungen|Freigabeschritte für Menschen|Laufprotokoll und Übergabe"),
    "sv.web.t": ("Web Design & Development", "Webdesign & Entwicklung"),
    "sv.web.p": ("Fast, hand-built websites and interactive product experiences, from a single page to a 3D configurator.",
                 "Schnelle, von Hand gebaute Websites und interaktive Produkterlebnisse, von der einzelnen Seite bis zum 3D-Konfigurator."),
    "sv.web.l": ("Design and build|Content management setup|3D and interactive modules|Hosting and handover",
                 "Design und Umsetzung|Einrichtung der Inhaltspflege|3D- und interaktive Module|Hosting und Übergabe"),
    "sv.seo.t": ("SEO & Organic Growth", "SEO & organisches Wachstum"),
    "sv.seo.p": ("The technical and content groundwork that lets the right people find you: structure, speed and search intent.",
                 "Die technische und inhaltliche Grundlage, damit die richtigen Menschen Sie finden: Struktur, Geschwindigkeit und Suchintention."),
    "sv.seo.l": ("Technical audit|Keyword and intent map|On-page structure|Tracking setup",
                 "Technisches Audit|Keyword- und Intent-Karte|Onpage-Struktur|Tracking-Einrichtung"),
    "sv.mkt.t": ("Digital Marketing & Social Media", "Digitales Marketing & Social Media"),
    "sv.mkt.p": ("Campaigns and social content, planned, produced and scheduled as one system instead of one post at a time.",
                 "Kampagnen und Social-Media-Inhalte, als ein System geplant, produziert und eingeplant statt Beitrag für Beitrag."),
    "sv.mkt.l": ("Channel plan|Content production|Scheduling workflows|Reporting",
                 "Kanalplan|Content-Produktion|Planungs-Workflows|Reporting"),
    "sv.brand.t": ("Branding & Creative Strategy", "Branding & Kreativstrategie"),
    "sv.brand.p": ("Identity systems that hold up on a screen: logo, colour, type, voice and motion.",
                   "Identitäten, die auf dem Bildschirm bestehen: Logo, Farbe, Schrift, Sprache und Bewegung."),
    "sv.brand.l": ("Brand strategy|Logo and visual system|Voice and messaging|Brand guide",
                   "Markenstrategie|Logo und visuelles System|Tonalität und Botschaften|Brand Guide"),

    # ---- home: four systems, one loop (chaos to intelligence)
    "ch.h1": ("Four systems.", "Vier Systeme."),
    "ch.h2": ("One connected loop.", "Ein verbundener Kreislauf."),
    "ch.lead": ("Pick a system. Then drag a piece, or press the button, and watch scattered work become one loop: your tools on the left, the outcomes on the right, addmagic in the middle.",
                "Wählen Sie ein System. Ziehen Sie dann ein Teil oder drücken Sie den Knopf und sehen Sie, wie aus verstreuter Arbeit ein Kreislauf wird: links Ihre Tools, rechts die Ergebnisse, in der Mitte addmagic."),
    "ch.go": ("Connect the loop", "Kreislauf verbinden"),
    "ch.reset": ("Scatter again", "Wieder verstreuen"),
    "ch.tag": ("Illustration", "Illustration"),
    "ch.before": ("Six places, no connection. Someone carries everything across by hand.",
                  "Sechs Orte, keine Verbindung. Jemand trägt alles von Hand hinüber."),
    "ch.in": ("Your tools", "Ihre Tools"), "ch.out": ("What you get", "Ihr Ergebnis"),
    "ch.review": ("Human review", "Prüfung durch Menschen"),
    "ch.core": ("Automation", "Automatisierung"),
    "ch.n1": ("copy and paste", "kopieren und einfügen"),
    "ch.n2": ("who replies?", "wer antwortet?"),
    "ch.n3": ("entered twice", "doppelt erfasst"),
    "ch.n4": ("forgotten", "vergessen"),
    "ch.more": ("Read the four flows step by step", "Die vier Abläufe Schritt für Schritt"),
    # the four systems are the ones on the current live site
    "scn.leads.name": ("Lead nurturing", "Lead-Nurturing"),
    "scn.leads.claim": ("Every lead gets the right next message.", "Jeder Lead bekommt die passende nächste Nachricht."),
    "scn.leads.desc": ("New contacts are enriched, scored and routed automatically. Follow-ups go out on time, in your voice, and your sales team sees why.",
                       "Neue Kontakte werden automatisch angereichert, bewertet und weitergeleitet. Follow-ups gehen pünktlich und in Ihrer Tonalität raus, und der Vertrieb sieht, warum."),
    "scn.leads.in": ("Website form|Ad leads|LinkedIn", "Website-Formular|Ad-Leads|LinkedIn"),
    "scn.leads.out": ("CRM, enriched|Follow-up sequence|Sales alert", "CRM, angereichert|Follow-up-Sequenz|Vertriebs-Alarm"),
    "scn.campaigns.name": ("Campaign workflows", "Kampagnen-Workflows"),
    "scn.campaigns.claim": ("Campaigns that build themselves from a brief.", "Kampagnen, die aus einem Briefing entstehen."),
    "scn.campaigns.desc": ("From brief to live ads: copy variants, audiences and budgets are prepared with AI, reviewed by a human, and launched across channels in one flow.",
                           "Vom Briefing bis zur Live-Anzeige: Textvarianten, Zielgruppen und Budgets werden mit KI vorbereitet, von einem Menschen geprüft und in einem Durchgang auf allen Kanälen gestartet."),
    "scn.campaigns.in": ("Campaign brief|Brand assets|Budget plan", "Kampagnen-Briefing|Markenassets|Budgetplan"),
    "scn.campaigns.out": ("Meta Ads|Google Ads|LinkedIn Ads", "Meta Ads|Google Ads|LinkedIn Ads"),
    "scn.creative.name": ("Creative operations", "Creative Operations"),
    "scn.creative.claim": ("Assets, versions and approvals without the chase.", "Assets, Versionen und Freigaben ohne Hinterherlaufen."),
    "scn.creative.desc": ("Formats are resized, captions drafted and approvals tracked, so creatives spend their time on ideas instead of exports.",
                          "Formate werden angepasst, Captions vorformuliert und Freigaben nachverfolgt. Kreative verbringen ihre Zeit mit Ideen statt mit Exporten."),
    "scn.creative.in": ("Design files|Copy deck|Approval list", "Design-Dateien|Textsammlung|Freigabeliste"),
    "scn.creative.out": ("Social formats|Web banners|Print-ready files", "Social-Formate|Web-Banner|Druckfertige Dateien"),
    "scn.reporting.name": ("Reporting intelligence", "Reporting-Intelligenz"),
    "scn.reporting.claim": ("One morning summary instead of twelve dashboards.", "Eine Zusammenfassung am Morgen statt zwölf Dashboards."),
    "scn.reporting.desc": ("Data from ads, CRM and analytics is pulled together, explained in plain language, and sent to the people who decide.",
                           "Daten aus Ads, CRM und Analytics werden zusammengeführt, verständlich erklärt und an die Menschen geschickt, die entscheiden."),
    "scn.reporting.in": ("Ads data|CRM|Analytics", "Ads-Daten|CRM|Analytics"),
    "scn.reporting.out": ("Morning summary|Alerts|Monthly deck", "Morgen-Zusammenfassung|Alarme|Monatsreport"),

    # ---- home: work + close
    "wk.h": ("Selected work", "Ausgewählte Arbeiten"),
    "wk.lead": ("Websites, interactive tools, social media and ongoing website care.",
                "Websites, interaktive Werkzeuge, Social Media und laufende Website-Betreuung."),
    "wk.all": ("All projects", "Alle Projekte"),
    "wk.prev": ("Previous project", "Vorheriges Projekt"),
    "wk.next": ("Next project", "Nächstes Projekt"),
    "wk.case": ("View project", "Projekt ansehen"),
    "cl.h": ("Tell us what should run by itself.", "Sagen Sie uns, was von allein laufen soll."),
    "cl.p": ("A short message is enough. You get a reply from a person.", "Eine kurze Nachricht genügt. Sie bekommen eine Antwort von einem Menschen."),

    # ---- services page
    "svp.h": ("Services", "Leistungen"),
    "svp.lead": ("Five disciplines that work better together. Open one to see what it covers and what you receive.",
                 "Fünf Disziplinen, die zusammen mehr leisten. Öffnen Sie eine und sehen Sie, was dazugehört und was Sie erhalten."),
    "svp.auto": ("See four example automations", "Vier Beispiel-Automatisierungen ansehen"),
    "svp.work": ("See related work", "Passende Arbeiten ansehen"),
    "svp.talk": ("Ask about this", "Dazu anfragen"),

    # ---- work page + cases
    "wkp.h": ("Work", "Arbeiten"),
    "wkp.lead": ("A selection of projects. Each one is live and linked.", "Eine Auswahl an Projekten. Jedes ist online und verlinkt."),
    "cs.type": ("Type", "Art"), "cs.year": ("Year", "Jahr"), "cs.scope": ("Scope", "Umfang"),
    "cs.stack": ("Built with", "Gebaut mit"), "cs.live": ("Visit the live site", "Zur Live-Seite"),
    "cs.what": ("What it is", "Worum es geht"), "cs.built": ("What we did", "Was wir gemacht haben"),
    "cs.next": ("Next project", "Nächstes Projekt"), "cs.back": ("All projects", "Alle Projekte"),
    "cs.shot": ("Screenshot of the live site", "Screenshot der Live-Seite"),

    # ---- contact form
    "cf.h": ("Start with a short message", "Beginnen Sie mit einer kurzen Nachricht"),
    "cf.name": ("Your name", "Ihr Name"), "cf.email": ("Email", "E-Mail"),
    "cf.company": ("Company (optional)", "Unternehmen (optional)"),
    "cf.topic": ("What is it about?", "Worum geht es?"),
    "cf.msg": ("What should run by itself?", "Was soll von allein laufen?"),
    "cf.send": ("Open in my email app", "In meinem E-Mail-Programm öffnen"),
    "cf.note": ("This page does not send anything itself. The button opens your email app with the message filled in.",
                "Diese Seite versendet selbst nichts. Der Knopf öffnet Ihr E-Mail-Programm mit der ausgefüllten Nachricht."),
    "cf.done.t": ("Your email app is opening", "Ihr E-Mail-Programm öffnet sich"),
    "cf.done.p": ("Check the draft and press send there. If nothing opened, copy the address above.",
                  "Prüfen Sie den Entwurf und senden Sie ihn dort ab. Falls sich nichts geöffnet hat, kopieren Sie die Adresse oben."),
    "cf.again": ("Write another message", "Weitere Nachricht schreiben"),
    "cf.err": ("Please fill in your name, a valid email and a message.", "Bitte Name, eine gültige E-Mail und eine Nachricht eintragen."),

    # ---- service pages
    "sp.back": ("All services", "Alle Leistungen"),
    "sp.covers": ("What it covers", "Was dazugehört"),
    "sp.start": ("How it usually starts", "Wie es meist beginnt"),
    "sp.other": ("The other four", "Die anderen vier"),
    "sp.work": ("Related work", "Passende Arbeiten"),
    "sp.open": ("Open", "Öffnen"),
    "sv.ai.start": ("With one task you would hand over tomorrow. We map where it starts, who touches it and where a person has to decide, then build that one flow first.",
                    "Mit einer Aufgabe, die Sie morgen abgeben würden. Wir halten fest, wo sie beginnt, wer sie anfasst und wo ein Mensch entscheiden muss, und bauen zuerst genau diesen einen Ablauf."),
    "sv.web.start": ("With the question your visitors arrive with. The structure, the copy and any interactive part are built to answer it quickly.",
                     "Mit der Frage, mit der Ihre Besucher ankommen. Struktur, Texte und jeder interaktive Teil werden so gebaut, dass sie schnell beantwortet ist."),
    "sv.seo.start": ("With a look at how the site is built and what people actually search for. From that comes a short list of changes, ordered by effort.",
                     "Mit einem Blick darauf, wie die Website gebaut ist und wonach Menschen tatsächlich suchen. Daraus entsteht eine kurze Liste von Änderungen, nach Aufwand geordnet."),
    "sv.mkt.start": ("With the channels you already use and the time your team really has. The plan is built around that, and repeated steps are automated.",
                     "Mit den Kanälen, die Sie schon nutzen, und der Zeit, die Ihr Team wirklich hat. Darum herum entsteht der Plan, und wiederkehrende Schritte werden automatisiert."),
    "sv.brand.start": ("With what should be recognised and by whom. Name, mark, colour and voice follow from that, and are tested on real screens.",
                       "Mit der Frage, was wiedererkannt werden soll und von wem. Name, Zeichen, Farbe und Sprache folgen daraus und werden auf echten Bildschirmen geprüft."),

    # ---- insights
    "in.h": ("Insights", "Einblicke"),
    "in.lead": ("Short notes from our work. No statistics, just what we do and why.", "Kurze Notizen aus unserer Arbeit. Keine Statistiken, nur was wir tun und warum."),
    "in.1.t": ("What to automate first", "Was man zuerst automatisiert"),
    "in.1.k": ("AI Integration & Automation", "KI-Integration & Automatisierung"),
    "in.1.p": ("Start with a task that comes up often, follows the same steps every time and does little harm if it goes wrong once. Reports, follow-ups and file exports are typical.|Leave the decision with a person. The automation prepares the reply, the audience or the summary; someone on your team approves it. That is slower than full automation and much easier to trust.|Write the flow on one page in plain language before anything is built. If your team cannot read it, the flow is not ready.",
               "Beginnen Sie mit einer Aufgabe, die oft anfällt, jedes Mal denselben Schritten folgt und wenig Schaden anrichtet, wenn sie einmal schiefgeht. Berichte, Follow-ups und Datei-Exporte sind typisch.|Lassen Sie die Entscheidung bei einem Menschen. Die Automatisierung bereitet die Antwort, die Zielgruppe oder die Zusammenfassung vor, jemand aus Ihrem Team gibt frei. Das ist langsamer als Vollautomatik und viel leichter zu vertrauen.|Schreiben Sie den Ablauf auf einer Seite in einfacher Sprache auf, bevor etwas gebaut wird. Wenn Ihr Team ihn nicht lesen kann, ist der Ablauf noch nicht fertig."),
    "in.2.t": ("Let visitors answer their own question", "Besucher ihre Frage selbst beantworten lassen"),
    "in.2.k": ("Web Design & Development", "Webdesign & Entwicklung"),
    "in.2.p": ("Most product pages describe. The ones we like to build let people try: turn the object, change the finish, see it in place.|A configurator or a 3D viewer is worth the effort when the product is hard to judge from a photo. It is not worth it as decoration.|Every interactive part needs a plain fallback: a picture, a list, a link. The page has to work for someone who never touches the model.",
               "Die meisten Produktseiten beschreiben. Die, die wir gern bauen, lassen ausprobieren: das Objekt drehen, die Oberfläche wechseln, es am Einsatzort sehen.|Ein Konfigurator oder eine 3D-Ansicht lohnt sich, wenn sich das Produkt auf einem Foto schwer beurteilen lässt. Als Dekoration lohnt es sich nicht.|Jeder interaktive Teil braucht eine einfache Alternative: ein Bild, eine Liste, einen Link. Die Seite muss auch für jemanden funktionieren, der das Modell nie anfasst."),
    "in.3.t": ("What AI should not decide in your marketing", "Was KI in Ihrem Marketing nicht entscheiden sollte"),
    "in.3.k": ("Branding & Creative Strategy", "Branding & Kreativstrategie"),
    "in.3.p": ("AI is good at variants: ten subject lines, five formats, a first draft in your tone. It is not good at knowing which one is true for your company.|Keep three things with people: what you promise, who you speak to, and what you would never say. Everything else can be prepared by a machine.|A brand voice written down in a few clear rules is what makes this work. Without it, every draft sounds like everyone else.",
               "KI ist gut in Varianten: zehn Betreffzeilen, fünf Formate, ein erster Entwurf in Ihrer Tonalität. Sie weiß nicht, welche davon für Ihr Unternehmen stimmt.|Behalten Sie drei Dinge bei Menschen: was Sie versprechen, mit wem Sie sprechen und was Sie niemals sagen würden. Alles andere kann eine Maschine vorbereiten.|Eine Markenstimme, in wenigen klaren Regeln aufgeschrieben, macht das möglich. Ohne sie klingt jeder Entwurf wie alle anderen."),

    # ---- footer
    "ft.imprint": ("Imprint", "Impressum"), "ft.privacy": ("Privacy", "Datenschutz"),
    "ft.line": ("Less manual. More magic.", "Weniger Handarbeit. Mehr Magie."),
    "ft.legal": ("Legal notice & privacy", "Impressum & Datenschutz"),
    "ft.top": ("Back to top", "Nach oben"),
}
HTML_KEYS = []

SERVICES = [  # id, accent, related work filter
    ("ai", "#32B7FF"), ("web", "#307BFF"), ("seo", "#934BFF"), ("mkt", "#C24DFF"), ("brand", "#EC4CFF"),
]

# --------------------------------------------------------------------------
# Portfolio. Only facts about what was built; no results or client quotes.
# Remove an entry here and rerun the script to take a project off the site.
# --------------------------------------------------------------------------
WORK = [
    dict(slug="schmoll-asia", name="Schmoll Asia Pacific", year="2026", url="https://schmoll-asia.com/", scroll=False, services="web seo",
         type=("Company website", "Unternehmenswebsite"),
         scope=("Custom WordPress theme, product pages, media hub", "Eigenes WordPress-Theme, Produktseiten, Media Hub"),
         stack="WordPress, custom theme, PHP, JavaScript",
         what=("The website of Schmoll Asia Pacific, the localized service team for Schmoll machines for printed circuit board production.",
               "Die Website von Schmoll Asia Pacific, dem Serviceteam vor Ort für Schmoll-Maschinen zur Leiterplattenfertigung."),
         built=("The site rebuilt as a custom theme|A media hub with article pages|Product pages with brochures and self-hosted videos|A new header and a footer with a contact form",
                "Die Website als eigenes Theme neu aufgebaut|Ein Media Hub mit Artikelseiten|Produktseiten mit Broschüren und selbst gehosteten Videos|Ein neuer Header und ein Footer mit Kontaktformular")),
    dict(slug="das", name="DAS Automation", year="2026", url="https://das-automation.com/", scroll=False, services="web",
         type=("Company website", "Unternehmenswebsite"),
         scope=("German and English site as a custom WordPress theme", "Deutsche und englische Website als eigenes WordPress-Theme"),
         stack="WordPress, custom theme, HTML, CSS, JavaScript",
         what=("The website of a maker of drives and controls for industrial doors, in German and English.",
               "Die Website eines Herstellers von Antrieben und Steuerungen für Industrietore, auf Deutsch und Englisch."),
         built=("The site packaged as a WordPress theme and put live on the company's domain|Redirects from the addresses of the old site|A floating navigation with a language switcher|Hero pictures and a loading screen with the gear from the logo",
                "Die Website als WordPress-Theme verpackt und auf der Domain des Unternehmens live gestellt|Weiterleitungen von den Adressen der alten Website|Eine schwebende Navigation mit Sprachwahl|Titelbilder und ein Ladebildschirm mit dem Zahnrad aus dem Logo")),
    dict(slug="dtt", name="DTT Tor-Studio", year="2026", url="https://b777-7ao.github.io/DTT/", scroll=True, services="web brand",
         type=("Website and 3D configurator", "Website und 3D-Konfigurator"),
         scope=("15-page website, real-time door configurator", "Website mit 15 Seiten, Tor-Konfigurator in Echtzeit"),
         stack="HTML, CSS, JavaScript, Three.js",
         what=("A German website for a garage and industrial door supplier, with a configurator that shows the door in 3D while it is being put together.",
               "Eine deutsche Website für einen Anbieter von Garagen- und Industrietoren, mit einem Konfigurator, der das Tor beim Zusammenstellen in 3D zeigt."),
         built=("A product studio that shows the door on its own, on a house, or over the visitor's own photo|Door designs, finishes and colours modelled from the product catalogue|A price indication that follows the configuration|German copy and page structure for fifteen pages",
                "Ein Produktstudio, das das Tor einzeln, am Haus oder über dem eigenen Foto zeigt|Tordesigns, Oberflächen und Farben nach dem Produktkatalog modelliert|Eine Preisindikation, die der Konfiguration folgt|Deutsche Texte und Seitenstruktur für fünfzehn Seiten")),
    dict(slug="loading-systems", name="Loading Systems Deutschland", year="2026", url="https://www.loading-systems.com/de-de", scroll=False, services="mkt",
         type=("Social media content", "Social-Media-Inhalte"),
         scope=("Weekly LinkedIn posts for the country pages", "Wöchentliche LinkedIn-Beiträge für die Länderseiten"),
         stack="LinkedIn, Instagram, Facebook, Semrush Social",
         what=("Weekly social media posts for a supplier of loading bay equipment: dock levellers, industrial doors and dock shelters.",
               "Wöchentliche Social-Media-Beiträge für einen Anbieter von Verladetechnik: Überladebrücken, Industrietore und Torabdichtungen."),
         built=("One post a week for each country page, written natively in each language|Germany also on Instagram and Facebook|Every picture checked against the product in the text|Topics planned from search data",
                "Ein Beitrag pro Woche für jede Länderseite, in jeder Sprache muttersprachlich geschrieben|Deutschland zusätzlich auf Instagram und Facebook|Jedes Bild mit dem Produkt im Text abgeglichen|Themen aus Suchdaten geplant")),
    dict(slug="assxlhmt", name="ASS x LHMT", year="2026", url="https://assxlhmt.de/", scroll=False, services="web",
         type=("Website care, careers and news", "Website-Betreuung, Karriere und News"),
         scope=("Careers page, news section, ongoing updates", "Karriereseite, News-Bereich, laufende Pflege"),
         stack="WordPress, Divi",
         what=("The website of a maker of automation for printed circuit board production, in German and English.",
               "Die Website eines Herstellers von Automation für die Leiterplattenfertigung, auf Deutsch und Englisch."),
         built=("A careers page with the open positions|A news section that shows the company's LinkedIn articles as web pages|A phone layout that brings the job listings to the top",
                "Eine Karriereseite mit den offenen Stellen|Ein News-Bereich, der die LinkedIn-Beiträge des Unternehmens als Webseiten zeigt|Eine Handy-Ansicht, in der die Stellen ganz oben stehen")),
    dict(slug="hifa", name="HIFA Technology", year="2026", url="https://hifa.tech/", scroll=False, services="web seo",
         type=("Website care and search optimisation", "Website-Betreuung und Suchmaschinenoptimierung"),
         scope=("Maintenance, page descriptions, clean-up", "Wartung, Seitenbeschreibungen, Aufräumen"),
         stack="WordPress, Divi",
         what=("The website of a precision manufacturing company, in English, Chinese and German.",
               "Die Website eines Unternehmens für Präzisionsfertigung, auf Englisch, Chinesisch und Deutsch."),
         built=("Search descriptions written for 51 pages|Theme and plugin updates|Old demo and duplicate pages cleared out|The contact address changed across the site",
                "Suchbeschreibungen für 51 Seiten geschrieben|Updates für Theme und Plugins|Alte Demo- und doppelte Seiten entfernt|Die Kontaktadresse auf der ganzen Website geändert")),
    dict(slug="schmoll-america", name="Schmoll America", year="2026", url="https://www.schmollamerica.com/", scroll=False, services="web",
         type=("Company website", "Unternehmenswebsite"), scope=None, stack=None, built=None,
         what=("The website of Schmoll America, presenting the Schmoll group and its product range.",
               "Die Website von Schmoll America, die die Schmoll-Gruppe und ihr Produktprogramm vorstellt.")),
    dict(slug="cardiosim", name="CardioSim", year="2026", url="https://b777-7ao.github.io/cardiosim/", scroll=False, services="web brand",
         type=("Product website with 3D viewer", "Produkt-Website mit 3D-Ansicht"),
         scope=("Single-product site, brand mark, interactive 3D model", "Ein-Produkt-Seite, Markenzeichen, interaktives 3D-Modell"),
         stack="Next.js, TypeScript, Tailwind CSS, React Three Fiber",
         what=("A product page for a silicone heart model used to practise suturing. Visitors turn the model, zoom in on the surface and switch on the practice areas.",
               "Eine Produktseite für ein Silikon-Herzmodell zum Üben von Nähten. Besucher drehen das Modell, zoomen an die Oberfläche und blenden die Übungsbereiche ein."),
         built=("A 3D model reconstructed from photographs of the real product|A viewer with preset views, markers and a fullscreen mode|Logo, colour system and product pictures|A cart with a checkout step prepared for Stripe",
                "Ein 3D-Modell, rekonstruiert aus Fotos des echten Produkts|Eine Ansicht mit festen Perspektiven, Markierungen und Vollbild|Logo, Farbsystem und Produktbilder|Ein Warenkorb mit einem für Stripe vorbereiteten Bezahlschritt")),
    dict(slug="tc-biblis", name="TC Biblis", year="2026", url="https://www.tc-biblis.de/", scroll=True, services="web",
         type=("Club website", "Vereinswebsite"),
         scope=("Multi-page site, content management for the club", "Mehrseitige Website, Inhaltspflege für den Verein"),
         stack="WordPress block theme, JavaScript, Sveltia CMS",
         what=("The website of a tennis club: courts and hall, training, teams, membership, dates and news.",
               "Die Website eines Tennisvereins: Anlage und Halle, Training, Mannschaften, Mitgliedschaft, Termine und Neuigkeiten."),
         built=("A custom theme with grouped navigation for the club's sections|Content the club edits itself: texts, pictures, news, trainers and board|A sponsors page and a link to the court booking system|News entries with picture and full text",
                "Ein eigenes Theme mit gruppierter Navigation für die Vereinsbereiche|Inhalte, die der Verein selbst pflegt: Texte, Bilder, Neuigkeiten, Trainer und Vorstand|Eine Sponsorenseite und ein Link zur Platzbuchung|Neuigkeiten mit Bild und vollem Text")),
    dict(slug="zum-netzroller", name="Zum Netzroller", year="2026", url="https://b777-7ao.github.io/zum-netzroller/", scroll=True, services="web brand",
         type=("Restaurant website", "Restaurant-Website"),
         scope=("Seven pages, menu, gallery, reservation request", "Sieben Seiten, Speisekarte, Galerie, Reservierungsanfrage"),
         stack="HTML, CSS, JavaScript, Sveltia CMS",
         what=("A website for an Italian restaurant, designed like a printed bill of fare: paper tones, letterpress labels and framed photographs.",
               "Eine Website für ein italienisches Restaurant, gestaltet wie eine gedruckte Speisekarte: Papiertöne, Buchdruck-Etiketten und gerahmte Fotos."),
         built=("A menu page set like a printed card, editable without code|Gallery, contact and reservation request pages|A colour system taken from the restaurant's logo|Line icons drawn for the site",
                "Eine Speisekarte im Stil einer gedruckten Karte, ohne Code pflegbar|Galerie, Kontakt und Reservierungsanfrage|Ein Farbsystem aus dem Logo des Restaurants|Eigens gezeichnete Linien-Icons")),
    dict(slug="get-a-grip", name="Get a Grip", year="2026", url="https://b777-7ao.github.io/get-a-grip-site/", scroll=False, services="web mkt",
         type=("Marketing site with interactive wall", "Marketing-Seite mit interaktiver Wand"),
         scope=("One page, interactive route explorer", "Eine Seite, interaktiver Routen-Explorer"),
         stack="HTML, CSS, JavaScript, SVG",
         what=("A one-page site for 3D scans of bouldering walls. The hero is a real wall, traced hold by hold; choosing a colour shows one route.",
               "Eine einseitige Website für 3D-Scans von Boulderwänden. Der Einstieg ist eine echte Wand, Griff für Griff nachgezeichnet; eine Farbe wählen zeigt eine Route."),
         built=("Two wall sections traced from photographs into interactive graphics|Colour chips that isolate each route|Direct links that open the page on a chosen route|German copy for climbing gyms",
                "Zwei Wandabschnitte, aus Fotos in interaktive Grafiken übertragen|Farbchips, die jede Route einzeln zeigen|Direktlinks, die die Seite mit einer gewählten Route öffnen|Deutsche Texte für Boulderhallen")),
]
for w in WORK:
    s = w["slug"]
    K[f"w.{s}.type"] = w["type"]; K[f"w.{s}.what"] = w["what"]
    if w.get("scope"): K[f"w.{s}.scope"] = w["scope"]
    if w.get("built"): K[f"w.{s}.built"] = w["built"]


def t(key, tag="span", cls="", attrs=""):
    c = f' class="{cls}"' if cls else ""
    return f'<{tag}{c} data-i18n="{key}"{attrs}>{K[key][0]}</{tag}>'


def li_list(key):
    """A list whose items are stored pipe-separated under one key."""
    items = K[key][0].split("|")
    return f'<ul class="ticks" data-i18n-list="{key}">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


SPRITE = """<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></symbol>
  <symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></symbol>
  <symbol id="i-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-form" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/></symbol>
  <symbol id="i-inbox" viewBox="0 0 24 24"><path d="M3 13l3-8h12l3 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h5l1 3h6l1-3h5"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6"/></symbol>
  <symbol id="i-crm" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6"/></symbol>
  <symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>
  <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8"/></symbol>
</svg>"""

HEAD_SCRIPT = """<script>
(function(){try{var d=document.documentElement;d.dataset.theme='light';var l=localStorage.getItem('am-lang');if(!l){l=(navigator.language||'en').toLowerCase().startsWith('de')?'de':'en'}d.lang=l;if(!sessionStorage.getItem('am-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('am-loading')}catch(e){}})();
</script>"""

NAV = [("services.html", "nav.services"), ("work.html", "nav.work"), ("process.html", "nav.process"), ("about.html", "nav.about")]
ALL = [("index.html", "nav.home"), ("services.html", "nav.services"), ("work.html", "nav.work"), ("process.html", "nav.process"),
       ("about.html", "nav.about"), ("insights.html", "nav.insights"), ("contact.html", "nav.contact")]
SCN = ["leads", "campaigns", "creative", "reporting"]


def header(current):
    links = "".join(
        f'<a href="{h}" data-i18n="{k}"{" aria-current=page" if h == current or (h == "services.html" and current.startswith("service-")) or (h == "work.html" and current.startswith("case-")) else ""}>{K[k][0]}</a>' for h, k in NAV)
    big = "".join(
        f'<li><a href="{h}"{" aria-current=page" if h == current else ""}><span data-i18n="{k}">{K[k][0]}</span></a></li>'
        for h, k in ALL)
    return f"""{SPRITE}
<div class="am-loader" aria-hidden="true"><div class="am-loader-in"><div class="am-loader-hop"><span class="am-loader-bunny"><svg viewBox="0 0 64 48" fill="#fff"><ellipse class="ear" cx="42.500" cy="9" rx="3" ry="9.500" transform="rotate(-14 42.500 9)"/><ellipse class="ear" cx="48.500" cy="10" rx="2.800" ry="9" transform="rotate(12 48.500 10)"/><circle cx="9" cy="27" r="4.300"/><ellipse cx="26" cy="30" rx="16.500" ry="11.500"/><circle cx="45.500" cy="22" r="8.700"/><ellipse cx="20" cy="41.500" rx="9.500" ry="3.500"/><ellipse cx="40" cy="42" rx="5.500" ry="2.700"/><circle cx="48.800" cy="20.500" r="1.200" fill="#07070D"/></svg></span></div><div class="am-loader-line"><i></i></div></div></div>
<a class="skip" href="#main" data-i18n="skip">Skip to content</a>

<header class="nav">
  <div class="nav-inner">
    <a class="brand" href="index.html" aria-label="addmagic home">
      <img class="brand-lockup" src="assets/logo-lockup.webp" alt="addmagic" width="651" height="220">
    </a>
    <nav class="links" aria-label="Main">{links}</nav>
    <div class="controls">
      <div class="lang" role="group" aria-label="Language">
        <button type="button" data-lang="de" aria-pressed="false">DE</button>
        <button type="button" data-lang="en" aria-pressed="true">EN</button>
      </div>
      <a class="btn btn-nav" href="contact.html"><span data-i18n="nav.cta">Let's talk</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
      <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">
        <span class="menu-btn-label" data-i18n="nav.menu">Menu</span><span class="menu-btn-icon" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </div>
</header>

<div class="menu dark" id="menu" aria-hidden="true" inert>
  <div class="menu-inner">
    <nav aria-label="All pages"><ul class="menu-links">{big}</ul></nav>
    <div class="menu-side">
      <p class="menu-note" data-i18n="menu.note">{K["menu.note"][0]}</p>
      <a class="menu-mail" href="mailto:hello@addmagic.de">hello@addmagic.de</a>
    </div>
  </div>
</div>
"""


def footer():
    word = "".join(f'<span style="--i:{i}">{c}</span>' for i, c in enumerate("addmagic"))
    links = "".join(f'<a href="{h}" data-i18n="{k}">{K[k][0]}</a>' for h, k in ALL[1:])
    return f"""<footer class="footer fx-footer dark">
  <div class="foot-peek"><button type="button" data-guide-open aria-label="{K["g.peek"][0]}" data-i18n-aria="g.peek"><img src="assets/guide-rabbit.webp" alt="" width="392" height="720" loading="lazy" decoding="async"></button></div>
  <div class="container">
    <div class="foot-top">
      <p class="foot-line" data-i18n="ft.line">{K["ft.line"][0]}</p>
      <a class="btn btn-primary btn-lg" href="contact.html"><span data-i18n="nav.cta">Let's talk</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
    <div class="foot-bottom">
      <nav class="footer-links" aria-label="Footer">{links}<a href="legal.html#impressum" data-i18n="ft.imprint">Imprint</a><a href="legal.html#datenschutz" data-i18n="ft.privacy">Privacy</a></nav>
      <p class="footer-note">© 2026 AddMagic UG (haftungsbeschränkt) · Bensheim</p>
      <a class="foot-up" href="#main"><span data-i18n="ft.top">{K["ft.top"][0]}</span><svg class="icon" aria-hidden="true" style="transform:rotate(180deg)"><use href="#i-down"/></svg></a>
    </div>
  </div>
</footer>
<button class="guide-tab" id="guideTab" type="button" aria-expanded="false" aria-controls="guide">
  <span class="guide-tab-rabbit" aria-hidden="true"><img src="assets/guide-rabbit.webp" alt="" width="392" height="720" decoding="async"></span>
  <span class="guide-tab-label" data-i18n="g.tab">{K["g.tab"][0]}</span>
  <img class="guide-tab-paw guide-tab-paw-l" src="assets/guide-paw-l.webp" alt="" width="82" height="68" aria-hidden="true">
  <img class="guide-tab-paw guide-tab-paw-r" src="assets/guide-paw-r.webp" alt="" width="78" height="64" aria-hidden="true">
</button>
<aside class="guide" id="guide" role="dialog" aria-labelledby="guideTitle" aria-hidden="true" inert>
  <button class="guide-close" type="button" aria-label="{K["g.close"][0]}" data-i18n-aria="g.close"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>
  <div class="guide-head">
    <div class="guide-face" aria-hidden="true"><img src="assets/guide-rabbit.webp" alt="" width="392" height="720" loading="lazy" decoding="async"></div>
    <p class="guide-bubble"><b id="guideTitle" data-i18n="g.title">{K["g.title"][0]}</b><span class="guide-say" aria-live="polite">{K["g.hello"][0]}</span></p>
  </div>
  <form autocomplete="off">
    <label for="guideInput" data-i18n="g.label">{K["g.label"][0]}</label>
    <input class="guide-input" id="guideInput" type="search" placeholder="{K["g.ph"][0]}" data-i18n-ph="g.ph">
  </form>
  <ul class="guide-results"></ul>
  <p class="guide-note" data-i18n="g.note">{K["g.note"][0]}</p>
</aside>
"""


def page(file, title_en, title_de, desc, body, css=(), js=(), cls="", module=""):
    extra_css = "".join(f'<link rel="stylesheet" href="{c}?v={V}">\n' for c in css)
    extra_js = "".join(f'<script src="{j}?v={V}" defer></script>\n' for j in js)
    if module:
        extra_js += f'<script type="module" src="{module}?v={V}"></script>\n'
        pass
    html = f"""<!doctype html>
<html lang="en" data-theme="light" data-title-en="{title_en}" data-title-de="{title_de}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title_en}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#F5F5FD">
<meta property="og:type" content="website">
<meta property="og:site_name" content="addmagic">
<meta property="og:title" content="{title_en}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://addmagic.de/assets/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="assets/icon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="assets/icon-192.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="preload" href="assets/fonts/Outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/DMSans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="styles.css?v={V}">
<link rel="stylesheet" href="fx.css?v={V}">
<link rel="stylesheet" href="calm.css?v={V}">
{extra_css}{HEAD_SCRIPT}
</head>
<body class="{cls}">
{header(file)}
<main id="main">
{body}
</main>
{footer()}
<script src="i18n.js?v={V}" defer></script>
<script src="app.js?v={V}" defer></script>
<script src="fx.js?v={V}" defer></script>
<script src="guide.js?v={V}" defer></script>
{extra_js}</body>
</html>
"""
    (ROOT / file).write_text(html, encoding="utf-8")


def work_card(w, cls="work-card"):
    s = w["slug"]
    scroll = f"assets/work/{s}-scroll.webp" if w["scroll"] else ""
    return f"""<a class="{cls}" href="case-{s}.html" data-cursor="view" data-slug="{s}"{f' data-scroll="{scroll}"' if scroll else ''}>
      <span class="work-frame" style="view-transition-name:w-{s}">
        <img class="work-cover" src="assets/work/{s}-cover.webp" alt="" loading="lazy" decoding="async" width="1400" height="875">
        {f'<img class="work-scroll" src="{scroll}" alt="" loading="lazy" decoding="async">' if scroll else ''}
      </span>
      <span class="work-meta">
        <span class="work-name">{w["name"]}</span>
        <span class="work-type" data-i18n="w.{s}.type">{w["type"][0]}</span>
        <span class="work-year">{w["year"]}</span>
      </span>
    </a>"""


# --------------------------------------------------------------------------
# Home
# --------------------------------------------------------------------------
def build_home():
    needs = "".join(
        f'<li><a href="service-{sid}.html"><span data-i18n="need.{sid}">{K[f"need.{sid}"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a></li>'
        for sid, _ in SERVICES)
    steps = "".join(
        f'<li><h3 data-i18n="how.{n}.t">{K[f"how.{n}.t"][0]}</h3><p data-i18n="how.{n}.p">{K[f"how.{n}.p"][0]}</p></li>' for n in (1, 2, 3))
    gallery = "".join(f'<li>{work_card(w)}</li>' for w in WORK[:3])
    body = f"""<section class="calm-hero dark" aria-labelledby="hero-title">
  <div class="sky" aria-hidden="true"><i class="sky-glow sky-glow-a"></i><i class="sky-glow sky-glow-b"></i><span class="sky-orbit sky-orbit-1"><i></i></span><span class="sky-orbit sky-orbit-2"><i></i></span></div>
  <div class="container">
    <div>
      <h1 id="hero-title"><span data-i18n="hero.l1">Less manual.</span><span data-i18n="hero.l2">More magic.</span></h1>
      <p class="lead" data-i18n="home.lead">{K["home.lead"][0]}</p>
      <div class="hero-cta">
        <a class="btn btn-primary btn-lg" href="contact.html"><span data-i18n="hero.cta1">Start a project</span></a>
        <a class="btn btn-ghost btn-lg" href="work.html"><span data-i18n="hero.cta2">See the work</span></a>
      </div>
    </div>
    <nav class="need" aria-labelledby="need-title">
      <h2 id="need-title" data-i18n="need.h">{K["need.h"][0]}</h2>
      <ul>{needs}
        <li><button type="button" class="need-unsure" data-guide-open><span data-i18n="need.unsure">{K["need.unsure"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></button></li>
      </ul>
    </nav>
  </div>
</section>

<section class="calm-sec" aria-labelledby="how-title">
  <div class="container">
    <h2 id="how-title" data-i18n="how.h">{K["how.h"][0]}</h2>
    <ol class="calm-steps">{steps}</ol>
    <a class="more" href="process.html"><span data-i18n="how.more">{K["how.more"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a>
  </div>
</section>

<section class="calm-sec" aria-labelledby="wk-title">
  <div class="container">
    <h2 id="wk-title" data-i18n="wk.h">{K["wk.h"][0]}</h2>
    <p class="lead" data-i18n="wk.lead">{K["wk.lead"][0]}</p>
    <ul class="calm-work">{gallery}</ul>
    <a class="more" href="work.html"><span data-i18n="wk.all">{K["wk.all"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a>
  </div>
</section>

<section class="calm-close dark" aria-labelledby="cl-title">
  <div class="container">
    <h2 id="cl-title" data-i18n="cl.h">{K["cl.h"][0]}</h2>
    <p class="lead" data-i18n="cl.p">{K["cl.p"][0]}</p>
    <a class="btn btn-primary btn-lg" href="contact.html"><span data-i18n="nav.cta">Let's talk</span></a>
    <a class="cl-mail" href="mailto:hello@addmagic.de">hello@addmagic.de</a>
  </div>
</section>"""
    page("index.html", "addmagic · Less manual. More magic.", "addmagic · Weniger Handarbeit. Mehr Magie.",
         "addmagic is a creative technology and AI marketing agency in Bensheim, Germany: AI integration and automation, web design and development, SEO, digital marketing and branding.",
         body, cls="home calm")


# --------------------------------------------------------------------------
# Services
# --------------------------------------------------------------------------
def build_services():
    rows = ""
    for i, (sid, col) in enumerate(SERVICES):
        extra = (f'<a class="more" href="solutions.html"><span data-i18n="svp.auto">{K["svp.auto"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a>'
                 if sid == "ai" else
                 f'<a class="more" href="work.html"><span data-i18n="svp.work">{K["svp.work"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a>')
        rows += f"""<div class="acc{' open' if i == 0 else ''}" id="{sid}" style="--c:{col}">
      <h2 class="acc-h"><button type="button" aria-expanded="{'true' if i == 0 else 'false'}" aria-controls="acc-{sid}" data-cursor="open">
        <i class="acc-dot" aria-hidden="true"></i><span data-i18n="sv.{sid}.t">{K[f"sv.{sid}.t"][0]}</span><span class="acc-x" aria-hidden="true"><svg class="icon"><use href="#i-plus"/></svg></span></button></h2>
      <div class="acc-body" id="acc-{sid}" role="region"><div class="acc-in">
        <p class="acc-p" data-i18n="sv.{sid}.p">{K[f"sv.{sid}.p"][0]}</p>
        <div><p class="co-inc" data-i18n="co.includes">{K["co.includes"][0]}</p>{li_list(f"sv.{sid}.l")}</div>
        <div class="acc-links"><a class="more" href="service-{sid}.html"><span data-i18n="sp.open">Open</span> <span data-i18n="sv.{sid}.t">{K[f"sv.{sid}.t"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a>{extra}<a class="more" href="contact.html?topic={sid}"><span data-i18n="svp.talk">{K["svp.talk"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a></div>
      </div></div>
    </div>"""
    body = f"""<section class="page-head container big">
  <h1 class="kinetic" data-split="chars" data-i18n="svp.h">{K["svp.h"][0]}</h1>
  <p class="lead" data-i18n="svp.lead">{K["svp.lead"][0]}</p>
</section>
<section class="container accs">{rows}</section>"""
    page("services.html", "Services · addmagic", "Leistungen · addmagic",
         "AI and automation, web development, SEO, digital marketing and branding from addmagic.", body, cls="inner")


def build_service_pages():
    for sid, col in SERVICES:
        others = "".join(
            f'<li><a class="wrow srow" href="service-{o}.html" style="--c:{c}"><span class="wrow-name" data-i18n="sv.{o}.t">{K[f"sv.{o}.t"][0]}</span><i class="acc-dot" aria-hidden="true"></i></a></li>'
            for o, c in SERVICES if o != sid)
        rel = [w for w in WORK if sid in w["services"].split()]
        related = ""
        if rel:
            related = f"""<section class="section"><div class="container"><h2 class="sp-h" data-i18n="sp.work">{K["sp.work"][0]}</h2>
    <ul class="sp-work">{"".join(f"<li>{work_card(w)}</li>" for w in rel[:3])}</ul></div></section>"""
        special = ""
        if sid == "ai":
            flows = "".join(
                f'<div class="sp-flow"><h3 data-i18n="scn.{sc}.name">{K[f"scn.{sc}.name"][0]}</h3><p class="sp-claim" data-i18n="scn.{sc}.claim">{K[f"scn.{sc}.claim"][0]}</p><p data-i18n="scn.{sc}.desc">{K[f"scn.{sc}.desc"][0]}</p></div>'
                for sc in SCN)
            special = f"""<section class="section"><div class="container"><h2 class="sp-h"><span data-i18n="ch.h1">Four systems.</span> <span class="grad" data-i18n="ch.h2">One connected loop.</span></h2>
    <div class="sp-flows">{flows}</div>
    <a class="more" href="solutions.html"><span data-i18n="ch.more">{K["ch.more"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></a></div></section>"""
        body = f"""<section class="page-head container sp-head" style="--c:{col}">
  <a class="back" href="services.html"><svg class="icon" aria-hidden="true"><use href="#i-left"/></svg><span data-i18n="sp.back">{K["sp.back"][0]}</span></a>
  <h1 class="kinetic" data-split="words" data-i18n="sv.{sid}.t">{K[f"sv.{sid}.t"][0]}</h1>
  <p class="lead" data-i18n="sv.{sid}.p">{K[f"sv.{sid}.p"][0]}</p>
  <i class="sp-orb" aria-hidden="true"></i>
</section>
<section class="container sp-grid">
  <div class="reveal"><h2 class="sp-h" data-i18n="sp.covers">{K["sp.covers"][0]}</h2>{li_list(f"sv.{sid}.l")}</div>
  <div class="reveal"><h2 class="sp-h" data-i18n="sp.start">{K["sp.start"][0]}</h2><p class="acc-p" data-i18n="sv.{sid}.start">{K[f"sv.{sid}.start"][0]}</p>
    <a class="btn btn-primary" href="contact.html?topic={sid}" style="margin-top:28px"><span data-i18n="svp.talk">{K["svp.talk"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>
</section>
{special}
{related}
<section class="section"><div class="container"><h2 class="sp-h" data-i18n="sp.other">{K["sp.other"][0]}</h2><ul class="wlist sp-others">{others}</ul></div></section>"""
        page(f"service-{sid}.html", f"{K[f'sv.{sid}.t'][0]} · addmagic", f"{K[f'sv.{sid}.t'][1]} · addmagic", K[f"sv.{sid}.p"][0], body, cls="inner")


def build_insights():
    arts = ""
    for n in ("1", "2", "3"):
        paras = "".join(f"<p>{x}</p>" for x in K[f"in.{n}.p"][0].split("|"))
        arts += f"""<div class="acc art{' open' if n == '1' else ''}" id="note-{n}" style="--c:#32B7FF">
      <h2 class="acc-h"><button type="button" aria-expanded="{'true' if n == '1' else 'false'}" aria-controls="art-{n}" data-cursor="open">
        <i class="acc-dot" aria-hidden="true"></i><span><span class="art-k" data-i18n="in.{n}.k">{K[f"in.{n}.k"][0]}</span><span data-i18n="in.{n}.t">{K[f"in.{n}.t"][0]}</span></span><span class="acc-x" aria-hidden="true"><svg class="icon"><use href="#i-plus"/></svg></span></button></h2>
      <div class="acc-body" id="art-{n}" role="region"><div class="acc-in art-in"><div class="art-text" data-i18n-paras="in.{n}.p">{paras}</div></div></div>
    </div>"""
    body = f"""<section class="page-head container big">
  <h1 class="kinetic" data-split="chars" data-i18n="in.h">{K["in.h"][0]}</h1>
  <p class="lead" data-i18n="in.lead">{K["in.lead"][0]}</p>
</section>
<section class="container accs">{arts}</section>"""
    page("insights.html", "Insights · addmagic", "Einblicke · addmagic",
         "Short notes from addmagic on automation, interactive websites and brand voice.", body, cls="inner")


# --------------------------------------------------------------------------
# Work index + case studies
# --------------------------------------------------------------------------
def build_work():
    rows = ""
    for w in WORK:
        s = w["slug"]
        scroll = f"assets/work/{s}-scroll.webp" if w["scroll"] else f"assets/work/{s}-cover.webp"
        rows += f"""<li><a class="wrow" href="case-{s}.html" data-cursor="view" data-preview="{scroll}" data-slug="{s}">
      <span class="wrow-name">{w["name"]}</span>
      <span class="wrow-type" data-i18n="w.{s}.type">{w["type"][0]}</span>
      <span class="wrow-year">{w["year"]}</span>
      <span class="wrow-img" style="view-transition-name:w-{s}"><img src="assets/work/{s}-cover.webp" alt="" loading="lazy" decoding="async" width="1400" height="875"></span>
    </a></li>"""
    body = f"""<section class="page-head container big">
  <h1 class="kinetic" data-split="chars" data-i18n="wkp.h">{K["wkp.h"][0]}</h1>
  <p class="lead" data-i18n="wkp.lead">{K["wkp.lead"][0]}</p>
</section>
<section class="container"><ul class="wlist" id="wlist">{rows}</ul></section>
<div class="wpreview" aria-hidden="true"><img alt=""></div>"""
    page("work.html", "Work · addmagic", "Arbeiten · addmagic",
         "Selected projects by addmagic: websites, product experiences and interactive tools.", body, cls="inner")

    for i, w in enumerate(WORK):
        s = w["slug"]
        nxt = WORK[(i + 1) % len(WORK)]
        shot = f"assets/work/{s}-scroll.webp" if w["scroll"] else ""
        body = f"""<article class="case">
  <header class="container case-head">
    <a class="back" href="work.html"><svg class="icon" aria-hidden="true"><use href="#i-left"/></svg><span data-i18n="cs.back">{K["cs.back"][0]}</span></a>
    <h1 class="kinetic" data-split="chars">{w["name"]}</h1>
    <p class="lead" data-i18n="w.{s}.what">{w["what"][0]}</p>
  </header>
  <div class="container"><div class="case-cover" style="view-transition-name:w-{s}"><img src="assets/work/{s}-cover.webp" alt="{w['name']}: screenshot of the live site" width="1400" height="875" data-parallax></div></div>
  <div class="container case-grid">
    <dl class="case-meta">
      <div><dt data-i18n="cs.type">Type</dt><dd data-i18n="w.{s}.type">{w["type"][0]}</dd></div>
      <div><dt data-i18n="cs.year">Year</dt><dd>{w["year"]}</dd></div>
      {f'<div><dt data-i18n="cs.scope">Scope</dt><dd data-i18n="w.{s}.scope">{w["scope"][0]}</dd></div>' if w.get("scope") else ''}
      {f'<div><dt data-i18n="cs.stack">Built with</dt><dd>{w["stack"]}</dd></div>' if w.get("stack") else ''}
    </dl>
    <div class="case-body">
      {f'<h2 data-i18n="cs.built">{K["cs.built"][0]}</h2>' + li_list(f"w.{s}.built") if w.get("built") else ''}
      <a class="btn btn-ghost" href="{w['url']}" target="_blank" rel="noopener"><span data-i18n="cs.live">{K["cs.live"][0]}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
  {f'<div class="container"><figure class="case-shot"><div class="case-shot-win"><img src="{shot}" alt="" loading="lazy" decoding="async"></div><figcaption data-i18n="cs.shot">{K["cs.shot"][0]}</figcaption></figure></div>' if shot else ''}
  <a class="case-next" href="case-{nxt['slug']}.html" data-cursor="view">
    <span class="container"><span class="case-next-label" data-i18n="cs.next">{K["cs.next"][0]}</span><span class="case-next-name">{nxt["name"]}</span></span>
  </a>
</article>"""
        page(f"case-{s}.html", f"{w['name']} · addmagic", f"{w['name']} · addmagic", w["what"][0], body, cls="inner")


# --------------------------------------------------------------------------
# Existing pages: swap in the shared chrome
# --------------------------------------------------------------------------
def patch_existing():
    for file in ["process.html", "about.html", "contact.html", "legal.html", "solutions.html"]:
        p = ROOT / file
        s = p.read_text(encoding="utf-8")
        # header: from the sprite (or skip link) to </header>, plus an already inserted menu overlay
        s = re.sub(r'<svg width="0" height="0".*?</header>\s*(<div class="menu.*?</div>\s*</div>\s*</div>\s*)?', lambda m: header(file), s, count=1, flags=re.S)
        s = re.sub(r'<footer class="footer.*?(?=<script src="(?:i18n|app)\.js)', lambda m: footer(), s, count=1, flags=re.S)
        s = re.sub(r"<script>\s*\(function\(\)\{try\{.*?</script>", lambda m: HEAD_SCRIPT, s, count=1, flags=re.S)
        s = re.sub(r'href="styles\.css\?v=\d+">(\s*<link rel="stylesheet" href="fx\.css\?v=\d+">)?(\s*<link rel="stylesheet" href="calm\.css\?v=\d+">)?',
                   f'href="styles.css?v={V}">\n<link rel="stylesheet" href="fx.css?v={V}">\n<link rel="stylesheet" href="calm.css?v={V}">', s, count=1)
        s = re.sub(r'(<script src="i18n\.js\?v=\d+" defer></script>\s*)?<script src="app\.js\?v=\d+" defer></script>(\s*<script src="fx\.js\?v=\d+" defer></script>)?(\s*<script src="guide\.js\?v=\d+" defer></script>)?',
                   f'<script src="i18n.js?v={V}" defer></script>\n<script src="app.js?v={V}" defer></script>\n<script src="fx.js?v={V}" defer></script>\n<script src="guide.js?v={V}" defer></script>', s, count=1)
        s = s.replace('<body>', '<body class="inner">', 1)
        s = re.sub(r'<html lang="en" data-theme="\w+"', '<html lang="en" data-theme="light"', s, count=1)
        s = s.replace('<meta name="theme-color" content="#07070D">', '<meta name="theme-color" content="#F5F5FD">')
        p.write_text(s, encoding="utf-8")


def write_i18n():
    out = {"en": {k: v[0] for k, v in K.items()}, "de": {k: v[1] for k, v in K.items()}}
    G = []
    def g(u, t, d, k, start=False):
        G.append({"u": u, "t": {"en": t[0], "de": t[1]}, "d": {"en": d[0], "de": d[1]}, "k": {"en": k[0], "de": k[1]}, **({"start": 1} if start else {})})
    KW = {"ai": ("ai automation automate workflow agent chatbot integration crm leads repetitive manual tasks reporting tools zapier make n8n", "ki automatisierung automatisieren workflow agent chatbot integration crm leads routine handarbeit aufgaben reporting tools"),
          "web": ("website web page site design development shop landing configurator 3d relaunch build", "website webseite homepage seite design entwicklung shop landingpage konfigurator 3d relaunch bauen"),
          "seo": ("seo google search ranking found visibility keywords organic traffic", "seo google suche ranking gefunden sichtbarkeit keywords organisch besucher"),
          "mkt": ("marketing social media linkedin instagram campaign ads advertising content posts newsletter", "marketing social media linkedin instagram kampagne anzeigen werbung content beiträge newsletter"),
          "brand": ("brand branding logo identity name design style guide creative strategy", "marke branding logo identität name design styleguide kreativ strategie")}
    for sid, _ in SERVICES:
        g(f"service-{sid}.html", K[f"sv.{sid}.t"], K[f"need.{sid}"], KW[sid])
    g("services.html", K["nav.services"], ("All five services on one page.", "Alle fünf Leistungen auf einer Seite."), ("services offer what do you do help overview", "leistungen angebot was machen sie hilfe überblick"), True)
    g("work.html", K["nav.work"], K["wk.lead"], ("work projects portfolio examples references cases clients", "arbeiten projekte portfolio beispiele referenzen kunden"), True)
    for w in WORK:
        g(f"case-{w['slug']}.html", (w["name"], w["name"]), w["type"], (w["name"] + " project case example", w["name"] + " projekt beispiel referenz"))
    g("process.html", K["nav.process"], (K["how.2.p"][0], K["how.2.p"][1]), ("process how steps start timeline phases discover design build run", "ablauf prozess wie schritte start phasen zusammenarbeit"), True)
    g("solutions.html", K["nav.solutions"], ("Four automations, step by step.", "Vier Automatisierungen, Schritt für Schritt."), ("automation examples solutions lead nurturing campaign creative reporting", "automatisierung beispiele lösungen leads kampagne kreation reporting"))
    g("about.html", K["nav.about"], ("Who is behind addmagic.", "Wer hinter addmagic steht."), ("about company who team founder julian bensheim", "über uns unternehmen wer team gründer julian bensheim firma"))
    g("insights.html", K["nav.insights"], ("Notes on AI and marketing.", "Notizen zu KI und Marketing."), ("insights blog articles notes read", "einblicke blog artikel notizen lesen"))
    g("contact.html", K["nav.contact"], K["g.ask.p"], ("contact email mail write call talk meeting price prices cost quote offer budget project start hire", "kontakt email mail schreiben anrufen gespräch termin preis preise kosten angebot budget projekt starten beauftragen"), True)
    g("legal.html", ("Imprint and privacy", "Impressum und Datenschutz"), ("Legal information.", "Rechtliche Angaben."), ("imprint legal privacy data protection cookies", "impressum rechtliches datenschutz cookies dsgvo"))
    js = "/* generated by tools/build.py: do not edit by hand */\nwindow.AM_GUIDE=" + json.dumps(G, ensure_ascii=False, separators=(",", ":")) + ";\nwindow.AM_T=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\nwindow.AM_HTML=" + json.dumps(HTML_KEYS) + ";\n"
    (ROOT / "i18n.js").write_text(js, encoding="utf-8")


if __name__ == "__main__":
    write_i18n()
    build_home()
    build_services()
    build_service_pages()
    build_insights()
    build_work()
    patch_existing()
    print("built", len(K), "strings,", len(WORK), "projects")
