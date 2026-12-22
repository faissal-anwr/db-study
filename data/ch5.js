DB.ch({
id:'ch5', no:5, tab:'ش5', short:'الجبر العلائقي', pdf:'Relational Algebra ch 5.pdf',
t:'Relational Algebra', ta:'الجبر العلائقي',
intro:`شابتر قصير وكل أسئلته مباشرة: عرّف الجبر العلائقي، ارسم التصنيف، اشرح SELECT و PROJECT، الفرق بين الأحادية والثنائية، توافق الاتحاد، واكتب استعلامات σ و π وحوّلها إلى SQL، وارسم ناتج ∪ و ∩ و −. كل حلول أسئلة الدكتور هنا مكتوبة بالرموز.`,
slides:[
{n:1, t:`Chapter 5: Relational Algebra`, ta:`الشابتر 5: الجبر العلائقي`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Overview`, ta:`نظرة عامة (فهرس الشابتر)`, i:0, skip:`فهرس الشابتر فقط: SELECT و PROJECT، ثم UNION و INTERSECTION و MINUS، ثم CARTESIAN PRODUCT.`},

{n:3, t:`Relational Algebra`, ta:`الجبر العلائقي`, i:3,
p:[
[`In this chapter we discuss the formal languages for the relational model: the Relational Algebra.`,`في هذا الفصل نناقش اللغات الرسمية للنموذج العلائقي: الجبر العلائقي.`],
[`**Definition:** The basic set of operations for the relational model is the relational algebra. These operations enable a user to specify basic retrieval requests as relational algebra expressions (Query).`,`**التعريف:** المجموعة الأساسية من العمليات للنموذج العلائقي هي الجبر العلائقي. هذه العمليات تمكّن المستخدم من تحديد طلبات الاسترجاع الأساسية على شكل تعابير جبر علائقي (استعلام).`],
[`Example RA expressions:`,`أمثلة على تعابير الجبر العلائقي:`],
[`$σ_{Dno=4 AND Salary>25000}(EMPLOYEE)
π_{Lname, Fname, Dno}(EMPLOYEE)
σ_{(Dno=4 AND Salary>25000) OR (Dno=5 AND Salary>40000)}(EMPLOYEE)`,`الأول: الموظفون في القسم 4 وراتبهم أكثر من 25000. الثاني: الاسم الأخير والأول ورقم القسم لكل الموظفين. الثالث: (قسم 4 وراتب فوق 25000) أو (قسم 5 وراتب فوق 40000).`]
],
x:`الجبر العلائقي = «رياضيات الجداول»: عمليات تأخذ جدولًا (أو جدولين) وتُخرج جدولًا جديدًا. هو الأساس الذي بُنيت عليه SQL.<br><b>σ</b> (سيقما) = اختر صفوفًا. <b>π</b> (باي) = اختر أعمدة. الشرط أو قائمة الأعمدة تُكتب صغيرة تحت الرمز.`,
q:[
{k:'def', q:`Define Relational Algebra.`, a:`The basic set of operations for the relational model. These operations enable a user to specify basic retrieval requests as relational algebra expressions (queries).`, aa:`المجموعة الأساسية من العمليات للنموذج العلائقي، تسمح للمستخدم بكتابة طلبات الاسترجاع كتعابير (استعلامات).`, b:1, p:3, w:`سؤال مراجعة 1`},
{k:'explain', q:`Why do we need Relational Algebra for DBMS?`, a:`1. It gives a formal foundation for relational model operations.\n2. It is used as a basis for implementing and optimizing queries in the RDBMS (query processing and optimization).\n3. Some of its concepts are used in the SQL standard query language.`, aa:`1. أساس رسمي لعمليات النموذج العلائقي. 2. أساس لتنفيذ الاستعلامات وتحسينها داخل الـ DBMS. 3. بعض مفاهيمه موجودة في SQL.`, b:2, p:3, w:`سؤال مراجعة 1. السلايدات لم تجب عن «لماذا»؛ الجواب من الكتاب (Elmasri، بداية فصل Relational Algebra)`}
]
},

{n:4, t:`Relational Algebra Operations Taxonomy`, ta:`تصنيف عمليات الجبر العلائقي`, i:3, img:1,
p:[[`# Relational Algebra Operations → Relational Database operations (SELECT, PROJECT: unary; JOIN: binary) and Set operations (UNION, INTERSECTION, SET DIFFERENCE, CARTESIAN PRODUCT: binary).`,`# عمليات الجبر العلائقي ← عمليات قواعد البيانات العلائقية (SELECT و PROJECT أحادية، JOIN ثنائية) وعمليات المجموعات (الاتحاد، التقاطع، الفرق، الضرب الديكارتي: ثنائية).`]],
fig:'taxo',
x:`احفظها كشجرة بفرعين:<br>• <b>Relational Database operations</b> (Extended): SELECT و PROJECT (<b>Unary</b>)، و JOIN (<b>Binary</b>).<br>• <b>Set operations</b> (Traditional): UNION، INTERSECTION، SET DIFFERENCE، CARTESIAN PRODUCT (كلها <b>Binary</b>).`,
q:[
{k:'draw', q:`Illustrate diagrammatically the taxonomy (classification) of relational algebra operations.`, a:`Draw it as below.`, aa:`ارسم الشجرة: الجذر ثم الفرعان، واكتب Unary و Binary بجانب كل مجموعة.`, p:3, w:`سؤال مراجعة 2 بالحرف`, fig:'taxo'},
{k:'list', q:`List the operations of relational algebra and the purpose of each.`, a:`- **SELECT (σ):** chooses the rows (tuples) that satisfy a condition.\n- **PROJECT (π):** chooses certain columns and removes the other columns (and duplicates).\n- **UNION (∪):** all tuples in R or in S or in both.\n- **INTERSECTION (∩):** tuples that are in both R and S.\n- **SET DIFFERENCE / MINUS (−):** tuples in R but not in S.\n- **CARTESIAN PRODUCT (×):** combines every tuple of R with every tuple of S.\n- **JOIN:** combines related tuples from two relations.`, aa:`كل عملية وما تفعله في سطر واحد.`, b:2, p:3, w:`سؤال مراجعة 3. كل الأغراض من السلايدات ما عدا JOIN (من الكتاب، لأن السلايدات ذكرت اسمها فقط)`}
],
tr:[`SELECT و PROJECT <b>أحادية</b> (Unary). JOIN <b>ثنائية</b> رغم أنها في نفس الفرع معهما.`, `CARTESIAN PRODUCT من <b>Set operations</b> وهي ثنائية.`]
},

{n:5, t:`Unary Relational Operations: SELECT and PROJECT`, ta:`العمليات الأحادية: SELECT و PROJECT`, i:3,
p:[
[`**The SELECT Operation:**`,`**عملية الاختيار SELECT:**`],
[`SELECT and PROJECT are unary operations because they operate on single relation.`,`SELECT و PROJECT عمليات أحادية لأنها تعمل على علاقة (جدول) واحدة.`],
[`The SELECT operation is used to choose a subset of the tuples from a relation that satisfies a selection condition.`,`عملية SELECT تُستخدم لاختيار مجموعة جزئية من صفوف العلاقة التي تحقق شرط الاختيار.`],
[`The SELECT operation can also be visualized as a horizontal partition of the relation into two sets.`,`ويمكن تصوّر عملية SELECT كتقسيم أفقي للعلاقة إلى مجموعتين.`],
[`**Syntax:** Select <table_name> where <condition>`,`**الصيغة:** اختر <اسم_الجدول> حيث <الشرط>`],
[`- (The <condition> must involve only columns from the mentioned table)`,`(الشرط يجب أن يستخدم أعمدة من الجدول المذكور فقط)`]
],
x:`<b>أفقي</b> لأنها تقص الجدول بالعرض: تأخذ صفوفًا كاملة (بكل أعمدتها) وتترك الباقي. مجموعتان = الصفوف التي تحقق الشرط، والتي لا تحققه.`,
q:[
{k:'def', q:`Define the SELECT operation.`, a:`A unary operation used to choose a subset of the tuples from a relation that satisfies a selection condition. It is a horizontal partition of the relation.\nExample: σ_{Dno=5}(EMPLOYEE)`, aa:`عملية أحادية تختار الصفوف التي تحقق شرطًا، وهي تقسيم أفقي.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`Differentiate unary and binary relational algebra operations with example.`, tb:[[`Unary operations`,`Binary operations`],[`Operate on a single relation.`,`Operate on two relations.`],[`SELECT (σ), PROJECT (π).`,`UNION, INTERSECTION, SET DIFFERENCE, CARTESIAN PRODUCT, JOIN.`],[`Example: σ_{Dno=5}(EMPLOYEE)`,`Example: STUDENT ∪ INSTRUCTOR`]], aa:`الأحادية على جدول واحد، والثنائية على جدولين.`, b:2, p:3, w:`سؤال مراجعة 5 بالحرف`}
]
},

{n:6, t:`Example: SELECT operation`, ta:`مثال: عملية SELECT`, i:3, img:1,
p:[
[`We can write this in Relational algebra expression:`,`يمكن كتابة ذلك بتعبير جبر علائقي:`],
[`$σ_{<condition>}(table_name)`,`σ ثم الشرط تحتها، ثم اسم الجدول بين قوسين.`],
[`[Where σ is "Phi"]`,`[حيث σ تُسمى «Phi» كما في السلايد، واسمها الصحيح Sigma]`],
[`**Example:** Display those Employee who are working in department number 5.`,`**مثال:** اعرض الموظفين الذين يعملون في القسم رقم 5.`],
[`$σ_{Dno=5}(EMPLOYEE)`,`الناتج: Franklin Wong و Ramesh Narayan (صفّان من الجدول، بكل أعمدتهما).`],
[`# Result: a subset of the EMPLOYEE relation.`,`# الناتج: مجموعة جزئية من علاقة EMPLOYEE.`]
],
x:`طريقة الكتابة في الورقة: اكتب <b>σ</b>، وتحتها مباشرة الشرط بخط صغير، ثم اسم الجدول بين قوسين.`,
tr:[`الرمز σ اسمه الصحيح <b>Sigma</b>؛ السلايد كتبه «Phi» بالخطأ. π اسمه Pi (السلايد: «Pie»).`]
},

{n:7, t:`SELECT operation with comparison and Boolean operators`, ta:`SELECT مع عوامل المقارنة والعوامل المنطقية`, i:2, img:1,
p:[
[`SELECT operation with comparison operators (=, <, ≤, >, ≥, ≠), and Boolean operators (and, or, not) form a general selection condition.`,`عملية SELECT مع عوامل المقارنة (=، <، ≤، >، ≥، ≠) والعوامل المنطقية (and, or, not) تكوّن شرط اختيار عام.`],
[`**Eg:** Select the tuples for all employees who either work in department 4 and make over $25,000 per year, or work in department 5 and make over $40,000:`,`**مثال:** اختر صفوف كل الموظفين الذين إما يعملون في القسم 4 وراتبهم فوق 25,000 سنويًا، أو يعملون في القسم 5 وراتبهم فوق 40,000:`],
[`$σ_{(Dno=4 AND Salary>25000) OR (Dno=5 AND Salary>40000)}(EMPLOYEE)`,`الناتج في السلايد: Franklin (قسم 5، راتب 41000) و Jennifer (قسم 4، راتب 43000). Ramesh خرج لأن راتبه 38000.`],
[`# Output: subset tuples of relation Employee.`,`# الناتج: مجموعة جزئية من صفوف علاقة Employee.`]
],
x:`ضع الأقواس حول كل جزء مركّب كما في المثال، لأن AND و OR معًا بدون أقواس قد تغيّر المعنى.`
},

{n:8, t:`SELECT operation corresponds to the SQL query`, ta:`SELECT في الجبر يقابلها في SQL`, i:3,
p:[
[`In SQL, the SELECT condition is typically specified in the WHERE clause of a query.`,`في SQL، شرط SELECT يُكتب عادة في جملة WHERE في الاستعلام.`],
[`For example, the following operation:`,`مثلًا، العملية التالية:`],
[`$σ_{Dno=4 AND Salary>25000}(EMPLOYEE)`,`اختر الموظفين في القسم 4 وراتبهم فوق 25000.`],
[`would correspond to the following SQL query:`,`تقابل استعلام SQL التالي:`],
[`$SELECT * FROM EMPLOYEE WHERE Dno=4 AND Salary>25000;`,`* = كل الأعمدة (لأن σ لا تحذف أعمدة)، والشرط ذهب إلى WHERE.`]
],
x:`قاعدة التحويل: <b>σ ← WHERE</b>، ومعها <b>SELECT *</b> لأن σ تُرجع كل الأعمدة.`,
tr:[`SELECT في الجبر (σ) ≠ SELECT في SQL. σ تقابل <b>WHERE</b>. أما جملة SELECT في SQL فتقابل <b>π</b>.`]
},

{n:9, t:`The PROJECT Operation`, ta:`عملية الإسقاط PROJECT`, i:3,
p:[
[`The PROJECT operation selects certain columns from the table and discards the other columns.`,`عملية PROJECT تختار أعمدة معيّنة من الجدول وتتخلص من بقية الأعمدة.`],
[`If we are interested in only certain attributes of a relation, we use the PROJECT operation to project the relation over these attributes only.`,`إذا كنا مهتمين بصفات معيّنة فقط من العلاقة، نستخدم PROJECT لإسقاط العلاقة على هذه الصفات فقط.`],
[`Therefore, the result of the PROJECT operation can be visualized as a vertical partition of the relation into two relations.`,`لذلك يمكن تصوّر ناتج PROJECT كتقسيم عمودي للعلاقة إلى علاقتين.`],
[`The PROJECT operation removes any duplicate tuples, so the result of the PROJECT operation is a set of distinct tuples.`,`عملية PROJECT تحذف أي صفوف مكررة، لذلك ناتجها مجموعة صفوف مختلفة (بلا تكرار).`]
],
x:`<b>عمودي</b> لأنها تقص الجدول بالطول: تأخذ أعمدة وتترك الباقي. وإذا صار عندك صفّان متطابقان بعد حذف الأعمدة، يبقى واحد فقط.`,
q:[
{k:'def', q:`Define the PROJECT operation.`, a:`A unary operation that selects certain columns from the table and discards the other columns. It is a vertical partition of the relation, and it removes duplicate tuples.\nExample: π_{Fname, Lname}(EMPLOYEE)`, aa:`عملية أحادية تختار أعمدة وتحذف الباقي، تقسيم عمودي، وتحذف التكرار.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`What is the difference between the SELECT and PROJECT operations?`, tb:[[`SELECT (σ)`,`PROJECT (π)`],[`Chooses rows (tuples) that satisfy a condition.`,`Chooses certain columns (attributes).`],[`Horizontal partition.`,`Vertical partition.`],[`In SQL: the WHERE clause.`,`In SQL: the SELECT clause (with DISTINCT).`],[`Example: σ_{Dno=5}(EMPLOYEE)`,`Example: π_{Sex, Salary}(EMPLOYEE)`]], aa:`σ صفوف (أفقي، WHERE). π أعمدة (عمودي، SELECT DISTINCT).`, b:2, p:3, w:`سؤال مراجعة 4 يطلب شرحهما معًا، والسلايدات تقابل بينهما (أفقي/عمودي)`}
],
tr:[`PROJECT <b>تحذف التكرار</b>. SELECT لا تحتاج لذلك لأنها تأخذ صفوفًا كاملة من الجدول.`]
},

{n:10, t:`Example: PROJECT Operation`, ta:`مثال: عملية PROJECT`, i:3, img:1,
p:[
[`**Syntax:** π_{<attribute list>}(R)`,`**الصيغة:** π ثم قائمة الصفات تحتها، ثم اسم العلاقة.`],
[`$a. π_{Lname, Fname, Dno}(EMPLOYEE)`,`الناتج 3 صفوف: Wong Franklin 5، Wallace Jennifer 4، Narayan Ramesh 5.`],
[`$b. π_{Sex, Salary}(EMPLOYEE)`,`الناتج صفّان فقط: (F, 43000) و (M, 38000).`],
[`# Duplicate elimination. [Where π is "Pie"]`,`# حذف التكرار. [حيث π تُسمى «Pie»]`]
],
x:`في المثال (b): Franklin و Ramesh كلاهما M براتب 38000 في جدول هذا السلايد، فصار عندنا (M, 38000) مرتين ← تبقى مرة واحدة. لذلك الناتج صفّان لا ثلاثة.`
},

{n:11, t:`PROJECT operation corresponds to the SQL query`, ta:`PROJECT في الجبر يقابلها في SQL`, i:3,
p:[
[`In SQL, the PROJECT attribute list is specified in the SELECT clause of a query.`,`في SQL، قائمة صفات PROJECT تُكتب في جملة SELECT في الاستعلام.`],
[`For example, the following operation:`,`مثلًا، العملية التالية:`],
[`$π_{Sex, Salary}(EMPLOYEE)`,`أسقط الجنس والراتب من جدول الموظفين.`],
[`would correspond to the following SQL query:`,`تقابل استعلام SQL التالي:`],
[`$SELECT DISTINCT Sex, Salary FROM EMPLOYEE;`,`DISTINCT لحذف التكرار، مثل π تمامًا.`],
[`# Output with duplicate elimination: (F, 43000), (M, 38000).`,`# الناتج بعد حذف التكرار: (F, 43000) و (M, 38000).`]
],
x:`قاعدة التحويل: <b>π ← SELECT DISTINCT</b> + قائمة الأعمدة. ولو فيه σ داخلها: الشرط يذهب إلى WHERE.`,
tr:[`بدون DISTINCT لا يكون استعلام SQL مطابقًا لـ π، لأن SQL لا تحذف التكرار تلقائيًا.`]
},

{n:12, t:`Relational Algebra Operations from Set Theory: UNION, INTERSECTION, MINUS`, ta:`عمليات من نظرية المجموعات: الاتحاد، التقاطع، الفرق`, i:3,
p:[
[`UNION, INTERSECTION, and SET DIFFERENCE (also called MINUS or EXCEPT) set theoretic operations are used to merge the elements of two sets.`,`عمليات المجموعات: الاتحاد، التقاطع، والفرق (ويسمى أيضًا MINUS أو EXCEPT) تُستخدم لدمج عناصر مجموعتين.`],
[`These are binary operations, because these are applied to two sets (of tuples).`,`هذه عمليات ثنائية لأنها تُطبَّق على مجموعتين (من الصفوف).`],
[`When these operations are applied to the two relations, the relations must have the same type of tuples; this condition has been called **union compatibility** or **type compatibility**.`,`عند تطبيقها على علاقتين، يجب أن يكون للعلاقتين نفس نوع الصفوف؛ ويسمى هذا الشرط **توافق الاتحاد** أو **توافق النوع**.`],
[`It means, R(A1, A2, ..., An) and S(B1, B2, ..., Bn) are union compatible, if these two relations have the same number of attributes and each corresponding pair of attributes has the same domain.`,`أي أن R(A1..An) و S(B1..Bn) متوافقتان إذا كان لهما نفس عدد الصفات، وكل زوج متقابل من الصفات له نفس النطاق (نوع القيم).`]
],
x:`شرطان فقط: <b>1) نفس عدد الأعمدة</b>. <b>2) كل عمود ونظيره بنفس النوع</b> (الأول مع الأول، الثاني مع الثاني...). أسماء الأعمدة لا يلزم أن تتطابق: STUDENT(Fn, Ln) و INSTRUCTOR(Fname, Lname) متوافقتان.`,
q:[
{k:'def', q:`What is union compatibility?`, a:`Two relations R(A1, ..., An) and S(B1, ..., Bn) are union compatible if they have the same number of attributes and each corresponding pair of attributes has the same domain.`, aa:`نفس عدد الصفات، وكل صفتين متقابلتين لهما نفس النطاق.`, b:1, p:3, w:`سؤال مراجعة 8`},
{k:'explain', q:`Why do the UNION, INTERSECTION, and SET DIFFERENCE operations require that the relations be union compatible?`, a:`Because these operations merge or compare the tuples of the two relations, so both relations must have the same type of tuples. Then each tuple in the result is a valid tuple with the same attributes.`, aa:`لأنها تدمج أو تقارن صفوف الجدولين، فلازم تكون الصفوف من نفس النوع حتى يكون الناتج جدولًا صحيحًا.`, b:2, p:3, w:`سؤال مراجعة 8 (الجزء الثاني)`}
],
tr:[`SET DIFFERENCE = MINUS = EXCEPT (ثلاثة أسماء لنفس العملية).`, `توافق الاتحاد لا يشترط تطابق <b>أسماء</b> الأعمدة، بل عددها ونطاقها.`]
},

{n:13, t:`UNION Operation`, ta:`عملية الاتحاد UNION`, i:3, img:1,
p:[
[`**UNION:** The result of this operation, denoted by R ∪ S, is a relation that includes all tuples that are either in R or in S or in both R and S. Duplicate tuples are eliminated.`,`**الاتحاد:** ناتج هذه العملية، ويُرمز له R ∪ S، علاقة تحتوي كل الصفوف الموجودة في R أو في S أو في كليهما. والصفوف المكررة تُحذف.`],
[`# (a) Two union-compatible relations. (b) STUDENT ∪ INSTRUCTOR.`,`# (أ) علاقتان متوافقتان. (ب) STUDENT ∪ INSTRUCTOR.`]
],
fig:'union',
x:`كل الطلاب + كل المحاضرين، ومن هو طالب ومحاضر معًا (Susan Yao و Ramesh Shah) يظهر مرة واحدة.`,
q:[
{k:'explain', q:`Explain the UNION, INTERSECTION and SET DIFFERENCE (MINUS) operations with example.`, a:`- **UNION (R ∪ S):** all tuples that are in R or in S or in both. Duplicates are eliminated.\n- **INTERSECTION (R ∩ S):** all tuples that are in both R and S.\n- **SET DIFFERENCE (R − S):** all tuples that are in R but not in S.\nExample: STUDENT ∪ INSTRUCTOR gives all students and instructors; STUDENT ∩ INSTRUCTOR gives people who are both (Susan Yao, Ramesh Shah); STUDENT − INSTRUCTOR gives students who are not instructors.`, aa:`الاتحاد: الكل بلا تكرار. التقاطع: المشترك. الفرق: الموجود في الأول وليس في الثاني. واذكر شرط التوافق.`, b:2, p:3, w:`سؤال مراجعة 6 بالحرف`}
]
},

{n:14, t:`INTERSECTION Operation`, ta:`عملية التقاطع INTERSECTION`, i:3, img:1,
p:[
[`**INTERSECTION:** The result of this operation, denoted by R ∩ S, is a relation that includes all tuples that are in both R and S.`,`**التقاطع:** ناتج هذه العملية، ويُرمز له R ∩ S، علاقة تحتوي كل الصفوف الموجودة في R و S معًا.`],
[`# (c) STUDENT ∩ INSTRUCTOR.`,`# (ج) STUDENT ∩ INSTRUCTOR.`]
],
fig:'inter',
x:`فقط من يظهر في الجدولين: Susan Yao و Ramesh Shah.`
},

{n:15, t:`SET DIFFERENCE (or MINUS) Operation`, ta:`عملية الفرق SET DIFFERENCE (أو MINUS)`, i:3, img:1,
p:[
[`**SET DIFFERENCE (or MINUS):** The result of this operation, denoted by R − S, is a relation that includes all tuples that are in R but not in S.`,`**الفرق (أو MINUS):** ناتج هذه العملية، ويُرمز له R − S، علاقة تحتوي كل الصفوف الموجودة في R وليست في S.`],
[`# (d) STUDENT − INSTRUCTOR. (e) INSTRUCTOR − STUDENT.`,`# (د) STUDENT − INSTRUCTOR. (هـ) INSTRUCTOR − STUDENT.`]
],
fig:'minus',
x:`احذف من الجدول الأول كل من يظهر في الثاني. لاحظ أن الترتيب يغيّر الناتج: STUDENT − INSTRUCTOR فيه 5 صفوف، و INSTRUCTOR − STUDENT فيه 3.`,
tr:[`R − S ≠ S − R. أما R ∪ S = S ∪ R و R ∩ S = S ∩ R.`]
},

{n:16, t:`The CARTESIAN PRODUCT (CROSS PRODUCT) Operation`, ta:`عملية الضرب الديكارتي (الضرب التقاطعي)`, i:3,
p:[
[`CARTESIAN PRODUCT operation, also known as CROSS PRODUCT or CROSS JOIN, which is denoted by ×.`,`عملية الضرب الديكارتي، وتُعرف أيضًا بالضرب التقاطعي أو CROSS JOIN، ويُرمز لها ×.`],
[`This is also a binary set operation, but the relations on which it is applied do not have to be union compatible.`,`وهي أيضًا عملية مجموعات ثنائية، لكن العلاقتين اللتين تُطبَّق عليهما لا يلزم أن تكونا متوافقتين.`],
[`It is used between two set of ordered pair.`,`تُستخدم بين مجموعتين لتكوين أزواج مرتّبة.`],
[`In general, the CARTESIAN PRODUCT operation applied by itself is generally meaningless.`,`بشكل عام، الضرب الديكارتي وحده بلا معنى غالبًا.`],
[`It is mostly useful when followed by a selection that matches values of attributes coming from the component relations.`,`ويكون مفيدًا غالبًا عندما يتبعه اختيار (σ) يطابق قيم الصفات القادمة من العلاقتين.`]
],
x:`× = كل صف من الأول مع <b>كل</b> صف من الثاني. عدد صفوف الناتج = صفوف الأول × صفوف الثاني، وأعمدته = أعمدة الأول + أعمدة الثاني.<br>«بلا معنى وحده» لأنه يربط علي بتخصص زويا أيضًا. نتبعه بـ σ (مثل STUDENT.SID = MAJOR.SID) لنبقي الأزواج الصحيحة فقط.`,
q:[
{k:'explain', q:`Explain the relational algebra binary operation CARTESIAN PRODUCT (×) with example.`, a:`CARTESIAN PRODUCT (also CROSS PRODUCT or CROSS JOIN), denoted by ×, combines every tuple of R with every tuple of S. The relations do not have to be union compatible. By itself it is generally meaningless; it is useful when followed by a SELECT that matches attribute values from the two relations.\nExample: R1 = {1, 2}, R2 = {a, b, c}\nR1 × R2 = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)}\nSQL: SELECT * FROM STUDENT CROSS JOIN MAJOR;`, aa:`كل صف مع كل صف، لا يحتاج توافقًا، ومفيد بعده σ. المثال من السلايد التالي.`, b:2, p:3, w:`سؤال مراجعة 7 بالحرف`}
],
tr:[`الضرب الديكارتي <b>لا يحتاج</b> توافق الاتحاد، بعكس ∪ و ∩ و −.`]
},

{n:17, t:`The CARTESIAN PRODUCT: ordered pairs`, ta:`الضرب الديكارتي: الأزواج المرتّبة`, i:3, img:1,
p:[
[`Let: R1 = {1, 2} and R2 = {a, b, c}`,`لنفترض: R1 = {1, 2} و R2 = {a, b, c}`],
[`$R1 × R2 = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)}
R2 × R1 = {(a,1), (a,2), (b,1), (b,2), (c,1), (c,2)}`,`كل عنصر من الأولى مع كل عنصر من الثانية. 2 × 3 = 6 أزواج في كل حالة.`],
[`Hence, R1 × R2 ≠ R2 × R1`,`إذن R1 × R2 ≠ R2 × R1`]
],
x:`النتيجتان فيهما نفس عدد الأزواج، لكن <b>الترتيب داخل الزوج</b> مختلف: (1,a) ليست (a,1). لهذا الضرب الديكارتي ليس تبديليًا.`,
tr:[`R1 × R2 ≠ R2 × R1 (حسب السلايد) لأن الأزواج مرتّبة.`]
},

{n:18, t:`CARTESIAN PRODUCT Operation: STUDENT × MAJOR`, ta:`الضرب الديكارتي: STUDENT × MAJOR`, i:2, img:1,
p:[
[`# STUDENT (3 rows) × MAJOR (3 rows) = 9 rows.`,`# STUDENT (3 صفوف) × MAJOR (3 صفوف) = 9 صفوف.`],
[`Cartesian product would correspond to the following SQL query:`,`الضرب الديكارتي يقابل استعلام SQL التالي:`],
[`$SELECT * FROM Student CROSS JOIN Major;`,`اعرض كل الأعمدة من ضرب الجدولين.`]
],
fig:'cross',
x:`لاحظ: الصحيح فقط 3 صفوف (التي فيها SID متساوٍ: 10 مع 10، 11 مع 11، 12 مع 12). الستة الباقية بلا معنى. لذلك نكتب بعدها σ بالشرط STUDENT.SID = MAJOR.SID.`
},

{n:19, t:`Review questions (1–8)`, ta:`أسئلة المراجعة (1–8)`, i:2, img:1,
x:`أسئلة الدكتور، وتحت كل سؤال رابط جوابه.`,
rq:[
{q:`1. Define Relational Algebra. Why do we need Relation Algebra for DBMS?`, a:`عرّف الجبر العلائقي. لماذا نحتاجه في الـ DBMS؟`, go:[3]},
{q:`2. Illustrate diagrammatically the taxonomy (classification) of relation algebra operations.`, a:`ارسم تصنيف عمليات الجبر العلائقي.`, go:[4]},
{q:`3. List the operations of relational algebra and the purpose of each.`, a:`عدّد عمليات الجبر العلائقي وغرض كل منها.`, go:[4]},
{q:`4. Explain unary relation operations: SELECT and PROJECT with example.`, a:`اشرح العمليات الأحادية SELECT و PROJECT مع مثال.`, go:[5,9]},
{q:`5. Differentiate unary and binary relational algebra operations with example.`, a:`فرّق بين العمليات الأحادية والثنائية مع مثال.`, go:[5]},
{q:`6. Explain relational algebra binary operations: UNION, INTERSECTION, SET DIFFERENCE (or MINUS) with example.`, a:`اشرح الاتحاد والتقاطع والفرق مع مثال.`, go:[13]},
{q:`7. Explain relational algebra binary operations: CARTESIAN PRODUCT (×) with example.`, a:`اشرح الضرب الديكارتي مع مثال.`, go:[16]},
{q:`8. What is union compatibility? Why do the UNION, INTERSECTION, and SET DIFFERENCE operations require that the relations on which they are applied be union compatible?`, a:`ما توافق الاتحاد؟ ولماذا تشترطه هذه العمليات؟`, go:[12]}
]
},

{n:20, t:`Review questions (9–10): write RA queries`, ta:`أسئلة المراجعة (9–10): اكتب استعلامات جبر علائقي`, i:3, img:1,
p:[
[`9. Use above relation EMPLOYEE and write the relational algebra query.`,`9. استخدم علاقة EMPLOYEE أعلاه واكتب استعلام الجبر العلائقي.`],
[`- a. Retrieve the records from EMPLOYEE whose department is 4.`,`أ. استرجع سجلات الموظفين الذين قسمهم 4.`],
[`- b. Select the tuples where salary > 40000.`,`ب. اختر الصفوف التي راتبها أكثر من 40000.`],
[`- c. Retrieve the records of all employee who are Male and work for department number 5.`,`ج. استرجع سجلات كل الموظفين الذكور الذين يعملون في القسم 5.`],
[`10. Use above relation EMPLOYEE and write the relational algebra query.`,`10. استخدم علاقة EMPLOYEE أعلاه واكتب استعلام الجبر العلائقي.`],
[`- a. List each employee's First name, Last name and salary.`,`أ. اعرض الاسم الأول والأخير والراتب لكل موظف.`],
[`- b. List First name, Last name and salary of all employees who work in department number 5.`,`ب. اعرض الاسم الأول والأخير والراتب لكل الموظفين في القسم 5.`]
],
x:`كيف تعرف أي رمز تستخدم؟ «Retrieve the records / Select the tuples» = صفوف كاملة ← <b>σ</b>. «List first name, last name...» = أعمدة ← <b>π</b>. وإذا فيه أعمدة + شرط ← <b>π خارج σ</b>.`,
q:[
{k:'ra', q:`Q9: write the relational algebra queries (a, b, c).`, code:`a. σ_{Dno=4}(EMPLOYEE)
b. σ_{Salary>40000}(EMPLOYEE)
c. σ_{Sex='M' AND Dno=5}(EMPLOYEE)`, aa:`النواتج على جدول السلايد: (أ) Jennifer. (ب) Jennifer فقط، لأن راتب Franklin هو 40000 بالضبط وليس أكبر. (ج) Franklin و Ramesh.`, p:3, w:`سؤال مراجعة 9، والحل بنفس صيغة أمثلة السلايدات 6-7`},
{k:'ra', q:`Q10: write the relational algebra queries (a, b).`, code:`a. π_{Fname, Lname, Salary}(EMPLOYEE)
b. π_{Fname, Lname, Salary}(σ_{Dno=5}(EMPLOYEE))`, aa:`في (ب) نختار الصفوف أولًا بـ σ (داخل القوس)، ثم نأخذ الأعمدة بـ π (خارجها). الناتج: Franklin Wong 40000 و Ramesh Narayan 38000.`, p:3, w:`سؤال مراجعة 10`}
]
},

{n:21, t:`Review questions (11–12): RA to SQL, GRADEBOOK`, ta:`أسئلة المراجعة (11–12): من الجبر إلى SQL، وسجل الدرجات`, i:3, img:1,
p:[
[`11. Convert the given below relational algebra operation into relational query.`,`11. حوّل عمليات الجبر العلائقي التالية إلى استعلامات (SQL).`],
[`$a. σ_{Dno=4}(EMPLOYEE)
b. σ_{Salary > 30,000}(EMPLOYEE)
c. σ_{(Dno=4 AND Salary > 30,000)}(EMPLOYEE)
d. π_{Ssn, Fname, Bdate}(σ_{Salary>39000}(EMPLOYEE))
e. π_{Fname, Lname, Salary}(σ_{Dno=5}(EMPLOYEE))`,`خمس عمليات: ثلاث σ فقط، واثنتان π مع σ.`],
[`12. Consider the following GRADEBOOK relational schema describing the data for a grade book of a particular instructor.`,`12. لديك مخطط GRADEBOOK التالي الذي يصف بيانات سجل درجات لمحاضر معيّن.`],
[`$CATALOG(Cno, Ctitle)
STUDENTS(Sid, Fname, Lname, Minit)
COURSES(Term, Sec_no, Cno, A, B, C, D)
ENROLLS(Sid, Term, Sec_no)`,`فهرس المقررات (رقم، عنوان)، الطلاب، الشُّعب المطروحة في كل فصل، وتسجيل الطلاب في الشُّعب.`],
[`- a. Retrieve the names of students enrolled in the Automata class during the fall 2009 term.`,`أ. استرجع أسماء الطلاب المسجلين في مقرر Automata في فصل خريف 2009.`],
[`- b. Retrieve the Sid values of students who have enrolled in CSc226 and CSc227.`,`ب. استرجع أرقام الطلاب الذين سجلوا في CSc226 و CSc227 معًا.`]
],
x:`التحويل لـ SQL بقاعدتين: <b>σ ← WHERE</b>، <b>π ← SELECT DISTINCT</b>. ولا يوجد π؟ اكتب SELECT *.`,
q:[
{k:'sql', q:`Q11: convert the relational algebra operations into SQL queries.`, code:`a. SELECT * FROM EMPLOYEE WHERE Dno = 4;
b. SELECT * FROM EMPLOYEE WHERE Salary > 30000;
c. SELECT * FROM EMPLOYEE WHERE Dno = 4 AND Salary > 30000;
d. SELECT DISTINCT Ssn, Fname, Bdate FROM EMPLOYEE WHERE Salary > 39000;
e. SELECT DISTINCT Fname, Lname, Salary FROM EMPLOYEE WHERE Dno = 5;`, aa:`DISTINCT في (د) و(هـ) لأن π تحذف التكرار (سلايد 11). اكتب 30000 بدون فاصلة في SQL.`, p:3, w:`سؤال مراجعة 11، والقاعدة من السلايدين 8 و11`},
{k:'ra', q:`Q12: GRADEBOOK queries (a, b).`, code:`a.
AUTO ← σ_{Ctitle='Automata'}(CATALOG)
T1 ← σ_{AUTO.Cno=COURSES.Cno AND Term='Fall 2009'}(AUTO × COURSES)
T2 ← σ_{T1.Term=ENROLLS.Term AND T1.Sec_no=ENROLLS.Sec_no}(T1 × ENROLLS)
T3 ← σ_{T2.Sid=STUDENTS.Sid}(T2 × STUDENTS)
RESULT ← π_{Fname, Minit, Lname}(T3)

b.
C226 ← π_{Sid}(σ_{ENROLLS.Term=COURSES.Term AND ENROLLS.Sec_no=COURSES.Sec_no AND Cno='CSc226'}(ENROLLS × COURSES))
C227 ← π_{Sid}(σ_{ENROLLS.Term=COURSES.Term AND ENROLLS.Sec_no=COURSES.Sec_no AND Cno='CSc227'}(ENROLLS × COURSES))
RESULT ← C226 ∩ C227`, aa:`الفكرة: × ثم σ لربط الجداول (كما في سلايد 16)، ثم π للأعمدة. في (ب) «and» تعني الاثنين معًا، لذلك ∩.`, p:1, w:`سؤال مراجعة 12. يحتاج ربط عدة جداول (JOIN) وهو غير مشروح في السلايدات؛ الحل بـ × و σ فقط`}
]
},

{n:22, t:`Review question 13: draw the set operations`, ta:`سؤال المراجعة 13: ارسم نواتج عمليات المجموعات`, i:3, img:1,
p:[
[`13. Apply the set theoretic operations UNION, INTERSECTION, MINUS on the given tables and draw the result.`,`13. طبّق عمليات المجموعات (الاتحاد، التقاطع، الفرق) على الجدولين وارسم الناتج.`],
[`$a. STUDENT ∪ INSTRUCTOR
b. STUDENT ∩ INSTRUCTOR
c. STUDENT − INSTRUCTOR
d. INSTRUCTOR − STUDENT`,`أ. الاتحاد. ب. التقاطع. ج. الطلاب ناقص المحاضرين. د. المحاضرون ناقص الطلاب. (السلايد كتبها INSTRUCTURE).`]
],
x:`نفس جدولي السلايدات 13-15. خطوات سريعة: علّم أولًا الأسماء المشتركة (Susan Yao و Ramesh Shah)، ثم: ∪ = الكل والمشترك مرة واحدة (10). ∩ = المشترك فقط (2). STUDENT − INSTRUCTOR = الطلاب بدون المشترك (5). INSTRUCTOR − STUDENT = المحاضرون بدون المشترك (3).`,
q:[
{k:'draw', q:`Apply UNION, INTERSECTION and MINUS on STUDENT and INSTRUCTOR and draw the results.`, a:`Draw the four result tables as below.`, aa:`تأكد من العدد: 10، 2، 5، 3.`, p:3, w:`سؤال مراجعة 13 بالحرف`, fig:'allsets'}
]
}
]});
