/* addmagic · site script v2: theme, language, nav, the night rail and dawn, reveals, copy */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- dictionary ---------- */
  const T = {
    en: {
      'skip': 'Skip to content',
      'nav.solutions': 'Solutions', 'nav.process': 'How it works', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.cta': "Let's talk",
      'theme.toLight': 'Switch to light mode', 'theme.toDark': 'Switch to dark mode',
      'rail.foot': 'one night, 22:00 to 07:30',
      'hero.l1': 'Less manual.', 'hero.l2': 'More magic.',
      'hero.sub': 'addmagic builds AI-powered automations inside the tools your marketing team already uses. The repetitive part runs by itself. A human decides where it matters.',
      'hero.cta1': 'Start with your most repetitive task', 'hero.cta2': 'Watch one night run',
      'open.text': 'Your team goes home. Here is what runs until 07:30.', 'open.note': 'An example night. Illustration, not client data.',
      'tag.ill': 'Illustration', 'st.ran': 'Ran by addmagic', 'st.hold': 'Held for your review',
      'e1.line': 'Lead nurturing', 'e1.title': 'New contacts are enriched, scored and routed.',
      'e1.text': 'Three contacts came in through the website form and LinkedIn this evening. addmagic completes the company data, scores each one against your criteria and puts it where it belongs in HubSpot. Two are ready for sales in the morning, one goes into the nurturing sequence.',
      'e1.in1': 'Website form', 'e1.out2': 'Sales alert', 'e1.ph': 'Routing tonight',
      'e1.r1': 'Head of Marketing, machinery, 120 people', 'e1.r1m': 'Downloaded the pricing guide, visited twice this week', 'e1.r1d': 'sales, 09:00',
      'e1.r2': 'Managing director, logistics, 40 people', 'e1.r2m': 'Asked about reporting on LinkedIn', 'e1.r2d': 'sales, 09:00',
      'e1.r3': 'Student, no company', 'e1.r3m': 'Newsletter sign-up', 'e1.r3d': 'nurturing',
      'e2.line': 'Creative operations', 'e2.title': 'Formats resized, captions drafted, approvals lined up.',
      'e2.text': 'The creatives your designer finished today are resized for Meta, LinkedIn and the website banner slots. Captions are drafted in your tone and filed next to the files, so tomorrow starts with a review instead of an export.',
      'e2.out3': 'Website', 'e2.ph': 'Formats prepared', 'e2.f5': 'Website banner <span class="dim">1920 × 560</span>',
      'e3.line': 'Campaign workflows', 'e3.title': "Tomorrow's campaign is prepared from the brief.",
      'e3.text': 'From the brief in Notion: copy variants per channel, matching audiences and a budget split across Meta, Google and LinkedIn. Nothing goes live at night. The whole set waits for a person to read it.',
      'e3.in1': 'Brief in Notion', 'e3.in2': 'Brand assets', 'e3.ph': 'Copy variants, LinkedIn',
      'e3.a': 'Your dock levellers, serviced before they fail.', 'e3.am': 'Direct, for operations managers',
      'e3.b': 'One maintenance plan for every loading bay.', 'e3.bm': 'Calm, for purchasing',
      'e3.c': 'Fewer breakdowns. Shorter downtimes. One partner.', 'e3.cm': 'Short, for the feed',
      'e3.held': 'Not live. Budget and audiences attached, waiting for approval.',
      'e4.line': 'Reporting intelligence', 'e4.title': "Yesterday's numbers, explained in three sentences.",
      'e4.text': 'Data from your ad accounts, your CRM and your analytics is pulled into one sheet and written up in plain language: what moved, why it probably moved, what deserves a look today. The sheet is there for anyone who wants the detail.',
      'e4.ph': 'Morning note', 'e4.k1': 'What moved', 'e4.s1': 'LinkedIn brought more enquiries than usual yesterday; the new creative went live at noon.',
      'e4.k2': 'Why', 'e4.s2': 'The portrait format is being shown more often than the square one, at a lower cost per click.',
      'e4.k3': 'Look at today', 'e4.s3': 'Google search costs rose on two keywords. Worth five minutes before the weekly meeting.',
      'e5.line': 'Handover', 'e5.t1': 'Four things ran.', 'e5.t2': 'One needs you.',
      'e5.text': "The follow-up emails for tonight's new contacts are drafted. They go out when you say so, not before. Offers, tone and spend always pass a person.",
      'e5.close': 'That is the whole idea. <strong>The repetitive part ran at night. The decision stayed with you.</strong>',
      'e5.cta': 'Tell us about your most repetitive task', 'e5.cta2': 'See all four systems', 'e5.ph': 'Your morning page',
      'e5.r1': 'Contacts enriched, scored, routed', 'e5.r2': 'Creatives resized, captions drafted', 'e5.r3': 'Campaign set prepared from the brief', 'e5.r3s': 'held',
      'e5.r4': 'Morning note written', 'e5.r5': 'Two follow-up emails drafted. Approve?', 'e5.r5s': 'needs you',
      'e5.d1': 'Approve both', 'e5.d2': 'Read them first', 'e5.d3': 'Hold',
      'tools.t1': 'Built inside the tools', 'tools.t2': 'you already pay for.',
      'tools.sub': 'No new platform, nothing to migrate. We connect what you have and tune the prompts to your voice.',
      'tools.more': 'Your tool is not on the list? Most of them connect. Ask us.',
      'proc.title': 'From the first call to a running system in four phases.', 'proc.more': 'How the four phases work', 'pc.out': 'Output',
      'ph.1.t': 'Discover', 'ph.1.w': 'Half a day, no slides', 'ph.1.d': 'We map your tools, your handovers and the places where time is lost.', 'ph.1.o': 'A map of your marketing operations',
      'ph.2.t': 'Design', 'ph.2.w': 'With you, flow by flow', 'ph.2.d': 'What triggers what, where a human decides, what the result looks like.', 'ph.2.o': 'One page per flow, readable by everyone',
      'ph.3.t': 'Build', 'ph.3.w': 'Inside your systems', 'ph.3.d': 'We connect the tools, tune the prompts to your voice and test with real data before anything goes live.', 'ph.3.o': 'Tested automations in your systems',
      'ph.4.t': 'Run', 'ph.4.w': 'Month by month', 'ph.4.d': 'We keep it running, measure it and improve it. You stay in control of every step.', 'ph.4.o': 'A system that gets better with use',
      'pr.title': 'AI does the repetition. People keep the judgement.', 'pr.more': 'Who is behind addmagic',
      'pr.1.t': 'Humans decide', 'pr.1.d': 'Every automation has a review step where it matters: offers, tone, spend.',
      'pr.2.t': 'Your tools, not ours', 'pr.2.d': 'We build inside the systems you already pay for. No new platform to learn, nothing to migrate.',
      'pr.3.t': 'Plain language', 'pr.3.d': 'No black boxes. Each flow comes with a one-page description your whole team can read.',
      'pr.4.t': 'Marketing craft first', 'pr.4.d': 'The output has to read like good marketing, not like a bot wrote it. Built by someone who has done the manual version of the job.',
      'pr.5.t': 'Show the mechanism', 'pr.5.d': 'We demonstrate how a flow runs rather than claiming results. Every example on this site is labelled as an illustration.',
      'ct.title1': "Let's see what we can", 'ct.title2': 'automate for you.',
      'ct.text': 'Tell us about your tools and your most repetitive task. We reply personally, usually within a working day.',
      'ct.cta': 'Write to us', 'ct.cta2': 'Get in touch', 'ct.copy': 'Copy', 'ct.copied': 'Copied',
      'ft.line': 'AddMagic UG (haftungsbeschränkt) · Bensheim, Germany', 'ft.imprint': 'Imprint', 'ft.privacy': 'Privacy', 'ft.home': 'Home',
      'ft.note': 'Made in Bensheim. Runs on the tools you already use.',
      /* solutions */
      'so.title': 'Four systems, each explained on one page.',
      'so.sub': 'This is how we describe every flow we build: what starts it, what happens, where a person decides, what comes out. If your team can read the page, the automation is ready to be built.',
      'so.i1': 'Lead nurturing', 'so.i2': 'Campaign workflows', 'so.i3': 'Creative operations', 'so.i4': 'Reporting intelligence',
      'so.inote': 'Examples are illustrations. Your flows are drafted with you in the Design phase.',
      'f.trigger': 'Starts when', 'f.human': 'A person decides', 'f.tools': 'Typical tools', 'f.output': 'You get',
      's1.title': 'Every lead gets the right next message.', 's1.sub': 'New contacts are enriched, scored and routed automatically. Follow-ups go out on time, in your voice, and your sales team sees why.',
      's1.1': 'A contact arrives: website form, ad lead, LinkedIn, event list.', 's1.2': 'Company data is completed and the contact is scored against your criteria.', 's1.3': 'The contact is routed in your CRM: sales, nurturing sequence or archive.', 's1.4': "Follow-up emails are drafted in your tone, with the reason for the contact's score.", 's1.5h': 'A person approves', 's1.5': 'the first email to any lead that goes to sales.', 's1.6': 'Sales gets an alert with the context; the sequence runs until the lead replies.',
      's1.trg': 'A new contact appears in any connected source.', 's1.hum': 'Who counts as sales-ready, and the first email to them.', 's1.out': 'A CRM that is up to date in the morning, and follow-ups that sound like you.',
      's2.title': 'Campaigns that build themselves from a brief.', 's2.sub': 'From brief to live ads: copy variants, audiences and budgets are prepared with AI, reviewed by a human, and launched across channels in one flow.',
      's2.1': 'You write a short brief where you already write: Notion, a document, a form.', 's2.2': 'Copy variants are drafted per channel and per audience, in your brand voice.', 's2.3': 'Audiences and a budget split are proposed from your past campaigns.', 's2.4h': 'A person reviews', 's2.4': 'copy, audiences and budget. Nothing goes live without this step.', 's2.5': 'The approved set is created in Meta, Google and LinkedIn Ads with the right naming and tracking.', 's2.6': 'Launch and first-day numbers are posted to your team channel.',
      's2.trg': 'A brief is marked ready.', 's2.hum': 'Every word that goes live, every euro that gets spent.', 's2.out': 'Campaigns that are ready to review the morning after the brief, consistent across channels.',
      's3.title': 'Assets, versions and approvals without the chase.', 's3.sub': 'Formats are resized, captions drafted and approvals tracked, so creatives spend their time on ideas instead of exports.',
      's3.1': 'A designer marks a master file as final in Figma or Canva.', 's3.2': 'Every needed format is produced: feed, portrait, story, LinkedIn, web banner, print.', 's3.3': 'Captions and alt texts are drafted in your tone, per channel.', 's3.4': 'Files are named, versioned and filed where your team expects them.', 's3.5h': 'A person approves', 's3.5': 'the set; the approval list updates itself and reminds who is late.', 's3.6': 'Approved assets are handed to the campaign flow or scheduled directly.',
      's3.trg': 'A master file is marked final.', 's3.hum': 'What is on brand and what goes out.', 's3.out': 'Every format, every time, and an approval list that keeps itself current.',
      's4.title': 'One morning summary instead of twelve dashboards.', 's4.sub': 'Data from ads, CRM and analytics is pulled together, explained in plain language, and sent to the people who decide.',
      's4.1': 'Every morning, numbers are pulled from your ad accounts, your CRM and your analytics.', 's4.2': 'They land in one sheet with the same columns every day.', 's4.3': 'A short note is written: what moved, why it probably moved, what to look at today.', 's4.4': 'Unusual changes raise an alert instead of waiting for the weekly meeting.', 's4.5h': 'A person reads', 's4.5': 'the note and decides what to do. The note never changes a budget on its own.', 's4.6': 'At month end, the same data becomes the deck, with the sentences already written.',
      's4.trg': 'Every morning at a time you choose; on alerts, immediately.', 's4.hum': 'What the numbers mean for the plan.', 's4.out': 'Three sentences every morning, one sheet behind them, and a monthly deck that writes itself.',
      'so.ct': 'Which page would you read first?', 'so.cttext': 'Tell us about your tools and the task you would hand over tomorrow. We draft the first page with you.',
      /* process */
      'pc.title': 'From the first call to a running system.', 'pc.sub': 'Four phases, no slides. Every phase ends with something you can hold: a map, a page, a tested flow, a monthly number.',
      'pc.1.w': 'Half a day, on site or on a call', 'pc.1.h': 'We map how your marketing actually runs.', 'pc.1.p': 'We sit with the people who do the work and follow one campaign, one lead and one report from start to finish. Which tools are involved, who hands what to whom, where time is lost and where mistakes creep in. No audit, no questionnaire: half a day of looking closely.',
      'pc.2.w': 'One to two weeks, with you', 'pc.2.h': 'We draft each flow on one page, in plain language.', 'pc.2.p': 'For every task worth automating, we write the page you saw under Solutions: what starts the flow, what happens, where a person decides, what comes out. You read it, correct it, and sign it off. If the page is not clear enough for your whole team, we are not done designing.',
      'pc.3.w': 'Inside your systems', 'pc.3.h': 'We connect your tools and tune the prompts to your voice.', 'pc.3.p': 'The flows are built in the tools you already pay for, using Zapier, Make or n8n where connections are needed and the AI models that fit the job. Prompts are written with your own emails, posts and briefs as the reference. Everything is tested with real data and a human in the loop before anything goes live.',
      'pc.4.w': 'Month by month', 'pc.4.h': 'We keep it running, measure it and improve it.', 'pc.4.p': 'Each month we look at what ran, what needed a person and where the flow can get sharper. Prompts get retuned as your tone and offers change, new tools get connected, and the one-page descriptions stay current. You stay in control of every step and can stop any flow at any time.',
      'pq.title': 'What stays the same in every phase.',
      'pq.1.t': 'Your tools, your data', 'pq.1.d': 'We work inside your accounts with the access you grant. Nothing is copied into a platform of ours.',
      'pq.2.t': 'A person where it matters', 'pq.2.d': 'Offers, tone and spend always pass a review step. The flow waits; it does not guess.',
      'pq.3.t': 'Readable by the whole team', 'pq.3.d': 'Every flow has its one-page description. New colleagues read it and know what runs.',
      'pq.4.t': 'Built by a marketer', 'pq.4.d': 'The founder planned campaigns, wrote content and ran social media before building automations. The output has to read like good marketing.',
      'pc.ct': 'Start with the Discover half-day.', 'pc.cttext': 'Tell us about your tools and your most repetitive task. We reply personally and propose a date.', 'pc.ctb': 'See the four systems',
      /* about */
      'ab.title': 'Built by someone who has done the manual version of the job.',
      'ab.sub': 'addmagic is a small studio in Bensheim that combines AI engineering with real marketing and creative craft. We automate the repetitive part of marketing so small teams keep their time for ideas and judgement.',
      'ab.p1': 'Before addmagic, the founder worked on the agency side of marketing: campaign planning, content, social media and brand websites for companies that sell real products to real buyers. The same pattern showed up everywhere. Good people spending their afternoons exporting leads, resizing creatives, copying numbers into sheets and writing the same follow-up for the twelfth time.',
      'ab.p2': '<strong>addmagic exists to hand that part to systems.</strong> Not by selling a new platform, but by building inside the CRM, the ad accounts, the content and analytics tools a team already pays for. Every flow has a step where a person decides, and every flow is described on one page the whole team can read.',
      'ab.p3': 'The automations are built by someone who has written the campaign brief, drafted the LinkedIn post and sat in the Monday reporting meeting. That is the difference between an automation that runs and one that reads like good marketing.',
      'ab.p4': 'We are at the beginning. There is no client wall on this site because we would rather show you how a flow runs than claim results we cannot yet prove. If you want to be one of the first teams whose nights look like the example on our home page, write to us.',
      'ab.more': 'Write to Julian', 'ab.pr': 'Five things we hold ourselves to.',
      'ab.f1': 'Company', 'ab.f2': 'Founder', 'ab.f3': 'Based in', 'ab.f3v': 'Bensheim, Hesse, Germany', 'ab.f4': 'Register', 'ab.f5': 'Works in', 'ab.f5v': 'German and English, across Germany and Europe', 'ab.f6': 'Focus', 'ab.f6v': 'Marketing teams in companies of 10 to 200 people',
      /* contact */
      'co.title': 'Tell us about your most repetitive task.', 'co.sub': 'One email is enough. We read it ourselves, reply personally and, if it fits, propose a date for the Discover half-day.',
      'co.h2': 'What helps us reply well',
      'co.l1': 'The tools your marketing runs on today: CRM, ad accounts, content, analytics, the sheets in between.', 'co.l2': 'The one task you would hand over tomorrow if you could, and roughly how often it comes up.', 'co.l3': 'How many people do marketing in your company, and who would need to approve what.', 'co.l4': 'German or English, whichever you prefer. We work in both.',
      'co.note': 'No form, no calendar link yet. An email reaches a person directly, and that is how we want the first contact to feel.',
      'co.mlabel': 'Email', 'co.reply': 'Personal reply, usually within one working day.', 'co.copyaddr': 'Copy address',
      'co.fine': 'AddMagic UG (haftungsbeschränkt), Beginenstraße 48, 64625 Bensheim, Germany. Your email is used only to answer your enquiry; see the privacy notice.',
      'co.nx': 'What happens after your email',
      'co.n1t': 'We reply', 'co.n1w': 'Within a working day', 'co.n1d': 'With a few questions about your tools and the task, or straight away with a proposal for a first call.',
      'co.n2t': 'A short call', 'co.n2w': '30 minutes', 'co.n2d': 'We check whether the task is a good first flow and whether we are a fit. If not, we say so.',
      'co.n3d': 'We map your tools, your handovers and the places where time is lost, and you get the map.',
      'co.n4t': 'The first page', 'co.n4w': 'Design phase', 'co.n4d': 'Your first flow, described on one page in plain language. If your team can read it, we build it.',
      /* legal */
      'lg.law': 'Information according to § 5 DDG (German Digital Services Act)', 'lg.rep': 'Represented by the managing director:', 'lg.reg': 'Register court:', 'lg.regno': 'Registration number:', 'lg.mail': 'Email:', 'lg.vat': 'VAT identification number:', 'lg.vatpending': 'to be added', 'lg.resp': 'Responsible for content according to § 18 (2) MStV:',
      'lg.p.title': 'Privacy notice',
      'lg.p.1t': 'Controller', 'lg.p.1': 'AddMagic UG (haftungsbeschränkt), Beginenstraße 48, 64625 Bensheim, Germany, email hello@addmagic.de.',
      'lg.p.2t': 'Hosting', 'lg.p.2': 'This website is served by GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). When you visit, technically necessary data such as IP address, time, requested page and browser type is processed in server logs. Legal basis is Art. 6 (1) f GDPR (secure operation of the website). GitHub privacy information: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement.',
      'lg.p.3t': 'No cookies, no trackers', 'lg.p.3': 'This website sets no cookies and embeds no analytics or advertising services. Fonts are served from the same server. Your language and colour scheme choice is stored only in your browser (localStorage) and never transmitted.',
      'lg.p.4t': 'Contact by email', 'lg.p.4': 'If you write to us by email, we process your details to handle your request (Art. 6 (1) b GDPR). The data is deleted once it is no longer needed for that purpose and no statutory retention duties apply.',
      'lg.p.5t': 'Your rights', 'lg.p.5': 'You have the right to access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a supervisory authority. The competent authority is the Hessian Commissioner for Data Protection and Freedom of Information.'
    },
    de: {
      'skip': 'Zum Inhalt springen',
      'nav.solutions': 'Leistungen', 'nav.process': 'So arbeiten wir', 'nav.about': 'Über uns', 'nav.contact': 'Kontakt', 'nav.cta': 'Lass uns reden',
      'theme.toLight': 'Zum hellen Modus wechseln', 'theme.toDark': 'Zum dunklen Modus wechseln',
      'rail.foot': 'eine Nacht, 22:00 bis 07:30',
      'hero.l1': 'Weniger Handarbeit.', 'hero.l2': 'Mehr Magie.',
      'hero.sub': 'addmagic baut KI-gestützte Automatisierungen in den Tools, die Ihr Marketing-Team ohnehin nutzt. Der wiederkehrende Teil läuft von allein. Wo es zählt, entscheidet ein Mensch.',
      'hero.cta1': 'Mit Ihrer lästigsten Routineaufgabe anfangen', 'hero.cta2': 'Eine Nacht mitlaufen lassen',
      'open.text': 'Ihr Team geht nach Hause. Das hier läuft bis 07:30.', 'open.note': 'Eine Beispielnacht. Illustration, keine Kundendaten.',
      'tag.ill': 'Illustration', 'st.ran': 'Von addmagic ausgeführt', 'st.hold': 'Wartet auf Ihre Prüfung',
      'e1.line': 'Lead-Nurturing', 'e1.title': 'Neue Kontakte werden angereichert, bewertet und zugeordnet.',
      'e1.text': 'Heute Abend kamen drei Kontakte über das Website-Formular und LinkedIn herein. addmagic ergänzt die Firmendaten, bewertet jeden nach Ihren Kriterien und legt ihn in HubSpot dort ab, wo er hingehört. Zwei liegen morgen früh beim Vertrieb, einer geht in die Nurturing-Sequenz.',
      'e1.in1': 'Website-Formular', 'e1.out2': 'Hinweis an den Vertrieb', 'e1.ph': 'Zuordnung heute Nacht',
      'e1.r1': 'Marketingleitung, Maschinenbau, 120 Mitarbeitende', 'e1.r1m': 'Preisleitfaden geladen, diese Woche zweimal auf der Website', 'e1.r1d': 'Vertrieb, 09:00',
      'e1.r2': 'Geschäftsführung, Logistik, 40 Mitarbeitende', 'e1.r2m': 'Hat auf LinkedIn nach Reporting gefragt', 'e1.r2d': 'Vertrieb, 09:00',
      'e1.r3': 'Studentin, kein Unternehmen', 'e1.r3m': 'Newsletter-Anmeldung', 'e1.r3d': 'Nurturing',
      'e2.line': 'Creative Operations', 'e2.title': 'Formate angepasst, Captions vorformuliert, Freigaben vorbereitet.',
      'e2.text': 'Die Motive, die Ihr Designer heute fertiggestellt hat, liegen für Meta, LinkedIn und die Banner-Plätze auf der Website in allen Formaten vor. Die Captions sind in Ihrer Tonalität vorformuliert und neben den Dateien abgelegt. Morgen beginnt mit einer Prüfung, nicht mit einem Export.',
      'e2.out3': 'Website', 'e2.ph': 'Vorbereitete Formate', 'e2.f5': 'Website-Banner <span class="dim">1920 × 560</span>',
      'e3.line': 'Kampagnen-Workflows', 'e3.title': 'Die Kampagne für morgen ist aus dem Briefing vorbereitet.',
      'e3.text': 'Aus dem Briefing in Notion: Textvarianten je Kanal, passende Zielgruppen und eine Budgetverteilung auf Meta, Google und LinkedIn. Nachts geht nichts live. Das ganze Paket wartet darauf, dass ein Mensch es liest.',
      'e3.in1': 'Briefing in Notion', 'e3.in2': 'Markenassets', 'e3.ph': 'Textvarianten, LinkedIn',
      'e3.a': 'Ihre Überladebrücken, gewartet, bevor sie ausfallen.', 'e3.am': 'Direkt, für die Betriebsleitung',
      'e3.b': 'Ein Wartungsplan für alle Verladestellen.', 'e3.bm': 'Ruhig, für den Einkauf',
      'e3.c': 'Weniger Ausfälle. Kürzere Stillstände. Ein Partner.', 'e3.cm': 'Kurz, für den Feed',
      'e3.held': 'Nicht live. Budget und Zielgruppen hängen dran und warten auf Freigabe.',
      'e4.line': 'Reporting-Intelligenz', 'e4.title': 'Die Zahlen von gestern, in drei Sätzen erklärt.',
      'e4.text': 'Daten aus Ihren Werbekonten, Ihrem CRM und Ihrer Analytics landen in einer Tabelle und werden in klarer Sprache zusammengefasst: Was hat sich bewegt, woran lag es vermutlich, worauf lohnt sich heute ein Blick. Wer die Details will, findet sie in der Tabelle.',
      'e4.ph': 'Morgennotiz', 'e4.k1': 'Was sich bewegt hat', 'e4.s1': 'LinkedIn hat gestern mehr Anfragen gebracht als sonst; das neue Motiv ging mittags live.',
      'e4.k2': 'Warum', 'e4.s2': 'Das Hochformat wird häufiger ausgespielt als das quadratische, bei niedrigeren Kosten pro Klick.',
      'e4.k3': 'Heute ansehen', 'e4.s3': 'Bei Google sind die Kosten für zwei Suchbegriffe gestiegen. Fünf Minuten vor dem Wochenmeeting lohnen sich.',
      'e5.line': 'Übergabe', 'e5.t1': 'Vier Dinge sind gelaufen.', 'e5.t2': 'Eines braucht Sie.',
      'e5.text': 'Die Follow-up-Mails für die neuen Kontakte von heute Nacht sind vorformuliert. Sie gehen raus, wenn Sie es sagen, nicht vorher. Angebote, Tonalität und Budget gehen immer über einen Menschen.',
      'e5.close': 'Genau darum geht es. <strong>Der wiederkehrende Teil ist nachts gelaufen. Die Entscheidung ist bei Ihnen geblieben.</strong>',
      'e5.cta': 'Erzählen Sie uns von Ihrer lästigsten Routineaufgabe', 'e5.cta2': 'Alle vier Systeme ansehen', 'e5.ph': 'Ihre Morgenseite',
      'e5.r1': 'Kontakte angereichert, bewertet, zugeordnet', 'e5.r2': 'Motive angepasst, Captions vorformuliert', 'e5.r3': 'Kampagnenpaket aus dem Briefing vorbereitet', 'e5.r3s': 'wartet',
      'e5.r4': 'Morgennotiz geschrieben', 'e5.r5': 'Zwei Follow-up-Mails vorformuliert. Freigeben?', 'e5.r5s': 'braucht Sie',
      'e5.d1': 'Beide freigeben', 'e5.d2': 'Erst lesen', 'e5.d3': 'Zurückstellen',
      'tools.t1': 'Gebaut in den Tools,', 'tools.t2': 'die Sie ohnehin bezahlen.',
      'tools.sub': 'Keine neue Plattform, keine Migration. Wir verbinden, was Sie haben, und stimmen die Prompts auf Ihre Sprache ab.',
      'tools.more': 'Ihr Tool fehlt in der Liste? Die meisten lassen sich anbinden. Fragen Sie uns.',
      'proc.title': 'Vom ersten Gespräch zum laufenden System in vier Phasen.', 'proc.more': 'So laufen die vier Phasen ab', 'pc.out': 'Ergebnis',
      'ph.1.t': 'Verstehen', 'ph.1.w': 'Ein halber Tag, keine Folien', 'ph.1.d': 'Wir erfassen Ihre Tools, Ihre Übergaben und die Stellen, an denen Zeit verloren geht.', 'ph.1.o': 'Eine Landkarte Ihrer Marketing-Abläufe',
      'ph.2.t': 'Entwerfen', 'ph.2.w': 'Mit Ihnen, Ablauf für Ablauf', 'ph.2.d': 'Was löst was aus, wo entscheidet ein Mensch, wie sieht das Ergebnis aus.', 'ph.2.o': 'Eine Seite pro Ablauf, für alle lesbar',
      'ph.3.t': 'Bauen', 'ph.3.w': 'In Ihren Systemen', 'ph.3.d': 'Wir verbinden die Tools, stimmen die Prompts auf Ihre Sprache ab und testen mit echten Daten, bevor etwas live geht.', 'ph.3.o': 'Getestete Automatisierungen in Ihren Systemen',
      'ph.4.t': 'Betreiben', 'ph.4.w': 'Monat für Monat', 'ph.4.d': 'Wir halten alles am Laufen, messen und verbessern. Jeder Schritt bleibt in Ihrer Hand.', 'ph.4.o': 'Ein System, das mit der Nutzung besser wird',
      'pr.title': 'KI übernimmt die Wiederholung. Menschen behalten das Urteil.', 'pr.more': 'Wer hinter addmagic steht',
      'pr.1.t': 'Menschen entscheiden', 'pr.1.d': 'Jede Automatisierung hat dort eine Prüfschleife, wo es zählt: Angebote, Tonalität, Budget.',
      'pr.2.t': 'Ihre Tools, nicht unsere', 'pr.2.d': 'Wir bauen in den Systemen, die Sie ohnehin bezahlen. Keine neue Plattform, keine Migration.',
      'pr.3.t': 'Klare Sprache', 'pr.3.d': 'Keine Blackbox. Zu jedem Ablauf gibt es eine einseitige Beschreibung, die Ihr ganzes Team lesen kann.',
      'pr.4.t': 'Marketing zuerst', 'pr.4.d': 'Das Ergebnis muss sich wie gutes Marketing lesen, nicht wie von einem Bot geschrieben. Gebaut von jemandem, der die Handarbeit selbst gemacht hat.',
      'pr.5.t': 'Den Mechanismus zeigen', 'pr.5.d': 'Wir zeigen, wie ein Ablauf läuft, statt Ergebnisse zu behaupten. Jedes Beispiel auf dieser Website ist als Illustration gekennzeichnet.',
      'ct.title1': 'Schauen wir, was wir für Sie', 'ct.title2': 'automatisieren können.',
      'ct.text': 'Erzählen Sie uns von Ihren Tools und Ihrer lästigsten Routineaufgabe. Wir antworten persönlich, meist innerhalb eines Werktags.',
      'ct.cta': 'Schreiben Sie uns', 'ct.cta2': 'Kontakt aufnehmen', 'ct.copy': 'Kopieren', 'ct.copied': 'Kopiert',
      'ft.line': 'AddMagic UG (haftungsbeschränkt) · Bensheim', 'ft.imprint': 'Impressum', 'ft.privacy': 'Datenschutz', 'ft.home': 'Startseite',
      'ft.note': 'Gemacht in Bensheim. Läuft auf den Tools, die Sie schon nutzen.',
      /* solutions */
      'so.title': 'Vier Systeme, jedes auf einer Seite erklärt.',
      'so.sub': 'So beschreiben wir jeden Ablauf, den wir bauen: Was löst ihn aus, was passiert, wo entscheidet ein Mensch, was kommt heraus. Wenn Ihr Team die Seite lesen kann, ist die Automatisierung bereit zum Bauen.',
      'so.i1': 'Lead-Nurturing', 'so.i2': 'Kampagnen-Workflows', 'so.i3': 'Creative Operations', 'so.i4': 'Reporting-Intelligenz',
      'so.inote': 'Die Beispiele sind Illustrationen. Ihre Abläufe entwerfen wir gemeinsam in der Phase Entwerfen.',
      'f.trigger': 'Beginnt, wenn', 'f.human': 'Ein Mensch entscheidet', 'f.tools': 'Typische Tools', 'f.output': 'Sie bekommen',
      's1.title': 'Jeder Lead bekommt die passende nächste Nachricht.', 's1.sub': 'Neue Kontakte werden automatisch angereichert, bewertet und weitergeleitet. Follow-ups gehen pünktlich und in Ihrer Tonalität raus, und der Vertrieb sieht, warum.',
      's1.1': 'Ein Kontakt kommt herein: Website-Formular, Ad-Lead, LinkedIn, Messeliste.', 's1.2': 'Die Firmendaten werden ergänzt und der Kontakt nach Ihren Kriterien bewertet.', 's1.3': 'Der Kontakt wird in Ihrem CRM zugeordnet: Vertrieb, Nurturing-Sequenz oder Archiv.', 's1.4': 'Follow-up-Mails werden in Ihrer Tonalität vorformuliert, mit der Begründung für die Bewertung.', 's1.5h': 'Ein Mensch gibt', 's1.5': 'die erste Mail an jeden Lead frei, der zum Vertrieb geht.', 's1.6': 'Der Vertrieb bekommt einen Hinweis mit dem Kontext; die Sequenz läuft, bis der Lead antwortet.',
      's1.trg': 'Ein neuer Kontakt in einer angebundenen Quelle auftaucht.', 's1.hum': 'Wer als vertriebsreif gilt und wie die erste Mail an ihn aussieht.', 's1.out': 'Ein CRM, das morgens aktuell ist, und Follow-ups, die nach Ihnen klingen.',
      's2.title': 'Kampagnen, die aus einem Briefing entstehen.', 's2.sub': 'Vom Briefing bis zur Live-Anzeige: Textvarianten, Zielgruppen und Budgets werden mit KI vorbereitet, von einem Menschen geprüft und in einem Durchgang auf allen Kanälen gestartet.',
      's2.1': 'Sie schreiben ein kurzes Briefing dort, wo Sie ohnehin schreiben: Notion, ein Dokument, ein Formular.', 's2.2': 'Textvarianten werden je Kanal und Zielgruppe in Ihrer Markensprache entworfen.', 's2.3': 'Zielgruppen und eine Budgetverteilung werden aus Ihren bisherigen Kampagnen vorgeschlagen.', 's2.4h': 'Ein Mensch prüft', 's2.4': 'Texte, Zielgruppen und Budget. Ohne diesen Schritt geht nichts live.', 's2.5': 'Das freigegebene Paket wird in Meta, Google und LinkedIn Ads angelegt, mit sauberer Benennung und Tracking.', 's2.6': 'Start und die Zahlen des ersten Tages landen in Ihrem Team-Kanal.',
      's2.trg': 'Ein Briefing als fertig markiert wird.', 's2.hum': 'Jedes Wort, das live geht, jeder Euro, der ausgegeben wird.', 's2.out': 'Kampagnen, die am Morgen nach dem Briefing prüfbereit sind, einheitlich über alle Kanäle.',
      's3.title': 'Assets, Versionen und Freigaben ohne Hinterherlaufen.', 's3.sub': 'Formate werden angepasst, Captions vorformuliert und Freigaben nachverfolgt. Kreative verbringen ihre Zeit mit Ideen statt mit Exporten.',
      's3.1': 'Ein Designer markiert eine Masterdatei in Figma oder Canva als final.', 's3.2': 'Alle benötigten Formate werden erzeugt: Feed, Hochformat, Story, LinkedIn, Web-Banner, Print.', 's3.3': 'Captions und Alt-Texte werden je Kanal in Ihrer Tonalität vorformuliert.', 's3.4': 'Dateien werden benannt, versioniert und dort abgelegt, wo Ihr Team sie erwartet.', 's3.5h': 'Ein Mensch gibt', 's3.5': 'das Set frei; die Freigabeliste aktualisiert sich selbst und erinnert, wer spät dran ist.', 's3.6': 'Freigegebene Assets gehen an den Kampagnen-Ablauf oder werden direkt eingeplant.',
      's3.trg': 'Eine Masterdatei als final markiert wird.', 's3.hum': 'Was markenkonform ist und was rausgeht.', 's3.out': 'Jedes Format, jedes Mal, und eine Freigabeliste, die sich selbst aktuell hält.',
      's4.title': 'Eine Zusammenfassung am Morgen statt zwölf Dashboards.', 's4.sub': 'Daten aus Ads, CRM und Analytics werden zusammengeführt, verständlich erklärt und an die Menschen geschickt, die entscheiden.',
      's4.1': 'Jeden Morgen werden die Zahlen aus Ihren Werbekonten, Ihrem CRM und Ihrer Analytics abgeholt.', 's4.2': 'Sie landen in einer Tabelle mit jeden Tag denselben Spalten.', 's4.3': 'Eine kurze Notiz entsteht: Was hat sich bewegt, woran lag es vermutlich, worauf lohnt sich heute ein Blick.', 's4.4': 'Ungewöhnliche Veränderungen lösen einen Hinweis aus, statt auf das Wochenmeeting zu warten.', 's4.5h': 'Ein Mensch liest', 's4.5': 'die Notiz und entscheidet, was zu tun ist. Die Notiz ändert nie von sich aus ein Budget.', 's4.6': 'Zum Monatsende werden dieselben Daten zum Report, die Sätze sind schon geschrieben.',
      's4.trg': 'Jeden Morgen zu einer Uhrzeit Ihrer Wahl; bei Hinweisen sofort.', 's4.hum': 'Was die Zahlen für den Plan bedeuten.', 's4.out': 'Drei Sätze jeden Morgen, eine Tabelle dahinter und ein Monatsreport, der sich selbst schreibt.',
      'so.ct': 'Welche Seite würden Sie zuerst lesen?', 'so.cttext': 'Erzählen Sie uns von Ihren Tools und der Aufgabe, die Sie morgen abgeben würden. Die erste Seite entwerfen wir mit Ihnen.',
      /* process */
      'pc.title': 'Vom ersten Gespräch zum laufenden System.', 'pc.sub': 'Vier Phasen, keine Folien. Jede Phase endet mit etwas, das Sie in der Hand halten: eine Landkarte, eine Seite, ein getesteter Ablauf, eine Monatszahl.',
      'pc.1.w': 'Ein halber Tag, vor Ort oder per Video', 'pc.1.h': 'Wir erfassen, wie Ihr Marketing wirklich läuft.', 'pc.1.p': 'Wir setzen uns mit den Menschen zusammen, die die Arbeit machen, und verfolgen eine Kampagne, einen Lead und einen Report von Anfang bis Ende. Welche Tools sind beteiligt, wer übergibt was an wen, wo geht Zeit verloren, wo schleichen sich Fehler ein. Kein Audit, kein Fragebogen: ein halber Tag genaues Hinsehen.',
      'pc.2.w': 'Ein bis zwei Wochen, gemeinsam', 'pc.2.h': 'Wir beschreiben jeden Ablauf auf einer Seite, in klarer Sprache.', 'pc.2.p': 'Für jede Aufgabe, die sich zu automatisieren lohnt, schreiben wir die Seite, die Sie unter Leistungen gesehen haben: Was löst den Ablauf aus, was passiert, wo entscheidet ein Mensch, was kommt heraus. Sie lesen sie, korrigieren sie und geben sie frei. Wenn die Seite für Ihr ganzes Team nicht klar genug ist, sind wir mit dem Entwerfen noch nicht fertig.',
      'pc.3.w': 'In Ihren Systemen', 'pc.3.h': 'Wir verbinden Ihre Tools und stimmen die Prompts auf Ihre Sprache ab.', 'pc.3.p': 'Die Abläufe entstehen in den Tools, die Sie ohnehin bezahlen, mit Zapier, Make oder n8n, wo Verbindungen nötig sind, und den KI-Modellen, die zur Aufgabe passen. Die Prompts werden anhand Ihrer eigenen Mails, Posts und Briefings geschrieben. Alles wird mit echten Daten und einem Menschen in der Schleife getestet, bevor etwas live geht.',
      'pc.4.w': 'Monat für Monat', 'pc.4.h': 'Wir halten alles am Laufen, messen und verbessern.', 'pc.4.p': 'Jeden Monat schauen wir, was gelaufen ist, wo ein Mensch gebraucht wurde und wo der Ablauf schärfer werden kann. Prompts werden nachjustiert, wenn sich Ihre Tonalität oder Ihre Angebote ändern, neue Tools werden angebunden, und die einseitigen Beschreibungen bleiben aktuell. Jeder Schritt bleibt in Ihrer Hand, und Sie können jeden Ablauf jederzeit anhalten.',
      'pq.title': 'Was in jeder Phase gleich bleibt.',
      'pq.1.t': 'Ihre Tools, Ihre Daten', 'pq.1.d': 'Wir arbeiten in Ihren Konten mit den Zugängen, die Sie uns geben. Nichts wird in eine Plattform von uns kopiert.',
      'pq.2.t': 'Ein Mensch, wo es zählt', 'pq.2.d': 'Angebote, Tonalität und Budget gehen immer über eine Prüfschleife. Der Ablauf wartet; er rät nicht.',
      'pq.3.t': 'Lesbar für das ganze Team', 'pq.3.d': 'Jeder Ablauf hat seine einseitige Beschreibung. Neue Kolleginnen und Kollegen lesen sie und wissen, was läuft.',
      'pq.4.t': 'Gebaut von einem Marketer', 'pq.4.d': 'Der Gründer hat Kampagnen geplant, Content geschrieben und Social Media betreut, bevor er Automatisierungen gebaut hat. Das Ergebnis muss sich wie gutes Marketing lesen.',
      'pc.ct': 'Fangen Sie mit dem halben Tag Verstehen an.', 'pc.cttext': 'Erzählen Sie uns von Ihren Tools und Ihrer lästigsten Routineaufgabe. Wir antworten persönlich und schlagen einen Termin vor.', 'pc.ctb': 'Die vier Systeme ansehen',
      /* about */
      'ab.title': 'Gebaut von jemandem, der die Handarbeit selbst gemacht hat.',
      'ab.sub': 'addmagic ist ein kleines Studio in Bensheim, das KI-Engineering mit echtem Marketing- und Kreativhandwerk verbindet. Wir automatisieren den wiederkehrenden Teil des Marketings, damit kleine Teams ihre Zeit für Ideen und Urteilsvermögen behalten.',
      'ab.p1': 'Vor addmagic hat der Gründer auf Agenturseite im Marketing gearbeitet: Kampagnenplanung, Content, Social Media und Markenwebsites für Unternehmen, die echte Produkte an echte Käufer verkaufen. Überall zeigte sich dasselbe Muster. Gute Leute verbringen ihre Nachmittage damit, Leads zu exportieren, Motive anzupassen, Zahlen in Tabellen zu kopieren und zum zwölften Mal dasselbe Follow-up zu schreiben.',
      'ab.p2': '<strong>addmagic gibt es, um diesen Teil an Systeme zu übergeben.</strong> Nicht mit einer neuen Plattform, sondern gebaut im CRM, in den Werbekonten, in den Content- und Analytics-Tools, die ein Team ohnehin bezahlt. Jeder Ablauf hat einen Schritt, an dem ein Mensch entscheidet, und jeder Ablauf ist auf einer Seite beschrieben, die das ganze Team lesen kann.',
      'ab.p3': 'Die Automatisierungen baut jemand, der das Kampagnen-Briefing geschrieben, den LinkedIn-Post entworfen und im Montags-Reporting gesessen hat. Das ist der Unterschied zwischen einer Automatisierung, die läuft, und einer, die sich wie gutes Marketing liest.',
      'ab.p4': 'Wir stehen am Anfang. Auf dieser Website gibt es keine Kundenwand, weil wir Ihnen lieber zeigen, wie ein Ablauf läuft, als Ergebnisse zu behaupten, die wir noch nicht belegen können. Wenn Sie zu den ersten Teams gehören wollen, deren Nächte wie das Beispiel auf unserer Startseite aussehen, schreiben Sie uns.',
      'ab.more': 'Julian schreiben', 'ab.pr': 'Fünf Dinge, an die wir uns halten.',
      'ab.f1': 'Unternehmen', 'ab.f2': 'Gründer', 'ab.f3': 'Sitz', 'ab.f3v': 'Bensheim, Hessen', 'ab.f4': 'Register', 'ab.f5': 'Arbeitet auf', 'ab.f5v': 'Deutsch und Englisch, in Deutschland und Europa', 'ab.f6': 'Fokus', 'ab.f6v': 'Marketing-Teams in Unternehmen mit 10 bis 200 Mitarbeitenden',
      /* contact */
      'co.title': 'Erzählen Sie uns von Ihrer lästigsten Routineaufgabe.', 'co.sub': 'Eine E-Mail reicht. Wir lesen sie selbst, antworten persönlich und schlagen, wenn es passt, einen Termin für den halben Tag Verstehen vor.',
      'co.h2': 'Was uns hilft, gut zu antworten',
      'co.l1': 'Die Tools, auf denen Ihr Marketing heute läuft: CRM, Werbekonten, Content, Analytics, die Tabellen dazwischen.', 'co.l2': 'Die eine Aufgabe, die Sie morgen abgeben würden, wenn Sie könnten, und ungefähr, wie oft sie anfällt.', 'co.l3': 'Wie viele Menschen bei Ihnen Marketing machen und wer was freigeben müsste.', 'co.l4': 'Deutsch oder Englisch, wie Sie möchten. Wir arbeiten in beiden Sprachen.',
      'co.note': 'Kein Formular, noch kein Kalenderlink. Eine E-Mail erreicht direkt einen Menschen, und so soll sich der erste Kontakt anfühlen.',
      'co.mlabel': 'E-Mail', 'co.reply': 'Persönliche Antwort, meist innerhalb eines Werktags.', 'co.copyaddr': 'Adresse kopieren',
      'co.fine': 'AddMagic UG (haftungsbeschränkt), Beginenstraße 48, 64625 Bensheim. Ihre E-Mail wird nur zur Beantwortung Ihrer Anfrage verwendet; siehe Datenschutzerklärung.',
      'co.nx': 'Was nach Ihrer E-Mail passiert',
      'co.n1t': 'Wir antworten', 'co.n1w': 'Innerhalb eines Werktags', 'co.n1d': 'Mit ein paar Fragen zu Ihren Tools und der Aufgabe, oder direkt mit einem Vorschlag für ein erstes Gespräch.',
      'co.n2t': 'Ein kurzes Gespräch', 'co.n2w': '30 Minuten', 'co.n2d': 'Wir prüfen, ob die Aufgabe ein guter erster Ablauf ist und ob wir zusammenpassen. Wenn nicht, sagen wir es.',
      'co.n3d': 'Wir erfassen Ihre Tools, Ihre Übergaben und die Stellen, an denen Zeit verloren geht. Die Landkarte gehört Ihnen.',
      'co.n4t': 'Die erste Seite', 'co.n4w': 'Phase Entwerfen', 'co.n4d': 'Ihr erster Ablauf, auf einer Seite in klarer Sprache beschrieben. Wenn Ihr Team sie lesen kann, bauen wir ihn.',
      /* legal */
      'lg.law': 'Angaben gemäß § 5 DDG', 'lg.rep': 'Vertreten durch den Geschäftsführer:', 'lg.reg': 'Registergericht:', 'lg.regno': 'Registernummer:', 'lg.mail': 'E-Mail:', 'lg.vat': 'Umsatzsteuer-Identifikationsnummer:', 'lg.vatpending': 'wird nachgetragen', 'lg.resp': 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:',
      'lg.p.title': 'Datenschutzerklärung',
      'lg.p.1t': 'Verantwortlicher', 'lg.p.1': 'AddMagic UG (haftungsbeschränkt), Beginenstraße 48, 64625 Bensheim, E-Mail hello@addmagic.de.',
      'lg.p.2t': 'Hosting', 'lg.p.2': 'Diese Website wird über GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA) ausgeliefert. Beim Aufruf werden technisch notwendige Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp in Server-Logs verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer Betrieb der Website). Informationen zum Datenschutz bei GitHub: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement.',
      'lg.p.3t': 'Keine Cookies, keine Tracker', 'lg.p.3': 'Diese Website setzt keine Cookies und bindet keine Analyse- oder Werbedienste ein. Schriften werden lokal vom selben Server geladen. Ihre Wahl von Sprache und Farbschema wird ausschließlich in Ihrem Browser (localStorage) gespeichert und nicht übertragen.',
      'lg.p.4t': 'Kontakt per E-Mail', 'lg.p.4': 'Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre Angaben zur Bearbeitung der Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.',
      'lg.p.5t': 'Ihre Rechte', 'lg.p.5': 'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist der Hessische Beauftragte für Datenschutz und Informationsfreiheit.'
    }
  };
  /* keys whose values carry inline markup (strong, span) */
  const HTML_KEYS = new Set(['e2.f5', 'e5.close', 'ab.p2']);
  /* experience pages: strings generated by tools/build.py */
  if (window.AM_T) { Object.assign(T.en, window.AM_T.en); Object.assign(T.de, window.AM_T.de); }
  (window.AM_HTML || []).forEach(k => HTML_KEYS.add(k));

  /* ---------- language ---------- */
  let lang = document.documentElement.lang === 'de' ? 'de' : 'en';
  function applyLang() {
    const d = T[lang];
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (d[k] == null) return; if (HTML_KEYS.has(k)) el.innerHTML = d[k]; else el.textContent = d[k]; });
    $$('[data-i18n-list]').forEach(el => { const v = d[el.dataset.i18nList]; if (v == null) return; el.innerHTML = v.split('|').map(x => '<li>' + x.replace(/</g, '&lt;') + '</li>').join(''); });
    $$('[data-i18n-paras]').forEach(el => { const v = d[el.dataset.i18nParas]; if (v == null) return; el.innerHTML = v.split('|').map(x => '<p>' + x.replace(/</g, '&lt;') + '</p>').join(''); });
    $$('[data-i18n-ph]').forEach(el => { const v = d[el.dataset.i18nPh]; if (v != null) el.setAttribute('placeholder', v); });
    $$('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; if (d[k] != null) el.setAttribute('aria-label', d[k]); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    updateThemeLabel();
    const titles = { en: { 'index.html': 'addmagic · Less manual. More magic.', 'solutions.html': 'Solutions · addmagic', 'process.html': 'How it works · addmagic', 'about.html': 'About · addmagic', 'contact.html': 'Contact · addmagic' },
                     de: { 'index.html': 'addmagic · Weniger Handarbeit. Mehr Magie.', 'solutions.html': 'Leistungen · addmagic', 'process.html': 'So arbeiten wir · addmagic', 'about.html': 'Über uns · addmagic', 'contact.html': 'Kontakt · addmagic' } };
    const page = (location.pathname.split('/').pop() || 'index.html');
    const own = document.documentElement.dataset[lang === 'de' ? 'titleDe' : 'titleEn'];
    if (own) document.title = own; else if (titles[lang][page]) document.title = titles[lang][page];
    window.AM_LANG = lang; window.AM_DICT = d;
    document.dispatchEvent(new CustomEvent('am:lang', { detail: lang }));
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('am-lang', lang); } catch (e) {} applyLang(); }));

  /* ---------- theme ---------- */
  function updateThemeLabel() {
    const t = document.documentElement.dataset.theme;
    const btn = $('#theme'); if (!btn) return;
    btn.setAttribute('aria-label', T[lang][t === 'dark' ? 'theme.toLight' : 'theme.toDark']);
  }
  $('#theme')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; try { localStorage.setItem('am-theme', next); } catch (e) {}
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = next === 'dark' ? '#07070D' : '#F5F5FD';
    updateThemeLabel();
  });

  /* ---------- mobile nav ---------- */
  const burger = $('#burger'), links = $('#links');
  burger?.addEventListener('click', () => { const open = !links.classList.contains('open'); links.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); });
  links?.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && links?.classList.contains('open')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); } });

  /* ---------- the night: rail clock, cursor, dawn ---------- */
  const shift = $('#shift');
  if (shift) {
    const clock = $('#clock'), cursor = $('#cursor'), ticks = $$('.rail-tick');
    const entries = [$('.hero'), ...$$('.entry')];
    const pos = ['0%', '3%', '17.5%', '44.7%', '84.2%', '100%'];
    let current = 0;
    const setCurrent = i => {
      if (i === current) return; current = i;
      clock.textContent = entries[i].dataset.hour;
      cursor.style.setProperty('--p', pos[i]);
      ticks.forEach((t, j) => t.classList.toggle('on', j <= i));
    };
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { const i = entries.indexOf(e.target); if (i >= 0) setCurrent(i); if (e.target.classList.contains('entry')) e.target.classList.add('in'); } });
    }, { rootMargin: '-35% 0px -45% 0px', threshold: 0 });
    entries.forEach(el => io.observe(el));
    const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }), { threshold: .2 });
    $$('.entry').forEach(el => reveal.observe(el));

    /* dawn: scroll progress across the night drives one variable */
    if (!reduce) {
      let raf = 0;
      const dawn = () => {
        raf = 0;
        const r = shift.getBoundingClientRect();
        const total = r.height - innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
        document.documentElement.style.setProperty('--dawn', p.toFixed(3));
      };
      addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(dawn); }, { passive: true });
      addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(dawn); });
      dawn();
    } else {
      document.documentElement.style.setProperty('--dawn', '1');
    }

  } else {
    document.documentElement.style.setProperty('--dawn', '0');
  }

  /* ---------- reveals on inner pages ---------- */
  const rv = $$('.reveal');
  if (rv.length) { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .15 }); rv.forEach(el => o.observe(el)); }

  /* ---------- solutions index: current sheet ---------- */
  const idx = $$('.flow-index a');
  if (idx.length) {
    const sheets = idx.map(a => $(a.getAttribute('href')));
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { idx.forEach((a, i) => a.classList.toggle('on', sheets[i] === e.target)); } }), { rootMargin: '-30% 0px -60% 0px' });
    sheets.forEach(s => s && so.observe(s));
  }

  /* ---------- copy email ---------- */
  $$('.copy[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const hint = $('.copy-hint', btn);
    try { await navigator.clipboard.writeText(btn.dataset.copy); hint.textContent = T[lang]['ct.copied']; setTimeout(() => hint.textContent = T[lang]['ct.copy'], 1800); }
    catch (e) { location.href = 'mailto:' + btn.dataset.copy; }
  }));

  applyLang();
})();
