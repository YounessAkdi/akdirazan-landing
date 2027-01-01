const KIWI_COLLECTE_URL = "https://www.kiwicollecte.ma/--gpr43c";

(function () {
  "use strict";

  const SITE_URL = "https://akdirazan.com";
  const STORAGE_KEY = "razan_lang";
  const QR_DISMISSED_KEY = "razan_qr_dismissed";
  const QR_POPUP_DELAY_MS = 3000;

  const TRANSLATIONS = {
    en: {
      pageTitle: "Hello Humanity, — Support Baby Razan (SMA Type 1)",
      metaDescription:
        "My name is Razan. Born October 22, 2026 in Morocco and diagnosed with Spinal Muscular Atrophy (SMA) Type 1. Read my story, inspect verified medical records and our 167,156 MAD pharmacy quote, and help in a race against time.",
      ogTitle: "Hello Humanity, — Support Baby Razan (SMA Type 1)",
      ogDescription:
        "My name is Razan. Born October 22, 2026 in Morocco and diagnosed with SMA Type 1. View verified medical records and support my 167,156 MAD urgent treatment campaign.",
      ogLocale: "en_US",
      twitterTitle: "Hello Humanity, — Support Baby Razan (SMA Type 1)",
      twitterDescription:
        "Born October 22, 2026 in Morocco and diagnosed with SMA Type 1. Read Razan's voice, inspect verified medical documentation (167,156 MAD goal), and share her campaign.",
      shareUrl: SITE_URL,
      whatsappMessage:
        "Hello Humanity, please read baby Razan's verified medical appeal (SMA Type 1 — Goal: 167,156 MAD) and help share her voice: " +
        SITE_URL,
      copiedLabel: "Link Copied!",
      copiedShortLabel: "Copied!",
      copiedToastPrefix: "Link copied:",
      copyFallbackPrefix: "Please copy:",

      text: {
        skipLink: "Skip to main content",
        brandName: "Razan",
        navVoice: "My Voice",
        navTreatment: "Treatment",
        navDocuments: "Documents",
        navSupport: "Share & Support",
        headerCta: "Support Campaign",
        heroEyebrow: "Verified Humanitarian Appeal · Morocco",
        heroTitle: "Hello Humanity,",
        heroSubtitle:
          "My name is Razan. I was born on October 22, 2026, in Morocco. This is my voice asking for help in a race against time.",
        primaryCta: "Support My Campaign on Kiwi Collecte",
        secondaryCta: "View Medical Records",
        heroCaption:
          "AI-generated representation chosen to protect Razan's privacy from trend hunters.",
        factDobLabel: "Date of Birth",
        factDobValue: "October 22, 2026",
        factDiagLabel: "Confirmed Diagnosis",
        factCareLabel: "Documented Care",
        factCareValue: "Tangier, Casablanca & Tetouan",
        voiceKicker: "My Voice",
        voiceHeading: "Too small to speak, yet fighting every single day",
        voiceLead:
          "I am only a few weeks old. I cannot yet hold up my head on my own, nor can I tell you with words how deeply I want to grow, smile, breathe easily, and discover this world in my parents' arms.",
        voiceQuote:
          "With SMA Type 1, time is muscle, strength, and breath. Because my doctors caught my diagnosis early, starting treatment right away can make a life-changing difference.",
        voiceP3:
          "My family is doing everything within their strength, and we are sharing my verified records openly so you can see the truth behind this plea. Whether you contribute on our official Kiwi Collecte page, or share my story with someone who can help today, you are giving me precious time.",
        treatmentKicker: "Treatment & Urgent Needs",
        treatmentHeading: "Documented care plan from Tangier, December 2026",
        treatmentIntro:
          "Based on Razan's December 2026 medical documentation at the Mother and Child Hospital (CHU Tanger-Tétouan-Al Hoceima), her care requires immediate access to targeted therapy alongside coordinated specialist follow-up.",
        therapyBadge: "Urgent Priority · Prescribed Dec 14, 2026",
        specWeightLabel: "Documented Weight",
        specDosageLabel: "Prescribed Dosage",
        specSupplyLabel: "Supply & Continuity",
        specGeneticsLabel: "Genetic Confirmation",
        specFollowupLabel: "Biological Follow-Up",
        specCenterLabel: "Prescribing Center",
        specCenterVal: "Pediatric Service, CHU Tanger-Tétouan-Al Hoceima",
        specBudgetLabel: "Verified Pharmacy Quote (Goal)",
        careHeading: "Multidisciplinary Care Plan",
        care1Title: "Motor Physiotherapy",
        care2Title: "Orthopedics",
        care2Desc:
          "Early skeletal and spinal monitoring to support healthy alignment and prevent contractures as Razan grows.",
        care3Title: "Neuropediatrics",
        care3Desc:
          "Specialized pediatric neurology oversight to track motor milestones, dosage adjustments by weight, and treatment response.",
        care4Title: "Clinical Nutrition",
        care4Desc:
          "Tailored infant nutritional guidance to ensure safe feeding, adequate caloric intake, and steady healthy weight gain.",
        docsKicker: "Verified Medical Documents",
        docsHeading: "Open documentation for full trust",
        docsIntro:
          "Every claim on this page is backed by official laboratory analyses, hospital prescriptions, clinical records, and a verified pharmacy quote (167,156 MAD) issued in Morocco in December 2026. Tap any document to inspect it full-screen and zoom in.",
        docZoomPill: "Verified Document · Tap to Zoom",
        supportKicker: "Share & Support",
        supportHeading: "Every share carries Razan's voice further",
        shareDivider: "Help spread Razan's voice today",
        whatsappBtn: "Share on WhatsApp",
        copyLinkBtn: "Copy Link",
        directLinkLabel: "Direct link:",
        footerTitle: "Hello Humanity — For Baby Razan",
        footerNote:
          "Published with dignity and privacy: an AI-generated representation is used instead of personal photos to protect Razan's privacy; the family surname, barcodes, dossier IDs, and private phone numbers are obscured on all documents. Shared strictly for humanitarian transparency and not as medical advice.",
        stickyCta: "Support on Kiwi Collecte",
        qrTitle: "Scan or Share Razan's Official QR Code",
        qrCaption:
          "Scan with your camera or share this verified Kiwi Collecte QR code to support baby Razan directly.",
        qrDonateBtn: "Donate on Kiwi Collecte",
        qrCopyBtn: "Copy Campaign Link",
        qrDownloadBtn: "Download QR",
        lbHint: "Tap image or press + / − to zoom · Swipe or use arrow keys to browse documents"
      },

      html: {
        ctaStatusNote:
          'Official campaign approved &amp; live on Kiwi Collecte &mdash; Goal: <strong><bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi></strong> (verified pharmacy quote). Opens securely in a new tab.',
        qrBadge: 'Live Campaign &middot; <bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi>',
        factDiagValue: '<bdi dir="ltr">SMA Type 1</bdi>',
        voiceP1:
          'In December 2026, genetic testing in Morocco confirmed that I have <strong>Spinal Muscular Atrophy (<bdi dir="ltr">SMA Type 1</bdi>)</strong> &mdash; a rare, severe genetic neuromuscular condition caused by a homozygous deletion of exon 7 in the <em><bdi dir="ltr">SMN1</bdi></em> gene, with two copies of <em><bdi dir="ltr">SMN2</bdi></em>. Without enough of the vital SMN protein, the specialized nerve cells in my spinal cord that control movement, swallowing, and breathing gradually weaken and cannot regenerate once lost.',
        voiceP2:
          'Early medical intervention matters more than anything. Every week that passes without disease-modifying therapy risks irreversible loss of motor neurons. My pediatricians in Tangier have written explicitly on my file that treatment is <strong>urgent to initiate given my early diagnosis and <bdi dir="ltr">SMA Type 1</bdi></strong>.',
        voiceSignoff:
          "With gratitude and hope,<br><strong>Razan</strong> <span>&mdash; spoken through my parents, Morocco</span>",
        therapyTitle: 'Risdiplam (<bdi dir="ltr">Evrysdi</bdi>) Oral Solution',
        therapySummary:
          'A daily oral disease-modifying syrup designed to help the body produce more functional SMN protein from the backup <em><bdi dir="ltr">SMN2</bdi></em> gene, supporting motor neuron survival in infants with <bdi dir="ltr">SMA Type 1</bdi>.',
        specWeightVal: '<bdi dir="ltr">4.2 kg</bdi> (Dec 2026, ~2 months old)',
        specDosageVal:
          '<bdi dir="ltr">0.2 mg/kg/day</bdi> &mdash; <bdi dir="ltr">0.83 mg (1.1 mL)</bdi> daily',
        specSupplyVal:
          '~64 doses per bottle at <bdi dir="ltr">4.2 kg</bdi>; renewable ongoing treatment',
        specGeneticsVal:
          '<bdi dir="ltr">SMN1</bdi> exon 7 deletion (<bdi dir="ltr">0+0</bdi>) &middot; 2 copies <bdi dir="ltr">SMN2 (1+1)</bdi>',
        specFollowupVal:
          'Routine <bdi dir="ltr">CPK</bdi> &amp; liver transaminases monitoring (baseline <bdi dir="ltr">CK: 166 UI/L</bdi>)',
        specBudgetVal:
          '<strong><bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi></strong> &mdash; 2 bottles of <bdi class="ltr-isolate" dir="ltr">Evrysdi 0.75 mg/mL</bdi> (<bdi class="ltr-isolate" dir="ltr">83,578 MAD</bdi> each, Pharmacie Zem Zem, Dec 31, 2026 &middot; <a href="#documents">see official quote</a>)',
        careIntro:
          'Alongside Risdiplam (<bdi dir="ltr">Evrysdi</bdi>), Razan\'s official Long-Term Illness (<bdi dir="ltr">ALD</bdi>) dossier outlines four essential specialist pillars to protect her mobility, posture, breathing, and growth:',
        care1Desc:
          "Gentle respiratory and motor rehabilitation (<em>kinésithérapie motrice</em>) to maintain joint flexibility, chest mobility, and emerging strength.",
        disclaimerText:
          "<strong>Transparency Disclaimer:</strong> The medical summaries and clinical records presented on this page are shared solely for humanitarian verification and donor transparency. They are not intended as, and do not replace, professional medical advice, diagnosis, or clinical treatment guidance from qualified healthcare professionals.",
        privacyBannerCopy:
          "<strong>Privacy &amp; Verification Notice:</strong> The baby's family surname, barcodes, patient dossier/reference IDs, and private phone numbers are solidly obscured for privacy (leaving only her first name, Razan), while institutional credentials, dates, pharmacy pricing, physician signatures and stamps, and medical diagnoses remain fully visible for verification.",
        supportCopy:
          'Even if you cannot contribute financially right now, sharing <strong><bdi dir="ltr">akdirazan.com</bdi></strong> with one friend, family group, or community can connect Razan with someone who can help her begin treatment in time.',
        footerMeta:
          'Born October 22, 2026 &middot; Morocco &middot; <a href="https://akdirazan.com" dir="ltr">https://akdirazan.com</a>'
      },

      aria: {
        brandAria: "Razan humanitarian appeal home",
        navAria: "Primary navigation",
        langSwitcherAria: "Language switcher",
        heroFactsAria: "Verified key medical facts",
        disclaimerAria: "Medical transparency disclaimer",
        privacyBannerAria: "Document privacy redaction notice",
        stickyBarAria: "Quick campaign actions",
        whatsappAria: "Share Razan's appeal on WhatsApp",
        qrCloseAria: "Close QR notification",
        lbToolbarAria: "Document zoom and navigation controls",
        lbZoomOut: "Zoom out",
        lbZoomIn: "Zoom in",
        lbZoomReset: "Reset zoom",
        lbClose: "Close document viewer",
        lbPrev: "Previous medical document",
        lbNext: "Next medical document",
        lbViewportAria: "Zoomable medical document viewport. Click image to toggle zoom."
      },

      title: {
        whatsappBtn: "Share on WhatsApp",
        qrCloseTitle: "Close",
        lbZoomOut: "Zoom out (-)",
        lbZoomIn: "Zoom in (+)",
        lbZoomReset: "Reset zoom (0)",
        lbClose: "Close (Esc)"
      },

      alt: {
        heroImageAlt:
          "AI-generated representation of a baby resting calmly on a patterned blanket with a parent's hand resting gently on her shoulder, inscribed: I don't want this campaign to affect me emotionally; that is why I want this AI-generated image to represent me — Baby Razan, Campaign for SMA Treatment",
        qrImgAlt:
          "Official Kiwi Collecte QR code for baby Razan's SMA Type 1 treatment campaign linking to https://www.kiwicollecte.ma/--gpr43c"
      },

      docs: [
        {
          tag: "Official Quote · 167,156 MAD",
          date: "Dec 31, 2026",
          cardTitle: "Evrysdi Pharmacy Budget Quote (Tangier)",
          org: "Pharmacie Zem Zem · Dr. Naoufal Benayad",
          descHtml:
            'Stamped pharmacy quote (<bdi dir="ltr">Devis N&deg;251019</bdi>) for 2 bottles of <bdi dir="ltr">Evrysdi 0.75 mg/mL</bdi> at <bdi dir="ltr">83,578 MAD</bdi> each &mdash; Total: <strong><bdi dir="ltr">167,156 MAD</bdi></strong>.',
          lbTitle: "Official Pharmacy Quote (167,156 MAD) — Tangier",
          lbMeta: "Pharmacie Zem Zem · Dr. Naoufal Benayad · Dec 31, 2026",
          lbSummary:
            "Official stamped pharmacy quote (Devis N°251019) for Razan dated December 31, 2026 from Pharmacie Zem Zem (Tangier) for 2 bottles of Evrysdi 0.75 mg/mL at 83,578.00 MAD each, totaling 167,156.00 MAD TTC (167,156 Moroccan Dirhams).",
          alt: "Official pharmacy quote Devis 251019 from Pharmacie Zem Zem in Tangier dated December 31, 2026 for 2 bottles of Evrysdi 0.75 mg/mL totaling 167,156 MAD for Razan, with family surname obscured",
          ariaLabel: "Inspect full size: Official Pharmacy Quote (167,156 MAD) — Tangier"
        },
        {
          tag: "Genetic Test",
          date: "Dec 9, 2026",
          cardTitle: "National Genetic Confirmation (Casablanca)",
          org: "Laboratoire National Mohammed VI · Pr. Ilham Ratbi",
          descHtml:
            'Confirms homozygous <em><bdi dir="ltr">SMN1</bdi></em> exon 7 deletion (<bdi dir="ltr">0+0</bdi>) and 2 copies of <em><bdi dir="ltr">SMN2</bdi></em> (<bdi dir="ltr">1+1</bdi>) for Razan (DOB <bdi dir="ltr">22/10/2026</bdi>).',
          lbTitle: "Genetic Confirmation Report — Casablanca",
          lbMeta: "Laboratoire National Mohammed VI d'Analyses Médicales · Dec 9, 2026",
          lbSummary:
            "Confirmed homozygous deletion of exon 7 of the SMN1 gene (0+0) with 2 copies of SMN2 (1+1), compatible with infantile Spinal Muscular Atrophy. Signed by Pr. Ilham Ratbi, Medical Geneticist.",
          alt: "Genetic report from Laboratoire National Mohammed VI in Casablanca confirming homozygous SMN1 exon 7 deletion and two SMN2 copies for Razan, with surname, barcodes, and patient ID obscured",
          ariaLabel: "Inspect full size: Genetic Confirmation Report — Casablanca"
        },
        {
          tag: "Genetic Test",
          date: "Dec 11, 2026",
          cardTitle: "Regional Lab Genetic Report (Tétouan)",
          org: "Laboratoire Al Fidae · Dr. Fidae Benjabbor",
          descHtml:
            'Regional laboratory validation confirming SMA genetic mutation (<em><bdi dir="ltr">SMN1</bdi></em> <bdi dir="ltr">0+0</bdi>, <em><bdi dir="ltr">SMN2</bdi></em> <bdi dir="ltr">1+1</bdi>), ordered by Dr. Salma El Ghissassi.',
          lbTitle: "Regional Laboratory Genetic Report — Tétouan",
          lbMeta: "Laboratoire Al Fidae d'Analyses Médicales · Dec 11, 2026",
          lbSummary:
            "Validated molecular genetics report recording the SMN1 exon 7 homozygous deletion (0+0) and 2 copies of SMN2 (1+1). Prescribed by Dr. Salma El Ghissassi and validated by Dr. Fidae Benjabbor.",
          alt: "Medical genetics report from Laboratoire Al Fidae in Tetouan confirming infantile spinal muscular atrophy for Baby Razan, with surname, barcode, and dossier number obscured",
          ariaLabel: "Inspect full size: Regional Laboratory Genetic Report — Tétouan"
        },
        {
          tag: "ALD Care Plan",
          date: "Dec 14, 2026",
          cardTitle: "Long-Term Illness (ALD) Dossier (Tangier)",
          org: "CHU Tanger Pediatrics · Pr. Kaoutar Khabbache",
          descHtml:
            'Details <bdi dir="ltr">SMA Type 1</bdi> clinical findings, <bdi dir="ltr">4.2 kg</bdi> weight, Risdiplam (<bdi dir="ltr">Evrysdi</bdi>) therapy, and 4-pillar specialist care plan.',
          lbTitle: "Long-Term Illness (ALD) Medical Dossier — Tangier",
          lbMeta: "Service de Pédiatrie, Tangier · Dec 14, 2026",
          lbSummary:
            "Official ALD care dossier documenting SMA Type 1 diagnosis, genetic findings, CPK 166 UI/L, weight 4.2 kg, Risdiplam (Evrysdi) 0.2 mg/kg/day protocol, biological monitoring, and multidisciplinary care (physiotherapy, orthopedics, neuropediatrics, nutrition).",
          alt: "Official Long-Term Illness ALD medical dossier completed in Tangier on December 14, 2026 documenting SMA Type 1 diagnosis, Risdiplam Evrysdi dosage for 4.2 kg weight, and multidisciplinary care",
          ariaLabel: "Inspect full size: Long-Term Illness (ALD) Medical Dossier — Tangier"
        },
        {
          tag: "Prescription",
          date: "Dec 14, 2026",
          cardTitle: "Risdiplam (Evrysdi) Official Prescription",
          org: "Hôpital Mère et Enfant, CHU Tanger",
          descHtml:
            'Prescribes Risdiplam oral syrup (<bdi dir="ltr">0.2 mg/kg/day</bdi>; <bdi dir="ltr">1.1 mL</bdi> daily for <bdi dir="ltr">4.2 kg</bdi>) as renewable lifelong treatment.',
          lbTitle: "Risdiplam (Evrysdi) Prescription — Tangier",
          lbMeta: "Hôpital Mère et Enfant, CHU Tanger · Dec 14, 2026",
          lbSummary:
            "Hospital prescription for Razan (weight 4.200 kg, age 2 months): Risdiplam oral syrup (Evrysdi) at 0.2 mg/kg/day (0.83 mg/day = 1.1 mL/day), 64 doses per bottle at current weight, renewable lifelong therapy.",
          alt: "Hospital prescription from Hopital Mere et Enfant CHU Tangier dated December 14, 2026 prescribing Risdiplam Evrysdi oral syrup for Razan weighing 4.2 kg, with family surname obscured",
          ariaLabel: "Inspect full size: Risdiplam (Evrysdi) Prescription — Tangier"
        },
        {
          tag: "Urgency Note",
          date: "Dec 14, 2026",
          cardTitle: "Pediatrician's Handwritten Urgency Note",
          org: "Service de Pédiatrie, CHU Tanger · Pr. Khabbache",
          descHtml:
            'Explicitly states therapy is <em>&ldquo;urgent to initiate in Razan given early diagnosis and <bdi dir="ltr">SMA Type 1</bdi>.&rdquo;</em>',
          lbTitle: "Physician's Clinical Urgency Note — Tangier",
          lbMeta: "Service de Pédiatrie, CHU Tanger · Dec 14, 2026",
          lbSummary:
            "Signed handwritten urgency note by Pr. Kaoutar Khabbache stating: 'Urgent to initiate in Razan given the early diagnosis and the SMA Type 1 form.'",
          alt: "Handwritten medical urgency note stamped and signed by Pr. Kaoutar Khabbache in Tangier stating treatment is urgent to initiate for Razan given early diagnosis and SMA Type 1",
          ariaLabel: "Inspect full size: Physician's Clinical Urgency Note — Tangier"
        },
        {
          tag: "Biochemistry",
          date: "Dec 7, 2026",
          cardTitle: "Creatine Kinase (CK) Lab Result (Tangier)",
          org: "Laboratoire Alami · Dr. Meryem Alami",
          descHtml:
            'Baseline <bdi dir="ltr">CK</bdi> level measured at <bdi dir="ltr">166 UI/L</bdi> (reference <bdi dir="ltr">&lt;301 UI/L</bdi>) as part of the neuromuscular workup.',
          lbTitle: "Creatine Kinase (CK) Biochemistry Report — Tangier",
          lbMeta: "Laboratoire Alami d'Analyses Médicales · Dec 7, 2026",
          lbSummary:
            "Blood biochemistry report for Bébé Razane (DOB 22-10-2026) showing Creatine Kinase (CK) at 166 UI/L (normal reference <301 UI/L), ordered by Dr. Kaoutar Khabbache and validated by Dr. Meryem Alami.",
          alt: "Creatine Kinase blood biochemistry lab report from Laboratoire Alami in Tangier dated December 7, 2026 showing 166 UI/L for Baby Razane, with surname, reference ID, and barcode obscured",
          ariaLabel: "Inspect full size: Creatine Kinase (CK) Biochemistry Report — Tangier"
        },
        {
          tag: "Clinical Order",
          date: "Dec 5, 2026",
          cardTitle: "Diagnostic Workup Order (Tangier)",
          org: "Clinique Internationale du Nord · Tangier",
          descHtml:
            'Initial pediatric diagnostic workup order for <bdi dir="ltr">CPK</bdi> testing at the start of Razan\'s December evaluation.',
          lbTitle: "Initial Diagnostic Lab Order — Tangier",
          lbMeta: "Clinique Internationale du Nord · Dec 5, 2026",
          lbSummary:
            "Initial diagnostic order dated December 5, 2026 in Tangier for Razan requesting CPK testing during early evaluation, stamped and signed by the pediatric team and laboratory.",
          alt: "Medical laboratory order from Clinique Internationale du Nord in Tangier dated December 5, 2026 requesting CPK testing for Razan, with surname and receipt reference number obscured",
          ariaLabel: "Inspect full size: Initial Diagnostic Lab Order — Tangier"
        }
      ]
    },

    ar: {
      pageTitle: "مرحباً أيها العالم، — ادعموا الرضيعة رزان (SMA Type 1)",
      metaDescription:
        "اسمي رزان، وُلدتُ في 22 أكتوبر 2026 بالمغرب وشُخّصتُ بضمور العضلات الشوكي من النوع الأول (SMA Type 1). اقرؤوا قصتي، وتفحّصوا وثائقي الطبية وعرض السعر الصيدلي الموثّق (167,156 درهم مغربي)، وساعدوني في سباق مع الزمن.",
      ogTitle: "مرحباً أيها العالم، — ادعموا الرضيعة رزان (SMA Type 1)",
      ogDescription:
        "الرضيعة رزان (مواليد 22 أكتوبر 2026، المغرب) مصابة بضمور العضلات الشوكي من النوع الأول (SMA Type 1). تفحّصوا الوثائق الطبية الموثّقة وادعموا حملة العلاج العاجل (167,156 درهم مغربي).",
      ogLocale: "ar_MA",
      twitterTitle: "مرحباً أيها العالم، — ادعموا الرضيعة رزان (SMA Type 1)",
      twitterDescription:
        "الرضيعة رزان (مواليد 22 أكتوبر 2026، المغرب) مصابة بضمور العضلات الشوكي SMA Type 1. اقرؤوا قصتها وتفحّصوا الوثائق الطبية الموثّقة (هدف 167,156 درهم مغربي) وشاركوا حملتها.",
      shareUrl: SITE_URL + "/?lang=ar",
      whatsappMessage:
        "مرحباً أيها العالم، أرجو قراءة النداء الإنساني الموثّق للرضيعة رزان (ضمور العضلات الشوكي SMA Type 1 — الهدف: 167,156 درهم مغربي) والمساهمة في إيصال صوتها: " +
        SITE_URL +
        "/?lang=ar",
      copiedLabel: "تم نسخ الرابط!",
      copiedShortLabel: "تم النسخ!",
      copiedToastPrefix: "تم نسخ الرابط:",
      copyFallbackPrefix: "يرجى نسخ الرابط:",

      text: {
        skipLink: "الانتقال إلى المحتوى الرئيسي",
        brandName: "رزان",
        navVoice: "صوتي",
        navTreatment: "العلاج",
        navDocuments: "الوثائق الطبية",
        navSupport: "شارك وادعم",
        headerCta: "ادعم الحملة",
        heroEyebrow: "نداء إنساني موثّق · المغرب",
        heroTitle: "مرحباً أيها العالم،",
        heroSubtitle:
          "اسمي رزان. وُلدتُ في 22 أكتوبر 2026 بالمغرب. هذا صوتي يناديكم طلباً للمساعدة في سباق مع الزمن.",
        primaryCta: "ادعم حملتي على Kiwi Collecte",
        secondaryCta: "تصفّح الوثائق الطبية",
        heroCaption:
          "صورة تمثيلية مولّدة بالذكاء الاصطناعي لحماية خصوصية رزان من مستغلّي الترند.",
        factDobLabel: "تاريخ الميلاد",
        factDobValue: "22 أكتوبر 2026",
        factDiagLabel: "التشخيص المؤكّد",
        factCareLabel: "الرعاية الموثّقة",
        factCareValue: "طنجة، الدار البيضاء وتطوان",
        voiceKicker: "صوتي",
        voiceHeading: "صغيرةٌ جداً على الكلام، لكنني أقاوم كل يوم",
        voiceLead:
          "عمري بضعة أسابيع فقط. لا أستطيع بعد رفع رأسي بمفردي، ولا أستطيع أن أعبّر لكم بالكلمات عن مدى رغبتي في أن أكبر وأبتسم وأتنفّس بسهولة، وأكتشف هذا العالم بين ذراعي والديّ.",
        voiceQuote:
          "مع ضمور العضلات الشوكي من النوع الأول، كل يوم يمر يعني قوةً وحركةً ونفَساً. وبفضل اكتشاف الأطباء للتشخيص مبكراً، فإن البدء الفوري بالعلاج قادر على تغيير مجرى حياتي بالكامل.",
        voiceP3:
          "تبذل أسرتي كل ما في وسعها، ونحن نشارك وثائقي الطبية الموثّقة بكل شفافية لتتأكدوا بأنفسكم من حقيقة هذا النداء. سواء ساهمتم عبر صفحتنا الرسمية على Kiwi Collecte، أو شاركتم قصتي مع من يستطيع المساعدة اليوم، فأنتم تمنحونني وقتاً ثميناً للحياة.",
        treatmentKicker: "العلاج والاحتياجات العاجلة",
        treatmentHeading: "خطة الرعاية الموثّقة في طنجة — ديسمبر 2026",
        treatmentIntro:
          "استناداً إلى الملف الطبي الموثّق لرزان في ديسمبر 2026 بمستشفى الأم والطفل (المركز الاستشفائي الجامعي طنجة - تطوان - الحسيمة)، تتطلّب حالتها البدء العاجل بالعلاج الموجّه إلى جانب متابعة متخصّصة متعددة التخصصات.",
        therapyBadge: "أولوية عاجلة · وصفة 14 ديسمبر 2026",
        specWeightLabel: "الوزن الموثّق",
        specDosageLabel: "الجرعة الموصوفة",
        specSupplyLabel: "العبوات والاستمرارية",
        specGeneticsLabel: "التأكيد الجيني",
        specFollowupLabel: "المتابعة البيولوجية",
        specCenterLabel: "المركز الطبي الواصف",
        specCenterVal: "مصلحة طب الأطفال، المركز الاستشفائي الجامعي طنجة - تطوان - الحسيمة",
        specBudgetLabel: "عرض السعر الصيدلي الموثّق (الهدف)",
        careHeading: "خطة الرعاية متعددة التخصصات",
        care1Title: "العلاج الطبيعي الحركي",
        care2Title: "طب العظام والمفاصل",
        care2Desc:
          "متابعة مبكّرة للعمود الفقري والهيكل العظمي لدعم النمو السليم والوقاية من التقلّصات مع نمو رزان.",
        care3Title: "طب أعصاب الأطفال",
        care3Desc:
          "إشراف متخصّص في طب أعصاب الأطفال لتتبّع التطوّر الحركي وضبط الجرعة حسب الوزن ومراقبة الاستجابة للعلاج.",
        care4Title: "التغذية السريرية",
        care4Desc:
          "توجيه غذائي دقيق للرضّع لضمان رضاعة آمنة وسعرات كافية وزيادة صحية منتظمة في الوزن.",
        docsKicker: "الوثائق الطبية الموثّقة",
        docsHeading: "وثائق طبية مفتوحة لشفافية وثقة كاملة",
        docsIntro:
          "كل معلومة في هذه الصفحة مدعومة بتحاليل مخبرية رسمية ووصفات استشفائية وتقارير طبية وعرض سعر صيدلي موثّق (167,156 درهم مغربي) صادرة بالمغرب في ديسمبر 2026. اضغطوا على أي وثيقة لمعاينتها بملء الشاشة وتكبيرها.",
        docZoomPill: "وثيقة موثّقة · اضغط للتكبير",
        supportKicker: "شارك وادعم",
        supportHeading: "كل مشاركة توصل صوت رزان إلى قلوب رحيمة",
        shareDivider: "ساهم في إيصال صوت رزان اليوم",
        whatsappBtn: "مشاركة عبر واتساب",
        copyLinkBtn: "نسخ الرابط",
        directLinkLabel: "الرابط المباشر:",
        footerTitle: "مرحباً أيها العالم — من أجل الرضيعة رزان",
        footerNote:
          "نُشرت هذه الصفحة بكرامة وخصوصية: استُخدمت صورة تمثيلية مولّدة بالذكاء الاصطناعي بدل الصور الشخصية لحماية خصوصية رزان؛ كما جرى طمس اللقب العائلي والرموز الشريطية وأرقام الملفات وأرقام الهواتف الخاصة في جميع الوثائق. تُعرض هذه السجلات للشفافية الإنسانية فقط ولا تُغني عن الاستشارة الطبية.",
        stickyCta: "ادعم رزان على Kiwi Collecte",
        qrTitle: "امسحوا أو شاركوا رمز الحملة الرسمي لرزان",
        qrCaption:
          "امسحوا الرمز بكاميرا الهاتف أو شاركوه مع أحبّائكم لدعم الرضيعة رزان مباشرة على Kiwi Collecte.",
        qrDonateBtn: "تبرّع الآن على Kiwi Collecte",
        qrCopyBtn: "نسخ رابط الحملة",
        qrDownloadBtn: "تحميل الرمز",
        lbHint: "اضغطوا على الصورة أو استخدموا + / − للتكبير · اسحبوا أو استخدموا الأسهم للتنقّل بين الوثائق"
      },

      html: {
        ctaStatusNote:
          'الحملة الرسمية معتمدة ومفتوحة الآن للتبرع على <bdi class="ltr-isolate" dir="ltr">Kiwi Collecte</bdi> &mdash; الهدف: <strong><bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi> (167,156 درهم مغربي)</strong>. يُفتح الرابط بأمان في نافذة جديدة.',
        qrBadge: 'الحملة مفتوحة الآن &middot; <bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi>',
        factDiagValue: 'ضمور العضلات الشوكي <bdi class="ltr-isolate" dir="ltr">(SMA Type 1)</bdi>',
        voiceP1:
          'في ديسمبر 2026، أكّدت الفحوصات الجينية بالمغرب إصابتي بمرض <strong>ضمور العضلات الشوكي من النوع الأول <bdi class="ltr-isolate" dir="ltr">(SMA Type 1)</bdi></strong> &mdash; وهو مرض وراثي عصبي عضلي نادر وشديد ناتج عن حذف متماثل الزيجوت للإكسون 7 في جين <em><bdi class="ltr-isolate" dir="ltr">SMN1</bdi></em> <bdi class="ltr-isolate" dir="ltr">(0+0)</bdi>، مع وجود نسختين من جين <em><bdi class="ltr-isolate" dir="ltr">SMN2</bdi></em> <bdi class="ltr-isolate" dir="ltr">(1+1)</bdi>. ومن دون كمية كافية من بروتين <bdi class="ltr-isolate" dir="ltr">SMN</bdi> الحيوي، تضعف الخلايا العصبية الحركية المسؤولة عن الحركة والبلع والتنفّس تدريجياً ولا يمكن تعويض ما يُفقد منها.',
        voiceP2:
          'التدخّل الطبي المبكّر هو أهم ما أحتاجه الآن. فكل أسبوع يمر من دون علاج معدِّل للمرض يعرّضني لفقدان لا رجعة فيه للخلايا العصبية الحركية. وقد دوّن أطباء الأطفال في طنجة بوضوح في ملفي أن <strong>بدء العلاج عاجل نظراً للتشخيص المبكّر ولنوع المرض <bdi class="ltr-isolate" dir="ltr">SMA Type 1</bdi></strong>.',
        voiceSignoff:
          "بكل امتنان وأمل،<br><strong>رزان</strong> <span>&mdash; بلسان والديّ، المغرب</span>",
        therapyTitle: 'محلول ريسديبلام الفموي — <bdi class="ltr-isolate" dir="ltr">Risdiplam (Evrysdi)</bdi>',
        therapySummary:
          'شراب فموي يومي معدِّل للمرض يساعد الجسم على إنتاج المزيد من بروتين <bdi class="ltr-isolate" dir="ltr">SMN</bdi> الوظيفي انطلاقاً من الجين الاحتياطي <em><bdi class="ltr-isolate" dir="ltr">SMN2</bdi></em>، مما يدعم بقاء الخلايا العصبية الحركية لدى الرضّع المصابين بـ <bdi class="ltr-isolate" dir="ltr">SMA Type 1</bdi>.',
        specWeightVal: '<bdi class="ltr-isolate" dir="ltr">4.2 kg</bdi> (ديسمبر 2026، بعمر نحو شهرين)',
        specDosageVal:
          '<bdi class="ltr-isolate" dir="ltr">0.2 mg/kg/day</bdi> &mdash; أي <bdi class="ltr-isolate" dir="ltr">0.83 mg (1.1 mL)</bdi> يومياً',
        specSupplyVal:
          'حوالي 64 جرعة لكل قارورة عند وزن <bdi class="ltr-isolate" dir="ltr">4.2 kg</bdi>؛ علاج مستمر قابل للتجديد',
        specGeneticsVal:
          'حذف الإكسون 7 لجين <bdi class="ltr-isolate" dir="ltr">SMN1 (0+0)</bdi> &middot; نسختان من <bdi class="ltr-isolate" dir="ltr">SMN2 (1+1)</bdi>',
        specFollowupVal:
          'مراقبة دورية لأنزيم <bdi class="ltr-isolate" dir="ltr">CPK</bdi> وأنزيمات الكبد (مستوى <bdi class="ltr-isolate" dir="ltr">CK</bdi> الأساسي: <bdi class="ltr-isolate" dir="ltr">166 UI/L</bdi>)',
        specBudgetVal:
          '<strong><bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi> (167,156 درهم مغربي)</strong> &mdash; قارورتان من <bdi class="ltr-isolate" dir="ltr">Evrysdi 0.75 mg/mL</bdi> (<bdi class="ltr-isolate" dir="ltr">83,578 MAD</bdi> للقارورة، صيدلية زمزم بطنجة، 31 ديسمبر 2026 &middot; <a href="#documents">اطّلع على عرض السعر الرسمي</a>)',
        careIntro:
          'إلى جانب دواء <bdi class="ltr-isolate" dir="ltr">Risdiplam (Evrysdi)</bdi>، يحدّد ملف المرض المزمن الرسمي <bdi class="ltr-isolate" dir="ltr">(ALD)</bdi> أربع ركائز متخصّصة أساسية لحماية حركة رزان ووضعيتها وتنفّسها ونموّها:',
        care1Desc:
          'تأهيل تنفّسي وحركي لطيف (<em>الترويض الطبي الحركي &mdash; <bdi class="ltr-isolate" dir="ltr">Kinésithérapie motrice</bdi></em>) للحفاظ على مرونة المفاصل وحركة الصدر ودعم القوة العضلية.',
        disclaimerText:
          "<strong>تنويه الشفافية الطبية:</strong> تُعرض الملخّصات والوثائق الطبية في هذه الصفحة حصرياً لأغراض التحقق الإنساني والشفافية أمام المتبرّعين، ولا تُعدّ استشارة طبية ولا تغني عن تشخيص أو توجيهات الأطباء المختصين.",
        privacyBannerCopy:
          "<strong>تنويه الخصوصية والتحقق:</strong> جرى طمس اللقب العائلي للرضيعة والرموز الشريطية وأرقام الملفات والمراجع وأرقام الهواتف الخاصة بشكل كامل حمايةً لخصوصيتها (مع الإبقاء على الاسم الأول «رزان» فقط)، بينما بقيت أسماء المؤسسات الطبية والتواريخ وتفاصيل عرض السعر الصيدلي وتوقيعات وأختام الأطباء والتشخيصات ظاهرة بالكامل لأغراض التحقق.",
        supportCopy:
          'حتى وإن لم تتمكنوا من المساهمة المالية حالياً، فإن مشاركة <strong><bdi dir="ltr">akdirazan.com</bdi></strong> مع صديق أو مجموعة عائلية أو مجتمع قد توصل صوت رزان إلى من يستطيع مساعدتها على بدء العلاج في الوقت المناسب.',
        footerMeta:
          'مواليد 22 أكتوبر 2026 &middot; المغرب &middot; <a href="https://akdirazan.com/?lang=ar" dir="ltr">https://akdirazan.com</a>'
      },

      aria: {
        brandAria: "الصفحة الرئيسية لنداء الرضيعة رزان الإنساني",
        navAria: "التنقّل الرئيسي",
        langSwitcherAria: "تبديل اللغة",
        heroFactsAria: "أبرز المعطيات الطبية الموثّقة",
        disclaimerAria: "تنويه الشفافية الطبية",
        privacyBannerAria: "تنويه حماية الخصوصية في الوثائق الطبية",
        stickyBarAria: "إجراءات سريعة لدعم الحملة",
        whatsappAria: "مشاركة نداء الرضيعة رزان عبر واتساب",
        qrCloseAria: "إغلاق إشعار رمز الاستجابة السريعة",
        lbToolbarAria: "أدوات تكبير الوثيقة والتنقّل بينها",
        lbZoomOut: "تصغير",
        lbZoomIn: "تكبير",
        lbZoomReset: "إعادة ضبط التكبير",
        lbClose: "إغلاق عارض الوثائق",
        lbPrev: "الوثيقة الطبية السابقة",
        lbNext: "الوثيقة الطبية التالية",
        lbViewportAria: "عارض الوثيقة الطبية القابل للتكبير. اضغطوا على الصورة للتكبير أو الإعادة."
      },

      title: {
        whatsappBtn: "مشاركة عبر واتساب",
        qrCloseTitle: "إغلاق",
        lbZoomOut: "تصغير (-)",
        lbZoomIn: "تكبير (+)",
        lbZoomReset: "إعادة الضبط (0)",
        lbClose: "إغلاق (Esc)"
      },

      alt: {
        heroImageAlt:
          "صورة تمثيلية مولّدة بالذكاء الاصطناعي لرضيعة مستلقية بهدوء مع يد أحد والديها برفق على كتفها، اختيرت لتمثيل الرضيعة رزان وحماية خصوصيتها خلال حملة علاج ضمور العضلات الشوكي",
        qrImgAlt:
          "رمز الاستجابة السريعة الرسمي لحملة الرضيعة رزان على Kiwi Collecte المؤدي إلى https://www.kiwicollecte.ma/--gpr43c"
      },

      docs: [
        {
          tag: "عرض سعر رسمي · 167,156 درهم",
          date: "31 ديسمبر 2026",
          cardTitle: "عرض السعر الصيدلي لدواء Evrysdi (طنجة)",
          org: "صيدلية زمزم · د. نوفل بنعياد",
          descHtml:
            'عرض سعر صيدلي مختوم (<bdi class="ltr-isolate" dir="ltr">Devis N&deg;251019</bdi>) لقارورتين من <bdi class="ltr-isolate" dir="ltr">Evrysdi 0.75 mg/mL</bdi> بسعر <bdi class="ltr-isolate" dir="ltr">83,578 MAD</bdi> للواحدة &mdash; المجموع: <strong><bdi class="ltr-isolate" dir="ltr">167,156 MAD</bdi> (167,156 درهم مغربي)</strong>.',
          lbTitle: "عرض السعر الصيدلي الرسمي (167,156 درهم مغربي) — طنجة",
          lbMeta: "صيدلية زمزم · د. نوفل بنعياد · 31 ديسمبر 2026",
          lbSummary:
            "عرض سعر رسمي ومختوم (Devis N°251019) باسم الرضيعة رزان بتاريخ 31 ديسمبر 2026 صادر عن صيدلية زمزم بطنجة لتوفير قارورتين من دواء Evrysdi 0.75 mg/mL بسعر 83,578.00 درهم للقارورة، بإجمالي 167,156.00 درهم مغربي (167,156 MAD).",
          alt: "عرض سعر صيدلي رسمي رقم 251019 من صيدلية زمزم بطنجة بتاريخ 31 ديسمبر 2026 لقارورتين من Evrysdi 0.75 mg/mL بإجمالي 167,156 درهم مغربي للرضيعة رزان مع طمس اللقب العائلي",
          ariaLabel: "معاينة بالحجم الكامل: عرض السعر الصيدلي الرسمي (167,156 درهم مغربي) — طنجة"
        },
        {
          tag: "تحليل جيني",
          date: "9 ديسمبر 2026",
          cardTitle: "التأكيد الجيني الوطني (الدار البيضاء)",
          org: "المختبر الوطني محمد السادس للتحاليل الطبية · أ. إلهام الرتبي",
          descHtml:
            'يؤكّد حذفاً متماثل الزيجوت للإكسون 7 في جين <em><bdi class="ltr-isolate" dir="ltr">SMN1</bdi></em> <bdi class="ltr-isolate" dir="ltr">(0+0)</bdi> ونسختين من <em><bdi class="ltr-isolate" dir="ltr">SMN2</bdi></em> <bdi class="ltr-isolate" dir="ltr">(1+1)</bdi> للرضيعة رزان (تاريخ الميلاد <bdi class="ltr-isolate" dir="ltr">22/10/2026</bdi>).',
          lbTitle: "تقرير التأكيد الجيني الوطني — الدار البيضاء",
          lbMeta: "المختبر الوطني محمد السادس للتحاليل الطبية · 9 ديسمبر 2026",
          lbSummary:
            "تقرير جيني يؤكّد الحذف المتماثل للإكسون 7 في جين SMN1 (0+0) مع نسختين من جين SMN2 (1+1)، وهو ما يتوافق مع ضمور العضلات الشوكي الطفولي. موقّع من البروفيسورة إلهام الرتبي، أخصائية الوراثة الطبية.",
          alt: "تقرير جيني من المختبر الوطني محمد السادس بالدار البيضاء يؤكد حذف الإكسون 7 لجين SMN1 ونسختين من SMN2 للرضيعة رزان مع طمس اللقب العائلي وإخفاء الرمز الشريطي ورقم الملف",
          ariaLabel: "معاينة بالحجم الكامل: تقرير التأكيد الجيني الوطني — الدار البيضاء"
        },
        {
          tag: "تحليل جيني",
          date: "11 ديسمبر 2026",
          cardTitle: "التقرير الجيني المخبري الجهوي (تطوان)",
          org: "مختبر الفداء للتحاليل الطبية · د. فداء بنجبور",
          descHtml:
            'مصادقة مخبرية جهوية تؤكّد الطفرة الجينية لضمور العضلات الشوكي <bdi class="ltr-isolate" dir="ltr">(SMN1 0+0, SMN2 1+1)</bdi> بوصفة الدكتورة سلمى الغساسي.',
          lbTitle: "التقرير الجيني المخبري الجهوي — تطوان",
          lbMeta: "مختبر الفداء للتحاليل الطبية · 11 ديسمبر 2026",
          lbSummary:
            "تقرير وراثة جزيئية مُصادق عليه يسجّل حذف الإكسون 7 لجين SMN1 (0+0) مع نسختين من SMN2 (1+1)، بوصفة د. سلمى الغساسي ومصادقة د. فداء بنجبور.",
          alt: "تقرير وراثة طبية من مختبر الفداء بتطوان يؤكد ضمور العضلات الشوكي الطفولي للرضيعة رزان مع طمس اللقب العائلي وإخفاء الرمز الشريطي ورقم الملف",
          ariaLabel: "معاينة بالحجم الكامل: التقرير الجيني المخبري الجهوي — تطوان"
        },
        {
          tag: "ملف مرض مزمن (ALD)",
          date: "14 ديسمبر 2026",
          cardTitle: "ملف الفحص الطبي لمرض طويل الأمد ALD (طنجة)",
          org: "مصلحة طب الأطفال، المركز الاستشفائي الجامعي طنجة · أ. كوثر خباش",
          descHtml:
            'يوثّق تشخيص <bdi dir="ltr">SMA Type 1</bdi>، ووزن <bdi dir="ltr">4.2 kg</bdi>، وبروتوكول دواء <bdi dir="ltr">Risdiplam (Evrysdi)</bdi>، وخطة الرعاية المتعددة التخصصات.',
          lbTitle: "ملف الفحص الطبي لمرض مزمن (ALD) — طنجة",
          lbMeta: "مصلحة طب الأطفال، طنجة · 14 ديسمبر 2026",
          lbSummary:
            "ملف طبي رسمي لمرض طويل الأمد يوثّق تشخيص ضمور العضلات الشوكي من النوع الأول، والنتائج الجينية، ومستوى CPK (166 UI/L)، والوزن (4.2 kg)، وبروتوكول Risdiplam (Evrysdi) بجرعة 0.2 mg/kg/day، والمتابعة البيولوجية والاختصاصات المساندة (ترويض حركي، عظام، أعصاب أطفال، تغذية).",
          alt: "ملف فحص طبي رسمي لمرض مزمن ALD محرر بطنجة بتاريخ 14 ديسمبر 2026 يوثق تشخيص SMA Type 1 وجرعة دواء Risdiplam Evrysdi لوزن 4.2 كغ وخطة الرعاية المتعددة التخصصات",
          ariaLabel: "معاينة بالحجم الكامل: ملف الفحص الطبي لمرض مزمن ALD — طنجة"
        },
        {
          tag: "وصفة طبية",
          date: "14 ديسمبر 2026",
          cardTitle: "الوصفة الطبية الرسمية لدواء Risdiplam (Evrysdi)",
          org: "مستشفى الأم والطفل، المركز الاستشفائي الجامعي طنجة",
          descHtml:
            'تصف شراب <bdi class="ltr-isolate" dir="ltr">Risdiplam</bdi> الفموي (<bdi class="ltr-isolate" dir="ltr">0.2 mg/kg/day</bdi>؛ <bdi class="ltr-isolate" dir="ltr">1.1 mL</bdi> يومياً لوزن <bdi class="ltr-isolate" dir="ltr">4.2 kg</bdi>) كعلاج متجدّد مدى الحياة.',
          lbTitle: "الوصفة الطبية الرسمية لدواء Risdiplam (Evrysdi) — طنجة",
          lbMeta: "مستشفى الأم والطفل، المركز الاستشفائي الجامعي طنجة · 14 ديسمبر 2026",
          lbSummary:
            "وصفة استشفائية للرضيعة رزان (الوزن 4.200 kg، العمر شهران): شراب ريسديبلام الفموي (Evrysdi) بجرعة 0.2 mg/kg/day (0.83 mg/day = 1.1 mL/day)، بمعدل 64 جرعة لكل قارورة عند هذا الوزن، كعلاج متجدّد مدى الحياة.",
          alt: "وصفة طبية من مستشفى الأم والطفل بالمركز الاستشفائي الجامعي طنجة بتاريخ 14 ديسمبر 2026 تصف شراب Risdiplam Evrysdi للرضيعة رزان بوزن 4.2 كغ مع طمس اللقب العائلي",
          ariaLabel: "معاينة بالحجم الكامل: الوصفة الطبية لدواء Risdiplam (Evrysdi) — طنجة"
        },
        {
          tag: "مذكرة استعجال",
          date: "14 ديسمبر 2026",
          cardTitle: "مذكرة الاستعجال الطبية بخط طبيبة الأطفال",
          org: "مصلحة طب الأطفال، المركز الاستشفائي الجامعي طنجة · أ. خباش",
          descHtml:
            'تنصّ صراحةً على أنه <em>«عاجل بدء العلاج لدى رزان نظراً للتشخيص المبكّر وشكل المرض <bdi dir="ltr">SMA Type 1</bdi>.»</em>',
          lbTitle: "مذكرة الاستعجال السريري بخط الطبيبة — طنجة",
          lbMeta: "مصلحة طب الأطفال، المركز الاستشفائي الجامعي طنجة · 14 ديسمبر 2026",
          lbSummary:
            "مذكرة خطّية موقّعة ومختومة من البروفيسورة كوثر خباش تؤكّد: «عاجل بدء العلاج لدى رزان نظراً للتشخيص المبكّر وشكل ضمور العضلات الشوكي من النوع الأول SMA Type 1.»",
          alt: "مذكرة استعجال طبية مكتوبة بخط اليد وموقعة ومختومة من البروفيسورة كوثر خباش بطنجة تؤكد استعجال بدء العلاج لرزان نظراً للتشخيص المبكر وضمور العضلات الشوكي من النوع الأول",
          ariaLabel: "معاينة بالحجم الكامل: مذكرة الاستعجال السريري — طنجة"
        },
        {
          tag: "تحليل بيوكيميائي",
          date: "7 ديسمبر 2026",
          cardTitle: "نتيجة تحليل أنزيم الكرياتين كيناز CK (طنجة)",
          org: "مختبر العلمي للتحاليل الطبية · د. مريم العلمي",
          descHtml:
            'مستوى <bdi dir="ltr">CK</bdi> الأساسي بلغ <bdi dir="ltr">166 UI/L</bdi> (القيمة المرجعية <bdi dir="ltr">&lt;301 UI/L</bdi>) ضمن التقييم العصبي العضلي.',
          lbTitle: "تقرير تحليل الكرياتين كيناز (CK) البيوكيميائي — طنجة",
          lbMeta: "مختبر العلمي للتحاليل الطبية · 7 ديسمبر 2026",
          lbSummary:
            "تقرير كيمياء دم للرضيعة رزان (تاريخ الميلاد 22-10-2026) يظهر أنزيم الكرياتين كيناز CK عند 166 UI/L (ضمن المجال المرجعي الطبيعي <301 UI/L)، بوصفة د. كوثر خباش ومصادقة د. مريم العلمي.",
          alt: "تقرير تحليل الكرياتين كيناز من مختبر العلمي بطنجة بتاريخ 7 ديسمبر 2026 يظهر 166 UI/L للرضيعة رزان مع طمس اللقب العائلي وإخفاء الرقم المرجعي والرمز الشريطي",
          ariaLabel: "معاينة بالحجم الكامل: تقرير تحليل الكرياتين كيناز CK — طنجة"
        },
        {
          tag: "طلب تحليل طبي",
          date: "5 ديسمبر 2026",
          cardTitle: "طلب التقييم المخبري الأولي (طنجة)",
          org: "مصحة الشمال الدولية · طنجة",
          descHtml:
            'طلب تشخيصي أولي من طب الأطفال لإجراء تحليل <bdi dir="ltr">CPK</bdi> في بداية التقييم الطبي لشهر ديسمبر.',
          lbTitle: "طلب الفحص المخبري التشخيصي الأولي — طنجة",
          lbMeta: "مصحة الشمال الدولية · 5 ديسمبر 2026",
          lbSummary:
            "وصفة طلب فحص مخبري أولي مؤرّخة في 5 ديسمبر 2026 بطنجة للرضيعة رزان لإجراء تحليل CPK ضمن التقييم المبكّر، مختومة وموقّعة من الفريق الطبي والمختبر.",
          alt: "وصفة طلب تحليل مخبري من مصحة الشمال الدولية بطنجة بتاريخ 5 ديسمبر 2026 تطلب تحليل CPK للرضيعة رزان مع طمس اللقب العائلي وإخفاء رقم الطلب المرجعي",
          ariaLabel: "معاينة بالحجم الكامل: طلب الفحص المخبري الأولي — طنجة"
        }
      ]
    }
  };

  let currentLang = "en";
  let lastFocusedElement = null;
  let activeModal = null;

  /* ========================================================================
     Language Persistence & Resolution (?lang= > localStorage > en)
     ======================================================================== */
  function readSavedLang() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "ar" || stored === "en") return stored;
    } catch (_err) {
      // Ignore storage access errors in private browsing
    }
    return null;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage access errors
    }
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramLang = (params.get("lang") || "").trim().toLowerCase();
      if (paramLang === "ar" || paramLang === "en") {
        saveLang(paramLang);
        return paramLang;
      }
    } catch (_err) {
      // Ignore URL parsing errors
    }
    return readSavedLang() || "en";
  }

  function setMetaContent(selector, value) {
    const el = document.querySelector(selector);
    if (el && value) {
      el.setAttribute("content", value);
    }
  }

  /* ========================================================================
     Focus Trap & Modal Helpers
     ======================================================================== */
  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function handleFocusTrap(event) {
    if (event.key !== "Tab" || !activeModal) return;
    const focusables = getFocusableElements(activeModal);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openOverlay(overlayEl, focusTarget) {
    lastFocusedElement = document.activeElement;
    activeModal = overlayEl;
    overlayEl.hidden = false;
    overlayEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.addEventListener("keydown", handleFocusTrap);

    window.requestAnimationFrame(function () {
      if (focusTarget) {
        focusTarget.focus();
      } else {
        const focusables = getFocusableElements(overlayEl);
        if (focusables.length) focusables[0].focus();
      }
    });
  }

  function closeOverlay(overlayEl) {
    if (!overlayEl || overlayEl.hidden) return;
    overlayEl.hidden = true;
    overlayEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", handleFocusTrap);
    activeModal = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  /* ========================================================================
     1. Live Kiwi Collecte CTA Wiring & 3-Second Floating QR Popup
     ======================================================================== */
  document.querySelectorAll("[data-kiwi-cta]").forEach(function (cta) {
    cta.setAttribute("href", KIWI_COLLECTE_URL);
    cta.setAttribute("target", "_blank");
    cta.setAttribute("rel", "noopener noreferrer");
  });

  const qrPopup = document.getElementById("qr-popup");
  const qrPopupClose = document.getElementById("qr-popup-close");

  function isQrDismissed() {
    try {
      return window.sessionStorage.getItem(QR_DISMISSED_KEY) === "1";
    } catch (_err) {
      return false;
    }
  }

  function markQrDismissed() {
    try {
      window.sessionStorage.setItem(QR_DISMISSED_KEY, "1");
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function openQrPopup() {
    if (!qrPopup || isQrDismissed()) return;
    qrPopup.hidden = false;
    qrPopup.setAttribute("aria-hidden", "false");
    window.requestAnimationFrame(function () {
      qrPopup.classList.add("is-open");
    });
  }

  function dismissQrPopup() {
    if (!qrPopup || qrPopup.hidden) return;
    markQrDismissed();
    qrPopup.classList.remove("is-open");
    qrPopup.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      if (qrPopup.getAttribute("aria-hidden") === "true") {
        qrPopup.hidden = true;
      }
    }, 260);
  }

  if (qrPopup) {
    if (qrPopupClose) {
      qrPopupClose.addEventListener("click", dismissQrPopup);
    }

    const scheduleQrPopup = function () {
      if (isQrDismissed()) return;
      window.setTimeout(openQrPopup, QR_POPUP_DELAY_MS);
    };

    if (document.readyState === "complete") {
      scheduleQrPopup();
    } else {
      window.addEventListener("load", scheduleQrPopup, { once: true });
    }
  }

  /* ========================================================================
     2. WhatsApp Share & Copy Link (Language-Aware)
     ======================================================================== */
  const toastEl = document.getElementById("copy-toast");
  let toastTimer = null;

  function showToast(prefix, urlText) {
    if (!toastEl) return;
    toastEl.textContent = "";
    toastEl.appendChild(document.createTextNode(prefix + " "));
    if (urlText) {
      const urlSpan = document.createElement("span");
      urlSpan.className = "ltr-isolate";
      urlSpan.setAttribute("dir", "ltr");
      urlSpan.textContent = urlText;
      toastEl.appendChild(urlSpan);
    }
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  function fallbackCopyText(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    temp.style.pointerEvents = "none";
    document.body.appendChild(temp);
    temp.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(temp);
    return copied;
  }

  document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
    const labelEl = btn.querySelector("[data-copy-label]");
    let resetTimer = null;

    function markCopied() {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      if (labelEl) {
        const key = labelEl.getAttribute("data-i18n") || "copyLinkBtn";
        labelEl.textContent = dict.copiedLabel;
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          const activeDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
          labelEl.textContent = activeDict.text[key] || activeDict.text.copyLinkBtn;
        }, 2200);
      }
      showToast(dict.copiedToastPrefix, dict.shareUrl);
    }

    btn.addEventListener("click", function () {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      const targetUrl = dict.shareUrl;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(targetUrl)
          .then(markCopied)
          .catch(function () {
            if (fallbackCopyText(targetUrl)) {
              markCopied();
            } else {
              showToast(dict.copyFallbackPrefix, targetUrl);
            }
          });
      } else if (fallbackCopyText(targetUrl)) {
        markCopied();
      } else {
        showToast(dict.copyFallbackPrefix, targetUrl);
      }
    });
  });

  // Copy official Kiwi Collecte campaign URL inside the floating QR popup
  document.querySelectorAll("[data-copy-campaign]").forEach(function (btn) {
    const labelEl = btn.querySelector("[data-copy-campaign-label]");
    let resetTimer = null;

    function markCampaignCopied() {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      if (labelEl) {
        labelEl.textContent = dict.copiedShortLabel;
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          const activeDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
          labelEl.textContent = activeDict.text.qrCopyBtn;
        }, 2200);
      }
      showToast(dict.copiedToastPrefix, KIWI_COLLECTE_URL);
    }

    btn.addEventListener("click", function () {
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(KIWI_COLLECTE_URL)
          .then(markCampaignCopied)
          .catch(function () {
            if (fallbackCopyText(KIWI_COLLECTE_URL)) {
              markCampaignCopied();
            } else {
              showToast(dict.copyFallbackPrefix, KIWI_COLLECTE_URL);
            }
          });
      } else if (fallbackCopyText(KIWI_COLLECTE_URL)) {
        markCampaignCopied();
      } else {
        showToast(dict.copyFallbackPrefix, KIWI_COLLECTE_URL);
      }
    });
  });

  /* ========================================================================
     3. Medical Document Lightbox with Zoom, Pan & RTL Swipe
     ======================================================================== */
  const docTriggers = Array.from(document.querySelectorAll(".doc-trigger"));
  const lightbox = document.getElementById("doc-lightbox");
  const lbImage = document.getElementById("lightbox-image");
  const lbViewport = document.getElementById("lightbox-viewport");
  const lbTitle = document.getElementById("lightbox-title");
  const lbMeta = document.getElementById("lightbox-meta");
  const lbSummary = document.getElementById("lightbox-summary");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbZoomLevel = document.getElementById("lightbox-zoom-level");
  const lbZoomIn = document.getElementById("lightbox-zoom-in");
  const lbZoomOut = document.getElementById("lightbox-zoom-out");
  const lbZoomReset = document.getElementById("lightbox-zoom-reset");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbClose = document.getElementById("lightbox-close");

  const ZOOM_STEPS = [1, 1.5, 2, 2.5];
  let currentDocIndex = 0;
  let zoomIndex = 0;
  let fittedBaseWidth = 0;

  let isPointerDown = false;
  let didDrag = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let scrollStartLeft = 0;
  let scrollStartTop = 0;

  function applyZoom() {
    if (!lbImage || !lbViewport) return;
    const scale = ZOOM_STEPS[zoomIndex];

    if (scale === 1) {
      lbViewport.classList.remove("is-zoomed");
      lbImage.style.width = "";
      lbViewport.scrollTo(0, 0);
      window.requestAnimationFrame(function () {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      });
    } else {
      if (!fittedBaseWidth) {
        const rect = lbImage.getBoundingClientRect();
        fittedBaseWidth = rect.width || Math.min(window.innerWidth - 100, 620);
      }
      const prevScrollRatioX =
        lbViewport.scrollWidth > lbViewport.clientWidth
          ? (lbViewport.scrollLeft + lbViewport.clientWidth / 2) / lbViewport.scrollWidth
          : 0.5;
      const prevScrollRatioY =
        lbViewport.scrollHeight > lbViewport.clientHeight
          ? (lbViewport.scrollTop + lbViewport.clientHeight / 2) / lbViewport.scrollHeight
          : 0.35;

      lbViewport.classList.add("is-zoomed");
      lbImage.style.width = Math.round(fittedBaseWidth * scale) + "px";

      window.requestAnimationFrame(function () {
        const targetX = prevScrollRatioX * lbViewport.scrollWidth - lbViewport.clientWidth / 2;
        const targetY = prevScrollRatioY * lbViewport.scrollHeight - lbViewport.clientHeight / 2;
        lbViewport.scrollTo(Math.max(0, targetX), Math.max(0, targetY));
      });
    }

    if (lbZoomLevel) {
      lbZoomLevel.textContent = Math.round(scale * 100) + "%";
    }
    if (lbZoomOut) lbZoomOut.disabled = zoomIndex === 0;
    if (lbZoomIn) lbZoomIn.disabled = zoomIndex === ZOOM_STEPS.length - 1;
    if (lbZoomReset) lbZoomReset.disabled = zoomIndex === 0;
  }

  function syncLightboxMetadata() {
    if (!docTriggers.length) return;
    const trigger = docTriggers[currentDocIndex];
    if (!trigger) return;
    const thumbImg = trigger.querySelector("img");

    if (lbImage) {
      lbImage.alt = thumbImg ? thumbImg.alt : trigger.getAttribute("data-doc-title") || "";
    }
    if (lbTitle) lbTitle.textContent = trigger.getAttribute("data-doc-title") || "";
    if (lbMeta) lbMeta.textContent = trigger.getAttribute("data-doc-meta") || "";
    if (lbSummary) lbSummary.textContent = trigger.getAttribute("data-doc-summary") || "";
    if (lbCounter) lbCounter.textContent = currentDocIndex + 1 + " / " + docTriggers.length;
  }

  function renderDocument(index) {
    if (!docTriggers.length || !lbImage) return;
    currentDocIndex = (index + docTriggers.length) % docTriggers.length;
    const trigger = docTriggers[currentDocIndex];

    zoomIndex = 0;
    fittedBaseWidth = 0;
    lbViewport.classList.remove("is-zoomed");
    lbImage.style.width = "";

    lbImage.src = trigger.getAttribute("data-doc-src") || "";
    syncLightboxMetadata();
    applyZoom();
  }

  if (lightbox && lbImage && lbViewport) {
    lbImage.addEventListener("load", function () {
      if (zoomIndex === 0) {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      }
    });

    docTriggers.forEach(function (trigger, idx) {
      trigger.addEventListener("click", function () {
        renderDocument(idx);
        openOverlay(lightbox, lbClose);
      });
    });

    if (lbClose) {
      lbClose.addEventListener("click", function () {
        closeOverlay(lightbox);
      });
    }

    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        renderDocument(currentDocIndex - 1);
      });
    }

    if (lbNext) {
      lbNext.addEventListener("click", function () {
        renderDocument(currentDocIndex + 1);
      });
    }

    if (lbZoomIn) {
      lbZoomIn.addEventListener("click", function () {
        if (zoomIndex < ZOOM_STEPS.length - 1) {
          zoomIndex += 1;
          applyZoom();
        }
      });
    }

    if (lbZoomOut) {
      lbZoomOut.addEventListener("click", function () {
        if (zoomIndex > 0) {
          zoomIndex -= 1;
          applyZoom();
        }
      });
    }

    if (lbZoomReset) {
      lbZoomReset.addEventListener("click", function () {
        zoomIndex = 0;
        applyZoom();
      });
    }

    lbImage.addEventListener("click", function (event) {
      event.stopPropagation();
      if (didDrag) {
        didDrag = false;
        return;
      }
      zoomIndex = zoomIndex === 0 ? 2 : 0;
      applyZoom();
    });

    lbViewport.addEventListener("click", function (event) {
      if (event.target === lbViewport && !didDrag) {
        closeOverlay(lightbox);
      }
      didDrag = false;
    });

    lbViewport.addEventListener("mousedown", function (event) {
      if (zoomIndex === 0 || event.button !== 0) return;
      isPointerDown = true;
      didDrag = false;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      scrollStartLeft = lbViewport.scrollLeft;
      scrollStartTop = lbViewport.scrollTop;
      lbViewport.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", function (event) {
      if (!isPointerDown) return;
      const dx = event.clientX - dragStartX;
      const dy = event.clientY - dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        didDrag = true;
      }
      lbViewport.scrollLeft = scrollStartLeft - dx;
      lbViewport.scrollTop = scrollStartTop - dy;
    });

    window.addEventListener("mouseup", function () {
      if (!isPointerDown) return;
      isPointerDown = false;
      lbViewport.classList.remove("is-dragging");
    });

    // Horizontal touch-swipe navigation (direction-aware for LTR and RTL)
    let touchStartX = 0;
    let touchStartY = 0;
    lbViewport.addEventListener(
      "touchstart",
      function (event) {
        if (zoomIndex !== 0 || event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true }
    );

    lbViewport.addEventListener(
      "touchend",
      function (event) {
        if (zoomIndex !== 0 || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          const isRtl = currentLang === "ar";
          const step = dx < 0 ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
          renderDocument(currentDocIndex + step);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", function () {
      if (!lightbox.hidden && zoomIndex === 0) {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      }
    });
  }

  /* ========================================================================
     4. Apply Language (EN / LTR <-> AR / RTL)
     ======================================================================== */
  const langButtons = Array.from(document.querySelectorAll("[data-lang-choice]"));

  function applyLanguage(lang, options) {
    const opts = options || {};
    const nextLang = lang === "ar" ? "ar" : "en";
    const dict = TRANSLATIONS[nextLang];
    currentLang = nextLang;

    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";

    if (opts.persist !== false) {
      saveLang(nextLang);
    }

    if (opts.updateUrl && window.history && typeof window.history.replaceState === "function") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", nextLang);
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      } catch (_err) {
        // Ignore history errors (e.g. file:// origin)
      }
    }

    // Update language toggle active states
    langButtons.forEach(function (btn) {
      const isMatch = btn.getAttribute("data-lang-choice") === nextLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    // Update <title> and dynamic meta/OG tags
    document.title = dict.pageTitle;
    setMetaContent('meta[name="description"]', dict.metaDescription);
    setMetaContent('meta[property="og:title"]', dict.ogTitle);
    setMetaContent('meta[property="og:description"]', dict.ogDescription);
    setMetaContent('meta[property="og:locale"]', dict.ogLocale);
    setMetaContent('meta[name="twitter:title"]', dict.twitterTitle);
    setMetaContent('meta[name="twitter:description"]', dict.twitterDescription);

    // Plain-text translations
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict.text, key)) {
        el.textContent = dict.text[key];
      }
    });

    // Rich inline-HTML translations
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict.html, key)) {
        el.innerHTML = dict.html[key];
      }
    });

    // ARIA labels, titles, and alt attributes
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict.aria, key)) {
        el.setAttribute("aria-label", dict.aria[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      if (key && Object.prototype.hasOwnProperty.call(dict.title, key)) {
        el.setAttribute("title", dict.title[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict.alt, key)) {
        el.setAttribute("alt", dict.alt[key]);
      }
    });

    // Update all 8 verified medical & budget document cards + lightbox datasets
    docTriggers.forEach(function (trigger, idx) {
      const docData = dict.docs[idx];
      if (!docData) return;

      trigger.setAttribute("data-doc-title", docData.lbTitle);
      trigger.setAttribute("data-doc-meta", docData.lbMeta);
      trigger.setAttribute("data-doc-summary", docData.lbSummary);
      trigger.setAttribute("aria-label", docData.ariaLabel);

      const img = trigger.querySelector("img");
      if (img) img.setAttribute("alt", docData.alt);

      const tagEl = trigger.querySelector('[data-doc-field="tag"]');
      const dateEl = trigger.querySelector('[data-doc-field="date"]');
      const titleEl = trigger.querySelector('[data-doc-field="cardTitle"]');
      const orgEl = trigger.querySelector('[data-doc-field="org"]');
      const descEl = trigger.querySelector('[data-doc-field="desc"]');

      if (tagEl) tagEl.textContent = docData.tag;
      if (dateEl) dateEl.textContent = docData.date;
      if (titleEl) titleEl.textContent = docData.cardTitle;
      if (orgEl) orgEl.textContent = docData.org;
      if (descEl) descEl.innerHTML = docData.descHtml;
    });

    if (lightbox && !lightbox.hidden) {
      syncLightboxMetadata();
    }

    // Update WhatsApp share URLs & displayed share link
    const waUrl = "https://wa.me/?text=" + encodeURIComponent(dict.whatsappMessage);
    document.querySelectorAll("[data-whatsapp-share]").forEach(function (link) {
      link.setAttribute("href", waUrl);
    });

    document.querySelectorAll("[data-share-url-display]").forEach(function (el) {
      el.textContent = dict.shareUrl;
    });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosen = btn.getAttribute("data-lang-choice");
      if (chosen && chosen !== currentLang) {
        applyLanguage(chosen, { persist: true, updateUrl: true });
      }
    });
  });

  // Apply initial language immediately (?lang= -> localStorage -> default "en")
  applyLanguage(resolveInitialLang(), { persist: false, updateUrl: false });

  /* ========================================================================
     5. Global Keyboard Shortcuts for Lightbox & QR Notification Popup
     ======================================================================== */
  document.addEventListener("keydown", function (event) {
    if (lightbox && !lightbox.hidden) {
      const isRtl = currentLang === "ar";
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay(lightbox);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderDocument(currentDocIndex + (isRtl ? 1 : -1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderDocument(currentDocIndex + (isRtl ? -1 : 1));
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        if (zoomIndex < ZOOM_STEPS.length - 1) {
          zoomIndex += 1;
          applyZoom();
        }
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        if (zoomIndex > 0) {
          zoomIndex -= 1;
          applyZoom();
        }
      } else if (event.key === "0") {
        event.preventDefault();
        zoomIndex = 0;
        applyZoom();
      }
      return;
    }

    if (qrPopup && !qrPopup.hidden && event.key === "Escape") {
      event.preventDefault();
      dismissQrPopup();
    }
  });

  /* ========================================================================
     6. Subtle Progressive Scroll Reveal
     ======================================================================== */
  const revealNodes = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealNodes.length) {
    document.documentElement.classList.add("js-ready");

    document.querySelectorAll(".doc-card[data-reveal]").forEach(function (card, idx) {
      card.style.transitionDelay = (idx % 3) * 70 + "ms";
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    revealNodes.forEach(function (node) {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        node.classList.add("is-visible");
      } else {
        observer.observe(node);
      }
    });
  }
})();
