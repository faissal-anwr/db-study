DB.ch({
id:'ch3', no:3, tab:'ش3', short:'SQL', pdf:'chapter 3 SQL- Schema Definition and Constraints and Queries and Views.pdf',
t:'SQL: Schema Definition, Constraints, Queries and Views', ta:'لغة SQL: تعريف المخطط والقيود والاستعلامات والعروض',
intro:`أطول شابتر (77 سلايد) لكن أغلبه أمثلة استعلامات. ليس له أسئلة مراجعة، فالتقدير هنا من محتوى السلايدات: أنواع البيانات، الفرق بين DROP و DELETE، WHERE و HAVING، LIKE (% و _)، ترتيب الجمل الست، وكتابة استعلام بسيط.`,
slides:[
{n:1, t:`Chapter 3: SQL: Schema Definition, Constraints, and Queries and Views`, ta:`الشابتر 3: SQL: تعريف المخطط والقيود والاستعلامات والعروض`, i:0, skip:`صفحة الغلاف.`},

{n:2, t:`Introduction to SQL`, ta:`مقدمة إلى SQL`, i:2,
p:[
[`**What is SQL?**`,`**ما هي SQL؟**`],
[`- When a user wants to get some information from a database file, he can issue a query.`,`عندما يريد المستخدم الحصول على معلومات من ملف قاعدة بيانات، يمكنه إصدار استعلام.`],
[`- SQL is a standard language for accessing and manipulating databases.`,`SQL لغة قياسية للوصول إلى قواعد البيانات ومعالجتها.`],
[`- A **query** is a user-request to retrieve data or information with a certain condition.`,`**الاستعلام** طلب من المستخدم لاسترجاع بيانات أو معلومات بشرط معيّن.`],
[`- SQL is a query language that allows the user to specify the conditions (instead of algorithms).`,`SQL لغة استعلام تسمح للمستخدم بتحديد الشروط (بدلًا من كتابة الخوارزميات).`]
],
x:`SQL هي اللغة التي تكتبها في MySQL في العملي. تقول «ماذا تريد» بشرط، والنظام يعرف «كيف» يجيبه، ولهذا هي non-procedural (الشابتر 2).`,
q:[
{k:'def', q:`Define: SQL`, a:`A standard language for accessing and manipulating databases.`, aa:`لغة قياسية للوصول إلى قواعد البيانات ومعالجتها.`, b:1, p:2, w:`تعريف صريح في السلايد (الشابتر بلا أسئلة مراجعة)`},
{k:'def', q:`Define: Query`, a:`A user request to retrieve data or information with a certain condition.`, aa:`طلب استرجاع بيانات بشرط معيّن.`, b:1, p:2, w:`في الواجب 1 من الشابتر 1، وهنا تعريف أوضح`}
]
},

{n:3, t:`Features Added in SQL2 and SQL-99`, ta:`مزايا أُضيفت في SQL2 و SQL-99`, i:1,
p:[[`Create schema`,`إنشاء مخطط (CREATE SCHEMA)`],[`Referential integrity options`,`خيارات سلامة الإشارة (المفاتيح الأجنبية)`]],
x:`عنوانان فقط، وكل واحد له سلايد خاص: CREATE SCHEMA في السلايد 4، وخيارات المفتاح الأجنبي في السلايد 14.`
},

{n:4, t:`CREATE SCHEMA`, ta:`إنشاء مخطط`, i:2,
p:[
[`Specifies a new database schema by giving it a name.`,`يحدد مخطط قاعدة بيانات جديدًا بإعطائه اسمًا.`],
[`$CREATE SCHEMA COMPANY AUTHORIZATION Jsmith;`,`ينشئ مخططًا اسمه COMPANY، ومالكه (صاحب الصلاحية عليه) المستخدم Jsmith.`]
],
x:`<b>Schema</b> هنا = «حاوية» تجمع جداول قاعدة واحدة تحت اسم واحد. <code>AUTHORIZATION</code> تحدد المستخدم المالك لهذا المخطط.`
},

{n:5, t:`Data Definition Language`, ta:`لغة تعريف البيانات`, i:2,
p:[
[`Data Definition Language (DDL) statements are used to define the database structure or schema.`,`أوامر لغة تعريف البيانات (DDL) تُستخدم لتعريف بنية قاعدة البيانات أو مخططها.`],
[`Allows the specification of:`,`تسمح بتحديد:`],
[`- The schema for each relation, including attribute types.`,`مخطط كل جدول، بما في ذلك أنواع الصفات (الأعمدة).`],
[`- Integrity constraints.`,`قيود السلامة.`],
[`- Authorization information for each relation.`,`معلومات الصلاحيات لكل جدول.`],
[`Non-standard SQL extensions also allow specification of:`,`وامتدادات SQL غير القياسية تسمح أيضًا بتحديد:`],
[`- The set of indices to be maintained for each relation.`,`مجموعة الفهارس التي تُحفظ لكل جدول.`],
[`- The physical storage structure of each relation on disk.`,`بنية التخزين الفيزيائية لكل جدول على القرص.`]
],
x:`نفس تعريف الشابتر 2 لكن من زاوية SQL: الـ DDL تحدد «شكل» القاعدة: الجداول وأعمدتها وأنواعها والقيود ومن يحق له الوصول.`,
q:[
{k:'list', q:`What does the DDL allow us to specify?`, a:`1. The schema for each relation, including attribute types.\n2. Integrity constraints.\n3. Authorization information for each relation.\n(Non-standard: the indices and the physical storage structure of each relation.)`, aa:`مخطط كل جدول وأنواع أعمدته، القيود، الصلاحيات. (وغير القياسي: الفهارس والتخزين).`, b:1, p:1, w:`قائمة في السلايد، احتمالها أقل من تعريف DDL نفسه`}
]
},

{n:6, t:`Data Definition, Constraints, and Schema Changes`, ta:`تعريف البيانات والقيود وتغييرات المخطط`, i:2,
p:[[`Used to CREATE, DROP, and ALTER the descriptions of the tables (relations) of a database.`,`تُستخدم لإنشاء (CREATE) وحذف (DROP) وتعديل (ALTER) أوصاف جداول (علاقات) قاعدة البيانات.`]],
x:`ثلاثة أوامر DDL رئيسية: <code>CREATE</code> ينشئ، <code>DROP</code> يحذف الجدول كله، <code>ALTER</code> يعدّل بنيته. كلها تعمل على <b>الوصف</b> وليس على البيانات.`,
q:[
{k:'list', q:`List the three SQL commands used to change the description of tables (DDL commands).`, a:`CREATE, DROP and ALTER.`, aa:`إنشاء، حذف، تعديل.`, b:2, p:2, w:`سطر واحد في السلايد، وسهل كسؤال اختيار`}
],
tr:[`أوامر DDL: CREATE, DROP, ALTER. أوامر تعديل البيانات (DML): INSERT, DELETE, UPDATE (سلايد 40).`]
},

{n:7, t:`CREATE TABLE`, ta:`إنشاء جدول`, i:2,
p:[
[`An SQL relation is defined using the create table command:`,`يُعرَّف الجدول في SQL باستخدام أمر create table:`],
[`$create table r (A1 D1, A2 D2, ..., An Dn,
    (integrity-constraint1),
    ...,
    (integrity-constraintk))`,`الصيغة العامة: اسم الجدول، ثم كل عمود ونوعه، ثم القيود.`],
[`- r is the name of the relation`,`r هو اسم الجدول`],
[`- each Ai is an attribute name in the schema of relation r`,`كل Ai اسم صفة (عمود) في مخطط الجدول r`],
[`- Di is the data type of attribute Ai`,`Di هو نوع بيانات الصفة Ai`],
[`Example:`,`مثال:`],
[`$create table branch
   (branch_name  char(15),
    branch_city  char(30),
    assets       integer)`,`جدول branch فيه ثلاثة أعمدة: اسم الفرع (نص ثابت 15)، مدينة الفرع (نص ثابت 30)، الأصول (عدد صحيح).`]
],
x:`كل عمود يُكتب: <b>الاسم ثم النوع</b>. والقيود (مثل المفتاح الأساسي) في الأخير.`
},

{n:8, t:`CREATE TABLE (data types and NOT NULL)`, ta:`إنشاء جدول (أنواع البيانات وقيد NOT NULL)`, i:3,
p:[
[`Specifies a new base relation by giving it a name, and specifying each of its attributes and their data types (INTEGER, FLOAT, DECIMAL(i,j), CHAR(n), VARCHAR(n)).`,`يحدد جدولًا أساسيًا جديدًا بإعطائه اسمًا، وتحديد كل صفاته وأنواع بياناتها (INTEGER, FLOAT, DECIMAL(i,j), CHAR(n), VARCHAR(n)).`],
[`A constraint NOT NULL may be specified on an attribute.`,`يمكن تحديد القيد NOT NULL على صفة.`],
[`$CREATE TABLE DEPARTMENT (
   DNAME         VARCHAR(10)  NOT NULL,
   DNUMBER       INTEGER      NOT NULL,
   MGRSSN        CHAR(9),
   MGRSTARTDATE  CHAR(9) );`,`جدول الأقسام: الاسم والرقم لا يقبلان قيمة فارغة (NOT NULL)، ورقم المدير وتاريخ بدايته يقبلان.`]
],
x:`<b>INTEGER</b> عدد صحيح، <b>FLOAT</b> عدد عشري، <b>DECIMAL(i,j)</b> عدد عشري بدقة: i أرقام منها j بعد الفاصلة (DECIMAL(6,2) مثل 1234.50). <b>CHAR(n)</b> نص طوله ثابت n، <b>VARCHAR(n)</b> نص طوله متغير حتى n.<br><b>NOT NULL</b> = هذا العمود لازم يكون له قيمة.`,
q:[
{k:'list', q:`List the basic data types used in CREATE TABLE.`, a:`INTEGER, FLOAT, DECIMAL(i,j), CHAR(n), VARCHAR(n).\nAdditional types: DATE, TIME, TIMESTAMP, INTERVAL.`, aa:`الأنواع الأساسية الخمسة، والإضافية: التاريخ والوقت والختم الزمني والفترة.`, b:2, p:2, w:`قائمة صريحة في السلايدات 8 و10 و11`},
{k:'diff', q:`What is the difference between CHAR(n) and VARCHAR(n)?`, a:`**CHAR(n)** stores a fixed-length string of n characters.\n**VARCHAR(n)** stores a variable-length string of up to n characters.`, aa:`CHAR طول ثابت، VARCHAR طول متغير حتى n.`, p:1, w:`ليس مشروحًا في السلايد، معلومة عامة من الكتاب`}
]
},

{n:9, t:`CREATE TABLE (keys)`, ta:`إنشاء جدول (المفاتيح)`, i:3,
p:[
[`In SQL2, can use the CREATE TABLE command for specifying the primary key attributes, secondary keys, and referential integrity constraints (foreign keys).`,`في SQL2 يمكن استخدام أمر CREATE TABLE لتحديد صفات المفتاح الأساسي، والمفاتيح الثانوية، وقيود سلامة الإشارة (المفاتيح الأجنبية).`],
[`Key attributes can be specified via the PRIMARY KEY and UNIQUE phrases.`,`صفات المفاتيح يمكن تحديدها بعبارتي PRIMARY KEY و UNIQUE.`],
[`$CREATE TABLE DEPT (
   DNAME         VARCHAR(10)  NOT NULL,
   DNUMBER       INTEGER      NOT NULL,
   MGRSSN        CHAR(9),
   MGRSTARTDATE  CHAR(9),
   PRIMARY KEY (DNUMBER),
   UNIQUE (DNAME),
   FOREIGN KEY (MGRSSN) REFERENCES EMP );`,`DNUMBER مفتاح أساسي، و DNAME لا يتكرر (مفتاح ثانوي)، و MGRSSN مفتاح أجنبي يشير إلى جدول الموظفين EMP.`]
],
x:`<b>PRIMARY KEY</b> = العمود الذي يميّز كل صف (لا يتكرر ولا يكون فارغًا). <b>UNIQUE</b> = لا يتكرر، ويسمى مفتاحًا ثانويًا. <b>FOREIGN KEY ... REFERENCES</b> = هذا العمود يأخذ قيمه من مفتاح جدول آخر (رقم المدير لازم يكون رقم موظف موجود).`,
q:[
{k:'def', q:`Define: Foreign key (referential integrity constraint)`, a:`An attribute whose values must refer to (match) the primary key values of another table.\nIt is written: FOREIGN KEY (MGRSSN) REFERENCES EMP`, aa:`عمود قيمه تشير إلى المفتاح الأساسي لجدول آخر.`, p:2, w:`المفهوم في السلايد، والتعريف من الكتاب`},
{k:'diff', q:`What is the difference between PRIMARY KEY and UNIQUE?`, a:`Both make the values distinct. **PRIMARY KEY** is the main key of the table (only one, and cannot be NULL). **UNIQUE** specifies a secondary key.`, aa:`كلاهما يمنع التكرار؛ الأساسي واحد فقط ولا يقبل NULL، و UNIQUE مفتاح ثانوي.`, p:1, w:`السلايد يقول «secondary keys» فقط، والتفصيل من الكتاب`}
]
},

{n:10, t:`Additional Data Types in SQL2 and SQL-99`, ta:`أنواع بيانات إضافية في SQL2 و SQL-99`, i:2,
p:[
[`Has DATE, TIME, and TIMESTAMP data types.`,`فيها أنواع DATE و TIME و TIMESTAMP.`],
[`**DATE:** Made up of year-month-day in the format yyyy-mm-dd`,`**التاريخ:** يتكون من سنة-شهر-يوم بالصيغة yyyy-mm-dd`],
[`**TIME:** Made up of hour:minute:second in the format hh:mm:ss`,`**الوقت:** يتكون من ساعة:دقيقة:ثانية بالصيغة hh:mm:ss`],
[`**TIME(i):** Made up of hour:minute:second plus i additional digits specifying fractions of a second; format is hh:mm:ss:ii...i`,`**TIME(i):** ساعة:دقيقة:ثانية مع i أرقام إضافية لأجزاء الثانية؛ الصيغة hh:mm:ss:ii...i`]
],
x:`مثال DATE: <code>2026-12-22</code>. مثال TIME: <code>14:30:05</code>. مثال TIME(2): <code>14:30:05:25</code>.`,
tr:[`صيغة DATE هي yyyy-mm-dd (السنة أولًا).`]
},

{n:11, t:`Additional Data Types in SQL2 and SQL-99 (contd.)`, ta:`أنواع بيانات إضافية (تابع)`, i:2,
p:[
[`**TIMESTAMP:** Has both DATE and TIME components.`,`**الختم الزمني:** فيه مكوّنا التاريخ والوقت معًا.`],
[`**INTERVAL:** Specifies a relative value rather than an absolute value.`,`**الفترة:** تحدد قيمة نسبية بدلًا من قيمة مطلقة.`],
[`- Can be DAY/TIME intervals or YEAR/MONTH intervals.`,`يمكن أن تكون فترات يوم/وقت أو فترات سنة/شهر.`],
[`- Can be positive or negative; when added to or subtracted from an absolute value, the result is an absolute value.`,`يمكن أن تكون موجبة أو سالبة؛ وعند جمعها مع قيمة مطلقة أو طرحها منها، تكون النتيجة قيمة مطلقة.`]
],
x:`<b>TIMESTAMP</b> مثل <code>2026-12-22 14:30:05</code>. <b>INTERVAL</b> مثل «3 أيام»: ليست تاريخًا بحد ذاتها، لكن لو جمعتها مع تاريخ 22 ديسمبر تعطيك تاريخًا: 25 ديسمبر.`
},

{n:12, t:`DROP TABLE`, ta:`حذف جدول`, i:3,
p:[
[`Used to remove a relation (base table) and its definition.`,`يُستخدم لحذف جدول (أساسي) مع تعريفه.`],
[`The relation can no longer be used in queries, updates, or any other commands since its description no longer exists.`,`لا يمكن بعدها استخدام الجدول في الاستعلامات أو التحديثات أو أي أوامر أخرى، لأن وصفه لم يعد موجودًا.`],
[`Example:`,`مثال:`],
[`$DROP TABLE DEPENDENT;`,`يحذف جدول التابعين بالكامل: البيانات والتعريف.`]
],
x:`<code>DROP</code> يمسح الجدول من الوجود. قارنه بـ <code>DELETE</code> (سلايد 46) الذي يمسح الصفوف فقط ويبقى الجدول.`,
q:[
{k:'diff', q:`What is the difference between DROP TABLE and DELETE?`, tb:[[`DROP TABLE`,`DELETE`],[`Removes the table and its definition (description).`,`Removes tuples (rows) from a table.`],[`The table can no longer be used.`,`The table stays; without WHERE it becomes an empty table.`],[`DDL command.`,`DML (update) command.`]], aa:`DROP يحذف الجدول وتعريفه. DELETE يحذف الصفوف ويبقى الجدول (ولو بدون WHERE يصير فارغًا).`, b:2, p:2, w:`مقارنة طبيعية بين السلايد 12 والسلايد 46`}
]
},

{n:13, t:`ALTER TABLE`, ta:`تعديل جدول`, i:3,
p:[
[`Used to add an attribute to one of the base relations.`,`يُستخدم لإضافة صفة (عمود) إلى أحد الجداول الأساسية.`],
[`The new attribute will have NULLs in all the tuples of the relation right after the command is executed; hence, the NOT NULL constraint is not allowed for such an attribute.`,`الصفة الجديدة ستكون قيمتها NULL في كل صفوف الجدول مباشرة بعد تنفيذ الأمر؛ ولذلك لا يُسمح بقيد NOT NULL لهذه الصفة.`],
[`Example:`,`مثال:`],
[`$ALTER TABLE EMPLOYEE ADD JOB VARCHAR(12);`,`يضيف عمود JOB (نص حتى 12 حرفًا) إلى جدول الموظفين.`],
[`The database users must still enter a value for the new attribute JOB for each EMPLOYEE tuple.`,`يجب على المستخدمين بعد ذلك إدخال قيمة للصفة الجديدة JOB لكل صف موظف.`],
[`This can be done using the UPDATE command.`,`ويمكن ذلك باستخدام أمر UPDATE.`]
],
x:`ليش ما نقدر نضيف <code>NOT NULL</code>؟ لأن العمود الجديد يبدأ فارغًا (NULL) في كل الصفوف الموجودة، فالقيد يتعارض معه مباشرة.`,
q:[
{k:'explain', q:`Why is the NOT NULL constraint not allowed when adding a new attribute with ALTER TABLE?`, a:`Because the new attribute will have NULLs in all the tuples of the relation right after the command is executed.`, aa:`لأن العمود الجديد سيكون NULL في كل الصفوف بعد التنفيذ مباشرة.`, b:1, p:2, w:`سبب مكتوب صراحة، مناسب لصح وخطأ أو سؤال قصير`}
],
tr:[`بعد ALTER ... ADD تكون قيم العمود الجديد NULL، وتعبئتها تكون بـ UPDATE.`]
},

{n:14, t:`REFERENTIAL INTEGRITY OPTIONS`, ta:`خيارات سلامة الإشارة`, i:3,
p:[
[`We can specify RESTRICT, CASCADE, SET NULL or SET DEFAULT on referential integrity constraints (foreign keys).`,`يمكننا تحديد RESTRICT أو CASCADE أو SET NULL أو SET DEFAULT على قيود سلامة الإشارة (المفاتيح الأجنبية).`],
[`$CREATE TABLE DEPT (
   DNAME         VARCHAR(10)  NOT NULL,
   DNUMBER       INTEGER      NOT NULL,
   MGRSSN        CHAR(9),
   MGRSTARTDATE  CHAR(9),
   PRIMARY KEY (DNUMBER),
   UNIQUE (DNAME),
   FOREIGN KEY (MGRSSN) REFERENCES EMP
      ON DELETE SET DEFAULT ON UPDATE CASCADE );`,`لو حُذف الموظف المدير: يأخذ MGRSSN القيمة الافتراضية. لو تغيّر رقم الموظف: يتغيّر MGRSSN معه تلقائيًا.`]
],
x:`ماذا يحدث للصف الذي «يشير» إلى صف حُذف أو تغيّر؟<br><b>RESTRICT</b>: يرفض الحذف/التعديل. <b>CASCADE</b>: ينقل التغيير (يحذف أو يعدّل الصفوف المرتبطة معه). <b>SET NULL</b>: يضع NULL في المفتاح الأجنبي. <b>SET DEFAULT</b>: يضع القيمة الافتراضية.`,
q:[
{k:'list', q:`List the referential integrity options that can be specified on foreign keys.`, a:`1. **RESTRICT:** reject the delete or update.\n2. **CASCADE:** apply the same delete or update to the related tuples.\n3. **SET NULL:** set the foreign key to NULL.\n4. **SET DEFAULT:** set the foreign key to its default value.`, aa:`الرفض، التمرير، وضع NULL، وضع القيمة الافتراضية.`, b:2, p:2, w:`الأسماء الأربعة في السلايد، ومعنى كل واحد من الكتاب`}
]
},

{n:15, t:`REFERENTIAL INTEGRITY OPTIONS (continued)`, ta:`خيارات سلامة الإشارة (تابع)`, i:2,
p:[
[`$CREATE TABLE EMP (
   ENAME     VARCHAR(30)  NOT NULL,
   ESSN      CHAR(9),
   BDATE     DATE,
   DNO       INTEGER  DEFAULT 1,
   SUPERSSN  CHAR(9),
   PRIMARY KEY (ESSN),
   FOREIGN KEY (DNO) REFERENCES DEPT
      ON DELETE SET DEFAULT ON UPDATE CASCADE,
   FOREIGN KEY (SUPERSSN) REFERENCES EMP
      ON DELETE SET NULL ON UPDATE CASCADE );`,`DNO قيمته الافتراضية 1: لو حُذف القسم يرجع الموظف للقسم 1. SUPERSSN يشير لنفس الجدول EMP: لو حُذف المشرف يصير NULL.`]
],
x:`لاحظ <code>DEFAULT 1</code>: هذه هي القيمة التي يستخدمها <code>SET DEFAULT</code>. ولاحظ أن SUPERSSN مفتاح أجنبي يشير لنفس الجدول (الموظف ومشرفه كلاهما موظف).`
},

{n:16, t:`Retrieval Queries in SQL`, ta:`استعلامات الاسترجاع في SQL`, i:3,
p:[
[`SQL has one basic statement for retrieving information from a database: the SELECT statement.`,`في SQL أمر أساسي واحد لاسترجاع المعلومات من قاعدة البيانات: أمر SELECT.`],
[`- This is not the same as the SELECT operation of the relational algebra.`,`وهو ليس نفس عملية SELECT في الجبر العلائقي.`],
[`Important distinction between SQL and the formal relational model:`,`فرق مهم بين SQL والنموذج العلائقي الرسمي:`],
[`- SQL allows a table (relation) to have two or more tuples that are identical in all their attribute values.`,`SQL تسمح للجدول بأن يحتوي صفّين أو أكثر متطابقين في كل قيمهم.`],
[`- Hence, an SQL relation (table) is a **multi-set** (sometimes called a **bag**) of tuples; it is not a set of tuples.`,`لذلك جدول SQL هو **مجموعة متعددة** (تسمى أحيانًا **حقيبة bag**) من الصفوف، وليس مجموعة (set).`],
[`- SQL relations can be constrained to be sets by specifying PRIMARY KEY or UNIQUE attributes, or by using the DISTINCT option in a query.`,`ويمكن إجبار جداول SQL على أن تكون مجموعات (بلا تكرار) بتحديد PRIMARY KEY أو UNIQUE، أو باستخدام DISTINCT في الاستعلام.`]
],
x:`<b>Set</b> (مجموعة): لا تكرار. <b>Bag/Multi-set</b>: التكرار مسموح. نتيجة SELECT في SQL قد تكرر نفس الصف، بينما في الجبر العلائقي لا يوجد تكرار أبدًا. لمنع التكرار: <code>DISTINCT</code> أو مفتاح.`,
q:[
{k:'diff', q:`What is the difference between an SQL table and a relation in the formal relational model?`, a:`An SQL table is a **multi-set (bag)** of tuples: it can have two or more identical tuples.\nA relation in the formal model is a **set** of tuples: no duplicates.\nSQL tables become sets with PRIMARY KEY, UNIQUE, or DISTINCT.`, aa:`جدول SQL حقيبة (يسمح بالتكرار)، والعلاقة في النموذج الرسمي مجموعة (بلا تكرار).`, b:2, p:2, w:`السلايد يقول «Important distinction»`}
],
tr:[`SELECT في SQL ≠ SELECT في الجبر العلائقي. SELECT في SQL تشبه PROJECT (اختيار أعمدة).`, `جدول SQL = multi-set = bag، وليس set.`]
},

{n:17, t:`Retrieval Queries in SQL (contd.)`, ta:`استعلامات الاسترجاع (تابع): الحقيبة`, i:2,
p:[
[`A bag or multi-set is like a set, but an element may appear more than once.`,`الحقيبة أو المجموعة المتعددة مثل المجموعة، لكن العنصر قد يظهر أكثر من مرة.`],
[`- Example: {A, B, C, A} is a bag. {A, B, C} is also a bag that also is a set.`,`مثال: {A, B, C, A} حقيبة. و {A, B, C} حقيبة وهي أيضًا مجموعة.`],
[`Bags also resemble lists, but the order is irrelevant in a bag.`,`الحقائب تشبه القوائم أيضًا، لكن الترتيب لا يهم في الحقيبة.`],
[`- Example: {A, B, A} = {B, A, A} as bags`,`مثال: {A, B, A} = {B, A, A} كحقائب`],
[`- However, [A, B, A] is not equal to [B, A, A] as lists`,`لكن [A, B, A] لا تساوي [B, A, A] كقوائم`]
],
x:`ثلاثة مفاهيم: <b>Set</b>: لا تكرار ولا ترتيب. <b>Bag</b>: تكرار مسموح ولا ترتيب. <b>List</b>: تكرار مسموح والترتيب مهم.`,
tr:[`في الحقيبة الترتيب لا يهم: {A, B, A} = {B, A, A}. في القائمة الترتيب يهم.`]
},

{n:18, t:`Retrieval Queries in SQL: SELECT-FROM-WHERE`, ta:`استعلامات الاسترجاع: كتلة SELECT-FROM-WHERE`, i:3,
p:[
[`Basic form of the SQL SELECT statement is called a mapping or a SELECT-FROM-WHERE block:`,`الصيغة الأساسية لأمر SELECT تسمى «تعيين» أو كتلة SELECT-FROM-WHERE:`],
[`$SELECT  <attribute list>
FROM    <table list>
WHERE   <condition>`,`اختر (أعمدة) من (جداول) بشرط (شرط).`],
[`- <attribute list> is a list of attribute names whose values are to be retrieved by the query.`,`قائمة الصفات: أسماء الأعمدة التي يُراد استرجاع قيمها.`],
[`- <table list> is a list of the relation names required to process the query.`,`قائمة الجداول: أسماء الجداول اللازمة لتنفيذ الاستعلام.`],
[`- <condition> is a conditional (Boolean) expression that identifies the tuples to be retrieved by the query.`,`الشرط: تعبير منطقي (صح/خطأ) يحدد الصفوف التي يُراد استرجاعها.`]
],
x:`أهم شكل في الشابتر: <b>SELECT</b> = أي أعمدة، <b>FROM</b> = من أي جداول، <b>WHERE</b> = أي صفوف. كل استعلامات الشابتر مبنية عليه.`,
q:[
{k:'explain', q:`Write the basic form of the SQL SELECT statement and explain each part.`, code:`SELECT  <attribute list>\nFROM    <table list>\nWHERE   <condition>`, a:`- <attribute list>: the attribute names whose values are retrieved.\n- <table list>: the relation names needed to process the query.\n- <condition>: a Boolean expression that identifies the tuples to be retrieved.`, aa:`SELECT الأعمدة، FROM الجداول، WHERE الشرط الذي يحدد الصفوف.`, b:2, p:2, w:`أساس الشابتر كله`}
]
},

{n:19, t:`Relational Database Schema (COMPANY, Figure 5.5)`, ta:`مخطط قاعدة البيانات العلائقية (الشركة، الشكل 5.5)`, i:2, img:1,
p:[[`# The COMPANY database schema used in all the following examples.`,`# مخطط قاعدة بيانات الشركة المستخدم في كل الأمثلة التالية.`]],
x:`احفظ هذه الجداول الستة لأن كل الأمثلة عليها: <b>EMPLOYEE</b> (الموظفون، و DNO رقم قسم الموظف، و SUPERSSN رقم مشرفه)، <b>DEPARTMENT</b> (الأقسام، و MGRSSN رقم المدير)، <b>DEPT_LOCATIONS</b> (مواقع كل قسم)، <b>PROJECT</b> (المشاريع، و DNUM القسم المسؤول)، <b>WORKS_ON</b> (من يعمل على أي مشروع وكم ساعة)، <b>DEPENDENT</b> (تابعو الموظف). الخط تحت الاسم = مفتاح أساسي.`
},

{n:20, t:`Populated Database (Figure 5.6)`, ta:`قاعدة البيانات مع بياناتها (الشكل 5.6)`, i:1, img:1,
p:[[`# The COMPANY database filled with data.`,`# قاعدة بيانات الشركة معبّأة بالبيانات.`]],
x:`نفس الجداول مع صفوفها. ارجع لها لما تبغى تعرف نتيجة استعلام. مثال: قسم Research رقمه 5، والموظف Franklin Wong مولود 1955.`
},

{n:21, t:`Simple SQL Queries`, ta:`استعلامات SQL بسيطة`, i:2,
p:[
[`Basic SQL queries correspond to using the following operations of the relational algebra:`,`استعلامات SQL الأساسية تقابل استخدام عمليات الجبر العلائقي التالية:`],
[`- SELECT`,`الاختيار (SELECT)`],[`- PROJECT`,`الإسقاط (PROJECT)`],[`- JOIN`,`الربط (JOIN)`],
[`All subsequent examples use the COMPANY database.`,`كل الأمثلة التالية تستخدم قاعدة بيانات الشركة.`]
],
x:`ربط مع الشابتر 5: شرط WHERE = عملية SELECT (اختيار صفوف)، وقائمة الأعمدة بعد SELECT = عملية PROJECT (اختيار أعمدة)، وشرط ربط جدولين = JOIN.`
},

{n:22, t:`Simple SQL Queries (Query 0)`, ta:`استعلامات بسيطة (الاستعلام 0)`, i:2,
p:[
[`Example of a simple query on one relation.`,`مثال على استعلام بسيط على جدول واحد.`],
[`**Query 0:** Retrieve the birthdate and address of the employee whose name is 'John B. Smith'.`,`**الاستعلام 0:** استرجع تاريخ ميلاد وعنوان الموظف الذي اسمه 'John B. Smith'.`],
[`$Q0: SELECT BDATE, ADDRESS
    FROM   EMPLOYEE
    WHERE  FNAME='John' AND MINIT='B' AND LNAME='Smith'`,`اعرض BDATE و ADDRESS من جدول EMPLOYEE للصف الذي اسمه الأول John والأوسط B والأخير Smith.`],
[`Similar to a SELECT-PROJECT pair of relational algebra operations:`,`يشبه زوج عمليات SELECT-PROJECT في الجبر العلائقي:`],
[`- The SELECT-clause specifies the projection attributes and the WHERE-clause specifies the selection condition.`,`جملة SELECT تحدد صفات الإسقاط، وجملة WHERE تحدد شرط الاختيار.`],
[`- However, the result of the query may contain duplicate tuples.`,`لكن نتيجة الاستعلام قد تحتوي صفوفًا مكررة.`]
],
x:`النصوص تُكتب بين علامتي تنصيص مفردة <code>'John'</code>. وشروط متعددة تُربط بـ <code>AND</code>.`
},

{n:23, t:`Simple SQL Queries (Query 1)`, ta:`استعلامات بسيطة (الاستعلام 1)`, i:3,
p:[
[`**Query 1:** Retrieve the name and address of all employees who work for the 'Research' department.`,`**الاستعلام 1:** استرجع اسم وعنوان كل الموظفين الذين يعملون في قسم 'Research'.`],
[`$Q1: SELECT FNAME, LNAME, ADDRESS
    FROM   EMPLOYEE, DEPARTMENT
    WHERE  DNAME='Research' AND DNUMBER=DNO`,`من الجدولين: خذ الموظف الذي رقم قسمه DNO يساوي رقم قسم Research.`],
[`Similar to a SELECT-PROJECT-JOIN sequence of relational algebra operations.`,`يشبه سلسلة عمليات SELECT-PROJECT-JOIN في الجبر العلائقي.`],
[`- (DNAME='Research') is a **selection condition** (corresponds to a SELECT operation in relational algebra).`,`(DNAME='Research') **شرط اختيار** (يقابل عملية SELECT في الجبر العلائقي).`],
[`- (DNUMBER=DNO) is a **join condition** (corresponds to a JOIN operation in relational algebra).`,`(DNUMBER=DNO) **شرط ربط** (يقابل عملية JOIN في الجبر العلائقي).`]
],
x:`اسم القسم موجود في DEPARTMENT، والموظف في EMPLOYEE. نربطهما بالعمود المشترك: رقم القسم (DNUMBER في جدول الأقسام = DNO في جدول الموظفين).`,
q:[
{k:'diff', q:`What is the difference between a selection condition and a join condition?`, a:`A **selection condition** chooses tuples from a relation, e.g. DNAME='Research' (SELECT operation).\nA **join condition** matches tuples from two relations, e.g. DNUMBER=DNO (JOIN operation).`, aa:`شرط الاختيار يختار صفوفًا بقيمة، وشرط الربط يربط جدولين بعمود مشترك.`, b:2, p:2, w:`مذكوران صراحة في السلايد`},
{k:'sql', q:`Retrieve the name and address of all employees who work for the 'Research' department.`, code:`SELECT FNAME, LNAME, ADDRESS\nFROM   EMPLOYEE, DEPARTMENT\nWHERE  DNAME='Research' AND DNUMBER=DNO;`, aa:`احفظ هذا النمط: جدولان في FROM + شرط اختيار + شرط ربط.`, p:2, w:`أكثر مثال يتكرر في الشابتر (Q1 يأتي بثلاث صيغ)`}
]
},

{n:24, t:`Simple SQL Queries (Query 2)`, ta:`استعلامات بسيطة (الاستعلام 2)`, i:2,
p:[
[`**Query 2:** For every project located in 'Stafford', list the project number, the controlling department number, and the department manager's last name, address, and birthdate.`,`**الاستعلام 2:** لكل مشروع موقعه 'Stafford'، اعرض رقم المشروع، ورقم القسم المسؤول عنه، واسم مدير القسم الأخير وعنوانه وتاريخ ميلاده.`],
[`$Q2: SELECT PNUMBER, DNUM, LNAME, BDATE, ADDRESS
    FROM   PROJECT, DEPARTMENT, EMPLOYEE
    WHERE  DNUM=DNUMBER AND MGRSSN=SSN
           AND PLOCATION='Stafford'`,`ثلاثة جداول: المشروع ← قسمه ← مدير القسم، بشرط أن موقع المشروع Stafford.`],
[`In Q2, there are two join conditions:`,`في Q2 يوجد شرطا ربط:`],
[`- The join condition DNUM=DNUMBER relates a project to its controlling department.`,`شرط الربط DNUM=DNUMBER يربط المشروع بالقسم المسؤول عنه.`],
[`- The join condition MGRSSN=SSN relates the controlling department to the employee who manages that department.`,`شرط الربط MGRSSN=SSN يربط القسم بالموظف الذي يديره.`]
],
x:`قاعدة: لو عندك <b>3 جداول</b> في FROM تحتاج غالبًا <b>شرطَي ربط</b> (عدد الجداول ناقص واحد).`
},

{n:25, t:`Ambiguous Attribute Names`, ta:`أسماء الصفات الملتبسة`, i:2,
p:[
[`In SQL, we can use the same name for two (or more) attributes as long as the attributes are in different relations.`,`في SQL يمكن استخدام نفس الاسم لصفتين (أو أكثر) طالما كانتا في جدولين مختلفين.`],
[`A query that refers to two or more attributes with the same name must qualify the attribute name with the relation name by prefixing the relation name to the attribute name.`,`الاستعلام الذي يشير إلى صفتين أو أكثر بنفس الاسم يجب أن يميّز اسم الصفة باسم الجدول، بكتابة اسم الجدول قبل اسم الصفة.`],
[`Example: EMPLOYEE.LNAME, DEPARTMENT.DNAME`,`مثال: EMPLOYEE.LNAME و DEPARTMENT.DNAME`]
],
x:`لو جدولان فيهما عمود اسمه NAME، تكتب <code>EMPLOYEE.NAME</code> و <code>DEPARTMENT.NAME</code> حتى يعرف النظام أي واحد تقصد.`
},

{n:26, t:`ALIASES`, ta:`الأسماء المستعارة`, i:2,
p:[
[`Some queries need to refer to the same relation twice. In this case, aliases are given to the relation name.`,`بعض الاستعلامات تحتاج للإشارة لنفس الجدول مرتين. في هذه الحالة تُعطى أسماء مستعارة لاسم الجدول.`],
[`**Query 8:** For each employee, retrieve the employee's name, and the name of his or her immediate supervisor.`,`**الاستعلام 8:** لكل موظف، استرجع اسمه واسم مشرفه المباشر.`],
[`$Q8: SELECT E.FNAME, E.LNAME, S.FNAME, S.LNAME
    FROM   EMPLOYEE E, EMPLOYEE S
    WHERE  E.SUPERSSN=S.SSN`,`E نسخة من EMPLOYEE تمثل الموظف، و S نسخة ثانية تمثل المشرف. نربط: رقم مشرف الموظف = رقم المشرف.`],
[`In Q8, the alternate relation names E and S are called **aliases** or **tuple variables** for the EMPLOYEE relation.`,`في Q8 الاسمان البديلان E و S يسمّيان **أسماء مستعارة** أو **متغيرات صفوف** لجدول EMPLOYEE.`],
[`We can think of E and S as two different copies of EMPLOYEE; E represents employees in role of supervisees and S represents employees in role of supervisors.`,`يمكن اعتبار E و S نسختين مختلفتين من EMPLOYEE؛ E تمثل الموظفين بدور «المُشرَف عليهم»، و S تمثلهم بدور «المشرفين».`]
],
x:`الموظف ومشرفه في نفس الجدول، فنحتاج الجدول مرتين باسمين مختلفين. هذا نفس فكرة <b>العلاقة العودية</b> في الشابتر 4 (SUPERVISION).`,
q:[
{k:'def', q:`Define: Alias (tuple variable)`, a:`An alternate name given to a relation in a query, used when the query needs to refer to the same relation twice (e.g. EMPLOYEE E, EMPLOYEE S).`, aa:`اسم بديل للجدول داخل الاستعلام، نحتاجه لما نستخدم نفس الجدول مرتين.`, b:2, p:2, w:`مصطلح معرّف في السلايد`}
]
},

{n:27, t:`ALIASES (contd.)`, ta:`الأسماء المستعارة (تابع)`, i:1,
p:[
[`Aliasing can also be used in any SQL query for convenience.`,`يمكن استخدام الأسماء المستعارة في أي استعلام للتسهيل.`],
[`Can also use the AS keyword to specify aliases:`,`ويمكن استخدام الكلمة AS لتحديد الاسم المستعار:`],
[`$Q8: SELECT E.FNAME, E.LNAME, S.FNAME, S.LNAME
    FROM   EMPLOYEE AS E, EMPLOYEE AS S
    WHERE  E.SUPERSSN=S.SSN`,`نفس Q8 لكن بكلمة AS. النتيجة واحدة.`]
],
x:`<code>EMPLOYEE AS E</code> = <code>EMPLOYEE E</code>. كلمة AS اختيارية.`
},

{n:28, t:`UNSPECIFIED WHERE-clause`, ta:`جملة WHERE غير المحددة (غائبة)`, i:2,
p:[
[`A missing WHERE-clause indicates no condition; hence, all tuples of the relations in the FROM-clause are selected.`,`غياب جملة WHERE يعني عدم وجود شرط؛ لذلك تُختار كل صفوف الجداول المذكورة في FROM.`],
[`This is equivalent to the condition WHERE TRUE.`,`وهذا يعادل الشرط WHERE TRUE.`],
[`**Query 9:** Retrieve the SSN values for all employees.`,`**الاستعلام 9:** استرجع قيم SSN لكل الموظفين.`],
[`$Q9: SELECT SSN
    FROM   EMPLOYEE`,`كل أرقام الموظفين، بدون شرط.`],
[`If more than one relation is specified in the FROM-clause and there is no join condition, then the CARTESIAN PRODUCT of tuples is selected.`,`إذا ذُكر أكثر من جدول في FROM ولا يوجد شرط ربط، فسيُختار حاصل الضرب الديكارتي للصفوف.`]
],
x:`بدون WHERE = كل الصفوف. وبدون شرط ربط بين جدولين = كل صف من الأول مع كل صف من الثاني (Cartesian product، الشابتر 5).`,
tr:[`غياب WHERE = WHERE TRUE = كل الصفوف.`, `جدولان في FROM بدون شرط ربط = CARTESIAN PRODUCT.`]
},

{n:29, t:`UNSPECIFIED WHERE-clause (contd.)`, ta:`جملة WHERE الغائبة (تابع)`, i:2,
p:[
[`Example:`,`مثال:`],
[`$Q10: SELECT SSN, DNAME
     FROM   EMPLOYEE, DEPARTMENT`,`كل موظف مع كل قسم: لو 8 موظفين و3 أقسام تطلع 24 صفًا.`],
[`It is extremely important not to overlook specifying any selection and join conditions in the WHERE-clause; otherwise, incorrect and very large relations may result.`,`من المهم جدًا ألا تنسى تحديد شروط الاختيار والربط في WHERE؛ وإلا قد تنتج جداول خاطئة وكبيرة جدًا.`]
],
x:`هذا تحذير: نسيان شرط الربط يعطيك نتيجة ضخمة وخاطئة.`
},

{n:30, t:`Use of The Asterisk (*)`, ta:`استخدام النجمة (*)`, i:2,
p:[
[`To retrieve all the attribute values of the selected tuples, a * is used, which stands for all the attributes.`,`لاسترجاع كل قيم الصفات للصفوف المختارة تُستخدم *، وهي تعني كل الصفات.`],
[`$Q1C: SELECT *
     FROM   EMPLOYEE
     WHERE  DNO=5`,`كل أعمدة الموظفين في القسم 5.`],
[`$Q1D: SELECT *
     FROM   EMPLOYEE, DEPARTMENT
     WHERE  DNAME='Research' AND DNO=DNUMBER`,`كل أعمدة الجدولين لموظفي قسم Research.`]
],
x:`<code>*</code> = كل الأعمدة. مع جدولين تعطيك أعمدة الجدولين كلها.`
},

{n:31, t:`USE OF DISTINCT`, ta:`استخدام DISTINCT`, i:3,
p:[
[`SQL does not treat a relation as a set; duplicate tuples can appear.`,`SQL لا تعامل الجدول كمجموعة؛ فقد تظهر صفوف مكررة.`],
[`To eliminate duplicate tuples in a query result, the keyword DISTINCT is used.`,`لحذف الصفوف المكررة من نتيجة الاستعلام تُستخدم الكلمة DISTINCT.`],
[`For example, the result of Q11 may have duplicate SALARY values whereas Q11A does not have any duplicate values.`,`مثلًا، نتيجة Q11 قد تحتوي رواتب مكررة، بينما Q11A لا تحتوي أي تكرار.`],
[`$Q11:  SELECT SALARY
      FROM   EMPLOYEE

Q11A: SELECT DISTINCT SALARY
      FROM   EMPLOYEE`,`Q11 يعرض كل الرواتب حتى المكرر (25000 قد يظهر 3 مرات). Q11A يعرض كل راتب مرة واحدة.`]
],
x:`<code>DISTINCT</code> = احذف التكرار من النتيجة. تذكّر: في الجبر العلائقي PROJECT يحذف التكرار تلقائيًا، أما SQL فلازم تكتب DISTINCT.`,
q:[
{k:'def', q:`What is the use of the DISTINCT keyword?`, a:`It is used to eliminate duplicate tuples in a query result.`, aa:`لحذف الصفوف المكررة من النتيجة.`, b:1, p:2, w:`كلمة مهمة ومناسبة للصح والخطأ`}
],
tr:[`SQL لا تحذف التكرار تلقائيًا. DISTINCT هي التي تحذفه.`]
},

{n:32, t:`SET OPERATIONS`, ta:`عمليات المجموعات`, i:2,
p:[
[`SQL has directly incorporated some set operations.`,`SQL تضمّنت بعض عمليات المجموعات مباشرة.`],
[`There is a union operation (UNION), and in some versions of SQL there are set difference (MINUS) and intersection (INTERSECT) operations.`,`توجد عملية الاتحاد (UNION)، وفي بعض إصدارات SQL توجد عملية الفرق (MINUS) والتقاطع (INTERSECT).`],
[`The resulting relations of these set operations are sets of tuples; duplicate tuples are eliminated from the result.`,`نتائج عمليات المجموعات هذه مجموعات من الصفوف؛ أي يُحذف التكرار من النتيجة.`],
[`The set operations apply only to union compatible relations; the two relations must have the same attributes and the attributes must appear in the same order.`,`عمليات المجموعات تنطبق فقط على الجداول المتوافقة للاتحاد؛ يجب أن يكون للجدولين نفس الصفات وبنفس الترتيب.`],
[`Note: Not all operations are supported in a specific implementation.`,`ملاحظة: ليست كل العمليات مدعومة في كل نظام.`]
],
x:`استثناء مهم: عمليات المجموعات (UNION...) <b>تحذف التكرار تلقائيًا</b> بعكس SELECT العادي. وشرطها <b>Union compatible</b>: نفس الأعمدة بنفس الترتيب (مشروح أكثر في الشابتر 5).`,
tr:[`UNION تحذف التكرار تلقائيًا، أما SELECT العادي فلا.`]
},

{n:33, t:`SET OPERATIONS (Query 4)`, ta:`عمليات المجموعات (الاستعلام 4)`, i:1,
p:[
[`**Query 4:** Make a list of all project numbers for projects that involve an employee whose last name is 'Smith' as a worker or as a manager of the department that controls the project.`,`**الاستعلام 4:** اعمل قائمة بكل المشاريع التي يشارك فيها موظف اسمه الأخير 'Smith' إما كعامل فيها أو كمدير للقسم المسؤول عنها.`],
[`$Q4: (SELECT PNAME
     FROM   PROJECT, DEPARTMENT, EMPLOYEE
     WHERE  DNUM=DNUMBER AND MGRSSN=SSN AND LNAME='Smith')
    UNION
    (SELECT PNAME
     FROM   PROJECT, WORKS_ON, EMPLOYEE
     WHERE  PNUMBER=PNO AND ESSN=SSN AND LNAME='Smith')`,`الجزء الأول: مشاريع يديرها Smith (كمدير قسم). الجزء الثاني: مشاريع يعمل فيها Smith. UNION يجمعهما بدون تكرار.`]
],
x:`استعلامان كاملان بينهما <code>UNION</code>. في السلايد مكتوب في الجزء الثاني <code>NAME='Smith'</code> وهو خطأ مطبعي، الصحيح <code>LNAME</code>. والسؤال يقول «أرقام المشاريع» لكن الاستعلام يعرض PNAME؛ الفكرة نفسها.`
},

{n:34, t:`SUBSTRING COMPARISON (LIKE)`, ta:`مقارنة جزء من النص (LIKE)`, i:3,
p:[
[`The LIKE comparison operator is used to compare partial strings.`,`معامل المقارنة LIKE يُستخدم لمقارنة أجزاء من النصوص.`],
[`Two reserved characters are used: '%' (or '*' in some implementations) replaces an arbitrary number of characters, and '_' replaces a single arbitrary character.`,`يُستخدم رمزان محجوزان: '%' (أو '*' في بعض الأنظمة) يحل محل أي عدد من الحروف، و '_' يحل محل حرف واحد فقط.`]
],
x:`<code>'%Houston%'</code> = أي نص فيه Houston في أي مكان. <code>'A%'</code> = يبدأ بـ A. <code>'_a%'</code> = الحرف الثاني a.<br><b>%</b> = صفر أو أكثر من الحروف. <b>_</b> = حرف واحد بالضبط.`,
q:[
{k:'diff', q:`What is the difference between '%' and '_' in the LIKE operator?`, a:`**'%'** replaces an arbitrary number of characters.\n**'_'** replaces a single arbitrary character.`, aa:`% أي عدد من الحروف، _ حرف واحد فقط.`, b:1, p:2, w:`سطر صريح وسهل كسؤال فرق أو اختيار`}
],
tr:[`% = أي عدد من الحروف (حتى صفر). _ = حرف واحد بالضبط.`]
},

{n:35, t:`SUBSTRING COMPARISON (Query 25)`, ta:`مقارنة جزء من النص (الاستعلام 25)`, i:2,
p:[
[`**Query 25:** Retrieve all employees whose address is in Houston, Texas. Here, the value of the ADDRESS attribute must contain the substring 'Houston,TX' in it.`,`**الاستعلام 25:** استرجع كل الموظفين الذين عنوانهم في Houston, Texas. هنا يجب أن تحتوي قيمة ADDRESS على النص 'Houston,TX'.`],
[`$Q25: SELECT FNAME, LNAME
     FROM   EMPLOYEE
     WHERE  ADDRESS LIKE '%Houston,TX%'`,`أي عنوان فيه Houston,TX في أي مكان (قبله وبعده أي شيء).`]
],
x:`<code>%</code> في البداية والنهاية = النص المطلوب في أي مكان داخل العنوان.`,
q:[
{k:'sql', q:`Retrieve all employees whose address is in Houston, Texas.`, code:`SELECT FNAME, LNAME\nFROM   EMPLOYEE\nWHERE  ADDRESS LIKE '%Houston,TX%';`, aa:`LIKE مع % من الجهتين.`, p:1, w:`مثال LIKE من السلايد`}
]
},

{n:36, t:`SUBSTRING COMPARISON (Query 26)`, ta:`مقارنة جزء من النص (الاستعلام 26)`, i:2,
p:[
[`**Query 26:** Retrieve all employees who were born during the 1950s.`,`**الاستعلام 26:** استرجع كل الموظفين المولودين في الخمسينيات.`],
[`Here, '5' must be the 3rd character of the string (according to our format for date), so the BDATE value is '195_-__-__', with each underscore as a place holder for a single arbitrary character.`,`هنا يجب أن يكون '5' هو الحرف الثالث في النص (حسب صيغة التاريخ عندنا)، فتكون قيمة BDATE هي '195_-__-__'، وكل شرطة سفلية مكان لحرف واحد أيًّا كان.`],
[`$Q26: SELECT FNAME, LNAME
     FROM   EMPLOYEE
     WHERE  BDATE LIKE '195_-__-__'`,`التاريخ يبدأ بـ 195 ثم رقم واحد، ثم شهر ويوم أيًّا كانا.`],
[`Franklin Wong (born on 1955-12-08) will be found.`,`سيُعثر على Franklin Wong (مولود 1955-12-08).`]
],
x:`هنا استخدمنا <code>_</code> لأن عدد الحروف معروف بالضبط: كل <code>_</code> = رقم واحد.`
},

{n:37, t:`ARITHMETIC OPERATIONS`, ta:`العمليات الحسابية`, i:2,
p:[
[`The standard arithmetic operators '+', '-', '*', and '/' (for addition, subtraction, multiplication, and division, respectively) can be applied to numeric values in an SQL query result.`,`المعاملات الحسابية القياسية '+' و '-' و '*' و '/' (للجمع والطرح والضرب والقسمة على الترتيب) يمكن تطبيقها على القيم الرقمية في نتيجة الاستعلام.`],
[`**Query 27:** Show the effect of giving all employees who work on the 'ProductX' project a 10% raise.`,`**الاستعلام 27:** اعرض أثر إعطاء كل الموظفين العاملين على مشروع 'ProductX' زيادة 10%.`],
[`$Q27: SELECT FNAME, LNAME, 1.1*SALARY
     FROM   EMPLOYEE, WORKS_ON, PROJECT
     WHERE  SSN=ESSN AND PNO=PNUMBER AND PNAME='ProductX'`,`يعرض الراتب مضروبًا في 1.1 (أي +10%) دون تغيير القيمة المخزنة.`]
],
x:`<code>1.1*SALARY</code> يعرض الراتب بعد الزيادة في النتيجة فقط، ولا يغيّره في الجدول. التغيير الفعلي يكون بـ <code>UPDATE</code> (سلايد 50).`
},

{n:38, t:`ORDER BY`, ta:`الترتيب ORDER BY`, i:2,
p:[
[`The ORDER BY clause is used to sort the tuples in a query result based on the values of some attribute(s).`,`جملة ORDER BY تُستخدم لترتيب صفوف نتيجة الاستعلام حسب قيم صفة أو أكثر.`],
[`**Query 28:** Retrieve a list of employees and the projects each works in, ordered by the employee's department, and within each department ordered alphabetically by employee last name.`,`**الاستعلام 28:** استرجع قائمة الموظفين والمشاريع التي يعمل فيها كل منهم، مرتبة حسب قسم الموظف، وداخل كل قسم أبجديًا حسب اسم الموظف الأخير.`],
[`$Q28: SELECT DNAME, LNAME, FNAME, PNAME
     FROM   DEPARTMENT, EMPLOYEE, WORKS_ON, PROJECT
     WHERE  DNUMBER=DNO AND SSN=ESSN AND PNO=PNUMBER
     ORDER BY DNAME, LNAME`,`رتّب أولًا باسم القسم، وإذا تساوى القسم رتّب باسم العائلة.`]
],
x:`<code>ORDER BY DNAME, LNAME</code>: الترتيب الأول بالقسم، والثاني بالاسم داخل نفس القسم.`
},

{n:39, t:`ORDER BY (contd.)`, ta:`الترتيب (تابع)`, i:3,
p:[
[`The default order is in ascending order of values.`,`الترتيب الافتراضي تصاعدي.`],
[`We can specify the keyword DESC if we want a descending order; the keyword ASC can be used to explicitly specify ascending order, even though it is the default.`,`يمكن كتابة DESC إذا أردنا ترتيبًا تنازليًا؛ ويمكن كتابة ASC لتحديد الترتيب التصاعدي صراحة، رغم أنه الافتراضي.`]
],
x:`مثال: <code>ORDER BY SALARY DESC</code> = من الأعلى راتبًا للأقل.`,
tr:[`الترتيب الافتراضي في ORDER BY = تصاعدي ASC.`]
},

{n:40, t:`Specifying Updates in SQL`, ta:`تحديد التعديلات في SQL`, i:3,
p:[[`There are three SQL commands to modify the database: INSERT, DELETE, and UPDATE.`,`في SQL ثلاثة أوامر لتعديل قاعدة البيانات: INSERT (إضافة)، DELETE (حذف)، UPDATE (تحديث).`]],
x:`هذه أوامر DML تعدّل <b>البيانات</b> (الصفوف)، وليست البنية.`,
q:[
{k:'list', q:`List the three SQL commands used to modify the database.`, a:`INSERT, DELETE and UPDATE.`, aa:`الإضافة، الحذف، التحديث.`, b:2, p:2, w:`مذكورة مرتين (سلايد 40 و77)`}
]
},

{n:41, t:`INSERT`, ta:`الإضافة INSERT`, i:2,
p:[
[`In its simplest form, it is used to add one or more tuples to a relation.`,`في أبسط صوره يُستخدم لإضافة صف أو أكثر إلى جدول.`],
[`Attribute values should be listed in the same order as the attributes were specified in the CREATE TABLE command.`,`يجب كتابة القيم بنفس ترتيب الأعمدة كما حُددت في أمر CREATE TABLE.`]
],
x:`لو ما كتبت أسماء الأعمدة، لازم ترتّب القيم مثل ترتيب الأعمدة عند إنشاء الجدول.`
},

{n:42, t:`INSERT (examples)`, ta:`الإضافة (أمثلة)`, i:2,
p:[
[`Example:`,`مثال:`],
[`$U1: INSERT INTO EMPLOYEE
    VALUES ('Richard','K','Marini', '653298653', '30-DEC-52',
            '98 Oak Forest,Katy,TX', 'M', 37000,'987654321', 4 )`,`يضيف موظفًا كاملًا بكل القيم بنفس ترتيب الأعمدة.`],
[`An alternate form of INSERT specifies explicitly the attribute names that correspond to the values in the new tuple.`,`صيغة بديلة لـ INSERT تحدد صراحة أسماء الأعمدة المقابلة للقيم في الصف الجديد.`],
[`- Attributes with NULL values can be left out.`,`الأعمدة التي قيمتها NULL يمكن تركها.`],
[`Example: Insert a tuple for a new EMPLOYEE for whom we only know the FNAME, LNAME, and SSN attributes.`,`مثال: أضف صفًا لموظف جديد لا نعرف عنه إلا FNAME و LNAME و SSN.`],
[`$U1A: INSERT INTO EMPLOYEE (FNAME, LNAME, SSN)
     VALUES ('Richard', 'Marini', '653298653')`,`نذكر الأعمدة الثلاثة فقط، والباقي يصير NULL.`]
],
x:`صيغتان: بدون أسماء أعمدة (لازم كل القيم بالترتيب)، أو مع أسماء الأعمدة (تكتب ما تعرفه فقط).`,
q:[
{k:'sql', q:`Insert a new employee for whom we only know FNAME, LNAME and SSN.`, code:`INSERT INTO EMPLOYEE (FNAME, LNAME, SSN)\nVALUES ('Richard', 'Marini', '653298653');`, aa:`اذكر الأعمدة بين قوسين بعد اسم الجدول.`, p:1, w:`مثال من السلايد`}
]
},

{n:43, t:`INSERT (notes)`, ta:`الإضافة (ملاحظات)`, i:1,
p:[
[`**Important Note:** Only the constraints specified in the DDL commands are automatically enforced by the DBMS when updates are applied to the database.`,`**ملاحظة مهمة:** القيود المحددة في أوامر DDL فقط هي التي يفرضها الـ DBMS تلقائيًا عند تطبيق التحديثات على القاعدة.`],
[`Another variation of INSERT allows insertion of multiple tuples resulting from a query into a relation.`,`وصيغة أخرى من INSERT تسمح بإدخال عدة صفوف ناتجة عن استعلام إلى جدول.`]
],
x:`لو ما كتبت قيدًا في CREATE TABLE، النظام ما يفرضه. والصيغة الثانية تنسخ نتيجة SELECT إلى جدول (السلايد التالي).`
},

{n:44, t:`INSERT (from a query)`, ta:`الإضافة (من نتيجة استعلام)`, i:1,
p:[
[`Example: Suppose we want to create a temporary table that has the name, number of employees, and total salaries for each department.`,`مثال: نريد إنشاء جدول مؤقت فيه اسم كل قسم وعدد موظفيه ومجموع رواتبهم.`],
[`A table DEPTS_INFO is created by U3A, and is loaded with the summary information retrieved from the database by the query in U3B.`,`الجدول DEPTS_INFO يُنشأ بـ U3A، ثم يُعبّأ بالمعلومات الملخّصة المسترجعة من القاعدة بالاستعلام في U3B.`],
[`$U3A: CREATE TABLE DEPTS_INFO
       (DEPT_NAME   VARCHAR(10),
        NO_OF_EMPS  INTEGER,
        TOTAL_SAL   INTEGER);

U3B: INSERT INTO DEPTS_INFO (DEPT_NAME, NO_OF_EMPS, TOTAL_SAL)
     SELECT   DNAME, COUNT (*), SUM (SALARY)
     FROM     DEPARTMENT, EMPLOYEE
     WHERE    DNUMBER=DNO
     GROUP BY DNAME ;`,`U3A ينشئ الجدول. U3B يحسب لكل قسم عدد الموظفين ومجموع الرواتب ويدخلها فيه.`]
],
x:`INSERT بدل VALUES يأخذ نتيجة SELECT كاملة.`
},

{n:45, t:`INSERT (contd.)`, ta:`الإضافة (تابع)`, i:1,
p:[[`Note: The DEPTS_INFO table may not be up-to-date if we change the tuples in either the DEPARTMENT or the EMPLOYEE relations after issuing U3B. We have to create a view (see later) to keep such a table up to date.`,`ملاحظة: جدول DEPTS_INFO قد لا يكون محدّثًا إذا غيّرنا صفوف DEPARTMENT أو EMPLOYEE بعد تنفيذ U3B. علينا إنشاء عرض (view) ليبقى هذا الجدول محدّثًا.`]],
x:`الجدول المنسوخ «صورة» قديمة لا تتحدث تلقائيًا. الـ <b>view</b> يُحسب من جديد كل مرة فيبقى محدّثًا.`
},

{n:46, t:`DELETE`, ta:`الحذف DELETE`, i:3,
p:[
[`Removes tuples from a relation.`,`يحذف صفوفًا من جدول.`],
[`- Includes a WHERE-clause to select the tuples to be deleted.`,`يتضمن جملة WHERE لاختيار الصفوف المراد حذفها.`],
[`- Referential integrity should be enforced.`,`يجب فرض سلامة الإشارة (المفاتيح الأجنبية).`],
[`- Tuples are deleted from only one table at a time (unless CASCADE is specified on a referential integrity constraint).`,`تُحذف الصفوف من جدول واحد فقط في كل مرة (إلا إذا حُدد CASCADE على قيد المفتاح الأجنبي).`],
[`- A missing WHERE-clause specifies that all tuples in the relation are to be deleted; the table then becomes an empty table.`,`غياب WHERE يعني حذف كل صفوف الجدول؛ فيصبح الجدول فارغًا.`],
[`- The number of tuples deleted depends on the number of tuples in the relation that satisfy the WHERE-clause.`,`عدد الصفوف المحذوفة يعتمد على عدد الصفوف التي تحقق شرط WHERE.`]
],
x:`انتبه: <code>DELETE FROM EMPLOYEE</code> بدون WHERE يمسح كل الموظفين، لكن الجدول يبقى (فارغًا). أما <code>DROP TABLE</code> فيمسح الجدول نفسه.`,
tr:[`DELETE بدون WHERE = جدول فارغ (وليس حذف الجدول).`, `DELETE يحذف من جدول واحد فقط، إلا مع CASCADE.`]
},

{n:47, t:`DELETE (examples)`, ta:`الحذف (أمثلة)`, i:2,
p:[
[`$U4A: DELETE FROM EMPLOYEE
     WHERE LNAME='Brown'`,`يحذف كل موظف اسمه الأخير Brown (قد يكون أكثر من واحد).`],
[`$U4B: DELETE FROM EMPLOYEE
     WHERE SSN='123456789'`,`يحذف موظفًا واحدًا (لأن SSN مفتاح).`],
[`$U4C: DELETE FROM EMPLOYEE
     WHERE DNO IN (SELECT DNUMBER
                   FROM   DEPARTMENT
                   WHERE  DNAME='Research')`,`يحذف كل موظفي قسم Research، باستعلام متداخل يجيب رقم القسم.`],
[`$U4D: DELETE FROM EMPLOYEE`,`يحذف كل الموظفين؛ الجدول يبقى فارغًا.`]
],
x:`أربعة أمثلة من الأقل للأكثر: بالاسم، بالمفتاح، باستعلام متداخل، وبدون شرط.`
},

{n:48, t:`UPDATE`, ta:`التحديث UPDATE`, i:3,
p:[
[`Used to modify attribute values of one or more selected tuples.`,`يُستخدم لتعديل قيم الصفات في صف أو أكثر من الصفوف المختارة.`],
[`A WHERE-clause selects the tuples to be modified.`,`جملة WHERE تختار الصفوف المراد تعديلها.`],
[`An additional SET-clause specifies the attributes to be modified and their new values.`,`وجملة SET إضافية تحدد الصفات المراد تعديلها وقيمها الجديدة.`],
[`Each command modifies tuples in the same relation.`,`كل أمر يعدّل صفوفًا في نفس الجدول.`],
[`Referential integrity should be enforced.`,`يجب فرض سلامة الإشارة.`]
],
x:`الصيغة: <code>UPDATE</code> الجدول <code>SET</code> عمود = قيمة <code>WHERE</code> شرط.`,
q:[
{k:'diff', q:`What is the difference between the WHERE-clause and the SET-clause in UPDATE?`, a:`The **WHERE**-clause selects the tuples to be modified.\nThe **SET**-clause specifies the attributes to be modified and their new values.`, aa:`WHERE تختار الصفوف، و SET تحدد الأعمدة وقيمها الجديدة.`, b:1, p:1, w:`نص السلايد مباشرة`}
]
},

{n:49, t:`UPDATE (Example U5)`, ta:`التحديث (المثال U5)`, i:2,
p:[
[`Example: Change the location and controlling department number of project number 10 to 'Bellaire' and 5, respectively.`,`مثال: غيّر موقع المشروع رقم 10 ورقم قسمه المسؤول إلى 'Bellaire' و 5 على الترتيب.`],
[`$U5: UPDATE PROJECT
    SET    PLOCATION = 'Bellaire', DNUM = 5
    WHERE  PNUMBER=10`,`عدّل عمودين في صف المشروع رقم 10.`]
],
x:`عدة أعمدة في SET يُفصل بينها بفاصلة.`,
q:[
{k:'sql', q:`Change the location and controlling department number of project number 10 to 'Bellaire' and 5.`, code:`UPDATE PROJECT\nSET    PLOCATION = 'Bellaire', DNUM = 5\nWHERE  PNUMBER = 10;`, p:1, w:`مثال من السلايد`}
]
},

{n:50, t:`UPDATE (Example U6)`, ta:`التحديث (المثال U6)`, i:2,
p:[
[`Example: Give all employees in the 'Research' department a 10% raise in salary.`,`مثال: أعطِ كل موظفي قسم 'Research' زيادة 10% في الراتب.`],
[`$U6: UPDATE EMPLOYEE
    SET    SALARY = SALARY *1.1
    WHERE  DNO IN (SELECT DNUMBER
                   FROM   DEPARTMENT
                   WHERE  DNAME='Research')`,`كل موظف رقم قسمه هو رقم Research: راتبه الجديد = القديم × 1.1.`],
[`In this request, the modified SALARY value depends on the original SALARY value in each tuple.`,`في هذا الطلب، قيمة SALARY الجديدة تعتمد على قيمتها الأصلية في كل صف.`],
[`- The reference to the SALARY attribute on the right of = refers to the old SALARY value before modification.`,`SALARY على يمين = تعني القيمة القديمة قبل التعديل.`],
[`- The reference to the SALARY attribute on the left of = refers to the new SALARY value after modification.`,`SALARY على يسار = تعني القيمة الجديدة بعد التعديل.`]
],
x:`<code>SALARY = SALARY * 1.1</code>: اليمين = القديم، اليسار = الجديد.`,
tr:[`في SET SALARY = SALARY*1.1: الطرف الأيمن هو القيمة القديمة.`]
},

{n:51, t:`On-Line Demo`, ta:`عرض عملي مباشر`, i:0, skip:`عنوان فقط: كان عرضًا عمليًا في المحاضرة.`},

{n:52, t:`NESTING OF QUERIES`, ta:`تداخل الاستعلامات`, i:3,
p:[
[`A complete SELECT query, called a **nested query**, can be specified within the WHERE-clause of another query, called the **outer query**.`,`يمكن كتابة استعلام SELECT كامل، يسمى **الاستعلام المتداخل**، داخل جملة WHERE لاستعلام آخر يسمى **الاستعلام الخارجي**.`],
[`Many of the previous queries can be specified in an alternative form using nesting.`,`كثير من الاستعلامات السابقة يمكن كتابتها بصيغة بديلة باستخدام التداخل.`],
[`**Query 1:** Retrieve the name and address of all employees who work for the 'Research' department.`,`**الاستعلام 1:** استرجع اسم وعنوان كل الموظفين في قسم 'Research'.`],
[`$Q1: SELECT Fname, Lname, Address
    FROM   EMPLOYEE
    WHERE  Dno IN (SELECT Dnumber
                   FROM   DEPARTMENT
                   WHERE  Dname='Research')`,`الداخلي يجيب رقم قسم Research (5)، والخارجي يجيب الموظفين الذين Dno عندهم من ضمن هذه النتيجة.`]
],
x:`الاستعلام الداخلي يُنفَّذ أولًا ويعطي قيمة (أو قائمة)، ثم الخارجي يستخدمها. هذا نفس Q1 من سلايد 23 لكن بدون شرط ربط.`,
q:[
{k:'def', q:`Define: Nested query`, a:`A complete SELECT query that is specified within the WHERE-clause of another query (the outer query).`, aa:`استعلام كامل داخل WHERE لاستعلام آخر يسمى الخارجي.`, b:1, p:2, w:`تعريف صريح في السلايد`}
]
},

{n:53, t:`NESTING OF QUERIES (contd.)`, ta:`تداخل الاستعلامات (تابع)`, i:2,
p:[
[`The nested query selects the number of the 'Research' department.`,`الاستعلام المتداخل يختار رقم قسم 'Research'.`],
[`The outer query selects an EMPLOYEE tuple if its DNO value is in the result of the nested query.`,`الاستعلام الخارجي يختار صف الموظف إذا كانت قيمة DNO عنده موجودة في نتيجة الاستعلام المتداخل.`],
[`The comparison operator **IN** compares a value v with a set (or multi-set) of values V, and evaluates to TRUE if v is one of the elements in V.`,`معامل المقارنة **IN** يقارن قيمة v بمجموعة (أو مجموعة متعددة) من القيم V، ويعطي TRUE إذا كانت v أحد عناصر V.`],
[`In general, we can have several levels of nested queries.`,`وبشكل عام يمكن أن يكون للاستعلامات المتداخلة عدة مستويات.`],
[`A reference to an unqualified attribute refers to the relation declared in the innermost nested query.`,`الإشارة إلى صفة بدون اسم جدولها تعود إلى الجدول المعرَّف في أعمق استعلام متداخل.`],
[`In this example, the nested query is not correlated with the outer query.`,`في هذا المثال، الاستعلام المتداخل غير مترابط مع الخارجي.`]
],
x:`<code>IN</code> = «من ضمن القائمة». مثال: <code>5 IN (1, 5, 7)</code> = TRUE.`
},

{n:54, t:`CORRELATED NESTED QUERIES`, ta:`الاستعلامات المتداخلة المترابطة`, i:3,
p:[
[`If a condition in the WHERE-clause of a nested query references an attribute of a relation declared in the outer query, the two queries are said to be **correlated**.`,`إذا أشار شرط في WHERE الاستعلام المتداخل إلى صفة من جدول معرَّف في الاستعلام الخارجي، يقال إن الاستعلامين **مترابطان**.`],
[`The result of a correlated nested query is different for each tuple (or combination of tuples) of the relation(s) of the outer query.`,`نتيجة الاستعلام المتداخل المترابط تختلف لكل صف (أو مجموعة صفوف) من جداول الاستعلام الخارجي.`],
[`**Query 12:** Retrieve the name of each employee who has a dependent with the same first name as the employee.`,`**الاستعلام 12:** استرجع اسم كل موظف عنده تابع (ابن/زوج...) بنفس اسمه الأول.`],
[`$Q12: SELECT E.FNAME, E.LNAME
     FROM   EMPLOYEE AS E
     WHERE  E.SSN IN (SELECT ESSN
                      FROM   DEPENDENT
                      WHERE  ESSN=E.SSN AND
                             E.FNAME=DEPENDENT_NAME)`,`الداخلي يستخدم E.SSN و E.FNAME من الخارجي، فيُعاد حسابه لكل موظف.`]
],
x:`الفرق الجوهري: <b>غير المترابط</b> يُنفَّذ مرة واحدة (مثل Q1). <b>المترابط</b> يستخدم عمودًا من الخارجي (<code>E.SSN</code>) فيُنفَّذ من جديد لكل صف في الخارجي.`,
q:[
{k:'diff', q:`What is the difference between a nested query and a correlated nested query?`, a:`In a (non-correlated) **nested query**, the inner query does not use the outer query; it gives the same result once.\nIn a **correlated nested query**, a condition in the WHERE-clause of the nested query references an attribute of a relation declared in the outer query, so its result is different for each tuple of the outer query.`, aa:`المتداخل العادي لا يعتمد على الخارجي. المترابط يشير لعمود من الخارجي فتختلف نتيجته لكل صف.`, b:2, p:2, w:`المفهومان في سلايدين متتاليين`}
]
},

{n:55, t:`CORRELATED NESTED QUERIES (contd.)`, ta:`المتداخلة المترابطة (تابع)`, i:1,
p:[
[`In Q12, the nested query has a different result for each tuple in the outer query.`,`في Q12 الاستعلام المتداخل له نتيجة مختلفة لكل صف في الخارجي.`],
[`A query written with nested SELECT... FROM... WHERE... blocks and using the = or IN comparison operators can always be expressed as a single block query. For example, Q12 may be written as in Q12A:`,`أي استعلام مكتوب بكتل SELECT... FROM... WHERE... متداخلة ويستخدم = أو IN يمكن دائمًا كتابته كاستعلام بكتلة واحدة. مثلًا Q12 يمكن كتابته كما في Q12A:`],
[`$Q12A: SELECT E.FNAME, E.LNAME
      FROM   EMPLOYEE E, DEPENDENT D
      WHERE  E.SSN=D.ESSN AND E.FNAME=D.DEPENDENT_NAME`,`نفس النتيجة بجدولين وشرط ربط، بدون تداخل.`]
],
x:`أي استعلام متداخل بـ <code>=</code> أو <code>IN</code> له نسخة بدون تداخل (ربط عادي).`
},

{n:56, t:`CONTAINS`, ta:`المعامل CONTAINS`, i:1,
p:[
[`The original SQL as specified for SYSTEM R also had a CONTAINS comparison operator, which is used in conjunction with nested correlated queries.`,`SQL الأصلية في نظام SYSTEM R كان فيها معامل مقارنة CONTAINS، يُستخدم مع الاستعلامات المتداخلة المترابطة.`],
[`This operator was dropped from the language, possibly because of the difficulty in implementing it efficiently.`,`هذا المعامل حُذف من اللغة، غالبًا لصعوبة تنفيذه بكفاءة.`],
[`Most implementations of SQL do not have this operator.`,`أغلب أنظمة SQL لا تحتوي هذا المعامل.`],
[`The CONTAINS operator compares two sets of values, and returns TRUE if one set contains all values in the other set.`,`المعامل CONTAINS يقارن مجموعتين من القيم، ويعطي TRUE إذا كانت إحداهما تحتوي كل قيم الأخرى.`],
[`Reminiscent of the division operation of algebra.`,`يذكّر بعملية القسمة في الجبر العلائقي.`]
],
x:`معلومة تاريخية: CONTAINS كان موجودًا وحُذف. لن تستخدمه في MySQL.`,
tr:[`CONTAINS حُذف من SQL ومعظم الأنظمة لا تدعمه.`]
},

{n:57, t:`CORRELATED NESTED QUERIES (Query 3)`, ta:`المتداخلة المترابطة (الاستعلام 3)`, i:1,
p:[
[`**Query 3:** Retrieve the name of each employee who works on all the projects controlled by department number 5.`,`**الاستعلام 3:** استرجع اسم كل موظف يعمل على كل المشاريع التي يتحكم فيها القسم رقم 5.`],
[`$Q3: SELECT FNAME, LNAME
    FROM   EMPLOYEE
    WHERE  ( (SELECT PNO
              FROM   WORKS_ON
              WHERE  SSN=ESSN)
             CONTAINS
             (SELECT PNUMBER
              FROM   PROJECT
              WHERE  DNUM=5) )`,`مشاريع الموظف «تحتوي» كل مشاريع القسم 5.`]
],
x:`كلمة «all» في السؤال هي التي تحتاج CONTAINS (أو القسمة في الجبر).`
},

{n:58, t:`CORRELATED NESTED QUERIES (contd.)`, ta:`المتداخلة المترابطة (تابع)`, i:1,
p:[
[`In Q3, the second nested query, which is not correlated with the outer query, retrieves the project numbers of all projects controlled by department 5.`,`في Q3 الاستعلام المتداخل الثاني، وهو غير مترابط مع الخارجي، يسترجع أرقام كل المشاريع التي يتحكم فيها القسم 5.`],
[`The first nested query, which is correlated, retrieves the project numbers on which the employee works, which is different for each employee tuple because of the correlation.`,`الاستعلام المتداخل الأول، وهو مترابط، يسترجع أرقام المشاريع التي يعمل عليها الموظف، وتختلف لكل موظف بسبب الترابط.`]
],
x:`مثال واحد فيه النوعان: الأول مترابط (يستخدم SSN من الخارجي)، والثاني غير مترابط.`
},

{n:59, t:`THE EXISTS FUNCTION`, ta:`الدالة EXISTS`, i:2,
p:[
[`EXISTS is used to check whether the result of a correlated nested query is empty (contains no tuples) or not.`,`EXISTS تُستخدم للتحقق هل نتيجة الاستعلام المتداخل المترابط فارغة (لا تحتوي صفوفًا) أم لا.`],
[`We can formulate Query 12 in an alternative form that uses EXISTS as Q12B.`,`يمكن صياغة الاستعلام 12 بصيغة بديلة تستخدم EXISTS كما في Q12B.`]
],
x:`<code>EXISTS</code> = «هل يوجد ولو صف واحد؟» ترجع TRUE أو FALSE.`,
q:[
{k:'def', q:`What is the use of the EXISTS function?`, a:`It is used to check whether the result of a correlated nested query is empty (contains no tuples) or not.`, aa:`للتحقق هل نتيجة الاستعلام المتداخل فارغة أم لا.`, b:1, p:2, w:`تعريف صريح في السلايد`}
]
},

{n:60, t:`THE EXISTS FUNCTION (Query 12B)`, ta:`الدالة EXISTS (الاستعلام 12B)`, i:2,
p:[
[`**Query 12:** Retrieve the name of each employee who has a dependent with the same first name as the employee.`,`**الاستعلام 12:** استرجع اسم كل موظف عنده تابع بنفس اسمه الأول.`],
[`$Q12B: SELECT FNAME, LNAME
      FROM   EMPLOYEE
      WHERE  EXISTS (SELECT *
                     FROM   DEPENDENT
                     WHERE  SSN=ESSN AND FNAME=DEPENDENT_NAME)`,`لكل موظف: هل يوجد تابع له بنفس اسمه؟ إذا نعم يظهر الموظف.`]
],
x:`نفس Q12 للمرة الثالثة (بـ IN، وبدون تداخل، وبـ EXISTS).`
},

{n:61, t:`THE EXISTS FUNCTION (Query 6)`, ta:`الدالة EXISTS (الاستعلام 6)`, i:2,
p:[
[`**Query 6:** Retrieve the names of employees who have no dependents.`,`**الاستعلام 6:** استرجع أسماء الموظفين الذين ليس لهم تابعون.`],
[`$Q6: SELECT FNAME, LNAME
    FROM   EMPLOYEE
    WHERE  NOT EXISTS (SELECT *
                       FROM   DEPENDENT
                       WHERE  SSN=ESSN)`,`لكل موظف: إذا لم يوجد أي تابع له، يظهر.`],
[`In Q6, the correlated nested query retrieves all DEPENDENT tuples related to an EMPLOYEE tuple. If none exist, the EMPLOYEE tuple is selected.`,`في Q6، الاستعلام المتداخل المترابط يسترجع كل صفوف DEPENDENT المرتبطة بصف الموظف. إذا لم يوجد أي منها، يُختار صف الموظف.`],
[`EXISTS is necessary for the expressive power of SQL.`,`EXISTS ضرورية للقوة التعبيرية في SQL.`]
],
x:`<code>NOT EXISTS</code> = «لا يوجد ولا صف». مفيدة لأسئلة «الذين ليس لهم...».`,
q:[
{k:'sql', q:`Retrieve the names of employees who have no dependents.`, code:`SELECT FNAME, LNAME\nFROM   EMPLOYEE\nWHERE  NOT EXISTS (SELECT *\n                   FROM   DEPENDENT\n                   WHERE  SSN = ESSN);`, aa:`«ليس لهم» = NOT EXISTS.`, p:1, w:`مثال من السلايد`}
]
},

{n:62, t:`EXPLICIT SETS`, ta:`المجموعات الصريحة`, i:2,
p:[
[`It is also possible to use an explicit (enumerated) set of values in the WHERE-clause rather than a nested query.`,`يمكن أيضًا استخدام مجموعة قيم صريحة (معدودة) في جملة WHERE بدلًا من استعلام متداخل.`],
[`**Query 13:** Retrieve the social security numbers of all employees who work on project number 1, 2, or 3.`,`**الاستعلام 13:** استرجع أرقام الضمان الاجتماعي لكل الموظفين الذين يعملون على المشروع 1 أو 2 أو 3.`],
[`$Q13: SELECT DISTINCT ESSN
     FROM   WORKS_ON
     WHERE  PNO IN (1, 2, 3)`,`القائمة (1, 2, 3) مكتوبة مباشرة. DISTINCT لأن الموظف قد يعمل على أكثر من مشروع منها.`]
],
x:`بدل استعلام داخلي، تكتب القيم بنفسك بين قوسين.`
},

{n:63, t:`NULLS IN SQL QUERIES`, ta:`القيم الفارغة NULL في الاستعلامات`, i:3,
p:[
[`SQL allows queries that check if a value is NULL (missing or undefined or not applicable).`,`SQL تسمح باستعلامات تتحقق هل القيمة NULL (مفقودة أو غير معرّفة أو غير منطبقة).`],
[`SQL uses IS or IS NOT to compare NULLs because it considers each NULL value distinct from other NULL values, so equality comparison is not appropriate.`,`SQL تستخدم IS أو IS NOT لمقارنة NULL لأنها تعتبر كل قيمة NULL مختلفة عن أي NULL آخر، فلا تصلح المقارنة بالمساواة.`],
[`**Query 14:** Retrieve the names of all employees who do not have supervisors.`,`**الاستعلام 14:** استرجع أسماء كل الموظفين الذين ليس لهم مشرفون.`],
[`$Q14: SELECT FNAME, LNAME
     FROM   EMPLOYEE
     WHERE  SUPERSSN IS NULL`,`الموظف الذي خانة مشرفه فارغة.`],
[`Note: If a join condition is specified, tuples with NULL values for the join attributes are not included in the result.`,`ملاحظة: إذا حُدد شرط ربط، فالصفوف التي قيمة عمود الربط فيها NULL لا تدخل في النتيجة.`]
],
x:`لماذا لا نكتب <code>= NULL</code>؟ لأن NULL يعني «غير معروف»، وكل NULL مختلف عن الآخر، فالمساواة لا معنى لها. الصحيح <code>IS NULL</code> أو <code>IS NOT NULL</code>.`,
q:[
{k:'explain', q:`Why does SQL use IS or IS NOT to compare NULLs instead of = ?`, a:`Because SQL considers each NULL value distinct from other NULL values, so equality comparison is not appropriate.`, aa:`لأن كل NULL يُعتبر مختلفًا عن الآخر، فالمساواة لا تصلح.`, b:1, p:2, w:`سبب صريح في السلايد`}
],
tr:[`المقارنة مع NULL تكون بـ IS NULL وليس بـ = NULL.`]
},

{n:64, t:`Joined Relations Feature in SQL2`, ta:`ميزة الجداول المربوطة في SQL2`, i:2,
p:[
[`Can specify a "joined relation" in the FROM-clause.`,`يمكن تحديد «جدول مربوط» في جملة FROM.`],
[`Looks like any other relation but is the result of a join.`,`يبدو مثل أي جدول آخر، لكنه ناتج عن ربط.`],
[`Allows the user to specify different types of joins (regular "theta" JOIN, NATURAL JOIN, LEFT OUTER JOIN, RIGHT OUTER JOIN, CROSS JOIN, etc).`,`يسمح للمستخدم بتحديد أنواع مختلفة من الربط (الربط العادي theta JOIN، الربط الطبيعي NATURAL JOIN، الربط الخارجي الأيسر LEFT OUTER JOIN، الأيمن RIGHT OUTER JOIN، الضرب CROSS JOIN، إلخ).`]
],
x:`بدل ما تكتب شرط الربط في WHERE، تكتب الربط في FROM مباشرة.`,
q:[
{k:'list', q:`List the types of joins that can be specified in SQL2.`, a:`Regular (theta) JOIN, NATURAL JOIN, LEFT OUTER JOIN, RIGHT OUTER JOIN, CROSS JOIN.`, aa:`الربط العادي، الطبيعي، الخارجي الأيسر، الخارجي الأيمن، والضرب.`, b:1, p:1, w:`قائمة في السلايد`}
]
},

{n:65, t:`Joined Relations Feature in SQL2 (examples)`, ta:`الجداول المربوطة (أمثلة)`, i:2,
p:[
[`Examples:`,`أمثلة:`],
[`$Q1: SELECT FNAME, LNAME, ADDRESS
    FROM   EMPLOYEE, DEPARTMENT
    WHERE  DNAME='Research' AND DNUMBER=DNO`,`الصيغة العادية (شرط الربط في WHERE).`],
[`could be written as:`,`يمكن كتابته هكذا:`],
[`$Q1: SELECT FNAME, LNAME, ADDRESS
    FROM   (EMPLOYEE JOIN DEPARTMENT ON DNUMBER=DNO)
    WHERE  DNAME='Research'`,`الربط مكتوب في FROM بكلمتي JOIN ... ON.`],
[`or as:`,`أو هكذا:`],
[`$Q1: SELECT FNAME, LNAME, ADDRESS
    FROM   (EMPLOYEE NATURAL JOIN
            (DEPARTMENT AS DEPT(DNAME, DNO, MSSN, MSDATE)))
    WHERE  DNAME='Research'`,`NATURAL JOIN يربط تلقائيًا بالأعمدة التي لها نفس الاسم، لذلك أعدنا تسمية DNUMBER إلى DNO.`]
],
x:`ثلاث صيغ لنفس الاستعلام. في <code>NATURAL JOIN</code> لازم العمودان يحملان نفس الاسم، فأعدنا تسمية أعمدة DEPARTMENT.`
},

{n:66, t:`Joined Relations Feature in SQL2 (multiple joins)`, ta:`الجداول المربوطة (ربط متعدد)`, i:1,
p:[
[`Another Example: Q2 could be written as follows; this illustrates multiple joins in the joined tables.`,`مثال آخر: Q2 يمكن كتابته كالتالي؛ وهذا يوضح الربط المتعدد.`],
[`$Q2: SELECT PNUMBER, DNUM, LNAME, BDATE, ADDRESS
    FROM   ((PROJECT JOIN DEPARTMENT ON DNUM=DNUMBER)
             JOIN EMPLOYEE ON MGRSSN=SSN)
    WHERE  PLOCATION='Stafford'`,`ربط المشروع بالقسم، ثم النتيجة بالموظف (المدير).`]
],
x:`ربط داخل ربط: كل JOIN له ON خاص به.`
},

{n:67, t:`AGGREGATE FUNCTIONS`, ta:`الدوال التجميعية`, i:3,
p:[
[`Include COUNT, SUM, MAX, MIN, and AVG.`,`تشمل COUNT (العدّ) و SUM (المجموع) و MAX (الأكبر) و MIN (الأصغر) و AVG (المتوسط).`],
[`**Query 15:** Find the maximum salary, the minimum salary, and the average salary among all employees.`,`**الاستعلام 15:** أوجد أعلى راتب وأقل راتب ومتوسط الرواتب بين كل الموظفين.`],
[`$Q15: SELECT MAX(SALARY), MIN(SALARY), AVG(SALARY)
     FROM   EMPLOYEE`,`صف واحد فيه ثلاث قيم: الأعلى، الأقل، المتوسط.`],
[`Some SQL implementations may not allow more than one function in the SELECT-clause.`,`بعض أنظمة SQL قد لا تسمح بأكثر من دالة واحدة في جملة SELECT.`]
],
x:`الدالة التجميعية تأخذ عمودًا كاملًا وترجع <b>قيمة واحدة</b>.`,
q:[
{k:'list', q:`List the aggregate functions in SQL.`, a:`COUNT, SUM, MAX, MIN and AVG.`, aa:`العدّ، المجموع، الأكبر، الأصغر، المتوسط.`, b:1, p:2, w:`قائمة قصيرة صريحة`},
{k:'sql', q:`Find the maximum salary, the minimum salary, and the average salary among all employees.`, code:`SELECT MAX(SALARY), MIN(SALARY), AVG(SALARY)\nFROM   EMPLOYEE;`, p:2, w:`مثال من السلايد، وشكله سهل للاختبار`}
]
},

{n:68, t:`AGGREGATE FUNCTIONS (Query 16)`, ta:`الدوال التجميعية (الاستعلام 16)`, i:2,
p:[
[`**Query 16:** Find the maximum salary, the minimum salary, and the average salary among employees who work for the 'Research' department.`,`**الاستعلام 16:** أوجد أعلى وأقل ومتوسط الرواتب بين موظفي قسم 'Research'.`],
[`$Q16: SELECT MAX(SALARY), MIN(SALARY), AVG(SALARY)
     FROM   EMPLOYEE, DEPARTMENT
     WHERE  DNO=DNUMBER AND DNAME='Research'`,`نفس Q15 لكن على موظفي Research فقط.`]
],
x:`الدوال تُحسب بعد تطبيق WHERE، أي على الصفوف المختارة فقط.`
},

{n:69, t:`AGGREGATE FUNCTIONS (COUNT)`, ta:`الدوال التجميعية (العدّ)`, i:2,
p:[
[`**Queries 17 and 18:** Retrieve the total number of employees in the company (Q17), and the number of employees in the 'Research' department (Q18).`,`**الاستعلامان 17 و18:** استرجع عدد كل موظفي الشركة (Q17)، وعدد موظفي قسم 'Research' (Q18).`],
[`$Q17: SELECT COUNT (*)
     FROM   EMPLOYEE

Q18: SELECT COUNT (*)
     FROM   EMPLOYEE, DEPARTMENT
     WHERE  DNO=DNUMBER AND DNAME='Research'`,`COUNT(*) يعدّ الصفوف: كل الموظفين، ثم موظفي Research فقط.`]
],
x:`<code>COUNT(*)</code> = عدد الصفوف.`,
q:[
{k:'sql', q:`Retrieve the total number of employees in the company.`, code:`SELECT COUNT(*)\nFROM   EMPLOYEE;`, p:1, w:`مثال من السلايد`}
]
},

{n:70, t:`GROUPING`, ta:`التجميع GROUP BY`, i:3,
p:[
[`In many cases, we want to apply the aggregate functions to subgroups of tuples in a relation.`,`في حالات كثيرة نريد تطبيق الدوال التجميعية على مجموعات فرعية من صفوف الجدول.`],
[`Each subgroup of tuples consists of the set of tuples that have the same value for the grouping attribute(s).`,`كل مجموعة فرعية تتكون من الصفوف التي لها نفس القيمة في صفة (صفات) التجميع.`],
[`The function is applied to each subgroup independently.`,`الدالة تُطبَّق على كل مجموعة فرعية بشكل مستقل.`],
[`SQL has a GROUP BY-clause for specifying the grouping attributes, which must also appear in the SELECT-clause.`,`في SQL جملة GROUP BY لتحديد صفات التجميع، ويجب أن تظهر أيضًا في جملة SELECT.`]
],
x:`بدل متوسط رواتب الشركة كلها، تبغى متوسط <b>كل قسم</b>: <code>GROUP BY DNO</code> يقسم الموظفين لمجموعات حسب القسم، والدالة تُحسب لكل مجموعة.`,
q:[
{k:'def', q:`What is the use of the GROUP BY clause?`, a:`It specifies the grouping attributes: the tuples are divided into subgroups that have the same value for these attributes, and the aggregate function is applied to each subgroup independently.`, aa:`يقسم الصفوف لمجموعات بنفس القيمة، وتُطبَّق الدالة على كل مجموعة.`, b:2, p:2, w:`مفهوم أساسي في الشابتر`}
],
tr:[`صفة التجميع في GROUP BY يجب أن تظهر أيضًا في SELECT.`]
},

{n:71, t:`GROUPING (Query 20)`, ta:`التجميع (الاستعلام 20)`, i:2,
p:[
[`**Query 20:** For each department, retrieve the department number, the number of employees in the department, and their average salary.`,`**الاستعلام 20:** لكل قسم، استرجع رقم القسم وعدد موظفيه ومتوسط رواتبهم.`],
[`$Q20: SELECT   DNO, COUNT (*), AVG (SALARY)
     FROM     EMPLOYEE
     GROUP BY DNO`,`صف لكل قسم: رقمه، عدد موظفيه، متوسط رواتبهم.`],
[`In Q20, the EMPLOYEE tuples are divided into groups, each group having the same value for the grouping attribute DNO.`,`في Q20 تُقسم صفوف EMPLOYEE إلى مجموعات، كل مجموعة لها نفس قيمة صفة التجميع DNO.`],
[`The COUNT and AVG functions are applied to each such group of tuples separately.`,`الدالتان COUNT و AVG تُطبَّقان على كل مجموعة على حدة.`],
[`The SELECT-clause includes only the grouping attribute and the functions to be applied on each group of tuples.`,`جملة SELECT تحتوي فقط صفة التجميع والدوال المطبقة على كل مجموعة.`],
[`A join condition can be used in conjunction with grouping.`,`يمكن استخدام شرط ربط مع التجميع.`]
],
x:`كلمة «For each» في السؤال = إشارة لـ GROUP BY.`,
q:[
{k:'sql', q:`For each department, retrieve the department number, the number of employees in the department, and their average salary.`, code:`SELECT   DNO, COUNT(*), AVG(SALARY)\nFROM     EMPLOYEE\nGROUP BY DNO;`, aa:`«For each» = GROUP BY.`, p:2, w:`مثال التجميع الأساسي`}
]
},

{n:72, t:`GROUPING (Query 21)`, ta:`التجميع (الاستعلام 21)`, i:2,
p:[
[`**Query 21:** For each project, retrieve the project number, project name, and the number of employees who work on that project.`,`**الاستعلام 21:** لكل مشروع، استرجع رقمه واسمه وعدد الموظفين العاملين عليه.`],
[`$Q21: SELECT   PNUMBER, PNAME, COUNT (*)
     FROM     PROJECT, WORKS_ON
     WHERE    PNUMBER=PNO
     GROUP BY PNUMBER, PNAME`,`ربط المشروع بمن يعمل عليه، ثم التجميع حسب المشروع.`],
[`In this case, the grouping and functions are applied after the joining of the two relations.`,`في هذه الحالة يُطبَّق التجميع والدوال بعد ربط الجدولين.`]
],
x:`الترتيب: ربط أولًا (WHERE)، ثم تجميع (GROUP BY)، ثم العدّ.`
},

{n:73, t:`THE HAVING-CLAUSE`, ta:`جملة HAVING`, i:3,
p:[
[`Sometimes we want to retrieve the values of these functions for only those groups that satisfy certain conditions.`,`أحيانًا نريد قيم هذه الدوال فقط للمجموعات التي تحقق شروطًا معيّنة.`],
[`The HAVING-clause is used for specifying a selection condition on groups (rather than on individual tuples).`,`جملة HAVING تُستخدم لتحديد شرط اختيار على المجموعات (بدلًا من الصفوف المفردة).`]
],
x:`<b>WHERE</b> يفلتر <b>الصفوف</b> قبل التجميع. <b>HAVING</b> يفلتر <b>المجموعات</b> بعد التجميع (مثل: الأقسام التي فيها أكثر من 2 موظفين).`,
q:[
{k:'diff', q:`What is the difference between the WHERE-clause and the HAVING-clause?`, tb:[[`WHERE`,`HAVING`],[`Specifies a condition on individual tuples.`,`Specifies a condition on groups.`],[`Applied before GROUP BY.`,`Applied after GROUP BY.`],[`Example: WHERE DNAME='Research'`,`Example: HAVING COUNT(*) > 2`]], aa:`WHERE شرط على الصفوف قبل التجميع، HAVING شرط على المجموعات بعده.`, b:2, p:2, w:`مقارنة طبيعية جدًا من السلايدين 73 و76`}
]
},

{n:74, t:`THE HAVING-CLAUSE (Query 22)`, ta:`جملة HAVING (الاستعلام 22)`, i:2,
p:[
[`**Query 22:** For each project on which more than two employees work, retrieve the project number, project name, and the number of employees who work on that project.`,`**الاستعلام 22:** لكل مشروع يعمل عليه أكثر من موظفَين، استرجع رقمه واسمه وعدد العاملين عليه.`],
[`$Q22: SELECT   PNUMBER, PNAME, COUNT(*)
     FROM     PROJECT, WORKS_ON
     WHERE    PNUMBER=PNO
     GROUP BY PNUMBER, PNAME
     HAVING   COUNT (*) > 2`,`نفس Q21 لكن نبقي فقط المشاريع التي عددها أكبر من 2.`]
],
x:`الشرط <code>COUNT(*) &gt; 2</code> على المجموعة، لذلك في HAVING وليس WHERE.`,
q:[
{k:'sql', q:`For each project on which more than two employees work, retrieve the project number, project name, and the number of employees.`, code:`SELECT   PNUMBER, PNAME, COUNT(*)\nFROM     PROJECT, WORKS_ON\nWHERE    PNUMBER = PNO\nGROUP BY PNUMBER, PNAME\nHAVING   COUNT(*) > 2;`, aa:`شرط على العدد = HAVING.`, p:2, w:`المثال الوحيد لـ HAVING`}
]
},

{n:75, t:`Summary of SQL Queries`, ta:`ملخص استعلامات SQL`, i:3,
p:[
[`A query in SQL can consist of up to six clauses, but only the first two, SELECT and FROM, are mandatory. The clauses are specified in the following order:`,`الاستعلام في SQL يمكن أن يتكون من ست جمل كحد أقصى، لكن الأوليين فقط SELECT و FROM إلزاميتان. وتُكتب الجمل بالترتيب التالي:`],
[`$SELECT    <attribute list>
FROM      <table list>
[WHERE    <condition>]
[GROUP BY <grouping attribute(s)>]
[HAVING   <group condition>]
[ORDER BY <attribute list>]`,`ما بين [ ] اختياري. الترتيب ثابت: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.`]
],
x:`احفظ الترتيب بجملة: <b>S</b>ELECT <b>F</b>ROM <b>W</b>HERE <b>G</b>ROUP <b>H</b>AVING <b>O</b>RDER. الإلزامي: SELECT و FROM فقط.`,
q:[
{k:'list', q:`A query in SQL can consist of up to six clauses. List them in order. Which are mandatory?`, code:`SELECT    <attribute list>\nFROM      <table list>\n[WHERE    <condition>]\n[GROUP BY <grouping attribute(s)>]\n[HAVING   <group condition>]\n[ORDER BY <attribute list>]`, a:`Only SELECT and FROM are mandatory.`, aa:`ست جمل بهذا الترتيب، والإلزامي SELECT و FROM فقط.`, b:1, p:2, w:`ملخص الشابتر، ومكرر في سلايدين (75 و77)`}
],
tr:[`الإلزامي في الاستعلام: SELECT و FROM فقط.`]
},

{n:76, t:`Summary of SQL Queries (contd.)`, ta:`ملخص استعلامات SQL (تابع)`, i:3,
p:[
[`The SELECT-clause lists the attributes or functions to be retrieved.`,`جملة SELECT تحدد الصفات أو الدوال المراد استرجاعها.`],
[`The FROM-clause specifies all relations (or aliases) needed in the query but not those needed in nested queries.`,`جملة FROM تحدد كل الجداول (أو أسمائها المستعارة) اللازمة للاستعلام، لكن ليس الجداول اللازمة للاستعلامات المتداخلة.`],
[`The WHERE-clause specifies the conditions for selection and join of tuples from the relations specified in the FROM-clause.`,`جملة WHERE تحدد شروط اختيار وربط الصفوف من الجداول المذكورة في FROM.`],
[`GROUP BY specifies grouping attributes.`,`GROUP BY تحدد صفات التجميع.`],
[`HAVING specifies a condition for selection of groups.`,`HAVING تحدد شرطًا لاختيار المجموعات.`],
[`ORDER BY specifies an order for displaying the result of a query.`,`ORDER BY تحدد ترتيب عرض نتيجة الاستعلام.`],
[`A query is evaluated by first applying the WHERE-clause, then GROUP BY and HAVING, and finally the SELECT-clause.`,`يُنفَّذ الاستعلام بتطبيق WHERE أولًا، ثم GROUP BY و HAVING، وأخيرًا جملة SELECT.`]
],
x:`انتبه: <b>ترتيب الكتابة</b> يبدأ بـ SELECT، لكن <b>ترتيب التنفيذ</b>: WHERE ← GROUP BY ← HAVING ← SELECT (آخر شيء).`,
q:[
{k:'explain', q:`Explain the function of each clause in an SQL query.`, a:`- **SELECT:** lists the attributes or functions to be retrieved.\n- **FROM:** specifies all relations (or aliases) needed in the query.\n- **WHERE:** specifies the conditions for selection and join of tuples.\n- **GROUP BY:** specifies grouping attributes.\n- **HAVING:** specifies a condition for selection of groups.\n- **ORDER BY:** specifies an order for displaying the result.`, aa:`وظيفة كل جملة في سطر.`, b:1, p:2, w:`ملخص الشابتر`}
],
tr:[`ترتيب التنفيذ: WHERE أولًا، ثم GROUP BY و HAVING، وSELECT أخيرًا.`]
},

{n:77, t:`Recap of SQL Queries`, ta:`خلاصة استعلامات SQL`, i:1,
p:[
[`A query in SQL can consist of up to six clauses, but only the first two, SELECT and FROM, are mandatory. The clauses are specified in the following order:`,`الاستعلام يتكون من ست جمل كحد أقصى، والأوليان SELECT و FROM فقط إلزاميتان، بالترتيب التالي:`],
[`$SELECT    <attribute list>
FROM      <table list>
[WHERE    <condition>]
[GROUP BY <grouping attribute(s)>]
[HAVING   <group condition>]
[ORDER BY <attribute list>]`,`نفس السلايد 75.`],
[`There are three SQL commands to modify the database: INSERT, DELETE, and UPDATE.`,`في SQL ثلاثة أوامر لتعديل القاعدة: INSERT و DELETE و UPDATE.`]
],
x:`تكرار للسلايد 75 و40. لا جديد.`
}
]});
