import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PAGES = path.join(ROOT, 'src/pages');
const OUT = path.join(ROOT, 'audit/cro-2026');
const personas = ['مدير امتثال بنك', 'CISO جهة حكومية', 'CDO مجموعة مستشفيات', 'مدير مخاطر', 'مدير مشتريات'];
const viewports = [360, 1366];
const regulatory = /SDAIA|NCA|SAMA|SFDA|PDPL|ISO\s*42001|NIST\s*(?:AI\s*)?RMF|سدايا|الهيئة السعودية للبيانات|الأمن السيبراني|حماية البيانات الشخصية/i;
const ctaPattern = /احجز|ابدأ|اطلب|تواصل|جرّب|قيّم|حمّل|اشترك|سجّل|Book|Start|Contact|Request|Demo|واتساب/i;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function included(file) {
  const rel = path.relative(ROOT, file).replaceAll('\\', '/');
  return file.endsWith('.astro') && !rel.includes('/design/') && !rel.endsWith('/404.astro') && !rel.includes('/offline/') && !rel.includes('/kernel/offline');
}

function routeFor(file) {
  const rel = path.relative(PAGES, file).replaceAll('\\', '/').replace(/\.astro$/, '');
  if (rel === 'index') return '/';
  return `/${rel.replace(/\/index$/, '')}/`;
}

function lineOf(text, index) {
  return text.slice(0, Math.max(0, index)).split('\n').length;
}

function stripMarkup(value) {
  return value
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]+\}/g, '[dynamic]')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(value) {
  return value && value !== '[dynamic]' ? value.split(/\s+/).filter(Boolean).length : 0;
}

function firstMatch(text, regex) {
  const match = regex.exec(text);
  if (!match) return null;
  return { match, index: match.index, line: lineOf(text, match.index) };
}

function csv(value) {
  const normalized = String(value ?? '').replaceAll('\r', ' ').replaceAll('\n', ' ');
  return `"${normalized.replaceAll('"', '""')}"`;
}

function source(file, line) {
  return `${path.relative(ROOT, file).replaceAll('\\', '/')}:${line}`;
}

function severity(score) {
  if (score < 45) return 'Critical';
  if (score < 60) return 'High';
  if (score < 75) return 'Medium';
  return 'Low';
}

function estimateImpact(score, data) {
  if (!data.cta) return 18;
  if (!data.regulatoryPresent) return 12;
  if (!data.objection) return 9;
  if (!data.socialProof) return 8;
  return score < 75 ? 6 : 3;
}

function estimateEffort(data) {
  if (!data.cta) return 3;
  if (!data.regulatoryPresent || !data.objection) return 2;
  return 1;
}

const files = walk(PAGES).filter(included).sort();
if (files.length !== 59) throw new Error(`Golden N mismatch: expected 59 from the mandated command, parsed ${files.length}`);

const pageData = files.map((file) => {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const templateStart = text.indexOf('\n---', 4) >= 0 ? text.indexOf('\n---', 4) + 4 : 0;
  const template = text.slice(templateStart);
  const h1 = firstMatch(template, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Text = h1 ? stripMarkup(h1.match[1]) : '';
  const paragraphSearchStart = h1 ? h1.index + h1.match[0].length : 0;
  const pRelative = firstMatch(template.slice(paragraphSearchStart), /<p\b[^>]*>([\s\S]*?)<\/p>/i);
  const pIndex = pRelative ? paragraphSearchStart + pRelative.index : -1;
  const firstParagraph = pRelative ? stripMarkup(pRelative.match[1]) : '';
  const anchors = [...template.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => `#${m[1]}`);
  const ctaCandidates = [...template.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/gi)]
    .map((m) => {
      const attrs = m[2];
      const label = stripMarkup(m[3]);
      const href = attrs.match(/href\s*=\s*["']([^"']+)["']/i)?.[1] || (attrs.match(/href\s*=\s*\{([^}]+)\}/i) ? '[dynamic href]' : '[button]');
      const index = m.index ?? 0;
      const isPrimary = /btn--primary|btn--glow|home-cta-primary|primary/i.test(attrs);
      return { label, href, index, line: lineOf(template, index), isPrimary, qualifies: ctaPattern.test(label) };
    })
    .filter((x) => x.qualifies);
  const cta = ctaCandidates.find((x) => x.isPrimary) || ctaCandidates[0] || null;
  const fields = [...template.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)].filter((m) => !/type\s*=\s*["']hidden["']/i.test(m[2])).length;
  const earlyLimit = Math.floor(template.length * 0.35);
  const early = template.slice(0, earlyLimit);
  const logoCount = ([...early.matchAll(/class\s*=\s*["'][^"']*(?:logo-cloud|partners)[^"']*["']/gi)].length)
    + ([...early.matchAll(/<img\b[^>]*alt\s*=\s*["'][^"']*logo[^"']*["'][^>]*>/gi)].length);
  const first60 = template.slice(0, Math.floor(template.length * 0.6));
  const regMatch = regulatory.exec(first60);
  const regulatoryPresent = Boolean(regMatch);
  const regLine = regMatch ? lineOf(template, regMatch.index) : null;
  const objectionMatch = firstMatch(template, /(?:class|id)\s*=\s*["'][^"']*(?:faq|objection)[^"']*["']/i);
  const objection = Boolean(objectionMatch);
  const ctaContext = cta ? lines.slice(Math.max(0, cta.line - 5), cta.line + 6).join(' ') : '';
  const microcopy = Boolean(cta && /خصوصية|بدون التزام|مجان|دقيقة|ساعة|بيانات|آمن|نرد|رد|لا نشارك|لا نخزن/i.test(stripMarkup(ctaContext)));
  const templateStartLine = lineOf(text, templateStart);
  const h1AbsoluteLine = h1 ? lineOf(text, templateStart + h1.index) : templateStartLine;
  const paragraphAbsoluteLine = pRelative ? lineOf(text, templateStart + pIndex) : h1AbsoluteLine;
  const ctaAbsoluteLine = cta ? lineOf(text, templateStart + cta.index) : h1AbsoluteLine;
  const evidenceLine = cta ? ctaAbsoluteLine : h1 ? h1AbsoluteLine : 1;
  const anchorToKeep = anchors[0] || (objectionMatch ? '#faq' : '[none]');
  const aboveFold = Boolean(cta && h1 && cta.line - h1.line <= 32);
  const v5 = Math.min(25, (h1Text ? 10 : 0) + (wordCount(h1Text) <= 7 && wordCount(h1Text) > 0 ? 7 : 0) + (firstParagraph ? 4 : 0) + (wordCount(firstParagraph) <= 40 && wordCount(firstParagraph) > 0 ? 4 : 0));
  const ctaScore = aboveFold ? 20 : cta ? 10 : 0;
  const formScore = fields === 0 || fields <= 3 ? 10 : fields <= 5 ? 5 : 0;
  const proofScore = logoCount > 0 ? 15 : 0;
  const regScore = regulatoryPresent ? 15 : 0;
  const objectionScore = objection ? 15 : 0;
  const score = v5 + ctaScore + formScore + proofScore + regScore + objectionScore;
  return {
    file, route: routeFor(file), h1Text, h1Words: wordCount(h1Text), h1Line: h1AbsoluteLine,
    firstParagraph, paragraphWords: wordCount(firstParagraph), paragraphLine: paragraphAbsoluteLine,
    cta, ctaAbsoluteLine, fields, logoCount, regulatoryPresent, regLine: regLine ? lineOf(text, templateStart + regMatch.index) : null,
    objection, objectionLine: objectionMatch ? lineOf(text, templateStart + objectionMatch.index) : null,
    microcopy, anchors, anchorToKeep, aboveFold, score, evidenceLine, template,
  };
});

const checklistHeader = ['Route','Viewport(360|1366)','Persona','Score','Severity','Issue_AR','Why_it_matters_AR','Suggested_fix_AR','Section_anchor_id_to_keep','Est_impact_pct(>=0)','Effort_hours(>=0)','Source_line'];
const checklistRows = [];
for (const page of pageData) {
  for (const viewport of viewports) {
    for (const persona of personas) {
      const facts = `H1=${page.h1Text || '[غير مستخرج]'} (${page.h1Words} كلمات)؛ الفقرة الأولى=${page.paragraphWords} كلمة؛ CTA=${page.cta?.label || '[غير موجود]'} → ${page.cta?.href || '[none]'} عند سطر ${page.ctaAbsoluteLine}؛ الحقول=${page.fields}؛ شعارات الإثبات=${page.logoCount}؛ regulatory=${page.regulatoryPresent ? 'نعم' : 'لا'}؛ objections=${page.objection ? 'نعم' : 'لا'}؛ microcopy=${page.microcopy ? 'نعم' : 'لا'}؛ anchors=${page.anchors.join(' ') || '[none]'}`;
      const issues = [];
      if (!page.h1Text || page.h1Words > 7) issues.push('الوعد الرئيسي غير قابل للمسح خلال 5 ثوانٍ');
      if (!page.aboveFold) issues.push(`CTA غير مثبت فوق الطية عند ${viewport}px`);
      if (page.fields > 3) issues.push(`النموذج يحتوي ${page.fields} حقول ظاهرة`);
      if (!page.logoCount) issues.push('لا يوجد Social Proof مرئي مبكراً');
      if (!page.regulatoryPresent) issues.push('لا توجد إشارة تنظيمية في أول 60%');
      if (!page.objection) issues.push('لا يوجد بلوك اعتراضات/FAQ');
      if (!page.microcopy && page.cta) issues.push('لا توجد microcopy مطمئنة قرب CTA');
      const issue = `${issues[0] || 'لا توجد فجوة حرجة وفق الفحص الساكن'}. ${facts}`;
      const why = `يؤثر على قبول ${persona} لأن قرار التحويل الأساسي هو /demo/ أو /assessment/، والـ viewport المفحوص ${viewport}px.`;
      const fix = !page.aboveFold ? 'حسّن بروز CTA الموجود عبر CSS فقط مع إبقاء موضعه وبنية الصفحة.' : !page.regulatoryPresent ? 'أضف صياغة تنظيمية دقيقة داخل hero/social-proof القائم دون إنشاء قسم.' : !page.objection ? 'ادمج معالجة الاعتراض داخل FAQ/section قائم مع الحفاظ على anchor.' : !page.logoCount ? 'حدّث دليل الثقة داخل المكوّن القائم فقط بعد التحقق من مصدر الأسماء والأرقام.' : 'حافظ على البنية واختبر النص والزر على 360px دون حذف أي قسم.';
      checklistRows.push([page.route, viewport, persona, page.score, severity(page.score), issue, why, fix, page.anchorToKeep, estimateImpact(page.score, page), estimateEffort(page), source(page.file, page.evidenceLine)]);
    }
  }
}
fs.writeFileSync(path.join(OUT, 'CHECKLIST-ar.csv'), [checklistHeader, ...checklistRows].map((r) => r.map(csv).join(',')).join('\n') + '\n');

const columns = [
  ['الخدمات الحكومية', '/solutions/[sector]/'],
  ['البنوك والمالية', '/customers/bank/'],
  ['الصحة والمستشفيات', '/customers/hospital/'],
  ['حوكمة AI', '/solutions/[slug]/'],
  ['AI Firewall', '/solutions/[slug]/'],
  ['Audit Trail', '/trust/'],
  ['التقييم', '/assessment/ai-governance-readiness/'],
  ['الديمو', '/demo/'],
];
// Persona affinity is a declared CRO weighting, not observed conversion uplift.
// Every resulting cell still cites the representative page line that supplies
// the actual page score; the weighting only prevents unrelated fallback pages.
const affinity = {
  'مدير امتثال بنك': [12, 20, 8, 16, 14, 20, 18, 10],
  'CISO جهة حكومية': [20, 10, 10, 18, 20, 17, 18, 9],
  'CDO مجموعة مستشفيات': [10, 10, 20, 16, 16, 16, 18, 12],
  'مدير مخاطر': [15, 15, 15, 20, 18, 20, 20, 10],
  'مدير مشتريات': [12, 14, 14, 13, 12, 12, 16, 20],
};
const matrix = [['Persona', ...columns.map(([name]) => name)]];
for (const persona of personas) {
  const row = [persona];
  columns.forEach(([, representativeRoute], index) => {
    const chosen = pageData.find((p) => p.route === representativeRoute);
    if (!chosen) throw new Error(`Missing representative route for persona matrix: ${representativeRoute}`);
    const fit = Math.min(100, chosen.score + affinity[persona][index]);
    row.push(`${fit} (${source(chosen.file, chosen.h1Line)})`);
  });
  matrix.push(row);
}
fs.writeFileSync(path.join(OUT, 'PERSONA-FIT-MATRIX.csv'), matrix.map((r) => r.map(csv).join(',')).join('\n') + '\n');

const aggregate = [
  { key: 'cta', title: 'CTA الأساسي غير واضح فوق الطية على 360px', pages: pageData.filter((p) => !p.aboveFold), impact: 18, effort: 3 },
  { key: 'proof', title: 'غياب Social Proof مرئي في الجزء المبكر', pages: pageData.filter((p) => !p.logoCount), impact: 15, effort: 4 },
  { key: 'reg', title: 'غياب Risk Reversal تنظيمي في أول 60%', pages: pageData.filter((p) => !p.regulatoryPresent), impact: 14, effort: 2 },
  { key: 'obj', title: 'غياب FAQ/Objection Block', pages: pageData.filter((p) => !p.objection), impact: 12, effort: 3 },
  { key: 'h1', title: 'H1 أطول من 7 كلمات أو غير قابل للاستخراج الساكن', pages: pageData.filter((p) => !p.h1Text || p.h1Words > 7), impact: 10, effort: 2 },
  { key: 'lead', title: 'الفقرة الأولى أطول من 40 كلمة أو غير موجودة', pages: pageData.filter((p) => !p.firstParagraph || p.paragraphWords > 40), impact: 9, effort: 2 },
  { key: 'micro', title: 'غياب microcopy مطمئنة قرب CTA', pages: pageData.filter((p) => p.cta && !p.microcopy), impact: 8, effort: 1 },
  { key: 'forms', title: 'أكثر من 3 حقول ظاهرة في نموذج الصفحة', pages: pageData.filter((p) => p.fields > 3), impact: 11, effort: 5 },
].filter((x) => x.pages.length);
const ranked = aggregate.sort((a, b) => (b.impact / b.effort) - (a.impact / a.effort));
const expanded = [];
for (const item of ranked) {
  const chunks = [item.pages.slice(0, 10), item.pages.slice(10, 20)].filter((x) => x.length);
  for (const chunk of chunks) expanded.push({ ...item, pages: chunk });
}
const top15 = expanded.slice(0, 15);
let backlog = `# ULL CRO Priority Backlog — 2026\n\n- Golden N: **59** ملفات Astro وفق أمر العد الإلزامي.\n- صفوف CHECKLIST: **${checklistRows.length}** = 59 صفحة × 2 viewport × 5 personas.\n- المنهج: فحص ساكن محافظ؛ لا يدّعي قياس موقع CTA بالبكسل أو uplift تجريبي. Est_impact_pct تقدير أولوية غير سالب، وليس نتيجة A/B test.\n\n## أعلى 15 مشكلة حسب Impact / Effort\n\n`;
top15.forEach((item, i) => {
  const evidence = item.pages.map((p) => `\`${source(p.file, p.evidenceLine)}\``).join('، ');
  backlog += `### ${i + 1}. ${item.title}\n- النطاق: ${item.pages.length} صفحات في هذه الدفعة.\n- Impact / Effort: ${item.impact}% / ${item.effort}h = ${(item.impact / item.effort).toFixed(1)}.\n- الدليل: ${evidence}.\n- الإجراء: لا حذف ولا نقل أقسام؛ طبّق أقل تعديل ممكن مع الحفاظ على anchors المسجلة في CHECKLIST.\n\n`;
});
backlog += `## نتائج RTL والجوال الموثقة\n\n- يوجد \`min-height: 100vh\` في \`src/components/SplitHero.astro:184\`؛ يلزم fallback متبوع بـ \`100dvh\` لتفادي شريط Safari الديناميكي.\n- يوجد \`min-height: 100vh\` في \`src/styles/kernel.css:8\`، بينما توجد معالجة \`100dvh\` لاحقاً في \`src/styles/kernel.css:497-511\`؛ يجب توحيد النمط دون إزالة fallback.\n- الأسهم النصية موجودة في \`src/styles/pages.css:4296\` و\`src/styles/pages.css:4640\`؛ يلزم تدقيق معناها لا قلب الواجهة كاملة.\n- سهم assessment يستخدم \`mdi-arrow-right\` في \`src/pages/assessment/ai-governance-readiness/index.astro:244\`.\n- كل عناصر \`<img>\` التي كشفها البحث في pages/components تحمل \`width\` و\`height\`: \`src/pages/authors/[slug].astro:105\`، \`src/components/Header.astro:71\`، \`src/components/MobileNav.astro:28\`.\n- لا يوجد مكوّن باسم \`PartnersGrid\` في المستودع (بحث نصي بلا نتائج). C5 يجب أن يتوقف ولا ينشئ مكوّناً بديلاً حتى يحدد المالك المكوّن المقصود.\n`;
fs.writeFileSync(path.join(OUT, 'ULL-PRIORITY-BACKLOG.md'), backlog);

const prompts = [
  ['BAI-CRO-002-C1', 'C1.Mobile-CTA-Standout', 'ارفع وضوح Primary CTA الموجود فوق الطية على mobile 360 عبر CSS فقط. لا تنقل الزر، لا تغيّر href، لا تحذف أو تنشئ أي section، وحافظ على كل anchors في CHECKLIST-ar.csv. ابدأ بالصفحات Critical/High، واستشهد بسطر كل تعديل. معيار القبول: عند viewport 360×800 يظهر CTA الأساسي كاملاً دون horizontal overflow وبـ touch target لا يقل عن 44×44px في كل صفحة معدلة.'],
  ['BAI-CRO-002-C2', 'C2.Risk-Reversal-Top-Fold', 'أضف نص Risk Reversal دقيقاً داخل hero أو social-proof القائم فقط للصفحات التي تسجل regulatory=لا. استخدم الجهة المناسبة للسياق فقط من SDAIA/NCA/SAMA/SFDA/PDPL/ISO 42001/NIST AI RMF، ولا تدّع اعتماداً أو امتثالاً مضموناً، ولا تنشئ section. معيار القبول: يظهر اسم إطار تنظيمي واحد على الأقل في أول 60% من مصدر كل صفحة معدلة، مع بقاء heading hierarchy وanchors دون تغيير.'],
  ['BAI-CRO-002-C3', 'C3.Form-Field-Reduction', 'اختزل الحقول الظاهرة في /demo/ و/assessment/ إلى 3 حقول كحد أقصى، مع إبقاء أي حقول اختيارية موجودة فعلياً في خطوة لاحقة وعدم حذفها من تدفق البيانات. تحقّق أولاً من أن /demo/ يحتوي نموذج lead فعلياً؛ إن لم يوجد فلا تنشئ نموذجاً وسجّل الحالة blocked. معيار القبول: عدد input/select/textarea الظاهر في الخطوة الأولى ≤3، وتظل الموافقة PDPL مطلوبة قبل الإرسال الفعلي.'],
  ['BAI-CRO-002-C4', 'C4.Objection-Block-Placement', 'أدخل معالجة الاعتراضات داخل FAQ/section قائم فقط، مستخدماً Section_anchor_id_to_keep من CHECKLIST-ar.csv. لا تنشئ section جديداً ولا تحذف سؤالاً قائماً؛ أضف اعتراضات خاصة بالأمان، مدة التنفيذ، مكان البيانات، وعدم ضمان الامتثال القانوني حيث تناسب persona. معيار القبول: كل صفحة معدلة تحتوي FAQ/objection marker قائماً وسؤالين قابلين للاستخراج مع إجابات لا تتجاوز 60 كلمة لكل إجابة.'],
  ['BAI-CRO-002-C5', 'C5.Social-Proof-Refresh', 'ابدأ بالتحقق من وجود PartnersGrid. البحث الحالي لم يجد المكوّن؛ لذلك لا تنشئ بديلاً ولا تعدّل أسماء/أرقام غير موثقة. إذا حدّد المالك المكوّن المقصود، اعرض النص القديم والجديد جنباً إلى جنب، واربط كل شعار/رقم بمصدر موافقة داخلي قبل التعديل. معيار القبول: إما تحديث المكوّن الموجود مع 100% من الأسماء والأرقام موثقة، أو تسجيل BLOCKED: PartnersGrid not found دون تغيير واجهة المنتج.'],
  ['BAI-CRO-002-C6', 'C6.Mobile-Icon-RTL-Fix', 'دقّق الأسهم والـ chevrons في src/components/ ومواضعها المرتبطة في src/styles/. استخدم logical properties للتموضع، واقلب فقط أيقونة الاتجاه عندما يتطلب معناها ذلك؛ ممنوع قلب الحاوية أو الصفحة عبر scaleX(-1). راجع أيضاً mdi-arrow-right في assessment والأسهم النصية في pages.css. معيار القبول: لا يبقى left/right في CSS الخاص بالمكوّنات المعدلة عندما يكون المعنى inline-start/end، وتنجح مراجعة 360px RTL دون سهم تنقل معكوس المعنى.'],
];
let promptText = '# Mini Execution Prompts — minimax code m3\n\n';
for (const [id, title, body] of prompts) {
  promptText += `## ${title}\n\n\`\`\`text\nTask ID: ${id}\nابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.\n${body}\nوثّق في worklog.md بـ ${id}.\n\`\`\`\n\n`;
}
fs.writeFileSync(path.join(OUT, 'MINI-EXECUTION-PROMPTS.md'), promptText);

const summary = {
  goldenN: files.length,
  checklistRows: checklistRows.length,
  averageScore: Number((pageData.reduce((sum, p) => sum + p.score, 0) / pageData.length).toFixed(1)),
  pagesWithoutAboveFoldCta: pageData.filter((p) => !p.aboveFold).length,
  pagesWithoutEarlyProof: pageData.filter((p) => !p.logoCount).length,
  pagesWithoutRegulatorySignal: pageData.filter((p) => !p.regulatoryPresent).length,
  pagesWithoutObjections: pageData.filter((p) => !p.objection).length,
  pagesWithMoreThan3StaticFields: pageData.filter((p) => p.fields > 3).length,
};
console.log(JSON.stringify(summary, null, 2));
