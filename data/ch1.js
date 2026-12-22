DB.ch({
id:'ch1', no:1, tab:'ش1', short:'مقدمة', pdf:'Introduction Databases (Ch1) and Data Users.pdf',
t:'Databases and Database Users', ta:'قواعد البيانات ومستخدموها',
intro:`أسهل شابتر وأكثره تعاريف. يجي منه: عرّف (Data, Database, DBMS, Query...)، عدّد (وظائف DBMS، أنواع المستخدمين، المزايا)، الفرق بين (DBA والمصممين، المحلل والمبرمج)، وارسم Figure 1.1. الواجب 1 كله تقريبًا من هنا.`,
slides:[
{n:1, t:`Chapter 1: Databases and Database Users`, ta:`الشابتر 1: قواعد البيانات ومستخدموها`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Overview`, ta:`نظرة عامة (فهرس الشابتر)`, i:0, skip:`فهرس الشابتر فقط. كل عنوان فيه له سلايد خاص.`},

{n:3, t:`Types of Databases and Database Applications`, ta:`أنواع قواعد البيانات وتطبيقاتها`, i:1,
p:[
[`**Traditional Applications:**`,`**التطبيقات التقليدية:**`],
[`- Numeric and Textual Databases`,`قواعد بيانات رقمية ونصية`],
[`**More Recent Applications:**`,`**تطبيقات أحدث:**`],
[`- Multimedia Databases`,`قواعد بيانات الوسائط المتعددة`],
[`- Geographic Information Systems (GIS)`,`نظم المعلومات الجغرافية (GIS)`],
[`- Data Warehouses`,`مستودعات البيانات`],
[`- Real-time and Active Databases`,`قواعد البيانات الآنية والنشطة`],
[`- Many other applications`,`وتطبيقات أخرى كثيرة`],
[`We will focus on traditional applications of database to solve mini-world problems.`,`سنركّز على التطبيقات التقليدية لقواعد البيانات لحل مشكلات العالم المصغّر.`]
],
x:`التقليدي = جداول فيها أرقام ونصوص، مثل سجلات الطلاب والرواتب. الحديث = صور وفيديو (Multimedia)، خرائط (GIS)، مستودعات بيانات ضخمة للتحليل (Data Warehouses)، وأنظمة تتفاعل لحظيًا (Real-time). المقرر كله على التقليدي.`,
tr:[`GIS و Data Warehouses و Multimedia و Real-time كلها تطبيقات <b>حديثة</b>. التقليدي فقط: Numeric and Textual.`]
},

{n:4, t:`Basic Definitions`, ta:`تعاريف أساسية`, i:3,
p:[
[`**Database:** A collection of related data.`,`**قاعدة البيانات:** مجموعة من البيانات المترابطة.`],
[`**Data:** Known facts that can be recorded and have an implicit meaning.`,`**البيانات:** حقائق معروفة يمكن تسجيلها ولها معنى ضمني.`],
[`**Mini-world** or the **Universe of Discourse (UoD):** Represents some aspects/parts of the real world about which data is stored in a database. For example, student registration system at a university, patients record system in a hospital.`,`**العالم المصغّر** أو **عالم الخطاب (UoD):** يمثّل بعض جوانب/أجزاء العالم الحقيقي التي تُخزَّن عنها بيانات في قاعدة البيانات. مثال: نظام تسجيل الطلاب في جامعة، نظام سجلات المرضى في مستشفى.`],
[`**Database Management System (DBMS):** A collection of programs/software package to facilitate the creation and maintenance of a database.`,`**نظام إدارة قواعد البيانات (DBMS):** مجموعة برامج/حزمة برمجية تسهّل إنشاء قاعدة البيانات وصيانتها.`],
[`It facilitates the processes of defining, constructing, manipulating, and sharing databases among various users and applications.`,`وهو يسهّل عمليات تعريف قواعد البيانات وبنائها ومعالجتها ومشاركتها بين مستخدمين وتطبيقات مختلفة.`]
],
x:`<b>Data</b> مثل: اسم طالب «Ali» أو رقمه 17. <b>Database</b> = هذه البيانات مجموعة ومترابطة (كل بيانات طلاب الجامعة). <b>DBMS</b> = البرنامج الذي تبني به القاعدة وتديرها، مثل MySQL الذي ثبّته في العملي. <b>Mini-world</b> = الجزء من الواقع الذي نعمل له القاعدة (مثلًا: التسجيل في الجامعة فقط، وليس كل الجامعة).`,
q:[
{k:'def', q:`Define: Data`, a:`Known facts that can be recorded and have an implicit meaning.`, aa:`حقائق معروفة يمكن تسجيلها ولها معنى.`, b:1, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Database`, a:`A collection of related data.`, aa:`مجموعة بيانات مترابطة.`, b:1, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: DBMS`, a:`A collection of programs (software package) to facilitate the creation and maintenance of a database.`, aa:`مجموعة برامج تسهّل إنشاء قاعدة البيانات وصيانتها.`, b:1, p:3, w:`الواجب 1 (س1) + سؤال مراجعة 1 و5`},
{k:'def', q:`Define: Mini-world (UoD)`, a:`Some parts of the real world about which data is stored in a database. Example: student registration system at a university.`, aa:`جزء من العالم الحقيقي نخزّن بياناته في القاعدة. مثال: نظام تسجيل الطلاب.`, b:2, p:3, w:`سؤال مراجعة 1 (UoD)`}
],
tr:[`DBMS = البرنامج، وليس البيانات. القاعدة نفسها = Database.`, `Mini-world هو نفسه UoD (اسمان لشيء واحد).`]
},

{n:5, t:`Typical DBMS Functionality`, ta:`الوظائف المعتادة لنظام إدارة قواعد البيانات`, i:3,
p:[
[`**Define** a particular database in terms of its data types, structures, and constraints.`,`**تعريف** قاعدة بيانات معيّنة من حيث أنواع بياناتها وتراكيبها وقيودها.`],
[`**Construct** or **Load** the initial database contents on a secondary storage medium.`,`**بناء** أو **تحميل** المحتوى الأولي لقاعدة البيانات على وسط تخزين ثانوي.`],
[`**Manipulating** the database:`,`**معالجة** قاعدة البيانات:`],
[`- Retrieval: Querying, generating reports`,`الاسترجاع: الاستعلام، وإنشاء التقارير`],
[`- Modification: Insertions, deletions and updates to its content`,`التعديل: الإضافة والحذف والتحديث على محتواها`],
[`- Generating reports from the data`,`إنشاء تقارير من البيانات`],
[`**Processing and Sharing** a database allows multiple users and programs to access the database simultaneously.`,`**معالجة ومشاركة** قاعدة البيانات تسمح لعدة مستخدمين وبرامج بالوصول إليها في نفس الوقت.`]
],
x:`أربع وظائف رئيسية بالترتيب: <b>Define</b> (تحدد الأعمدة وأنواعها: الاسم نص، الرقم عدد) ← <b>Construct</b> (تدخل البيانات أول مرة) ← <b>Manipulate</b> (تبحث وتعدّل وتحذف) ← <b>Share</b> (أكثر من شخص يستخدمها في نفس اللحظة). احفظها بكلمة: Define – Construct – Manipulate – Share.`,
q:[
{k:'list', q:`What four main types of actions involve databases? Briefly discuss each.`, a:`1. **Define:** specify data types, structures and constraints.\n2. **Construct (Load):** store the initial data on a storage medium.\n3. **Manipulate:** retrieval (querying, reports) and modification (insert, delete, update).\n4. **Share:** allow many users and programs to access the database at the same time.`, aa:`1. التعريف: أنواع البيانات والتراكيب والقيود. 2. البناء: تخزين البيانات الأولية. 3. المعالجة: استرجاع وتعديل. 4. المشاركة: عدة مستخدمين في نفس الوقت.`, b:2, p:3, w:`سؤال مراجعة 7 بالحرف`}
],
tr:[`الاسترجاع (Retrieval) والتعديل (Modification) كلاهما تحت Manipulating.`]
},

{n:6, t:`Typical DBMS Functionality (continued)`, ta:`الوظائف المعتادة للـ DBMS (تابع)`, i:3,
p:[
[`**Application program:** accesses the database by sending queries or requests for data to the DBMS.`,`**برنامج التطبيق:** يصل إلى قاعدة البيانات بإرسال استعلامات أو طلبات بيانات إلى الـ DBMS.`],
[`A **query** typically causes some data to be retrieved; a **transaction** may cause some data to be read and some data to be written into the database.`,`**الاستعلام** عادةً يتسبب في استرجاع بعض البيانات؛ أما **المعاملة** فقد تتسبب في قراءة بعض البيانات وكتابة بعض البيانات في قاعدة البيانات.`],
[`**Protection** includes system protection against hardware or software malfunction (or crashes), unauthorized or malicious access.`,`**الحماية** تشمل حماية النظام من أعطال العتاد أو البرمجيات (أو الانهيارات)، ومن الوصول غير المصرّح به أو الخبيث.`],
[`DBMS must be able to **maintain** the database system by allowing the system to evolve as requirements change over time.`,`يجب أن يكون الـ DBMS قادرًا على **صيانة** نظام قاعدة البيانات بالسماح للنظام بالتطوّر مع تغيّر المتطلبات بمرور الوقت.`],
[`**Database system:** To complete our initial definitions, we will call the database and DBMS software together a database system.`,`**نظام قاعدة البيانات:** لإكمال تعاريفنا الأولية، سنسمّي قاعدة البيانات وبرنامج الـ DBMS معًا «نظام قاعدة بيانات».`],
[`Figure 1.1 illustrates some of the concepts we have discussed so far.`,`الشكل 1.1 يوضّح بعض المفاهيم التي ناقشناها حتى الآن.`]
],
x:`<b>Query</b> = طلب قراءة فقط (اعرض لي درجات الطالب 17). <b>Transaction</b> = قراءة وكتابة معًا (سحب 100 ريال: يقرأ الرصيد ثم يكتب الرصيد الجديد). <b>Application program</b> = برنامج مثل نظام التسجيل في الجامعة، يرسل الطلبات للـ DBMS. <b>Database system</b> = القاعدة + الـ DBMS معًا.`,
q:[
{k:'def', q:`Define: Application program`, a:`A program that accesses the database by sending queries or requests for data to the DBMS.`, aa:`برنامج يصل إلى القاعدة بإرسال استعلامات للـ DBMS.`, b:1, p:3, w:`الواجب 1 (س1)`},
{k:'def', q:`Define: Query`, a:`A request that typically causes some data to be retrieved.`, aa:`طلب يتسبب في استرجاع بيانات.`, b:2, p:3, w:`الواجب 1 (س1)`},
{k:'def', q:`Define: Database system`, a:`The database and the DBMS software together.`, aa:`قاعدة البيانات + برنامج الـ DBMS معًا.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'diff', q:`What is the difference between a query and a transaction?`, a:`A **query** only retrieves (reads) data. A **transaction** may read some data and also write some data into the database.`, aa:`الاستعلام يقرأ فقط، والمعاملة تقرأ وتكتب.`, b:2, p:2, w:`مقارنة مذكورة في نفس السطر من السلايد`}
],
tr:[`Database system ≠ Database. النظام = القاعدة + الـ DBMS.`, `Query يقرأ فقط. القراءة والكتابة معًا = Transaction.`]
},

{n:7, t:`Simplified database system environment (Figure 1.1)`, ta:`بيئة نظام قاعدة البيانات المبسّطة (الشكل 1.1)`, i:3, img:1, fig:'fig11',
p:[[`# Figure 1.1: A simplified database system environment.`,`# الشكل 1.1: بيئة مبسّطة لنظام قاعدة البيانات.`]],
x:`اقرأ الرسمة من فوق لتحت: المستخدمون والمبرمجون ← يكتبون برامج واستعلامات ← تدخل إلى برنامج الـ DBMS (جزء يعالج الاستعلام، ثم جزء يصل إلى البيانات المخزّنة) ← وفي الأسفل أسطوانتان: واحدة فيها <b>تعريف القاعدة (Meta-Data)</b> والثانية فيها <b>البيانات نفسها</b>. المستطيل الكبير كله اسمه Database System.`,
q:[
{k:'draw', q:`Draw a simplified diagram of a database system environment.`, a:`Draw it as shown (Figure 1.1).`, aa:`ارسمها كما في الرسمة تحت. الأسهم إلى الأسطوانتين باتجاهين، والباقي باتجاه واحد.`, p:3, w:`سؤال مراجعة 10 + الدكتور يطلب رسومات`, fig:'fig11'}
]
},

{n:8, t:`Example of a Database (with a Conceptual Data Model)`, ta:`مثال على قاعدة بيانات (بنموذج بيانات مفاهيمي)`, i:2,
p:[
[`**Mini-world for the example:** Part of a UNIVERSITY environment.`,`**العالم المصغّر للمثال:** جزء من بيئة جامعة.`],
[`**Some mini-world entities:**`,`**بعض كيانات العالم المصغّر:**`],
[`- STUDENTs`,`الطلاب`],[`- COURSEs`,`المقررات`],[`- SECTIONs (of COURSEs)`,`الشُّعب (التابعة للمقررات)`],[`- (academic) DEPARTMENTs`,`الأقسام (الأكاديمية)`],[`- INSTRUCTORs`,`المحاضرون`]
],
x:`الكيان (Entity) = «شيء» نخزّن عنه بيانات. في مثال الجامعة 5 كيانات. هذا المثال يتكرر في الشابتر كله، ويجي منه سؤال «ارسم مخطط عالم مصغّر» في السلايد 10.`
},

{n:9, t:`Example of a Database (with a Conceptual Data Model)`, ta:`مثال على قاعدة بيانات (تابع: العلاقات)`, i:2,
p:[
[`**Some mini-world relationships:**`,`**بعض علاقات العالم المصغّر:**`],
[`- SECTIONs are of specific COURSEs`,`الشُّعب تتبع مقررات معيّنة`],
[`- STUDENTs take SECTIONs`,`الطلاب يدرسون في شُعب`],
[`- COURSEs have prerequisite COURSEs`,`للمقررات متطلبات سابقة من مقررات أخرى`],
[`- INSTRUCTORs teach SECTIONs`,`المحاضرون يدرّسون الشُّعب`],
[`- COURSEs are offered by DEPARTMENTs`,`المقررات تطرحها الأقسام`],
[`- STUDENTs major in DEPARTMENTs`,`الطلاب يتخصصون في أقسام`],
[`**Note:** The above entities and relationships are typically expressed in a conceptual data model, such as the ENTITY-RELATIONSHIP data model (see Chapters 3, 4).`,`**ملاحظة:** هذه الكيانات والعلاقات تُعبَّر عنها عادةً بنموذج بيانات مفاهيمي، مثل نموذج الكيان-العلاقة ER (انظر الشابتر 3 و4).`]
],
x:`العلاقة (Relationship) = رابط بين كيانين، مثل «الطالب يدرس في شعبة». هذه الفكرة تُرسم لاحقًا بمخطط ER في الشابتر 4.`
},

{n:10, t:`Example of a simple database (Figure 1.2)`, ta:`مثال على قاعدة بيانات بسيطة (الشكل 1.2)`, i:2, img:1, fig:'schema1',
p:[[`# Figure 1.2: A database that stores student and course information.`,`# الشكل 1.2: قاعدة بيانات تخزّن معلومات الطلاب والمقررات.`]],
x:`خمس جداول: STUDENT, COURSE, SECTION, GRADE_REPORT, PREREQUISITE. مثال قراءة: الصف (8, 85, A) في GRADE_REPORT يعني أن الطالب رقم 8 (Brown) درس الشعبة 85 وأخذ A.<br><b>المخطط (Schema)</b> = أسماء الجداول وأعمدتها فقط بدون بيانات، وهذا المطلوب في سؤال «ارسم مخطط».`,
q:[
{k:'draw', q:`Draw a schema of a mini-world database.`, a:`Draw the table names with their columns only (no data), as below.`, aa:`ارسم اسم كل جدول وتحته أعمدته فقط، بدون بيانات.`, p:2, w:`سؤال مراجعة 11`, fig:'schema1'}
]
},

{n:11, t:`Main Characteristics of the Database Approach`, ta:`الخصائص الرئيسية لأسلوب قواعد البيانات`, i:3,
p:[
[`**Self-describing nature of a database system:**`,`**الطبيعة الذاتية الوصف لنظام قاعدة البيانات:**`],
[`- A DBMS catalog stores the description of a particular database (e.g. data structures, types and constraints on the data).`,`فهرس (catalog) الـ DBMS يخزّن وصف قاعدة بيانات معيّنة (مثل تراكيب البيانات وأنواعها والقيود عليها).`],
[`- The information stored in the catalog is called **meta-data**, and it describes the structure of the primary database.`,`المعلومات المخزّنة في الفهرس تسمى **البيانات الوصفية (meta-data)**، وهي تصف بنية قاعدة البيانات الأساسية.`],
[`- This allows the DBMS software to work with different database applications.`,`وهذا يسمح لبرنامج الـ DBMS بالعمل مع تطبيقات قواعد بيانات مختلفة.`],
[`**Insulation between programs and data:**`,`**العزل بين البرامج والبيانات:**`],
[`- Called **program-data independence**.`,`ويسمى **استقلالية البرنامج عن البيانات**.`],
[`- Allows changing data structures and storage organization without having to change the DBMS access programs.`,`يسمح بتغيير تراكيب البيانات وتنظيم التخزين دون الحاجة لتغيير برامج الوصول في الـ DBMS.`]
],
x:`<b>Self-describing</b>: القاعدة تحمل وصفها بداخلها (في الـ catalog): أسماء الجداول، الأعمدة، الأنواع. هذا الوصف اسمه <b>Meta-data</b> = «بيانات عن البيانات». مثال: «عمود Name نوعه نص طوله 30» هذه meta-data، أما «Smith» فهي بيانات عادية.<br><b>Program-data independence</b>: تقدر تغيّر طريقة التخزين بدون ما تعدّل البرامج.`,
q:[
{k:'def', q:`Define: Database catalog`, a:`It stores the description of a particular database (data structures, types and constraints).`, aa:`يخزّن وصف قاعدة البيانات: التراكيب والأنواع والقيود.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Meta-data`, a:`The information stored in the catalog. It describes the structure of the database.`, aa:`المعلومات المخزّنة في الفهرس، وتصف بنية القاعدة.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Program-data independence`, a:`Changing data structures and storage organization without having to change the DBMS access programs.`, aa:`تغيير تراكيب البيانات والتخزين بدون تغيير البرامج.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'list', q:`Discuss the main characteristics of the database approach.`, a:`1. Self-describing nature of a database system (catalog, meta-data).\n2. Insulation between programs and data, and data abstraction.\n3. Support of multiple views of the data.\n4. Sharing of data and multiuser transaction processing.`, aa:`1. الوصف الذاتي (الفهرس). 2. العزل بين البرامج والبيانات + التجريد. 3. دعم عدة عروض للبيانات. 4. مشاركة البيانات ومعالجة معاملات متعددة المستخدمين.`, b:2, p:3, w:`سؤال مراجعة 9 + عناوين السلايدات 11 و13 و14`},
{k:'diff', q:`How does the database approach differ from traditional file systems?`, tb:[[`Traditional file system`,`Database approach`],[`Each user defines his own files for one application.`,`Data is defined once and shared by many users.`],[`Data is repeated (redundancy).`,`Redundancy is controlled.`],[`File structure is inside the programs.`,`Description is stored in the catalog (program-data independence).`]], aa:`نظام الملفات: كل مستخدم له ملفاته، تكرار، والبنية داخل البرامج. قواعد البيانات: تعريف واحد مشترك، تكرار أقل، والوصف في الفهرس.`, p:2, w:`سؤال مراجعة 9 (الجزء الثاني). المقارنة من الكتاب وليست في السلايدات`}
],
tr:[`Meta-data تُخزَّن في الـ catalog وتصف <b>بنية</b> القاعدة. اسم «Smith» بيانات وليست meta-data.`]
},

{n:12, t:`Example of a simplified database catalog (Figure 1.3)`, ta:`مثال على فهرس قاعدة بيانات مبسّط (الشكل 1.3)`, i:1, img:1,
p:[[`# Figure 1.3: An example of a database catalog for the database in Figure 1.2.`,`# الشكل 1.3: مثال على فهرس قاعدة البيانات للقاعدة في الشكل 1.2.`]],
x:`هذا شكل الـ catalog من الداخل: جدول RELATIONS فيه أسماء الجداول وعدد أعمدة كل جدول، وجدول COLUMNS فيه كل عمود ونوعه والجدول الذي يتبعه. يعني: الـ meta-data نفسها مخزّنة على شكل جداول. <b>XXXXNNNN</b> تعني أربعة أحرف ثم أربعة أرقام (مثل CS3380).`
},

{n:13, t:`Main Characteristics of the Database Approach (continued)`, ta:`الخصائص الرئيسية لأسلوب قواعد البيانات (تابع)`, i:3,
p:[
[`**Data Abstraction:**`,`**تجريد البيانات:**`],
[`- The characteristic that allows program-data independence and program-operation independence is called data abstraction.`,`الخاصية التي تسمح باستقلالية البرنامج عن البيانات واستقلالية البرنامج عن العمليات تسمى تجريد البيانات.`],
[`- Informally, a **data model** is used to hide storage details and present the users with a conceptual view of the database.`,`بشكل مبسّط، يُستخدم **نموذج البيانات** لإخفاء تفاصيل التخزين وعرض صورة مفاهيمية لقاعدة البيانات على المستخدمين.`],
[`**Support of multiple views of the data:**`,`**دعم عدة عروض للبيانات:**`],
[`- Each user may see a different view (subset or virtual data) of the database, which describes only the data of interest to that user.`,`كل مستخدم قد يرى عرضًا مختلفًا (جزءًا أو بيانات افتراضية) من قاعدة البيانات، يصف فقط البيانات التي تهمّ ذلك المستخدم.`]
],
x:`<b>Data abstraction</b> = إخفاء التفاصيل المعقدة (كيف تُخزَّن البيانات على القرص) وإظهار صورة بسيطة. <b>User view</b>: موظف القبول يرى بيانات الطلاب فقط، والمحاسب يرى الرسوم فقط، والقاعدة واحدة.`,
q:[
{k:'def', q:`Define: Data abstraction`, a:`The characteristic that allows program-data independence and program-operation independence.`, aa:`الخاصية التي تسمح باستقلالية البرنامج عن البيانات وعن العمليات.`, b:1, p:2, w:`مذكور في السلايد كتعريف`},
{k:'def', q:`Define: Data model`, a:`It is used to hide storage details and show users a conceptual view of the database.`, aa:`يُستخدم لإخفاء تفاصيل التخزين وعرض صورة مفاهيمية للمستخدم.`, b:2, p:3, w:`سؤال مراجعة 1 (ويتكرر في الشابتر 2)`},
{k:'def', q:`Define: User view`, a:`A different view (subset) of the database for each user. It shows only the data of interest to that user.`, aa:`جزء من القاعدة لكل مستخدم، يظهر فقط ما يهمّه.`, b:2, p:3, w:`سؤال مراجعة 1`}
]
},

{n:14, t:`Main Characteristics of the Database Approach (continued)`, ta:`الخصائص الرئيسية لأسلوب قواعد البيانات (تابع)`, i:2,
p:[
[`**Sharing of data and multi-user transaction processing:**`,`**مشاركة البيانات ومعالجة المعاملات لعدة مستخدمين:**`],
[`- Allowing multiple users to retrieve/access from and update to the database.`,`السماح لعدة مستخدمين بالاسترجاع/الوصول إلى قاعدة البيانات والتحديث عليها.`],
[`- **Concurrency control** within the DBMS guarantees that each transaction is correctly executed or aborted.`,`**التحكم في التزامن** داخل الـ DBMS يضمن أن كل معاملة تُنفَّذ بشكل صحيح أو تُلغى.`],
[`- These types of applications are generally called **online transaction processing (OLTP)** applications.`,`هذا النوع من التطبيقات يسمى عمومًا تطبيقات **معالجة المعاملات المباشرة (OLTP)**.`]
],
x:`مثال: مقعدان باقيان في الشعبة، وطالبان يسجّلان في نفس اللحظة. الـ <b>Concurrency control</b> يمنع أن يأخذ الاثنان نفس المقعد: كل عملية إما تكتمل صح أو تُلغى. أنظمة مثل حجز الطيران والبنوك اسمها <b>OLTP</b>.`,
q:[
{k:'def', q:`Define: Transaction-processing application (OLTP)`, a:`Applications that allow multiple users to retrieve and update the database at the same time. Concurrency control makes each transaction correctly executed or aborted.`, aa:`تطبيقات يقرأ فيها عدة مستخدمين ويحدّثون في نفس الوقت، والتحكم في التزامن يضمن صحة كل معاملة.`, b:2, p:2, w:`سؤال مراجعة 1`}
]
},

{n:15, t:`Database Users`, ta:`مستخدمو قواعد البيانات`, i:3,
p:[
[`Users may be divided into:`,`يمكن تقسيم المستخدمين إلى:`],
[`- Those who actually use and control the database content, and those who design, develop and maintain database applications (called **"Actors on the Scene"**), and`,`من يستخدمون محتوى قاعدة البيانات فعليًا ويتحكمون فيه، ومن يصممون تطبيقات قواعد البيانات ويطوّرونها ويصونونها (ويسمّون **«الممثلون على المسرح»**)، و`],
[`- Those who design and develop the DBMS software and related tools, and the computer systems operators (called **"Workers Behind the Scene"**).`,`من يصممون برنامج الـ DBMS والأدوات المرتبطة به ويطوّرونها، ومشغّلو أنظمة الحاسب (ويسمّون **«العاملون خلف الكواليس»**).`]
],
x:`فكّر في مسرحية: <b>Actors on the scene</b> = اللي تشوفهم يتعاملون مع القاعدة نفسها (مدير القاعدة، المصممون، المستخدمون، المبرمجون). <b>Workers behind the scene</b> = اللي يبنون برنامج الـ DBMS نفسه (مثل مطوّري MySQL) ومشغلو الأجهزة. هم لا يتعاملون مع محتوى قاعدتك.`,
q:[
{k:'def', q:`Explain: Actors on the Scene`, a:`People who use and control the database content, and people who design, develop and maintain database applications.\nThey are: 1. Database administrators (DBA) 2. Database designers 3. End users 4. System analysts and application programmers.`, aa:`من يستخدمون محتوى القاعدة ويتحكمون فيه ويصممون تطبيقاتها: مدير القاعدة، المصممون، المستخدمون النهائيون، المحللون والمبرمجون.`, b:2, p:3, w:`الواجب 1 (س1)`},
{k:'def', q:`Explain: Workers behind the Scene`, a:`Those who design and develop the DBMS software and related tools, and the computer systems operators.`, aa:`من يصممون برنامج الـ DBMS وأدواته، ومشغّلو أنظمة الحاسب.`, b:1, p:3, w:`الواجب 1 (س1) + سؤال مراجعة 12`},
{k:'diff', q:`What is the difference between Actors on the Scene and Workers behind the Scene?`, tb:[[`Actors on the Scene`,`Workers behind the Scene`],[`Use and control the database content, or design and maintain database applications.`,`Design and develop the DBMS software and tools, and operate the computer systems.`],[`DBA, database designers, end users, system analysts and application programmers.`,`DBMS designers and implementers, tool developers, operators and maintenance personnel.`]], aa:`الأولون يتعاملون مع محتوى القاعدة وتطبيقاتها، والآخرون يبنون برنامج الـ DBMS نفسه ويشغّلون الأجهزة.`, p:2, w:`الاثنان في الواجب، والمقارنة طبيعية بينهما`}
]
},

{n:16, t:`Database Users: Actors on the scene`, ta:`مستخدمو قواعد البيانات: الممثلون على المسرح`, i:3,
p:[
[`**Database administrators (DBA):** Responsible for authorizing access to the database, for coordinating and monitoring its use, acquiring software and hardware resources, controlling its use and monitoring security and efficiency of operations.`,`**مديرو قواعد البيانات (DBA):** مسؤولون عن منح صلاحيات الوصول إلى قاعدة البيانات، وعن تنسيق استخدامها ومراقبته، وتوفير موارد البرمجيات والعتاد، والتحكم في استخدامها، ومراقبة أمان العمليات وكفاءتها.`],
[`**Database Designers:** Responsible to define the content, the structure, the constraints, and functions or transactions against the database. They must communicate with the end-users and understand their needs.`,`**مصممو قواعد البيانات:** مسؤولون عن تحديد المحتوى والبنية والقيود والوظائف أو المعاملات على قاعدة البيانات. ويجب أن يتواصلوا مع المستخدمين النهائيين ويفهموا احتياجاتهم.`]
],
x:`<b>DBA</b> = «مدير» القاعدة بعد تشغيلها: من يدخل؟ هل الأداء جيد؟ هل هي آمنة؟ <b>Designer</b> = «مهندس» القاعدة قبل بنائها: أي جداول؟ أي أعمدة؟ أي قيود؟ ويجلس مع المستخدمين ليفهم احتياجهم.`,
q:[
{k:'list', q:`What are the responsibilities of the DBA and the database designers?`, a:`**DBA:**\n- Authorizing access to the database.\n- Coordinating and monitoring its use.\n- Acquiring software and hardware resources.\n- Monitoring security and efficiency of operations.\n**Database designers:**\n- Define the content, structure, constraints and transactions of the database.\n- Communicate with end users and understand their needs.`, aa:`الـ DBA: منح الصلاحيات، تنسيق الاستخدام ومراقبته، توفير الموارد، مراقبة الأمان والكفاءة. المصممون: تحديد المحتوى والبنية والقيود والمعاملات، والتواصل مع المستخدمين.`, b:2, p:3, w:`سؤال مراجعة 2 بالحرف`},
{k:'def', q:`Define: DBA`, a:`The person responsible for authorizing access to the database, monitoring its use, and monitoring security and efficiency.`, aa:`المسؤول عن صلاحيات الوصول ومراقبة الاستخدام والأمان والكفاءة.`, b:2, p:3, w:`سؤال مراجعة 1`}
],
tr:[`من يمنح صلاحيات الدخول = DBA. من يحدد متطلبات المستخدمين = System analyst (سلايد 19).`]
},

{n:17, t:`Categories of End-users`, ta:`فئات المستخدمين النهائيين`, i:3,
p:[
[`**End-users:** They use the data for queries, reports and some of them update the database content. End-users can be categorized into:`,`**المستخدمون النهائيون:** يستخدمون البيانات للاستعلامات والتقارير، وبعضهم يحدّث محتوى قاعدة البيانات. ويمكن تصنيفهم إلى:`],
[`- **Casual:** access database occasionally when needed.`,`**العَرَضي:** يصل إلى قاعدة البيانات أحيانًا عند الحاجة.`],
[`- **Naïve or Parametric:** Constantly querying and updating the database, using standard types of queries and updates, called **canned transactions**.`,`**الساذج أو البارامتري:** يستعلم ويحدّث قاعدة البيانات باستمرار، مستخدمًا أنواعًا قياسية من الاستعلامات والتحديثات تسمى **المعاملات الجاهزة**.`],
[`- Examples are bank-tellers or university secretaries who do this activity for an entire shift of operations.`,`أمثلة: صرّافو البنوك أو سكرتارية الجامعة الذين يقومون بهذا النشاط طوال مناوبة العمل كاملة.`]
],
x:`<b>Casual</b>: مدير يفتح النظام مرة في الشهر ليشوف تقرير. <b>Naïve/Parametric</b>: موظف الصرّاف يضغط نفس الأزرار طول اليوم (إيداع، سحب). هذه العمليات الجاهزة المتكررة اسمها <b>Canned transactions</b>.`,
q:[
{k:'def', q:`Define: Canned transactions`, a:`Standard types of queries and updates that naïve (parametric) users use again and again. Example: bank tellers.`, aa:`استعلامات وتحديثات جاهزة يكررها المستخدم البارامتري، مثل صرّاف البنك.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'list', q:`What are the different types of database end users? Discuss the main activities of each.`, a:`1. **Casual:** access the database occasionally when needed.\n2. **Naïve or Parametric:** constantly query and update using canned transactions (e.g. bank tellers).\n3. **Sophisticated:** business analysts, scientists, engineers who know the system well.\n4. **Stand-alone:** maintain personal databases using ready-to-use packages (e.g. an address book).`, aa:`1. العرضي: أحيانًا. 2. البارامتري: باستمرار بعمليات جاهزة. 3. المتمرّس: محللون وعلماء ومهندسون. 4. المستقل: قاعدة شخصية ببرنامج جاهز.`, b:2, p:3, w:`سؤال مراجعة 8 بالحرف`}
],
tr:[`Naïve = Parametric (اسمان لنفس النوع). صرّاف البنك = Naïve.`]
},

{n:18, t:`Categories of End-users (continued)`, ta:`فئات المستخدمين النهائيين (تابع)`, i:3,
p:[
[`**Sophisticated:** These include business analysts, scientists, engineers, others thoroughly familiar with the system capabilities.`,`**المتمرّس:** ويشمل محللي الأعمال والعلماء والمهندسين وغيرهم ممن يعرفون إمكانات النظام معرفة تامة.`],
[`**Stand-alone:** Mostly maintain personal databases using ready-to-use packaged applications. E.g.:`,`**المستقل:** غالبًا يحتفظ بقواعد بيانات شخصية باستخدام تطبيقات جاهزة الاستخدام. أمثلة:`],
[`- (i) User of a tax package that stores a variety of personal financial data for tax purposes,`,`(1) مستخدم برنامج ضرائب يخزّن بيانات مالية شخصية متنوعة لأغراض الضرائب،`],
[`- (ii) A scientist that creates a database for his own experiments,`,`(2) عالِم ينشئ قاعدة بيانات لتجاربه الخاصة،`],
[`- (iii) A user that maintains an address book.`,`(3) مستخدم يحتفظ بدفتر عناوين.`],
[`You may become sophisticated or stand-alone users.`,`قد تصبح أنت مستخدمًا متمرّسًا أو مستقلًا.`]
],
x:`<b>Sophisticated</b>: يكتب استعلاماته بنفسه لأنه يفهم النظام. <b>Stand-alone</b>: قاعدة صغيرة لنفسه فقط، مثل جهات الاتصال في جوالك.`,
tr:[`عالِم يحلل بيانات الشركة = Sophisticated، لكن عالِم يسجّل تجاربه الخاصة = Stand-alone. انتبه للكلمة «own/personal».`]
},

{n:19, t:`System Analysts and Application Programmers`, ta:`محللو النظم ومبرمجو التطبيقات`, i:3,
p:[
[`**System analysts:** determine the requirements of end users, and develop specifications for standard canned transactions that meet these requirements.`,`**محللو النظم:** يحددون متطلبات المستخدمين النهائيين، ويضعون مواصفات للمعاملات الجاهزة القياسية التي تلبّي هذه المتطلبات.`],
[`**Application programmers:** implement these specifications as programs; then they test, debug, document, and maintain these canned transactions.`,`**مبرمجو التطبيقات:** ينفّذون هذه المواصفات كبرامج؛ ثم يختبرونها ويصححون أخطاءها ويوثّقونها ويصونونها.`],
[`Such analysts and programmers are commonly referred to as **software developers** or **software engineers**.`,`ويُشار إلى هؤلاء المحللين والمبرمجين عادةً باسم **مطوري البرمجيات** أو **مهندسي البرمجيات**.`]
],
x:`المحلل «يكتب الورقة» (المستخدم يحتاج زر يطبع كشف الدرجات)، والمبرمج «يكتب الكود» لهذه الورقة ثم يختبره ويصلحه. عنوان السلايد في الملف «Categories of End-users» لكنهم ليسوا من الأنواع الأربعة للمستخدمين؛ هم من Actors on the scene.`,
q:[
{k:'diff', q:`Discuss the differences between system analysts and application programmers.`, tb:[[`System Analysts`,`Application Programmers`],[`Determine the requirements of end users.`,`Implement the specifications as programs.`],[`Develop specifications for canned transactions.`,`Test, debug, document and maintain these canned transactions.`]], aa:`المحلل يحدد المتطلبات ويكتب المواصفات، والمبرمج يحوّلها إلى برامج ويختبرها ويصونها. كلاهما يسمى software engineers.`, p:3, w:`سؤال مراجعة 4 بالحرف`}
]
},

{n:20, t:`Workers behind the Scene`, ta:`العاملون خلف الكواليس`, i:3,
p:[
[`**DBMS system designers and implementers:** design and implement the DBMS modules and interfaces as a software package.`,`**مصممو نظام الـ DBMS ومنفّذوه:** يصممون وحدات الـ DBMS وواجهاته وينفّذونها كحزمة برمجية.`],
[`**Tool developers:** design and implement tools that facilitate database modeling and design, database system design, and improved performance.`,`**مطورو الأدوات:** يصممون وينفّذون أدوات تسهّل نمذجة قواعد البيانات وتصميمها، وتصميم نظام قاعدة البيانات، وتحسين الأداء.`],
[`**Operators and maintenance personnel** (system administration personnel): are responsible for the actual running and maintenance of the hardware and software.`,`**المشغّلون وموظفو الصيانة** (موظفو إدارة النظام): مسؤولون عن التشغيل الفعلي للعتاد والبرمجيات وصيانتها.`]
],
x:`ثلاث فئات: من يبني برنامج الـ DBMS نفسه (مثل فريق MySQL)، ومن يبني أدوات مساعدة (برامج رسم مخططات ER مثلًا)، ومن يشغّل الأجهزة ويصونها.`,
q:[
{k:'list', q:`Explain the workers behind the scene.`, a:`1. **DBMS system designers and implementers:** design and implement the DBMS modules and interfaces.\n2. **Tool developers:** design and implement tools for database modeling and design and better performance.\n3. **Operators and maintenance personnel:** run and maintain the hardware and software.`, aa:`1. مصممو برنامج الـ DBMS. 2. مطورو الأدوات. 3. المشغلون وموظفو الصيانة.`, b:2, p:3, w:`سؤال مراجعة 12 + الواجب 1`}
],
tr:[`Database designers = Actors (يصممون قاعدة معيّنة). DBMS system designers = Workers (يصممون برنامج الـ DBMS نفسه). فخ متوقع.`]
},

{n:21, t:`Advantages of Using the Database Approach`, ta:`مزايا استخدام أسلوب قواعد البيانات`, i:3,
p:[
[`Interacting easily with data using high-level dedicated tools.`,`التعامل مع البيانات بسهولة باستخدام أدوات مخصصة عالية المستوى.`],
[`Controlling redundancy in data storage and in development and maintenance efforts.`,`التحكم في التكرار في تخزين البيانات وفي جهود التطوير والصيانة.`],
[`- Sharing of data among multiple users.`,`مشاركة البيانات بين عدة مستخدمين.`],
[`- Ensuring consistency of data.`,`ضمان اتساق (تطابق) البيانات.`],
[`Restricting unauthorized access to data.`,`منع الوصول غير المصرّح به إلى البيانات.`],
[`Providing storage structures (e.g. indexes) for efficient query processing.`,`توفير تراكيب تخزين (مثل الفهارس) لمعالجة الاستعلامات بكفاءة.`],
[`Providing backup and recovery services.`,`توفير خدمات النسخ الاحتياطي والاسترجاع.`],
[`Providing multiple interfaces to different classes of users.`,`توفير واجهات متعددة لفئات مختلفة من المستخدمين.`],
[`Representing complex relationships among data.`,`تمثيل العلاقات المعقدة بين البيانات.`],
[`Enforcing integrity constraints on the database.`,`فرض قيود السلامة على قاعدة البيانات.`]
],
x:`8 مزايا رئيسية (والنقطتان تحت التكرار فرعيتان). أسهل طريقة للحفظ: سهولة – تكرار أقل – أمان – سرعة (فهارس) – نسخ احتياطي – واجهات – علاقات – قيود.`,
q:[
{k:'list', q:`List down the advantages of using DBMS approach.`, a:`1. Interacting easily with data using high-level tools.\n2. Controlling redundancy (sharing data, consistency of data).\n3. Restricting unauthorized access to data.\n4. Providing storage structures (indexes) for efficient query processing.\n5. Providing backup and recovery services.\n6. Providing multiple interfaces to different users.\n7. Representing complex relationships among data.\n8. Enforcing integrity constraints.`, aa:`1. سهولة التعامل. 2. التحكم في التكرار. 3. منع الوصول غير المصرّح. 4. فهارس للسرعة. 5. نسخ احتياطي واسترجاع. 6. واجهات متعددة. 7. علاقات معقدة. 8. قيود السلامة.`, b:1, p:3, w:`سؤال مراجعة 3 و6 (سؤالان على نفس السلايد)`}
],
tr:[`الميزة هي <b>التحكم</b> في التكرار (Controlling redundancy)، وليس زيادته.`]
},

{n:22, t:`Review questions`, ta:`أسئلة المراجعة`, i:2, img:1,
x:`هذه أسئلة الدكتور في آخر الشابتر، ومنها يأتي أغلب الاختبار. كل سؤال تحته رابط للسلايد الذي فيه جوابه.`,
rq:[
{q:`1. Define the following terms: data, database, DBMS, database system, database catalog, UoD, data model, program-data independence, DBA, User view, canned transaction, meta-data, transaction-processing application etc.`, a:`عرّف المصطلحات التالية.`, go:[4,6,11,13,14,16,17]},
{q:`2. What are the responsibilities of the DBA and the Database designers?`, a:`ما مسؤوليات مدير قاعدة البيانات ومصممي قواعد البيانات؟`, go:[16]},
{q:`3. List down the advantages of using DBMS approach.`, a:`عدّد مزايا استخدام أسلوب الـ DBMS.`, go:[21]},
{q:`4. Discuss the differences between system Analysts and Application programmers.`, a:`ناقش الفروق بين محللي النظم ومبرمجي التطبيقات.`, go:[19]},
{q:`5. What do you understand by database management systems (DBMS)?`, a:`ماذا تفهم من أنظمة إدارة قواعد البيانات؟`, go:[4]},
{q:`6. Briefly explain the advantages of using DBMS approach.`, a:`اشرح باختصار مزايا أسلوب الـ DBMS.`, go:[21]},
{q:`7. What four main types of actions involve databases? Briefly discuss each.`, a:`ما الأنواع الأربعة الرئيسية للعمليات على قواعد البيانات؟ ناقش كل واحدة باختصار.`, go:[5]},
{q:`8. What are the different types of database end users? Discuss the main activities of each.`, a:`ما أنواع المستخدمين النهائيين؟ ناقش النشاط الرئيسي لكل نوع.`, go:[17,18]},
{q:`9. Discuss the main characteristics of the database approach and how it differs from traditional file systems.`, a:`ناقش الخصائص الرئيسية لأسلوب قواعد البيانات وكيف يختلف عن نظم الملفات التقليدية.`, go:[11,13,14]},
{q:`10. Draw a simplified diagram of a database system environment.`, a:`ارسم مخططًا مبسّطًا لبيئة نظام قاعدة البيانات.`, go:[7]},
{q:`11. Draw a schema of a mini world database.`, a:`ارسم مخطط (schema) لقاعدة بيانات عالم مصغّر.`, go:[10]},
{q:`12. Explain the workers behind the scene.`, a:`اشرح العاملين خلف الكواليس.`, go:[20]}
]}
]});
