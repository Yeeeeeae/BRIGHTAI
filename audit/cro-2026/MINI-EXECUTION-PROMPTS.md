# Mini Execution Prompts — minimax code m3

## C1.Mobile-CTA-Standout

```text
Task ID: BAI-CRO-002-C1
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
ارفع وضوح Primary CTA الموجود فوق الطية على mobile 360 عبر CSS فقط. لا تنقل الزر، لا تغيّر href، لا تحذف أو تنشئ أي section، وحافظ على كل anchors في CHECKLIST-ar.csv. ابدأ بالصفحات Critical/High، واستشهد بسطر كل تعديل. معيار القبول: عند viewport 360×800 يظهر CTA الأساسي كاملاً دون horizontal overflow وبـ touch target لا يقل عن 44×44px في كل صفحة معدلة.
وثّق في worklog.md بـ BAI-CRO-002-C1.
```

## C2.Risk-Reversal-Top-Fold

```text
Task ID: BAI-CRO-002-C2
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
أضف نص Risk Reversal دقيقاً داخل hero أو social-proof القائم فقط للصفحات التي تسجل regulatory=لا. استخدم الجهة المناسبة للسياق فقط من SDAIA/NCA/SAMA/SFDA/PDPL/ISO 42001/NIST AI RMF، ولا تدّع اعتماداً أو امتثالاً مضموناً، ولا تنشئ section. معيار القبول: يظهر اسم إطار تنظيمي واحد على الأقل في أول 60% من مصدر كل صفحة معدلة، مع بقاء heading hierarchy وanchors دون تغيير.
وثّق في worklog.md بـ BAI-CRO-002-C2.
```

## C3.Form-Field-Reduction

```text
Task ID: BAI-CRO-002-C3
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
اختزل الحقول الظاهرة في /demo/ و/assessment/ إلى 3 حقول كحد أقصى، مع إبقاء أي حقول اختيارية موجودة فعلياً في خطوة لاحقة وعدم حذفها من تدفق البيانات. تحقّق أولاً من أن /demo/ يحتوي نموذج lead فعلياً؛ إن لم يوجد فلا تنشئ نموذجاً وسجّل الحالة blocked. معيار القبول: عدد input/select/textarea الظاهر في الخطوة الأولى ≤3، وتظل الموافقة PDPL مطلوبة قبل الإرسال الفعلي.
وثّق في worklog.md بـ BAI-CRO-002-C3.
```

## C4.Objection-Block-Placement

```text
Task ID: BAI-CRO-002-C4
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
أدخل معالجة الاعتراضات داخل FAQ/section قائم فقط، مستخدماً Section_anchor_id_to_keep من CHECKLIST-ar.csv. لا تنشئ section جديداً ولا تحذف سؤالاً قائماً؛ أضف اعتراضات خاصة بالأمان، مدة التنفيذ، مكان البيانات، وعدم ضمان الامتثال القانوني حيث تناسب persona. معيار القبول: كل صفحة معدلة تحتوي FAQ/objection marker قائماً وسؤالين قابلين للاستخراج مع إجابات لا تتجاوز 60 كلمة لكل إجابة.
وثّق في worklog.md بـ BAI-CRO-002-C4.
```

## C5.Social-Proof-Refresh

```text
Task ID: BAI-CRO-002-C5
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
ابدأ بالتحقق من وجود PartnersGrid. البحث الحالي لم يجد المكوّن؛ لذلك لا تنشئ بديلاً ولا تعدّل أسماء/أرقام غير موثقة. إذا حدّد المالك المكوّن المقصود، اعرض النص القديم والجديد جنباً إلى جنب، واربط كل شعار/رقم بمصدر موافقة داخلي قبل التعديل. معيار القبول: إما تحديث المكوّن الموجود مع 100% من الأسماء والأرقام موثقة، أو تسجيل BLOCKED: PartnersGrid not found دون تغيير واجهة المنتج.
وثّق في worklog.md بـ BAI-CRO-002-C5.
```

## C6.Mobile-Icon-RTL-Fix

```text
Task ID: BAI-CRO-002-C6
ابدأ بـ Sequential Thinking في minimax code m3 عند مواجهة تغيير يمس >3 ملفات.
دقّق الأسهم والـ chevrons في src/components/ ومواضعها المرتبطة في src/styles/. استخدم logical properties للتموضع، واقلب فقط أيقونة الاتجاه عندما يتطلب معناها ذلك؛ ممنوع قلب الحاوية أو الصفحة عبر scaleX(-1). راجع أيضاً mdi-arrow-right في assessment والأسهم النصية في pages.css. معيار القبول: لا يبقى left/right في CSS الخاص بالمكوّنات المعدلة عندما يكون المعنى inline-start/end، وتنجح مراجعة 360px RTL دون سهم تنقل معكوس المعنى.
وثّق في worklog.md بـ BAI-CRO-002-C6.
```

