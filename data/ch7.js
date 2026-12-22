DB.ch({
id:'ch7', no:7, tab:'ش7', short:'التطبيع', pdf:'ch7  Functional Dependencies and Normalization.pdf',
t:'Functional Dependencies and Normalization for Relational Databases', ta:'الاعتمادات الوظيفية والتطبيع لقواعد البيانات العلائقية',
intro:`أسئلته: Bottom-up مقابل Top-down، الإرشادات الأربعة، الشذوذات الثلاثة، أسباب NULL وعيوبها، تعريف FD، وتعريفات 1NF و2NF و3NF مع تمرين تحويل (PRODUCT، EMP_PROJ، EMP_DEPT). جدول ملخص الأشكال الطبيعية في آخر الشابتر يجيب عن 3 أسئلة مراجعة.`,
slides:[
{n:1, t:`Chapter 7: Functional Dependencies and Normalization for Relational Databases`, ta:`الشابتر 7: الاعتمادات الوظيفية والتطبيع`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Overview`, ta:`نظرة عامة (فهرس الشابتر)`, i:0, skip:`فهرس الشابتر فقط.`},

{n:3, t:`Database design approach: Bottom-up`, ta:`أسلوب تصميم القاعدة: من الأسفل للأعلى`, i:3,
p:[
[`Database design may be performed using two approaches: (i) Bottom-up approach (ii) Top-down approach.`,`يمكن تصميم قاعدة البيانات بأسلوبين: (1) من الأسفل للأعلى (2) من الأعلى للأسفل.`],
[`A **bottom-up** design methodology (design by synthesis) considers the basic relationships among individual attributes as the starting point and uses those to construct relation schemas.`,`منهجية التصميم **من الأسفل للأعلى** (التصميم بالتركيب) تبدأ من العلاقات الأساسية بين الصفات المفردة، وتستخدمها لبناء مخططات الجداول.`],
[`This bottom-up approach is not very popular in practice:`,`هذا الأسلوب غير شائع عمليًا:`],
[`- Because it suffers from the problem of having to collect a large number of binary relationships among attributes as the starting point.`,`لأنه يعاني من مشكلة جمع عدد كبير من العلاقات الثنائية بين الصفات كنقطة بداية.`],
[`- For practical situations, it is next to impossible to capture binary relationships among all such pairs of attributes.`,`وفي الحالات العملية يكاد يكون مستحيلًا التقاط العلاقات بين كل أزواج الصفات.`]
],
x:`Bottom-up: تبدأ من <b>الصفات</b> وتجمعها في جداول (تركيب). صعب لأن عدد أزواج الصفات ضخم.`
},

{n:4, t:`Database design approach: Top-down`, ta:`أسلوب تصميم القاعدة: من الأعلى للأسفل`, i:3,
p:[
[`In contrast, a **top-down** design methodology (design by analysis) starts with a number of groupings of attributes into relations that exist together naturally, for example, on an invoice, a form, or a report.`,`في المقابل، منهجية **من الأعلى للأسفل** (التصميم بالتحليل) تبدأ بمجموعات من الصفات في جداول توجد معًا بشكل طبيعي، مثل فاتورة أو نموذج أو تقرير.`],
[`The relations are then analyzed individually and collectively, leading to further decomposition until all desirable properties are met.`,`ثم تُحلَّل الجداول منفردة ومجتمعة، فتُجزَّأ أكثر حتى تتحقق كل الخصائص المطلوبة.`],
[`Relational database design ultimately produces a set of relations.`,`تصميم القاعدة العلائقية ينتج في النهاية مجموعة من الجداول.`],
[`The implicit goals of the design activity are information preservation and minimum redundancy.`,`الهدفان الضمنيان للتصميم: الحفاظ على المعلومات، وأقل تكرار ممكن.`]
],
x:`Top-down: تبدأ من <b>ورقة جاهزة</b> (فاتورة، نموذج) كجدول كبير، ثم تقسّمه (تحليل). هذا هو التطبيع نفسه.`,
q:[
{k:'diff', q:`Discuss bottom-up and top-down design methodology.`, tb:[[`Bottom-up (design by synthesis)`,`Top-down (design by analysis)`],[`Starts from the basic relationships among individual attributes.`,`Starts from groupings of attributes that exist together naturally (invoice, form, report).`],[`Uses them to construct relation schemas.`,`Analyzes the relations and decomposes them until all desirable properties are met.`],[`Not popular: it needs a very large number of binary relationships among attributes.`,`Commonly used.`]], aa:`الأول يبني من الصفات (تركيب)، والثاني يبدأ من جداول جاهزة ويقسّمها (تحليل). الهدف: حفظ المعلومات وأقل تكرار.`, b:2, p:3, w:`سؤال مراجعة 1`}
],
tr:[`Bottom-up = design by <b>synthesis</b>. Top-down = design by <b>analysis</b>.`]
},

{n:5, t:`Informal Design Guidelines for Relation Schemas`, ta:`إرشادات التصميم غير الرسمية لمخططات الجداول`, i:3,
p:[
[`Informal guidelines that may be used as measures to determine the quality of relation schema design and may eventually answer: Why Normalization for Relational Databases?`,`إرشادات غير رسمية تُستخدم كمقاييس لجودة تصميم الجداول، وتجيب في النهاية: لماذا نحتاج التطبيع؟`],
[`1. Making sure that the semantics of the attributes is clear in the schema`,`1. التأكد من أن معنى الصفات واضح في المخطط`],
[`2. Reducing the redundant information in tuples`,`2. تقليل المعلومات المكررة في الصفوف`],
[`3. Reducing the NULL values in tuples`,`3. تقليل القيم الفارغة NULL في الصفوف`],
[`4. Disallowing the possibility of generating spurious tuples`,`4. منع احتمال توليد صفوف زائفة`]
],
x:`أربع كلمات تحفظها: <b>Semantics</b>، <b>Redundancy</b>، <b>NULL</b>، <b>Spurious tuples</b>.`,
q:[
{k:'list', q:`Write down the informal design guidelines for relation schemas.`, a:`1. Make sure that the semantics of the attributes is clear in the schema.\n2. Reduce the redundant information in tuples (avoid update anomalies).\n3. Reduce the NULL values in tuples.\n4. Disallow the possibility of generating spurious tuples.`, aa:`المعنى الواضح، تقليل التكرار، تقليل NULL، منع الصفوف الزائفة.`, b:1, p:3, w:`سؤال مراجعة 4 بالحرف`}
]
},

{n:6, t:`Guideline 1: Semantics of the Relation Attributes`, ta:`الإرشاد 1: معنى صفات الجدول`, i:2,
p:[
[`**GUIDELINE 1:** Design a relation schema so that it is easy to explain its meaning. Do not combine attributes from multiple entity types and relationship types into a single relation.`,`**الإرشاد 1:** صمّم الجدول بحيث يسهل شرح معناه. لا تجمع صفات من عدة كيانات وعلاقات في جدول واحد.`],
[`- Attributes of different entities (EMPLOYEEs, DEPARTMENTs, PROJECTs) should not be mixed in the same relation.`,`صفات الكيانات المختلفة (الموظفين، الأقسام، المشاريع) يجب ألا تُخلط في نفس الجدول.`],
[`- Only foreign keys should be used to refer to other entities.`,`يُستخدم المفتاح الأجنبي فقط للإشارة إلى الكيانات الأخرى.`],
[`- Entity and relationship attributes should be kept apart as much as possible.`,`صفات الكيانات وصفات العلاقات تُفصل قدر الإمكان.`]
],
x:`جدول الموظف فيه بيانات الموظف فقط، ويشير لقسمه برقم القسم (مفتاح أجنبي)، لا بكل بيانات القسم.`
},

{n:7, t:`Guideline 2: Redundant Information in Tuples and Update Anomalies`, ta:`الإرشاد 2: التكرار في الصفوف وشذوذات التحديث`, i:3,
p:[
[`Mixing attributes of multiple entities may cause problems:`,`خلط صفات عدة كيانات قد يسبب مشاكل:`],
[`- Information is stored redundantly, wasting storage.`,`المعلومات تُخزَّن مكررة فتهدر مساحة التخزين.`],
[`- Problems with update anomalies: insertion anomalies, deletion anomalies, modification anomalies.`,`مشاكل شذوذات التحديث: شذوذ الإضافة، شذوذ الحذف، شذوذ التعديل.`],
[`**GUIDELINE 2:** Design a schema that does not suffer from the insertion, deletion and update anomalies. If there are any present, then note them so that programs that update the database will operate correctly.`,`**الإرشاد 2:** صمّم مخططًا لا يعاني من شذوذات الإضافة والحذف والتحديث. وإن وُجد شيء منها فسجّله حتى تعمل البرامج التي تحدّث القاعدة بشكل صحيح.`]
],
x:`<b>Anomaly</b> = خلل يحدث عند الإضافة أو الحذف أو التعديل بسبب تكرار البيانات في جدول واحد يخلط كيانين. الأمثلة في السلايدين التاليين.`
},

{n:8, t:`Example of an Update Anomaly (1)`, ta:`مثال على شذوذ التحديث (1)`, i:3,
p:[
[`Consider the relation: EMP_PROJ (Emp#, Proj#, Ename, Pname, No_hours)`,`لنأخذ الجدول: EMP_PROJ (رقم الموظف، رقم المشروع، اسم الموظف، اسم المشروع، عدد الساعات)`],
[`**Update Anomaly:** Changing the name of project number P1 from "Billing" to "Customer-Accounting" may cause this update to be made for all 100 employees working on project P1.`,`**شذوذ التحديث:** تغيير اسم المشروع P1 من «Billing» إلى «Customer-Accounting» قد يتطلب تنفيذ التعديل على كل الـ 100 موظف الذين يعملون في P1.`]
],
x:`اسم المشروع مكرر في 100 صف. إذا عدّلت 99 ونسيت واحدًا، صار للمشروع اسمان: بيانات <b>متناقضة</b>.`
},

{n:9, t:`Example of an Update Anomaly (2)`, ta:`مثال على شذوذ التحديث (2)`, i:3,
p:[
[`**Insert Anomaly:** Cannot insert a project unless an employee is assigned to it.`,`**شذوذ الإضافة:** لا يمكن إضافة مشروع إلا إذا عُيِّن له موظف.`],
[`- Inversely: cannot insert an employee unless he/she is assigned to a project.`,`والعكس: لا يمكن إضافة موظف إلا إذا عُيِّن لمشروع.`],
[`**Delete Anomaly:** When a project is deleted, it will result in deleting all the employees who work on that project.`,`**شذوذ الحذف:** حذف مشروع يؤدي إلى حذف كل الموظفين الذين يعملون عليه.`],
[`- Alternately, if an employee is the sole employee on a project, deleting that employee would result in deleting the corresponding project.`,`وبالمقابل، إذا كان الموظف هو الوحيد في مشروع، فحذفه يحذف المشروع أيضًا.`]
],
x:`السبب في الثلاثة واحد: بيانات الموظف وبيانات المشروع في <b>نفس الصف</b>. الحل: فصلهما في جدولين (التطبيع).`,
q:[
{k:'explain', q:`Discuss insertion, deletion, and modification anomalies. Why are they considered bad? Illustrate with examples.`, a:`Example relation: EMP_PROJ (Emp#, Proj#, Ename, Pname, No_hours).\n- **Insertion anomaly:** we cannot insert a project unless an employee is assigned to it (and we cannot insert an employee unless he/she is assigned to a project).\n- **Deletion anomaly:** deleting a project deletes all employees who work on it; deleting the only employee on a project deletes the project.\n- **Modification (update) anomaly:** changing the name of project P1 must be done in all 100 tuples of employees working on P1.\n**Why bad:** the data is stored redundantly (wasting storage), the database can become inconsistent if one copy is not updated, and information can be lost by deletion.`, aa:`عرّف الثلاثة بمثال EMP_PROJ، ثم السبب: تكرار يهدر المساحة، تناقض البيانات، وفقدان معلومات عند الحذف.`, b:2, p:3, w:`سؤال مراجعة 2 بالحرف. الأمثلة من السلايدات، وسطر «لماذا سيئة» من السلايد 7 والكتاب`}
]
},

{n:10, t:`Guideline 3: Null Values in Tuples`, ta:`الإرشاد 3: القيم الفارغة في الصفوف`, i:3,
p:[
[`**GUIDELINE 3:** Relations should be designed such that their tuples will have as few NULL values as possible.`,`**الإرشاد 3:** صمّم الجداول بحيث يكون في صفوفها أقل عدد ممكن من القيم الفارغة NULL.`],
[`- Attributes that are NULL frequently could be placed in separate relations (with the primary key).`,`الصفات التي تكون NULL كثيرًا يمكن وضعها في جدول منفصل (مع المفتاح الأساسي).`],
[`**Reasons for NULL:**`,`**أسباب NULL:**`],
[`- The attribute does not apply or is invalid.`,`الصفة لا تنطبق أو غير صالحة.`],
[`- The attribute value for this tuple is unknown.`,`قيمة الصفة لهذا الصف غير معروفة.`],
[`- The value is known to exist, but unavailable.`,`القيمة موجودة بالتأكيد لكنها غير متاحة.`]
],
x:`مثال الجدول المنفصل: لو 10% فقط من الموظفين لهم مكتب، فلا تضع Office_number في جدول الموظفين (90% NULL)، بل جدول EMP_OFFICE(Ssn, Office_number).`,
q:[
{k:'explain', q:`Why do we have NULL values in the relation? What are the demerits of it?`, a:`**Reasons for NULL:**\n1. The attribute does not apply to this tuple (not applicable).\n2. The attribute value for this tuple is unknown.\n3. The value is known to exist, but it is unavailable.\n**Demerits:**\n- Waste of storage space.\n- The meaning of the attributes becomes hard to understand.\n- Problems in JOIN operations.\n- Problems with aggregate functions such as COUNT and SUM.`, aa:`الأسباب الثلاثة من السلايد، والعيوب: هدر مساحة، غموض المعنى، مشاكل مع JOIN ومع COUNT و SUM.`, b:2, p:3, w:`سؤال مراجعة 5. الأسباب من السلايد، والعيوب من الكتاب (السلايد لم يذكرها)`}
]
},

{n:11, t:`Guideline 4: Spurious Tuples`, ta:`الإرشاد 4: الصفوف الزائفة`, i:2,
p:[
[`Bad designs for a relational database may result in erroneous results for certain JOIN operations.`,`التصميم السيئ للقاعدة قد يعطي نتائج خاطئة لبعض عمليات الربط JOIN.`],
[`The "lossless join" property is used to guarantee meaningful results for join operations.`,`خاصية «الربط بلا فقد» تُستخدم لضمان نتائج ذات معنى لعمليات الربط.`],
[`**GUIDELINE 4:** The relations should be designed to satisfy the lossless join condition. No spurious tuples should be generated by doing a natural-join of any relations.`,`**الإرشاد 4:** صمّم الجداول لتحقق شرط الربط بلا فقد. يجب ألا تتولد صفوف زائفة عند الربط الطبيعي بين أي جداول.`]
],
x:`<b>Spurious tuples</b> = صفوف خاطئة (معلومات غير صحيحة) تظهر عند ربط جدولين قُسِّما بطريقة سيئة. مثل الصفوف الستة الخاطئة في STUDENT × MAJOR (الشابتر 5).`,
q:[
{k:'def', q:`Define: Spurious tuples`, a:`Wrong (invalid) tuples that are generated when we join relations that were decomposed in a bad way. Guideline 4: relations should satisfy the lossless join condition, so no spurious tuples are generated.`, aa:`صفوف خاطئة تظهر عند ربط جداول مقسمة بشكل سيئ.`, b:2, p:2, w:`الإرشاد 4. السلايد يستخدم المصطلح، والتعريف المبسط من الكتاب`}
]
},

{n:12, t:`Functional Dependencies`, ta:`الاعتمادات الوظيفية`, i:3,
p:[
[`Functional dependencies (FDs) are used to specify formal measures of the "goodness" of relational designs.`,`الاعتمادات الوظيفية (FDs) تُستخدم لتحديد مقاييس رسمية لـ«جودة» تصميم الجداول.`],
[`FDs and keys are used to define normal forms for relations.`,`الاعتمادات الوظيفية والمفاتيح تُستخدم لتعريف الأشكال الطبيعية للجداول.`],
[`FDs are constraints that are derived from the meaning and interrelationships of the data attributes.`,`الاعتمادات الوظيفية قيود مشتقة من معنى صفات البيانات والعلاقات بينها.`],
[`A set of attributes X functionally determines a set of attributes Y if the value of X determines a unique value for Y.`,`مجموعة الصفات X تحدد وظيفيًا مجموعة الصفات Y إذا كانت قيمة X تحدد قيمة واحدة فقط لـ Y.`]
],
x:`X → Y تُقرأ «X يحدد Y»: إذا عرفت X عرفت Y. مثل: إذا عرفت الرقم الجامعي عرفت اسم الطالب.`,
q:[
{k:'def', q:`Define functional dependency with example.`, a:`A set of attributes X functionally determines a set of attributes Y if the value of X determines a unique value for Y. It is written X → Y.\nThis means: if two tuples have the same value for X, they must have the same value for Y.\nExample: SSN → ENAME (social security number determines employee name).`, aa:`X يحدد Y إذا كانت قيمة X تعطي قيمة واحدة فقط لـ Y. مثال: SSN → ENAME.`, b:1, p:3, w:`سؤال مراجعة 3 بالحرف`}
]
},

{n:13, t:`Functional Dependencies (2)`, ta:`الاعتمادات الوظيفية (2)`, i:2,
p:[
[`X → Y holds if whenever two tuples have the same value for X, they must have the same value for Y.`,`X → Y يتحقق إذا كان أي صفين لهما نفس قيمة X، فلا بد أن يكون لهما نفس قيمة Y.`],
[`For any two tuples t1 and t2 in any relation instance r(R): If t1[X]=t2[X], then t1[Y]=t2[Y]`,`لأي صفين t1 و t2 في أي حالة للجدول r(R): إذا t1[X]=t2[X] فإن t1[Y]=t2[Y]`],
[`X → Y in R specifies a constraint on all relation instances r(R).`,`X → Y في R قيد على كل حالات الجدول r(R).`],
[`Written as X → Y; can be displayed graphically on a relation schema as in Figures (denoted by the arrow).`,`يُكتب X → Y، ويمكن رسمه على مخطط الجدول بسهم كما في الأشكال.`],
[`FDs are derived from the real-world constraints on the attributes.`,`الاعتمادات الوظيفية مأخوذة من قيود العالم الحقيقي على الصفات.`]
],
x:`الاعتماد يأتي من <b>معنى</b> البيانات، لا من الصدفة في جدول معيّن. الرسم: خط تحت الجدول يبدأ من X وسهم يصعد إلى Y (انظر الرسومات في سلايدات 2NF).`
},

{n:14, t:`Examples of FD constraints`, ta:`أمثلة على قيود الاعتماد الوظيفي`, i:3,
p:[
[`Social security number determines employee name: SSN → ENAME`,`رقم الضمان يحدد اسم الموظف: SSN → ENAME`],
[`Project number determines project name and location: PNUMBER → {PNAME, PLOCATION}`,`رقم المشروع يحدد اسم المشروع وموقعه: PNUMBER → {PNAME, PLOCATION}`],
[`Employee ssn and project number determine the hours per week that the employee works on the project: {SSN, PNUMBER} → HOURS`,`رقم الموظف ورقم المشروع معًا يحددان ساعات عمل الموظف أسبوعيًا على المشروع: {SSN, PNUMBER} → HOURS`]
],
x:`لاحظ الثالث: الساعات لا يحددها الموظف وحده ولا المشروع وحده، بل <b>الاثنان معًا</b>. هذه الأمثلة الثلاثة هي FD1 و FD2 و FD3 في مثال 2NF.`
},

{n:15, t:`Normalization of Relations`, ta:`تطبيع الجداول`, i:3,
p:[
[`**Normalization:** The process of decomposing unsatisfactory "bad" relations by breaking up their attributes into smaller relations.`,`**التطبيع:** عملية تجزئة الجداول «السيئة» غير المرضية بتقسيم صفاتها إلى جداول أصغر.`],
[`**Normal Form:** Condition using keys and FDs of a relation to certify whether a relation schema is in a particular normal form.`,`**الشكل الطبيعي:** شرط يستخدم مفاتيح الجدول واعتماداته الوظيفية للتأكد هل الجدول في شكل طبيعي معيّن.`],
[`**Denormalization:** The process of storing the join of higher normal form relations as a base relation, which is in a lower normal form.`,`**إلغاء التطبيع:** عملية تخزين ناتج ربط جداول في شكل طبيعي أعلى كجدول أساسي واحد، يكون في شكل طبيعي أدنى.`],
[`- Transforming normalized relations into non-normalized physical record specifications.`,`أي تحويل الجداول المطبَّعة إلى سجلات فيزيائية غير مطبَّعة.`],
[`- Benefit: Can improve performance (speed) by reducing numbers of tables lookup.`,`الفائدة: تحسين الأداء (السرعة) بتقليل عدد الجداول التي نبحث فيها.`]
],
x:`التطبيع = <b>تقسيم</b> الجدول الكبير لتقليل التكرار. إلغاء التطبيع = <b>دمج</b> الجداول مرة أخرى لتسريع القراءة، مع قبول بعض التكرار.`,
q:[
{k:'def', q:`Define: Normalization`, a:`The process of decomposing unsatisfactory "bad" relations by breaking up their attributes into smaller relations.`, aa:`تقسيم الجداول السيئة إلى جداول أصغر.`, b:1, p:3, w:`تعريف صريح، وأساس أسئلة مراجعة 9-11`},
{k:'def', q:`Define: Normal form`, a:`A condition using keys and FDs of a relation to certify whether a relation schema is in a particular normal form.`, aa:`شرط بالمفاتيح والاعتمادات يحدد هل الجدول في شكل طبيعي معيّن.`, b:1, p:2, w:`تعريف صريح`},
{k:'diff', q:`What is the difference between normalization and denormalization?`, tb:[[`Normalization`,`Denormalization`],[`Decomposes bad relations into smaller relations.`,`Stores the join of higher normal form relations as one base relation.`],[`Goes to a higher normal form.`,`Goes to a lower normal form.`],[`Goal: reduce redundancy and anomalies.`,`Goal: improve performance (speed) by reducing table lookups.`]], aa:`التطبيع يقسّم لتقليل التكرار. إلغاء التطبيع يدمج لزيادة السرعة.`, b:2, p:2, w:`المصطلحان معرّفان متقابلين في نفس السلايد`}
],
tr:[`Denormalization يرفع <b>السرعة</b> لكنه ينزل إلى شكل طبيعي <b>أدنى</b>.`]
},

{n:16, t:`Why do we need Normalization?`, ta:`لماذا نحتاج التطبيع؟`, i:3, img:1,
p:[
[`To reduce or minimize redundancy (duplication of data) from the database.`,`لتقليل التكرار (ازدواج البيانات) في القاعدة.`],
[`To save storage space and to make a more efficient and error-free database.`,`لتوفير مساحة التخزين، ولجعل القاعدة أكفأ وخالية من الأخطاء.`],
[`# STUDENT (ID, Name, Department, Head, Phone): Mr. A and 0888888 are repeated for every IS student.`,`# في جدول STUDENT يتكرر Mr. A و 0888888 مع كل طالب في قسم IS.`]
],
x:`ثلاثة طلاب في IS ← رئيس القسم ورقمه مكتوبان 3 مرات. لو تغيّر رقم الهاتف لازم نعدّل 3 صفوف (شذوذ تعديل).`,
q:[
{k:'list', q:`Why do we need normalization?`, a:`1. To reduce or minimize redundancy (duplication of data) in the database.\n2. To save storage space.\n3. To make a more efficient and error-free database (avoid insertion, deletion and modification anomalies).`, aa:`تقليل التكرار، توفير المساحة، قاعدة أكفأ بلا أخطاء.`, b:1, p:3, w:`عنوان السلايد سؤال مباشر`}
]
},

{n:17, t:`Breaking up the table to solve the redundancy problem`, ta:`تقسيم الجدول لحل مشكلة التكرار`, i:2, img:1,
p:[
[`STUDENT (ID, Name, Department) and DEPARTMENT (Dept_ID, Head, Phone).`,`STUDENT (الرقم، الاسم، القسم) و DEPARTMENT (رقم القسم، الرئيس، الهاتف).`],
[`# Redundancy reduced: each department's head and phone are stored only once.`,`# قلّ التكرار: رئيس كل قسم وهاتفه مخزّنان مرة واحدة فقط.`]
],
x:`عمود Department بقي في STUDENT ليربط بجدول DEPARTMENT (مفتاح أجنبي). هذا تطبيق مباشر لفكرة التطبيع.`
},

{n:18, t:`Normal Forms: Types and Processes`, ta:`الأشكال الطبيعية: أنواعها ومراحلها`, i:2, img:1,
p:[
[`Process of normalization: 0NF → 1NF → 2NF → 3NF → BCNF`,`مراحل التطبيع: 0NF ← 1NF ← 2NF ← 3NF ← BCNF`],
[`1NF: Atomic values only. 2NF: No PDs. 3NF: No TDs. BCNF: Full dependency only.`,`1NF: قيم ذرية فقط. 2NF: لا اعتمادات جزئية. 3NF: لا اعتمادات متعدية. BCNF: اعتماد كامل فقط.`],
[`# PD: Partial Dependencies. TD: Transitive Dependencies.`,`# PD: الاعتمادات الجزئية. TD: الاعتمادات المتعدية.`]
],
x:`الدوائر متداخلة: كل جدول في 3NF هو أيضًا في 2NF و 1NF. احفظ سطرًا واحدًا: <b>1NF ذري، 2NF بلا جزئي، 3NF بلا متعدٍّ</b>.`,
tr:[`كل 3NF هو 2NF، وكل 2NF هو 1NF (والعكس غير صحيح).`]
},

{n:19, t:`First Normal Form (1NF)`, ta:`الشكل الطبيعي الأول (1NF)`, i:3,
p:[
[`Considered to be part of the definition of relation. 1NF disallows:`,`يُعتبر جزءًا من تعريف الجدول نفسه. الشكل الأول يمنع:`],
[`- **Composite attributes:** can be further subdivided. Eg: Name, Address`,`**الصفات المركّبة:** التي يمكن تقسيمها. مثل: الاسم، العنوان`],
[`- **Multivalued attributes:** can have set of values for same entity (non-atomic). Eg: Color, Degree`,`**الصفات متعددة القيم:** لها مجموعة قيم لنفس الكيان (غير ذرية). مثل: اللون، الشهادة`],
[`- **Nested relations:** a relation inside a column (a table inside a table).`,`**الجداول المتداخلة:** جدول داخل عمود (جدول داخل جدول).`],
[`No two columns can have the same name.`,`لا يكون لعمودين نفس الاسم.`],
[`Every column should contain the values of same domain.`,`كل عمود يحتوي قيمًا من نفس النطاق.`],
[`The order of rows and the order of columns is irrelevant.`,`ترتيب الصفوف وترتيب الأعمدة غير مهم.`]
],
x:`1NF = كل خانة فيها <b>قيمة واحدة بسيطة</b> (ذرية). لا قوائم، لا أجزاء، لا جدول داخل خانة. الأمثلة الثلاثة في السلايدات التالية.`,
q:[
{k:'nf', q:`Describe the First Normal Form (1NF).`, a:`A relation is in 1NF if every attribute has only atomic (simple, indivisible) values.\n1NF disallows composite attributes, multivalued attributes, and nested relations.\nAlso: no two columns have the same name, every column has values of the same domain, and the order of rows and columns is not important.\nRemedy: form new relations (or new columns/rows) for each composite, multivalued attribute or nested relation.`, aa:`كل خانة قيمة ذرية، وبدون مركّب ولا متعدد ولا متداخل.`, b:2, p:3, w:`سؤال مراجعة 9 و10`}
]
},

{n:20, t:`Normalization into 1NF, Eg. 1: Composite Attribute`, ta:`التحويل إلى 1NF، مثال 1: صفة مركّبة`, i:2, img:1,
p:[[`# Ename ("Ahmad, A, Ali") is split into three columns: Fname, Mnit, Lname.`,`# Ename («Ahmad, A, Ali») يُقسَّم إلى ثلاثة أعمدة: Fname و Mnit و Lname.`]],
x:`الحل في المركّبة: كل جزء يصير <b>عمودًا</b> مستقلًا.`
},
{n:21, t:`Normalization into 1NF, Eg. 2: Multivalued Attribute`, ta:`التحويل إلى 1NF، مثال 2: صفة متعددة القيم`, i:2, img:1,
p:[[`# DLOCATIONS {Bellaire, Sugarland, Houston} becomes one row for each location; the key becomes {DNUMBER, DLOCATION}.`,`# المواقع {Bellaire, Sugarland, Houston} تصير صفًا لكل موقع؛ والمفتاح يصير {DNUMBER, DLOCATION}.`]],
x:`الحل في المتعددة (كما في السلايد): كل قيمة في <b>صف</b> مستقل. لاحظ أن Research تكررت 3 مرات، وهذا التكرار يُعالَج لاحقًا بالأشكال الأعلى (أو بجدول منفصل DEPT_LOCATIONS).`
},
{n:22, t:`Normalization into 1NF, Eg. 3: Nested relations`, ta:`التحويل إلى 1NF، مثال 3: جداول متداخلة`, i:2, img:1,
p:[[`# EMP_PROJ (SSN, ENAME, PROJS(PNUMBER, HOURS)) becomes EMP_PROJ1 (SSN, ENAME) and EMP_PROJ2 (SSN, PNUMBER, HOURS).`,`# EMP_PROJ (SSN, ENAME, PROJS(PNUMBER, HOURS)) يصير EMP_PROJ1 (SSN, ENAME) و EMP_PROJ2 (SSN, PNUMBER, HOURS).`]],
x:`الحل في المتداخل: الجدول الداخلي يخرج <b>جدولًا مستقلًا</b> ومعه مفتاح الجدول الأصلي (SSN).`
},

{n:23, t:`Second Normal Form (2NF)`, ta:`الشكل الطبيعي الثاني (2NF)`, i:3, img:1,
p:[
[`**Definition:** A relation schema R is in Second Normal Form (2NF) if every non-prime attribute is fully functionally dependent on the primary key.`,`**التعريف:** الجدول R في الشكل الطبيعي الثاني إذا كانت كل صفة غير أساسية معتمدة اعتمادًا وظيفيًا كاملًا على المفتاح الأساسي.`],
[`**Prime attribute:** Attribute that is member of the primary key K.`,`**الصفة الأساسية (Prime):** صفة جزء من المفتاح الأساسي K.`],
[`**Full functional dependency:** a FD Y → Z where removal of any attribute from Y means the FD does not hold any more.`,`**الاعتماد الوظيفي الكامل:** اعتماد Y → Z إذا حذفت أي صفة من Y لم يعد الاعتماد صحيحًا.`],
[`FD1: {SSN, PNUMBER} → HOURS (Full FD)`,`FD1: الساعات تحتاج الرقمين معًا ← اعتماد كامل`],
[`FD2: {SSN, PNUMBER} → ENAME (it is called a partial dependency)`,`FD2: الاسم يكفيه SSN وحده (PNUMBER زائد) ← يسمى اعتمادًا جزئيًا`]
],
x:`في EMP_PROJ: Ssn و Pnumber = <b>Prime</b> (المفتاح). Hours و Ename و Pname و Plocation = <b>Non-prime</b>.<br><b>Partial</b> = صفة تعتمد على <b>جزء</b> من المفتاح. 2NF يمنعه. لذلك 2NF يهمّ فقط إذا كان المفتاح من أكثر من عمود.`,
q:[
{k:'def', q:`Define: Second Normal Form (2NF)`, a:`A relation schema R is in 2NF if every non-prime attribute is fully functionally dependent on the primary key (no partial dependency).`, aa:`كل صفة غير أساسية تعتمد على المفتاح كاملًا، لا على جزء منه.`, b:1, p:3, w:`سؤال مراجعة 9`},
{k:'def', q:`Define: Prime attribute`, a:`An attribute that is a member of the primary key K. Example: Ssn and Pnumber in EMP_PROJ.`, aa:`صفة جزء من المفتاح الأساسي.`, b:1, p:2, w:`تعريف صريح`},
{k:'diff', q:`What is the difference between full functional dependency and partial dependency?`, tb:[[`Full functional dependency`,`Partial dependency`],[`Y → Z where removing any attribute from Y means the FD does not hold any more.`,`Z depends on only a part of the key Y (we can remove an attribute and it still holds).`],[`Example: {SSN, PNUMBER} → HOURS`,`Example: {SSN, PNUMBER} → ENAME (SSN → ENAME is enough)`]], aa:`الكامل يحتاج المفتاح كله، والجزئي يكفيه جزء منه.`, b:2, p:3, w:`المثالان متقابلان في نفس السلايد`},
{k:'explain', q:`What undesirable dependencies are avoided when a relation is in 2NF?`, a:`**Partial dependencies:** a non-prime attribute that depends on only a part of the primary key (for example SSN → ENAME in EMP_PROJ, where the key is {SSN, PNUMBER}).`, aa:`الاعتمادات الجزئية: صفة غير أساسية تعتمد على جزء من المفتاح.`, b:2, p:3, w:`سؤال مراجعة 6 بالحرف`}
],
tr:[`جدول مفتاحه عمود واحد وهو في 1NF يكون تلقائيًا في 2NF (لا يوجد «جزء» من المفتاح).`]
},

{n:24, t:`Second Normal Form (cont.): EMP_PROJ → EP1, EP2, EP3`, ta:`الشكل الثاني (تابع): EMP_PROJ ← EP1 و EP2 و EP3`, i:3, img:1,
p:[
[`EMP_PROJ had three FDs:`,`كان في EMP_PROJ ثلاثة اعتمادات:`],
[`- {Ssn, Pnumber} → Hours`,`{Ssn, Pnumber} → Hours`],
[`- Ssn → Ename`,`Ssn → Ename`],
[`- Pnumber → {Pname, Plocation}`,`Pnumber → {Pname, Plocation}`],
[`Becomes three separate relations, one for each dependency.`,`يصير ثلاثة جداول منفصلة، جدول لكل اعتماد.`]
],
x:`طريقة الحل: <b>كل FD يصير جدولًا</b>: الطرف الأيسر = المفتاح، والأيمن = بقية الأعمدة. الجدول ذو المفتاح الكامل الأصلي (EP1) يبقى.`,
fig:'nfEmpProj',
q:[
{k:'nf', q:`Normalize EMP_PROJ (Ssn, Pnumber, Hours, Ename, Pname, Plocation) into 2NF.`, a:`FD1: {Ssn, Pnumber} → Hours (full)\nFD2: Ssn → Ename (partial)\nFD3: Pnumber → {Pname, Plocation} (partial)\nResult:\n- EP1 (Ssn, Pnumber, Hours)\n- EP2 (Ssn, Ename)\n- EP3 (Pnumber, Pname, Plocation)`, aa:`ارسمها مثل الرسمة: الجدول بأسهمه، ثم الجداول الثلاثة والمفاتيح تحتها خط.`, p:3, w:`مثال السلايدات الأساسي لـ 2NF، ومكرر في سلايد 28`, fig:'nfEmpProj'}
]
},

{n:25, t:`Class Exercise 2: PRODUCT into 2NF`, ta:`تمرين صفي 2: تحويل PRODUCT إلى 2NF`, i:3, img:1,
p:[
[`Consider the given relation PRODUCT is already in 1NF, and the FDs given as FD1, FD2 and FD3. Decompose the relation into 2NF.`,`الجدول PRODUCT في 1NF، ولديك الاعتمادات FD1 و FD2 و FD3. جزّئه إلى 2NF.`],
[`FD1: P_ID → {Pname, Description}`,`FD1: رقم المنتج يحدد اسمه ووصفه`],
[`FD2: {P_ID, Order_ID} → Total_Price`,`FD2: المنتج والطلب معًا يحددان السعر الإجمالي`],
[`FD3: Order_ID → Unit`,`FD3: رقم الطلب يحدد الوحدة`]
],
x:`المفتاح {P_ID, Order_ID}. FD1 و FD3 جزئيان (كل واحد على جزء من المفتاح)، فيخرج كل منهما جدولًا، ويبقى FD2 في جدول بالمفتاح الكامل.`,
q:[
{k:'nf', q:`PRODUCT (P_ID, Pname, Description, Order_ID, Unit, Total_Price) is in 1NF with FD1, FD2, FD3. Decompose it into 2NF.`, a:`Key: {P_ID, Order_ID}\nFD1 and FD3 are partial dependencies, FD2 is a full dependency.\n- PROD1 (P_ID, Pname, Description)\n- PROD2 (P_ID, Order_ID, Total_Price)\n- PROD3 (Order_ID, Unit)`, aa:`ثلاثة جداول، جدول لكل FD، والمفاتيح تحتها خط.`, p:3, w:`تمرين صفي محلول في السلايدات؛ نفس نوع سؤال «طبّع الجدول»`, fig:'nfProduct'}
]
},

{n:26, t:`Third Normal Form (3NF): transitive dependency`, ta:`الشكل الطبيعي الثالث: الاعتماد المتعدّي`, i:3,
p:[
[`**Transitive functional dependency:** a FD X → Z that can be derived from two FDs X → Y and Y → Z.`,`**الاعتماد الوظيفي المتعدّي:** اعتماد X → Z يمكن استنتاجه من اعتمادين X → Y و Y → Z.`],
[`**Examples:**`,`**أمثلة:**`],
[`- SSN → DMGRSSN is a transitive FD, since SSN → DNUMBER and DNUMBER → DMGRSSN hold.`,`SSN → DMGRSSN اعتماد متعدٍّ، لأن SSN → DNUMBER و DNUMBER → DMGRSSN صحيحان.`],
[`- SSN → ENAME is non-transitive, since there is no set of attributes X where SSN → X and X → ENAME.`,`SSN → ENAME غير متعدٍّ، لأنه لا توجد صفات X بحيث SSN → X و X → ENAME.`]
],
x:`المتعدّي = الوصول <b>عبر وسيط</b>: الموظف ← قسمه ← مدير القسم. مدير القسم لا يخص الموظف مباشرة، بل يخص القسم.`,
q:[
{k:'def', q:`Define: Transitive functional dependency`, a:`A FD X → Z that can be derived from two FDs X → Y and Y → Z.\nExample: SSN → DMGRSSN, because SSN → DNUMBER and DNUMBER → DMGRSSN.`, aa:`X يحدد Z عن طريق وسيط Y.`, b:1, p:3, w:`تعريف صريح، وأساس سؤال مراجعة 7`}
]
},

{n:27, t:`Third Normal Form (2)`, ta:`الشكل الطبيعي الثالث (2)`, i:3,
p:[
[`A relation schema R is in third normal form (3NF) if it is in 2NF and no non-prime attribute A in R is transitively dependent on the primary key.`,`الجدول R في الشكل الطبيعي الثالث إذا كان في 2NF، ولا توجد صفة غير أساسية A تعتمد اعتمادًا متعديًا على المفتاح الأساسي.`],
[`R can be decomposed into 3NF relations via the process of 3NF normalization.`,`يمكن تجزئة R إلى جداول 3NF بعملية التطبيع إلى 3NF.`],
[`**NOTE:** In X → Y and Y → Z, with X as the primary key, we consider this a problem only if Y is not a candidate key. When Y is a candidate key, there is no problem with the transitive dependency.`,`**ملاحظة:** في X → Y و Y → Z حيث X هو المفتاح الأساسي، تكون مشكلة فقط إذا لم يكن Y مفتاحًا مرشحًا. إذا كان Y مفتاحًا مرشحًا فلا مشكلة.`],
[`- E.g., Consider EMP (SSN, Emp#, Salary). Here, SSN → Emp# → Salary and Emp# is a candidate key.`,`مثال: EMP (SSN, Emp#, Salary). هنا SSN → Emp# → Salary، و Emp# مفتاح مرشح، فلا مشكلة.`]
],
x:`3NF = 2NF + <b>لا صفة غير أساسية تحدد صفة غير أساسية أخرى</b>. الحل: انقل الوسيط Y مع ما يحدده إلى جدول جديد، واترك Y في الجدول الأصلي كمفتاح أجنبي.`,
q:[
{k:'def', q:`Define: Third Normal Form (3NF)`, a:`A relation schema R is in 3NF if it is in 2NF and no non-prime attribute in R is transitively dependent on the primary key.`, aa:`في 2NF، ولا صفة غير أساسية تعتمد على المفتاح عبر وسيط.`, b:1, p:3, w:`سؤال مراجعة 9`},
{k:'explain', q:`What undesirable dependencies are avoided when a relation is in 3NF?`, a:`**Transitive dependencies:** a non-prime attribute that depends on the primary key through another non-prime attribute (X → Y and Y → Z, where Y is not a candidate key).\nExample: SSN → DNUMBER → DMGRSSN.`, aa:`الاعتمادات المتعدية: صفة غير أساسية تحددها صفة غير أساسية أخرى.`, b:2, p:3, w:`سؤال مراجعة 7 بالحرف`},
{k:'diff', q:`What is the difference between 2NF and 3NF?`, tb:[[`2NF`,`3NF`],[`Removes partial dependencies.`,`Removes transitive dependencies.`],[`Every non-prime attribute is fully dependent on the primary key.`,`In 2NF and no non-prime attribute is transitively dependent on the primary key.`],[`Example problem: SSN → ENAME with key {SSN, PNUMBER}.`,`Example problem: SSN → DNUMBER → DMGRSSN.`]], aa:`2NF يمنع الجزئي، و3NF يمنع المتعدّي.`, b:2, p:2, w:`أسئلة مراجعة 6 و7 و9 معًا`}
],
tr:[`الاعتماد المتعدّي <b>ليس مشكلة</b> إذا كان الوسيط Y مفتاحًا مرشحًا (مثال Emp#).`]
},

{n:28, t:`Example: Normalize into 2NF and 3NF (EMP_PROJ, EMP_DEPT)`, ta:`مثال: التطبيع إلى 2NF و 3NF (EMP_PROJ و EMP_DEPT)`, i:3, img:1,
p:[
[`# (a) EMP_PROJ → 2NF normalization → EP1, EP2, EP3.`,`# (أ) EMP_PROJ ← تطبيع 2NF ← EP1 و EP2 و EP3.`],
[`# (b) EMP_DEPT (ENAME, SSN, BDATE, ADDRESS, DNUMBER, DNAME, DMGRSSN) → 3NF normalization → ED1 (ENAME, SSN, BDATE, ADDRESS, DNUMBER) and ED2 (DNUMBER, DNAME, DMGRSSN).`,`# (ب) EMP_DEPT ← تطبيع 3NF ← ED1 (بيانات الموظف + DNUMBER) و ED2 (DNUMBER, DNAME, DMGRSSN).`]
],
x:`الجزء (أ) شرحناه في سلايد 24. الجزء (ب) هو مثال 3NF: Dname و Dmgr_ssn يعتمدان على Dnumber (صفة غير أساسية)، فيخرجان مع Dnumber إلى ED2.`,
fig:'nfEmpDept',
q:[
{k:'nf', q:`Normalize EMP_DEPT (Ename, Ssn, Bdate, Address, Dnumber, Dname, Dmgr_ssn) into 3NF.`, a:`FD1: Ssn → {Ename, Bdate, Address, Dnumber}\nFD2: Dnumber → {Dname, Dmgr_ssn}\nSsn → Dnumber → Dmgr_ssn is a transitive dependency.\nResult:\n- ED1 (Ename, Ssn, Bdate, Address, Dnumber)\n- ED2 (Dnumber, Dname, Dmgr_ssn)`, aa:`المفتاح Ssn، والوسيط Dnumber يخرج مع ما يحدده إلى ED2.`, p:3, w:`مثال السلايدات الأساسي لـ 3NF`, fig:'nfEmpDept'}
]
},

{n:29, t:`Example: Normalize into 2NF and 3NF (LOTS)`, ta:`مثال: التطبيع إلى 2NF و 3NF (جدول LOTS)`, i:2, img:1,
p:[
[`# (a) LOTS (PROPERTY_ID#, COUNTY_NAME, LOT#, AREA, PRICE, TAX_RATE) with FD1–FD4.`,`# (أ) جدول قطع الأراضي LOTS مع الاعتمادات FD1 إلى FD4.`],
[`# (b) 2NF: LOTS1 (PROPERTY_ID#, COUNTY_NAME, LOT#, AREA, PRICE) and LOTS2 (COUNTY_NAME, TAX_RATE).`,`# (ب) 2NF: LOTS1 و LOTS2 (المحافظة ونسبة الضريبة).`],
[`# (c) 3NF: LOTS1A (PROPERTY_ID#, COUNTY_NAME, LOT#, AREA) and LOTS1B (AREA, PRICE).`,`# (ج) 3NF: LOTS1A و LOTS1B (المساحة والسعر).`],
[`# (d) Summary: LOTS (1NF) → LOTS1, LOTS2 (2NF) → LOTS1A, LOTS1B, LOTS2 (3NF).`,`# (د) الملخص: LOTS ← LOTS1 و LOTS2 ← LOTS1A و LOTS1B و LOTS2.`]
],
x:`مثال أصعب لأن فيه مفتاحين مرشحين: Property_id# و {County_name, Lot#}.<br>• <b>2NF</b>: Tax_rate يعتمد على County_name فقط (جزء من المفتاح المرشح) ← LOTS2.<br>• <b>3NF</b>: Area → Price (غير أساسية تحدد غير أساسية) ← LOTS1B.`,
fig:'nfLots',
q:[
{k:'nf', q:`Normalize LOTS into 2NF and 3NF.`, a:`FD1: Property_id# → {County_name, Lot#, Area, Price, Tax_rate}\nFD2: {County_name, Lot#} → {Property_id#, Area, Price, Tax_rate}\nFD3: County_name → Tax_rate (partial on the candidate key)\nFD4: Area → Price (transitive)\n2NF: LOTS1 (Property_id#, County_name, Lot#, Area, Price), LOTS2 (County_name, Tax_rate)\n3NF: LOTS1A (Property_id#, County_name, Lot#, Area), LOTS1B (Area, Price), LOTS2 (County_name, Tax_rate)`, aa:`المهم أن تعرف لماذا خرج كل جدول: Tax_rate جزئي، و Price متعدٍّ.`, p:2, w:`مثال الكتاب في السلايد؛ أطول من EMP_PROJ و EMP_DEPT`, fig:'nfLots'}
]
},

{n:30, t:`Review questions`, ta:`أسئلة المراجعة`, i:2, img:1,
x:`أسئلة الدكتور، وتحت كل سؤال رابط جوابه. أسئلة 8 و10 و11 جوابها هنا مباشرة (جدول الملخص من الكتاب).`,
rq:[
{q:`1. Discuss bottom-up and top-down design methodology.`, a:`ناقش منهجيتي التصميم من الأسفل للأعلى ومن الأعلى للأسفل.`, go:[4]},
{q:`2. Discuss insertion, deletion, and modification anomalies. Why are they considered bad? Illustrate with examples.`, a:`ناقش شذوذات الإضافة والحذف والتعديل، ولماذا هي سيئة، مع أمثلة.`, go:[9]},
{q:`3. Define functional dependency with example.`, a:`عرّف الاعتماد الوظيفي مع مثال.`, go:[12]},
{q:`4. Write down the informal design guideline for relation schema.`, a:`اكتب إرشادات التصميم غير الرسمية.`, go:[5]},
{q:`5. Why do we have NULL values in the relation? What are the demerits of it?`, a:`لماذا توجد NULL؟ وما عيوبها؟`, go:[10]},
{q:`6. What undesirable dependencies are avoided when a relation is in 2NF?`, a:`ما الاعتمادات غير المرغوبة التي يمنعها 2NF؟`, go:[23]},
{q:`7. What undesirable dependencies are avoided when a relation is in 3NF?`, a:`ما الاعتمادات غير المرغوبة التي يمنعها 3NF؟`, go:[27]},
{q:`8. What is multivalued dependency? When does it arise?`, a:`ما الاعتماد متعدد القيم؟ ومتى ينشأ؟ (الجواب تحت)`},
{q:`9. Describe in detail the 1NF, 2NF and also 3NF.`, a:`صف بالتفصيل 1NF و 2NF و 3NF.`, go:[19,23,27]},
{q:`10. Discuss the guideline for 1NF, 2NF and 3NF.`, a:`ناقش قواعد 1NF و 2NF و 3NF. (الجدول تحت)`},
{q:`11. Write the summary of normal form based on primary keys and corresponding normalization.`, a:`اكتب ملخص الأشكال الطبيعية المبنية على المفتاح الأساسي والتطبيع المقابل لكل منها. (الجدول تحت)`}
],
q:[
{k:'nf', q:`Write the summary of normal forms based on primary keys and the corresponding normalization.`, tb:[[`Normal form`,`Test`,`Remedy (normalization)`],[`1NF`,`Relation should have no multivalued attributes or nested relations (only atomic values).`,`Form new relations for each multivalued attribute or nested relation.`],[`2NF`,`For relations where the primary key has several attributes, no non-key attribute should be functionally dependent on a part of the primary key.`,`Decompose and set up a new relation for each partial key with its dependent attributes. Keep a relation with the original primary key and the attributes fully dependent on it.`],[`3NF`,`Relation should not have a non-key attribute functionally determined by another non-key attribute (no transitive dependency on the primary key).`,`Decompose and set up a relation that includes the non-key attributes that determine other non-key attributes.`]], aa:`لكل شكل: الاختبار (كيف أعرف أنه مخالف) والعلاج (كيف أقسّم). هذا الجدول وحده يجيب عن أسئلة 9 و10 و11.`, b:2, p:3, w:`أسئلة مراجعة 10 و11. الجدول من الكتاب (Elmasri، جدول ملخص الأشكال الطبيعية)؛ السلايدات لم تعرضه`},
{k:'def', q:`What is multivalued dependency? When does it arise?`, a:`A multivalued dependency X →→ Y means that one value of X is related to a set of values of Y, and this set does not depend on the other attributes of the relation.\nIt arises when a relation has two or more independent multivalued attributes. Then every value of one attribute must be repeated with every value of the other.\nExample: EMP (Ename, Pname, Dname): an employee works on several projects and has several dependents, and projects and dependents are independent. So Ename →→ Pname and Ename →→ Dname.`, aa:`قيمة X ترتبط بمجموعة قيم من Y لا علاقة لها بباقي الأعمدة. ينشأ عند وجود صفتين متعددتي القيم مستقلتين في جدول واحد (مشاريع الموظف وأبناؤه).`, b:2, p:1, w:`سؤال مراجعة 8، لكنه غير مشروح في السلايدات إطلاقًا (من الكتاب، فصل 4NF)`}
]
}
]});
