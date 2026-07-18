# ULL CRO Priority Backlog — 2026

- Golden N: **59** ملفات Astro وفق أمر العد الإلزامي.
- صفوف CHECKLIST: **590** = 59 صفحة × 2 viewport × 5 personas.
- المنهج: فحص ساكن محافظ؛ لا يدّعي قياس موقع CTA بالبكسل أو uplift تجريبي. Est_impact_pct تقدير أولوية غير سالب، وليس نتيجة A/B test.

## أعلى 15 مشكلة حسب Impact / Effort

### 1. غياب microcopy مطمئنة قرب CTA
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 8% / 1h = 8.0.
- الدليل: `src/pages/blog/category/[category].astro:111`، `src/pages/blog/index.astro:123`، `src/pages/customers/index.astro:111`، `src/pages/demo/index.astro:232`، `src/pages/docs/index.astro:426`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`، `src/pages/en/index.astro:81`، `src/pages/en/pdpl-statement/index.astro:24`، `src/pages/en/privacy-policy/index.astro:24`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 2. غياب microcopy مطمئنة قرب CTA
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 8% / 1h = 8.0.
- الدليل: `src/pages/en/sales-deck/index.astro:59`، `src/pages/en/terms/index.astro:24`، `src/pages/hub/[slug].astro:158`، `src/pages/hub/index.astro:125`، `src/pages/index.astro:554`، `src/pages/kernel/[slug].astro:182`، `src/pages/pricing/index.astro:98`، `src/pages/sales-deck/index.astro:59`، `src/pages/services/index.astro:70`، `src/pages/sitemap/index.astro:141`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 3. غياب Risk Reversal تنظيمي في أول 60%
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 14% / 2h = 7.0.
- الدليل: `src/pages/blog/[...slug].astro:1`، `src/pages/calculator/roi/index.astro:56`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`، `src/pages/demo/index.astro:232`، `src/pages/docs/[...slug].astro:1`، `src/pages/en/sales-deck/index.astro:59`، `src/pages/events/ai-governance-day/index.astro:57`، `src/pages/events/leap-2026/index.astro:55`، `src/pages/hub/[slug].astro:158`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 4. غياب Risk Reversal تنظيمي في أول 60%
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 14% / 2h = 7.0.
- الدليل: `src/pages/hub/index.astro:125`، `src/pages/kernel/[slug].astro:182`، `src/pages/kernel/approvals.astro:204`، `src/pages/kernel/connectors.astro:195`، `src/pages/kernel/evidence.astro:311`، `src/pages/kernel/policies.astro:231`، `src/pages/kernel/reports.astro:170`، `src/pages/kernel/scenarios.astro:205`، `src/pages/partners/index.astro:61`، `src/pages/pricing/index.astro:98`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 5. CTA الأساسي غير واضح فوق الطية على 360px
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 18% / 3h = 6.0.
- الدليل: `src/pages/about/index.astro:331`، `src/pages/assessment/ai-governance-readiness/index.astro:243`، `src/pages/authors/[slug].astro:101`، `src/pages/blog/[...slug].astro:1`، `src/pages/calculator/roi/index.astro:56`، `src/pages/contact/index.astro:134`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`، `src/pages/customers/hospital/index.astro:1`، `src/pages/customers/index.astro:111`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 6. CTA الأساسي غير واضح فوق الطية على 360px
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 18% / 3h = 6.0.
- الدليل: `src/pages/customers/pharma/index.astro:1`، `src/pages/data-processing-agreement/index.astro:1`، `src/pages/docs/[...slug].astro:1`، `src/pages/docs/index.astro:426`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`، `src/pages/en/pdpl-statement/index.astro:24`، `src/pages/en/privacy-policy/index.astro:24`، `src/pages/en/terms/index.astro:24`، `src/pages/events/ai-governance-day/index.astro:57`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 7. H1 أطول من 7 كلمات أو غير قابل للاستخراج الساكن
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 10% / 2h = 5.0.
- الدليل: `src/pages/about/index.astro:331`، `src/pages/blog/[...slug].astro:1`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`، `src/pages/customers/hospital/index.astro:1`، `src/pages/customers/pharma/index.astro:1`، `src/pages/data-processing-agreement/index.astro:1`، `src/pages/docs/[...slug].astro:1`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 8. H1 أطول من 7 كلمات أو غير قابل للاستخراج الساكن
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 10% / 2h = 5.0.
- الدليل: `src/pages/en/pdpl-statement/index.astro:24`، `src/pages/en/privacy-policy/index.astro:24`، `src/pages/en/terms/index.astro:24`، `src/pages/hub/index.astro:125`، `src/pages/index.astro:554`، `src/pages/pdpl-statement/index.astro:1`، `src/pages/privacy-cookies/index.astro:1`، `src/pages/privacy-policy/index.astro:1`، `src/pages/services/index.astro:70`، `src/pages/sitemap/index.astro:141`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 9. الفقرة الأولى أطول من 40 كلمة أو غير موجودة
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 9% / 2h = 4.5.
- الدليل: `src/pages/blog/[...slug].astro:1`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`، `src/pages/customers/hospital/index.astro:1`، `src/pages/customers/pharma/index.astro:1`، `src/pages/data-processing-agreement/index.astro:1`، `src/pages/docs/[...slug].astro:1`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`، `src/pages/en/pdpl-statement/index.astro:24`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 10. الفقرة الأولى أطول من 40 كلمة أو غير موجودة
- النطاق: 8 صفحات في هذه الدفعة.
- Impact / Effort: 9% / 2h = 4.5.
- الدليل: `src/pages/en/privacy-policy/index.astro:24`، `src/pages/en/terms/index.astro:24`، `src/pages/pdpl-statement/index.astro:1`، `src/pages/pricing/index.astro:98`، `src/pages/privacy-cookies/index.astro:1`، `src/pages/privacy-policy/index.astro:1`، `src/pages/sitemap/index.astro:141`، `src/pages/terms/index.astro:1`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 11. غياب FAQ/Objection Block
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 12% / 3h = 4.0.
- الدليل: `src/pages/about/index.astro:331`، `src/pages/authors/[slug].astro:101`، `src/pages/blog/[...slug].astro:1`، `src/pages/blog/category/[category].astro:111`، `src/pages/blog/index.astro:123`، `src/pages/calculator/roi/index.astro:56`، `src/pages/contact/index.astro:134`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`، `src/pages/customers/hospital/index.astro:1`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 12. غياب FAQ/Objection Block
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 12% / 3h = 4.0.
- الدليل: `src/pages/customers/index.astro:111`، `src/pages/customers/pharma/index.astro:1`، `src/pages/data-processing-agreement/index.astro:1`، `src/pages/docs/[...slug].astro:1`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`، `src/pages/en/index.astro:81`، `src/pages/en/pdpl-statement/index.astro:24`، `src/pages/en/privacy-policy/index.astro:24`، `src/pages/en/sales-deck/index.astro:59`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 13. غياب Social Proof مرئي في الجزء المبكر
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 15% / 4h = 3.8.
- الدليل: `src/pages/about/index.astro:331`، `src/pages/assessment/ai-governance-readiness/index.astro:243`، `src/pages/authors/[slug].astro:101`، `src/pages/blog/[...slug].astro:1`، `src/pages/blog/category/[category].astro:111`، `src/pages/blog/index.astro:123`، `src/pages/calculator/roi/index.astro:56`، `src/pages/contact/index.astro:134`، `src/pages/cookie-policy/index.astro:1`، `src/pages/customers/bank/index.astro:1`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 14. غياب Social Proof مرئي في الجزء المبكر
- النطاق: 10 صفحات في هذه الدفعة.
- Impact / Effort: 15% / 4h = 3.8.
- الدليل: `src/pages/customers/hospital/index.astro:1`، `src/pages/customers/index.astro:111`، `src/pages/customers/pharma/index.astro:1`، `src/pages/data-processing-agreement/index.astro:1`، `src/pages/demo/index.astro:232`، `src/pages/docs/[...slug].astro:1`، `src/pages/docs/index.astro:426`، `src/pages/en/cookie-policy/index.astro:24`، `src/pages/en/data-processing-agreement/index.astro:24`، `src/pages/en/index.astro:81`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

### 15. أكثر من 3 حقول ظاهرة في نموذج الصفحة
- النطاق: 6 صفحات في هذه الدفعة.
- Impact / Effort: 11% / 5h = 2.2.
- الدليل: `src/pages/calculator/roi/index.astro:56`، `src/pages/contact/index.astro:134`، `src/pages/index.astro:554`، `src/pages/kernel/audit.astro:136`، `src/pages/kernel/policies.astro:231`، `src/pages/kernel/reports.astro:170`.
- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.

## نتائج RTL والجوال الموثقة

- يوجد `min-height: 100vh` في `src/components/SplitHero.astro:184`؛ يلزم fallback متبوع بـ `100dvh` لتفادي شريط Safari الديناميكي.
- يوجد `min-height: 100vh` في `src/styles/kernel.css:8`، بينما توجد معالجة `100dvh` لاحقاً في `src/styles/kernel.css:497-511`؛ يجب توحيد النمط دون إزالة fallback.
- الأسهم النصية موجودة في `src/styles/pages.css:4296` و`src/styles/pages.css:4640`؛ يلزم تدقيق معناها لا قلب الواجهة كاملة.
- سهم assessment يستخدم `mdi-arrow-right` في `src/pages/assessment/ai-governance-readiness/index.astro:244`.
- كل عناصر `<img>` التي كشفها البحث في pages/components تحمل `width` و`height`: `src/pages/authors/[slug].astro:105`، `src/components/Header.astro:71`، `src/components/MobileNav.astro:28`.
- لا يوجد مكوّن باسم `PartnersGrid` في المستودع (بحث نصي بلا نتائج). C5 يجب أن يتوقف ولا ينشئ مكوّناً بديلاً حتى يحدد المالك المكوّن المقصود.
