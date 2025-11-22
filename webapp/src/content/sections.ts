export type LanguageKey = "en" | "ar";

export type MultiLangText = Record<LanguageKey, string>;

export type ContentBlock =
  | {
      type: "paragraph";
      text: MultiLangText;
    }
  | {
      type: "bullet-list";
      title?: MultiLangText;
      items: MultiLangText[];
    }
  | {
      type: "key-value";
      items: {
        key: MultiLangText;
        value: MultiLangText;
      }[];
    }
  | {
      type: "code";
      language: string;
      label?: MultiLangText;
      code: MultiLangText;
    };

export interface SectionContent {
  id: string;
  icon: string;
  title: MultiLangText;
  headline: MultiLangText;
  blocks: ContentBlock[];
}

const t = (en: string, ar: string): MultiLangText => ({ en, ar });

export const sections: SectionContent[] = [
  {
    id: "overview",
    icon: "🌍",
    title: t("System Overview & Key Principles", "نظرة عامة على النظام والمبادئ الرئيسية"),
    headline: t(
      "Inclusive digital infrastructure built for resilience, equity, and impact measurement.",
      "بنية رقمية شاملة مصممة للمرونة والعدالة وقياس الأثر."
    ),
    blocks: [
      {
        type: "paragraph",
        text: t(
          "Nourish Nexus unifies LMS, ERP, CRM, and AI orchestration to serve learners, educators, donors, and employers with a privacy-first, inclusive experience that can be deployed across Sudan and global partner regions.",
          "يجمع نظام نورِش نيكسس بين التعلم وإدارة الموارد والعلاقات وأتمتة الذكاء الاصطناعي لتقديم تجربة شاملة وآمنة للمتعلمين والمعلمين والمانحين وأصحاب العمل عبر السودان والشركاء حول العالم."
        ),
      },
      {
        type: "bullet-list",
        title: t("Guiding Principles", "المبادئ الموجِّهة"),
        items: [
          t("Equity by design for orphans, refugees, and learners with special needs through adaptive journeys and multimodal accessibility.", "العدالة في التصميم للأيتام واللاجئين وذوي الاحتياجات الخاصة عبر مسارات تعلم تكيفية وإتاحة متعددة الوسائط."),
          t("Resilience through Kubernetes multi-region deployments, zero-downtime upgrades, and disaster recovery playbooks.", "المرونة عبر نشرات متعددة المناطق باستخدام Kubernetes وترقيات بدون توقف وخطط تعافي من الكوارث."),
          t("Data sovereignty and donor accountability via consent-managed data vaults and transparent impact dashboards.", "سيادة البيانات ومساءلة المانحين عبر مخازن بيانات تدار بالموافقة ولوحات متابعة شفافة للأثر."),
          t("Composable architecture enabling humanitarian NGOs, ministries, and enterprises to extend core capabilities safely.", "هندسة قابلة للتركيب تُمكّن المنظمات الإنسانية والوزارات والمؤسسات من توسيع القدرات الأساسية بأمان."),
        ],
      },
    ],
  },
  {
    id: "architecture",
    icon: "🧭",
    title: t("High-Level Architecture", "الهيكلية العامة للنظام"),
    headline: t(
      "Domain-driven mesh of services with event sourcing and observability baked in.",
      "نسيج خدمات قائم على المجالات مع مصدر أحداث ومراقبة مدمجة في الجوهر."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Core Components", "المكوّنات الأساسية"),
        items: [
          t("Experience Plane: Next.js frontends, React Native mobile clients, offline-first PWA shell with service workers.", "طبقة التجربة: واجهات Next.js، وتطبيقات موبايل React Native، وتطبيق تقدّم الويب PWA يدعم العمل دون اتصال."),
          t("Application Plane: NestJS microservices for LMS, ERP, CRM, content management, and credentialing orchestrated via gRPC and async events.", "طبقة التطبيقات: خدمات ميكرو بـ NestJS للتعلم وإدارة الموارد والعلاقات والمحتوى والشهادات، منسّقة عبر gRPC وأحداث غير متزامنة."),
          t("Data Plane: PostgreSQL for transactional records, MongoDB for unstructured learner evidence, and Milvus/pgvector for semantic retrieval.", "طبقة البيانات: PostgreSQL للسجلات التعاملية، وMongoDB للأدلة غير المهيكلة للمتعلمين، وMilvus/pgvector للاسترجاع الدلالي."),
          t("Integration Plane: Event mesh on NATS JetStream, workflow automation via Temporal, and secure webhook gateway for partners.", "طبقة التكامل: شبكة أحداث على NATS JetStream، وأتمتة سير العمل عبر Temporal، وبوابة Webhook آمنة للشركاء."),
        ],
      },
      {
        type: "bullet-list",
        title: t("Cross-Cutting Capabilities", "القدرات المشتركة عبر الطبقات"),
        items: [
          t("Zero Trust access, fine-grained ABAC, and confidential computing support for sensitive cohorts.", "وصول معدوم الثقة وسياسات تحكم مستندة إلى السمات ودعم الحوسبة السرية للفئات الحساسة."),
          t("Observability-first with OpenTelemetry traces, Prometheus metrics, Loki logs, and Grafana composite dashboards.", "مراقبة شاملة عبر تتبعات OpenTelemetry، وقياسات Prometheus، وسجلات Loki، ولوحات Grafana مركبة."),
          t("Policy-as-code using OPA/Gatekeeper to enforce safeguarding, privacy, and financial compliance rules.", "السياسات كرمز باستخدام OPA/Gatekeeper لتطبيق قواعد الحماية والخصوصية والامتثال المالي."),
        ],
      },
    ],
  },
  {
    id: "data-models",
    icon: "🗄️",
    title: t("Core Data Models", "نماذج البيانات الأساسية"),
    headline: t(
      "Polyglot persistence mapped to learning evidence, financial accountability, and talent pipelines.",
      "تخزين متعدد الأنماط لخدمة أدلة التعلم والمسؤولية المالية ومسارات التوظيف."
    ),
    blocks: [
      {
        type: "key-value",
        items: [
          {
            key: t("PostgreSQL (SQL)", "PostgreSQL (علائقي)"),
            value: t(
              "Tenanted schema per region, tables for LearnerProfile, Enrollment, AssessmentSnapshot, FinanceLedger, PayrollCycle.",
              "مخططات متعددة المستأجرين لكل منطقة، جداول مثل ملف المتعلم، التسجيل، لقطات التقييم، دفتر الحسابات المالية، دورة الرواتب."
            ),
          },
          {
            key: t("MongoDB (Document)", "MongoDB (مستندات)"),
            value: t(
              "Stores learning artifacts, individualized education plans (IEPs), adaptive pathway decisions, offline sync queues.",
              "يخزن الأدلة التعليمية، والخطط التعليمية الفردية، وقرارات المسارات التكيفية، وقوائم مزامنة العمل دون اتصال."
            ),
          },
          {
            key: t("Vector Store", "مخزن المتجهات"),
            value: t(
              "Milvus cluster with 1.5B+ token capacity, embeddings for curricula, policies, job taxonomies, and donor reports.",
              "عنقود Milvus بسعة تتجاوز 1.5 مليار رمز، يحوي تضمينات للمناهج والسياسات وتصنيفات الوظائف وتقارير المانحين."
            ),
          },
        ],
      },
      {
        type: "paragraph",
        text: t(
          "CQRS patterns ensure high-volume reads for analytics while write models remain normalized and compliant.",
          "يضمن نمط CQRS قراءات عالية الحجم للتحليلات مع بقاء نماذج الكتابة منطقية ومتوافقة."
        ),
      },
    ],
  },
  {
    id: "api-contracts",
    icon: "🔗",
    title: t("API Contracts", "واجهات البرمجة والتكامل"),
    headline: t(
      "OpenAPI-first governance with typed SDKs for web, mobile, and NGO partner integrations.",
      "حوكمة تبدأ من OpenAPI مع حزم SDK مهيكلة للويب والموبايل وتكاملات الشركاء."
    ),
    blocks: [
      {
        type: "paragraph",
        text: t(
          "Every domain service publishes an OpenAPI spec snapshot to the service registry. Change requests require threat modeling and privacy review sign-off.",
          "تنشر كل خدمة نطاقية ملف OpenAPI في سجل الخدمات، وأي تغيير يمر بتحليل تهديد ومراجعة خصوصية معتمدة."
        ),
      },
      {
        type: "code",
        language: "yaml",
        label: t("Enrollment Service (excerpt)", "خدمة التسجيل (مقتطف)"),
        code: t(
          `paths:
  /v2/enrollments:
    post:
      summary: Create enrollment and adaptive plan
      security:
        - oauth2:
            - enrollment.write
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/EnrollmentCommand'
      responses:
        '201':
          description: Enrollment created
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/EnrollmentView'`,
          `paths:
  /v2/enrollments:
    post:
      summary: إنشاء تسجيل وخطة تعلم تكيفية
      security:
        - oauth2:
            - enrollment.write
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/EnrollmentCommand'
      responses:
        '201':
          description: تم إنشاء التسجيل
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/EnrollmentView'`
        ),
      },
      {
        type: "bullet-list",
        title: t("Contracts & SDKs", "العقود وحزم SDK"),
        items: [
          t("GraphQL gateway for donor insights, aggregated from data warehouse with row-level security.", "بوابة GraphQL لعرض بيانات المانحين مجمّعة من مستودع البيانات مع أمان على مستوى الصف."),
          t("gRPC streaming APIs for attendance devices, biometric readers, and IoT classroom sensors.", "واجهات gRPC متدفقة لأجهزة الحضور وقارئات القياسات الحيوية وحساسات الفصول الذكية."),
          t("Webhooks signed with Ed25519, replay protection, and time-bound secrets rotated through Vault.", "Webhooks موقَّعة بمفاتيح Ed25519 وحماية من إعادة الإرسال وأسرار محدودة الزمن تُدار عبر Vault."),
        ],
      },
    ],
  },
  {
    id: "ai-orchestration",
    icon: "🧠",
    title: t("AI Orchestration Layer", "طبقة تنظيم الذكاء الاصطناعي"),
    headline: t(
      "Responsible AI pipelines blending RAG, agentic planners, and human-in-the-loop safeguards.",
      "مسارات ذكاء اصطناعي مسؤولة تمزج RAG بمخططين عاملين وتضمن مشاركة بشرية للرقابة."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Pipelines", "المسارات"),
        items: [
          t("Curriculum RAG: Retrieval over curated content, UNESCO competency frameworks, and localized glossaries.", "استرجاع المحتوى: بحث دلالي في المحتوى المنسق وأطر كفاءات اليونسكو والمعاجم المحلية."),
          t("Early Warning System: Time-series forecasting on attendance, assessments, and wellbeing signals.", "نظام إنذار مبكر: تنبؤ بالسلاسل الزمنية لبيانات الحضور والتقييم ومؤشرات الرفاه."),
          t("Career Co-Pilot: Multi-agent planner connecting skills profiles with job market demand and employer CRM data.", "مرشد المسار المهني: مخطط متعدد العوامل يربط ملفات المهارات بطلب سوق العمل وبيانات أصحاب العمل."),
        ],
      },
      {
        type: "bullet-list",
        title: t("Governance", "الحوكمة"),
        items: [
          t("Prompt registry with differential privacy noise injection for sensitive prompts.", "سجل للأوامر النصية مع إضافة ضوضاء للخصوصية التفاضلية للأوامر الحساسة."),
          t("Ethics review workflow requiring educator approval before high-impact interventions.", "تدفق مراجعة أخلاقية يتطلب موافقة المعلم قبل التدخلات عالية الأثر."),
          t("Audit trails persisted to append-only ledger and surfaced in Grafana for compliance teams.", "سجلات تدقيق تحفظ في دفتر غير قابل للتعديل وتعرض في Grafana لفرق الامتثال."),
        ],
      },
    ],
  },
  {
    id: "content-lifecycle",
    icon: "✍️",
    title: t("Content Lifecycle & CMS", "دورة حياة المحتوى ونظام الإدارة"),
    headline: t(
      "Versioned content workflows with adaptive branching and offline authoring.",
      "دورات محتوى معتمد بالإصدارات ومسارات تكيفية وتأليف دون اتصال."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Editorial Flow", "سير العمل التحريري"),
        items: [
          t("Headless CMS built on Sanity with localized schemas and approval gates per region.", "نظام إدارة محتوى بلا رأس يعتمد على Sanity بمخططات محلية ومراحل اعتماد لكل منطقة."),
          t("Adaptive branching authored via visual graph editor, enabling scenario-based learning.", "إنشاء فروع تكيفية عبر محرر رسوم بيانية مرئي يدعم التعلم القائم على المواقف."),
          t("Automated accessibility checks covering ARIA, captioning, and simplified Arabic reading modes.", "فحوصات إتاحة آلية تشمل ARIA والترجمة النصية وأنماط قراءة عربية مبسطة."),
        ],
      },
      {
        type: "paragraph",
        text: t(
          "All media assets flow through moderation pipelines with AI-assisted classification and human override queues.",
          "تمر جميع الوسائط عبر قنوات مراجعة مدعومة بالذكاء الاصطناعي مع إمكانية تدخل بشري."
        ),
      },
    ],
  },
  {
    id: "crm-systems",
    icon: "🤝",
    title: t("CRM Systems", "أنظمة إدارة العلاقات"),
    headline: t(
      "360° relationship intelligence across students, donors, instructors, employers, and community mentors.",
      "رؤية شاملة للعلاقات بين الطلاب والمانحين والمدرّسين وأصحاب العمل والمرشدين المجتمعيين."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Student CRM", "إدارة علاقات الطلاب"),
        items: [
          t("Unified learner timeline with interventions, wellbeing alerts, guardianship details, and scholarship status.", "خط زمني موحد للمتعلم يشمل التدخلات والتنبيهات الصحية وتفاصيل الوصاية وحالة المنحة."),
          t("Inclusive services module tracking assistive technology loans, therapies, and inclusive classroom resources.", "وحدة خدمات شاملة تتابع إعارات التقنيات المساعدة والعلاجات وموارد الفصول الدامجة."),
        ],
      },
      {
        type: "bullet-list",
        title: t("Donor & Employer CRM", "إدارة المانحين وأصحاب العمل"),
        items: [
          t("Impact scoring dashboards blending financial KPIs with social and employment outcomes.", "لوحات قياس أثر تمزج مؤشرات مالية مع نتائج اجتماعية ووظيفية."),
          t("Grant management with milestone-based disbursements, AML/KYC verifications, and ESG tagging.", "إدارة المنح بصرف يعتمد على الإنجازات مع تحقق AML/KYC ووضع وسوم ESG."),
          t("Talent pipeline sharing anonymized skill graphs with employers via secure data rooms.", "مشاركة مسارات المواهب عبر مخططات مهارات مجهولة الهوية مع أصحاب العمل من خلال غرف بيانات آمنة."),
        ],
      },
    ],
  },
  {
    id: "certificates",
    icon: "📜",
    title: t("Certificate Trust & Verification", "موثوقية الشهادات والتحقق منها"),
    headline: t(
      "Tamper-resistant credentials with blockchain optionality for cross-border trust.",
      "شهادات مقاومة للعبث مع خيار البلوك تشين لبناء ثقة عابرة للحدود."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Security Layers", "طبقات الأمان"),
        items: [
          t("W3C Verifiable Credentials signed with DID:key, anchored to Hedera public ledger when required.", "اعتماد على شهادات قابلة للتحقق من W3C موقعة بمعرّف DID:key ومثبتة على سجل Hedera العام عند الحاجة."),
          t("QR-based instant verification portal with multi-lingual certificates and revocation registry.", "بوابة تحقق فوري عبر رمز QR بشهادات متعددة اللغات وسجل لإلغاء الاعتماد."),
          t("Optional NFC smart cards for low-connectivity regions synchronized via offline agents.", "بطاقات NFC اختيارية للمناطق منخفضة الاتصال تتم مزامنتها عبر عملاء دون اتصال."),
        ],
      },
      {
        type: "paragraph",
        text: t(
          "Credential metadata stores consent artefacts and learning outcome hashes for integrity assurance.",
          "تخزن بيانات الشهادة سجلات الموافقة وبصمات نتائج التعلم لضمان النزاهة."
        ),
      },
    ],
  },
  {
    id: "security",
    icon: "🛡️",
    title: t("Security & Compliance", "الأمن والامتثال"),
    headline: t(
      "Defense-in-depth aligned with GDPR, Sudanese data laws, and safeguarding mandates.",
      "دفاع متعدد الطبقات متوافق مع GDPR وقوانين البيانات السودانية ومتطلبات الحماية."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Identity & Access", "الهوية والدخول"),
        items: [
          t("Passwordless SSO via Passkeys, Azure AD, and humanitarian ID integrations.", "دخول موحد بلا كلمات مرور عبر Passkeys وAzure AD ومعرّف Humanitarian ID."),
          t("Attribute-based access (ABAC) policy authoring with continuous posture evaluation.", "سياسات تحكم مستندة إلى السمات مع تقييم متواصل للوضع الأمني."),
        ],
      },
      {
        type: "bullet-list",
        title: t("Privacy & Compliance", "الخصوصية والامتثال"),
        items: [
          t("Consent receipts stored in append-only ledger with automated expiry reminders.", "إيصالات الموافقة محفوظة في دفتر غير قابل للتعديل مع تذكيرات انتهاء تلقائية."),
          t("Data residency controls with KMS-backed encryption keys per jurisdiction.", "ضوابط لموضع البيانات مع مفاتيح تشفير مدعومة من KMS لكل ولاية قضائية."),
          t("Security champions program and quarterly red-team exercises.", "برنامج سفراء للأمن وتمارين هجوم افتراضي ربع سنوية."),
        ],
      },
    ],
  },
  {
    id: "anti-cheat",
    icon: "🕵️",
    title: t("Anti-Cheat & Fraud Detection", "مكافحة الغش والاحتيال"),
    headline: t(
      "Multi-signal risk engine balancing trust, inclusion, and legal safeguards.",
      "محرك مخاطر متعدد الإشارات يوازن بين الثقة والشمول والحماية القانونية."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Signals", "المؤشرات"),
        items: [
          t("Keystroke dynamics, proctoring device telemetry, and behavioral biometrics with consent.", "ديناميكيات الكتابة وقياسات أجهزة المراقبة والسلوكيات الحيوية بإذن مسبق."),
          t("Anomaly detection on submission timing, plagiarism fingerprints, and network metadata.", "كشف شذوذ في توقيت التسليم وبصمات الانتحال وبيانات الشبكة."),
          t("Community reporting workflows with restorative justice pathways.", "مسارات إبلاغ مجتمعية مع إجراءات عدالة تصالحية."),
        ],
      },
      {
        type: "paragraph",
        text: t(
          "Risk scores route to human adjudicators, ensuring appeals and culturally sensitive resolutions.",
          "تُرسل درجات المخاطر إلى مختصين بشريين مع ضمان إمكانية الاستئناف وحلول تراعي الثقافة المحلية."
        ),
      },
    ],
  },
  {
    id: "offline-mode",
    icon: "📶",
    title: t("Offline & Low-Bandwidth Mode", "الوضع دون اتصال وضعف الاتصال"),
    headline: t(
      "Resilient experiences for unstable connectivity, power outages, and mobile-only cohorts.",
      "تجارب مرنة للاتصال المتذبذب وانقطاع الكهرباء والمجموعات المعتمدة على الموبايل فقط."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Capabilities", "القدرات"),
        items: [
          t("Progressive web app shell caching critical modules and offline enrollment forms.", "قالب PWA يخزن الوحدات الأساسية ونماذج التسجيل للعمل دون اتصال."),
          t("Lightweight content packages distributed via peer-to-peer mesh and SD cards.", "حزم محتوى خفيفة تُوزع عبر شبكة نظير إلى نظير وبطاقات SD."),
          t("Delta sync engine compressing updates with conflict resolution heuristics optimized for low RAM devices.", "محرك مزامنة دلتا يضغط التحديثات مع حل تعارض محسّن للأجهزة ضعيفة الذاكرة."),
        ],
      },
      {
        type: "paragraph",
        text: t(
          "Mobile app enforces encryption-at-rest, remote wipe, and biometric unlock for displaced learner devices.",
          "يطبق التطبيق المحمول تشفيراً عند الحفظ ومسحاً عن بُعد وفتحاً بالبصمة لأجهزة المتعلمين النازحين."
        ),
      },
    ],
  },
  {
    id: "media-pipeline",
    icon: "🎬",
    title: t("Media Pipeline", "خط معالجة الوسائط"),
    headline: t(
      "Adaptive streaming, multilingual captioning, and safe storage for sensitive evidence.",
      "بث تكيفي وترجمة متعددة اللغات وتخزين آمن للأدلة الحساسة."
    ),
    blocks: [
      {
        type: "bullet-list",
        title: t("Processing", "المعالجة"),
        items: [
          t("Ingest service transcodes to HLS/DASH with AV1 support and dynamic bitrate ladders.", "خدمة الإدخال تحول الوسائط إلى HLS/DASH بدعم AV1 وسلالم معدل بت ديناميكية."),
          t("Auto-captioning pipeline with human QA, Arabic diacritization, and sign-language overlays.", "مسار ترجمة آلي مع مراجعة بشرية وتشكيل عربي وطبقات بلغة الإشارة."),
          t("Redaction tooling for sensitive testimonies stored in encrypted object storage with geo-fencing.", "أدوات طمس للشهادات الحساسة مخزنة في كائنات مشفرة مع تحديد جغرافي."),
        ],
      },
      {
        type: "paragraph",
        text: t(
          "Media observability tracks encoding health, CDN hit ratios, and learner device analytics in real time.",
          "تتابع مراقبة الوسائط صحة التشفير ونسب نجاح CDN وتحليلات أجهزة المتعلمين لحظياً."
        ),
      },
    ],
  },
];
