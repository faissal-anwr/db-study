DB.ch({
id:'ch2', no:2, tab:'ش2', short:'المفاهيم', pdf:'Database( Ch2) System Concepts and Archi.pdf',
t:'Database System Concepts and Architecture', ta:'مفاهيم نظام قاعدة البيانات ومعماريته',
intro:`شابتر قصير ومهم جدًا: الواجب 1 فيه سؤال «ارسم معمارية المخططات الثلاثة» وتعاريف Schema و DDL و DML و Data dictionary. ويجي منه الفرق بين Schema و State، وبين الاستقلالية المنطقية والفيزيائية.`,
slides:[
{n:1, t:`Chapter 2: Database System Concepts and Architecture`, ta:`الشابتر 2: مفاهيم نظام قاعدة البيانات ومعماريته`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Overview`, ta:`نظرة عامة (فهرس الشابتر)`, i:0, skip:`فهرس الشابتر فقط.`},

{n:3, t:`Data Model & Data Abstraction`, ta:`نموذج البيانات وتجريد البيانات`, i:3,
p:[
[`**Data Model:** A data model is a collection of concepts that can be used to describe the structure of a database, and provides the necessary means to achieve this abstraction.`,`**نموذج البيانات:** مجموعة من المفاهيم يمكن استخدامها لوصف بنية قاعدة البيانات، ويوفّر الوسائل اللازمة لتحقيق هذا التجريد.`],
[`By **structure of a database** we mean the data types, relationships, and constraints that apply to the data.`,`ونقصد بـ**بنية قاعدة البيانات**: أنواع البيانات والعلاقات والقيود التي تنطبق على البيانات.`],
[`**Data abstraction:** It generally refers to the hiding of details of data organization and storage, and the highlighting of the essential features for an improved understanding of data.`,`**تجريد البيانات:** يشير عمومًا إلى إخفاء تفاصيل تنظيم البيانات وتخزينها، وإبراز الخصائص الأساسية لفهم أفضل للبيانات.`]
],
x:`<b>Data model</b> = «اللغة» التي نصف بها القاعدة: ما أنواع البيانات؟ ما العلاقات؟ ما القيود؟ مثال: نموذج ER (الشابتر 4) أو النموذج العلائقي (جداول).<br><b>Data abstraction</b> = نخفي التفاصيل المعقدة (كيف تُخزَّن على القرص) ونُظهر المهم فقط.`,
q:[
{k:'def', q:`Define: Data model`, a:`A collection of concepts that can be used to describe the structure of a database (data types, relationships and constraints).`, aa:`مجموعة مفاهيم لوصف بنية قاعدة البيانات (الأنواع والعلاقات والقيود).`, b:2, p:3, w:`سؤال مراجعة 1 (أول كلمة فيه) + ش1`},
{k:'def', q:`Define: Data abstraction`, a:`Hiding the details of data organization and storage, and highlighting the essential features for a better understanding of data.`, aa:`إخفاء تفاصيل تنظيم وتخزين البيانات وإبراز الأساسي.`, b:2, p:2, w:`تعريف صريح في السلايد`}
]
},

{n:4, t:`Categories of Data Models`, ta:`فئات نماذج البيانات`, i:3,
p:[
[`**High-level or conceptual data models:** provide concepts that are close to the way many users perceive data.`,`**النماذج عالية المستوى أو المفاهيمية:** توفّر مفاهيم قريبة من الطريقة التي يتصوّر بها كثير من المستخدمين البيانات.`],
[`**Low-level or physical data models:** provide concepts that describe the details of how data is stored on the computer's disk.`,`**النماذج منخفضة المستوى أو الفيزيائية:** توفّر مفاهيم تصف تفاصيل كيفية تخزين البيانات على قرص الحاسب.`],
[`- An **access path** is a structure that makes the search for particular database records efficient.`,`**مسار الوصول** تركيب يجعل البحث عن سجلات معيّنة في قاعدة البيانات فعّالًا (سريعًا).`],
[`- An **index** is an example of an access path that allows direct access to data using an index term or a keyword.`,`**الفهرس** مثال على مسار وصول، يسمح بالوصول المباشر للبيانات باستخدام مصطلح فهرسة أو كلمة مفتاحية.`],
[`Between these two extremes we have **representational or implementation data models**: provide concepts that may be easily understood by end users but that are not too far removed from the way data is organized in computer storage (hard disks).`,`وبين هذين الطرفين توجد **النماذج التمثيلية أو التنفيذية**: توفّر مفاهيم قد يفهمها المستخدمون بسهولة، لكنها ليست بعيدة كثيرًا عن طريقة تنظيم البيانات في تخزين الحاسب (الأقراص الصلبة).`]
],
x:`ثلاث فئات حسب «القرب من الإنسان أو من الجهاز»:<br>1) <b>Conceptual (عالي)</b>: قريب من تفكير المستخدم، مثل مخطط ER.<br>2) <b>Representational (وسط)</b>: يفهمه المستخدم وقريب من التخزين، مثل الجداول (النموذج العلائقي).<br>3) <b>Physical (منخفض)</b>: تفاصيل التخزين على القرص.<br><b>Access path</b> مثل فهرس الكتاب: بدل ما تقرأ كل الصفحات، تروح مباشرة للصفحة.`,
q:[
{k:'list', q:`List down the main categories of data models.`, a:`1. **High-level (conceptual) data models:** close to the way users see data.\n2. **Representational (implementation) data models:** easy for users and not far from how data is stored.\n3. **Low-level (physical) data models:** describe how data is stored on the disk.`, aa:`1. المفاهيمي (عالي). 2. التمثيلي (وسط). 3. الفيزيائي (منخفض).`, b:2, p:3, w:`سؤال مراجعة 2 و9 (سؤالان على نفس الفكرة)`},
{k:'def', q:`Define: Access path`, a:`A structure that makes the search for particular database records efficient. Example: an index.`, aa:`تركيب يجعل البحث عن السجلات سريعًا، مثل الفهرس.`, b:1, p:3, w:`سؤال مراجعة 1`}
],
tr:[`الترتيب من الأعلى للأسفل: Conceptual ثم Representational ثم Physical. التمثيلي هو «بين الطرفين».`, `الفهرس (Index) مثال على Access path.`]
},

{n:5, t:`Categories of Data Models (Continued)`, ta:`فئات نماذج البيانات (تابع)`, i:2,
p:[
[`Conceptual data models use concepts such as **entities**, **attributes**, and **relationships**.`,`النماذج المفاهيمية تستخدم مفاهيم مثل **الكيانات** و**الصفات** و**العلاقات**.`],
[`**Entity** represents a real-world object or concept, such as an employee or a project from the mini-world.`,`**الكيان** يمثّل شيئًا أو مفهومًا من العالم الحقيقي، مثل موظف أو مشروع من العالم المصغّر.`],
[`**Attribute** represents some property of interest that further describes an entity, such as the employee's name or salary.`,`**الصفة** تمثّل خاصية مهمة تصف الكيان أكثر، مثل اسم الموظف أو راتبه.`],
[`**Relationship** among two or more entities represents an association among the entities, for example, a works-on relationship between an employee and a project. (See chapter 3: Entity-Relationship model).`,`**العلاقة** بين كيانين أو أكثر تمثّل ارتباطًا بين الكيانات، مثل علاقة «يعمل على» بين موظف ومشروع. (انظر فصل نموذج الكيان-العلاقة).`]
],
x:`مقدمة سريعة لنموذج ER الذي يُشرح بالتفصيل في الشابتر 4: الكيان = موظف، الصفة = اسمه وراتبه، العلاقة = «يعمل على» مشروع.`
},

{n:6, t:`Schemas, Instances, and Database State`, ta:`المخططات والنُّسخ وحالة قاعدة البيانات`, i:3, img:1,
p:[
[`**Schemas:** The description of a database is called the database schema.`,`**المخططات:** وصف قاعدة البيانات يسمى مخطط قاعدة البيانات.`],
[`**Schema diagram:** A displayed schema is called a schema diagram. (See Figure 2.1)`,`**رسم المخطط:** المخطط المعروض (المرسوم) يسمى رسم المخطط. (انظر الشكل 2.1)`]
],
x:`<b>Schema</b> = الوصف: أسماء الجداول والأعمدة وأنواعها، بدون بيانات. مثل «قالب» الاستمارة الفاضي. الصورة في الشريحة (Figure 2.1) هي رسم المخطط لقاعدة الجامعة.`,
q:[
{k:'def', q:`Define: Database schema`, a:`The description of a database is called the database schema.`, aa:`وصف قاعدة البيانات.`, b:1, p:3, w:`الواجب 1 (س1) + سؤال مراجعة 1`},
{k:'def', q:`Define: Schema diagram`, a:`A displayed schema is called a schema diagram.`, aa:`المخطط حين يُرسم ويُعرض.`, b:1, p:2, w:`تعريف قصير في السلايد`}
]
},

{n:7, t:`Schemas, Instances, and Database State (continued)`, ta:`المخططات والنُّسخ وحالة قاعدة البيانات (تابع)`, i:3,
p:[
[`**Schema construct:** Each object in the schema, such as STUDENT or COURSE, is a schema construct.`,`**مكوّن المخطط:** كل عنصر في المخطط، مثل STUDENT أو COURSE، يسمى مكوّن مخطط.`],
[`**Database state or Snapshot:** The data in the database at a particular moment in time is called a database state or snapshot. It is also called the current set of occurrences or instances.`,`**حالة قاعدة البيانات أو اللقطة:** البيانات الموجودة في قاعدة البيانات في لحظة معيّنة من الزمن تسمى حالة قاعدة البيانات أو لقطة. وتسمى أيضًا المجموعة الحالية من التكرارات أو النُّسخ.`],
[`The distinction between database schema and database state is very important.`,`التمييز بين مخطط قاعدة البيانات وحالتها مهم جدًا.`],
[`When we define a new database, we specify its database schema only to the DBMS. At this point, the corresponding database state is the **empty state** with no data.`,`عندما نعرّف قاعدة بيانات جديدة، نحدد للـ DBMS مخططها فقط. في هذه اللحظة تكون حالة القاعدة المقابلة هي **الحالة الفارغة** بلا بيانات.`],
[`We get the **initial state** of the database when the database is first populated or loaded with the initial data.`,`ونحصل على **الحالة الأولية** للقاعدة عندما تُعبّأ أو تُحمَّل بالبيانات الأولية لأول مرة.`]
],
x:`<b>Schema</b> = القالب (ثابت تقريبًا). <b>State</b> = البيانات الموجودة الآن (تتغير مع كل إضافة أو حذف). مثل استمارة التسجيل (Schema) والاستمارات المعبّأة اليوم (State).<br>الترتيب: تعرّف المخطط ← الحالة فارغة <b>(empty state)</b> ← تُدخل أول بيانات ← <b>initial state</b>.`,
q:[
{k:'def', q:`Define: Database state (snapshot)`, a:`The data in the database at a particular moment in time.`, aa:`البيانات الموجودة في القاعدة في لحظة معيّنة.`, b:1, p:3, w:`سؤال مراجعة 1`},
{k:'diff', q:`What is the difference between a database schema and a database state?`, tb:[[`Database schema`,`Database state`],[`The description of the database.`,`The data in the database at a particular moment in time.`],[`Specified when we define the database; it does not change often.`,`Changes every time the data is updated.`],[`Example: STUDENT(Name, Student_number, Class, Major)`,`Example: the rows stored now, e.g. (Smith, 17, 1, CS)`]], aa:`المخطط = الوصف، ونادرًا يتغير. الحالة = البيانات في لحظة معيّنة، وتتغير مع كل تحديث.`, p:3, w:`سؤال مراجعة 3 بالحرف، والسلايد يقول «التمييز مهم جدًا»`}
],
tr:[`عند تعريف قاعدة جديدة الحالة = empty state. أول تحميل للبيانات = initial state.`]
},

{n:8, t:`Three-Schema Architecture and Data Independence`, ta:`معمارية المخططات الثلاثة واستقلالية البيانات`, i:1,
p:[
[`Three of the four important characteristics of the database approach:`,`ثلاث من الخصائص الأربع المهمة لأسلوب قواعد البيانات:`],
[`- (1) Use of a catalog to store the database description (schema) so as to make it self-describing,`,`(1) استخدام فهرس لتخزين وصف القاعدة (المخطط) لجعلها ذاتية الوصف،`],
[`- (2) Insulation of programs and data (program-data and program-operation independence), and`,`(2) عزل البرامج عن البيانات (استقلالية البرنامج عن البيانات وعن العمليات)،`],
[`- (3) Support of multiple user views.`,`(3) دعم عروض متعددة للمستخدمين.`]
],
x:`تذكير بخصائص الشابتر 1. معمارية المخططات الثلاثة (السلايد التالي) صُممت لتحقيق هذه الخصائص الثلاث.`
},

{n:9, t:`The Three-Schema Architecture`, ta:`معمارية المخططات الثلاثة`, i:3, img:1,
p:[[`# Figure 2.2: The three-schema architecture.`,`# الشكل 2.2: معمارية المخططات الثلاثة.`]],
x:`أهم رسمة في الشابتر. ثلاث طبقات: <b>External</b> (ما يراه كل مستخدم) ← <b>Conceptual</b> (القاعدة كاملة بشكل منطقي) ← <b>Internal</b> (التخزين الفعلي على القرص). الأسهم بين الطبقات اسمها <b>mapping</b>: تحويل الطلب من طبقة لطبقة.`,
q:[
{k:'draw', q:`Draw the three-schema architecture.`, a:`Draw it as below, with the level names on the left.`, aa:`ارسم الطبقات الثلاث مع أسمائها، والـ mapping بينها، والـ Stored Database في الأسفل.`, p:3, w:`الواجب 1 (س2) + سؤال مراجعة 5 و10`, fig:'three'}
]
},

{n:10, t:`The Three-Schema Architecture (levels)`, ta:`معمارية المخططات الثلاثة (المستويات)`, i:3,
p:[
[`1. **Internal schema** (internal level): at the internal level to describe physical storage structures and access paths. Typically uses a physical data model.`,`1. **المخطط الداخلي** (المستوى الداخلي): في المستوى الداخلي لوصف تراكيب التخزين الفيزيائية ومسارات الوصول. ويستخدم عادةً نموذج بيانات فيزيائي.`],
[`2. **Conceptual schema** (conceptual level): describes the structure of the whole database. It hides the details of physical storage structures and concentrates on describing entities, data types, relationships, user operations, and constraints.`,`2. **المخطط المفاهيمي** (المستوى المفاهيمي): يصف بنية قاعدة البيانات كاملة. يخفي تفاصيل تراكيب التخزين الفيزيائية ويركّز على وصف الكيانات وأنواع البيانات والعلاقات وعمليات المستخدم والقيود.`],
[`3. **External schema** (view level): describes the part of the database that a particular user group is interested in and hides the rest of the database from that user group.`,`3. **المخطط الخارجي** (مستوى العرض): يصف الجزء من قاعدة البيانات الذي يهمّ مجموعة مستخدمين معيّنة، ويخفي بقية القاعدة عن تلك المجموعة.`]
],
x:`مثال الجامعة: <b>External</b>: شاشة الطالب تعرض درجاته فقط. <b>Conceptual</b>: كل الجداول (طلاب، مقررات، شعب...) وعلاقاتها. <b>Internal</b>: كيف تُحفظ هذه الجداول على القرص، وما الفهارس.`,
q:[
{k:'def', q:`Define: Internal schema`, a:`It describes the physical storage structures and access paths of the database. It uses a physical data model.`, aa:`يصف تراكيب التخزين الفيزيائية ومسارات الوصول.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Conceptual schema`, a:`It describes the structure of the whole database. It hides the physical storage details and describes entities, data types, relationships, user operations and constraints.`, aa:`يصف بنية القاعدة كاملة ويخفي تفاصيل التخزين.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: External schema`, a:`It describes the part of the database that a particular user group is interested in, and hides the rest of the database from that group.`, aa:`يصف الجزء الذي يهمّ مجموعة مستخدمين ويخفي الباقي.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'explain', q:`Explain the three-schema architecture with the help of its diagram.`, a:`It has three levels:\n1. **External level:** external schemas (user views); each describes the part of the database that one user group needs.\n2. **Conceptual level:** the conceptual schema describes the structure of the whole database (entities, data types, relationships, constraints).\n3. **Internal level:** the internal schema describes physical storage structures and access paths.\nThe mappings move requests and data between the levels.`, aa:`اكتب المستويات الثلاثة بتعريف سطر لكل واحد، ثم ارسم الرسمة (في السلايد 9).`, b:2, p:3, w:`سؤال مراجعة 10`}
],
tr:[`External = view level. المستوى الذي يصف القاعدة <b>كاملة</b> = Conceptual. الذي فيه access paths = Internal.`]
},

{n:11, t:`Data Independence`, ta:`استقلالية البيانات`, i:3,
p:[
[`**Logical data independence** is the capacity to change the conceptual schema without having to change external schemas or application programs.`,`**الاستقلالية المنطقية للبيانات** هي القدرة على تغيير المخطط المفاهيمي دون الحاجة لتغيير المخططات الخارجية أو برامج التطبيقات.`],
[`- We may change the conceptual schema to expand the database (by adding a record type or data item), to change constraints, or to reduce the database (by removing a record type or data item).`,`قد نغيّر المخطط المفاهيمي لتوسيع القاعدة (بإضافة نوع سجل أو عنصر بيانات)، أو لتغيير القيود، أو لتقليص القاعدة (بحذف نوع سجل أو عنصر بيانات).`],
[`**Physical data independence** is the capacity to change the internal schema without having to change the conceptual schema. Hence, the external schemas need not be changed as well.`,`**الاستقلالية الفيزيائية للبيانات** هي القدرة على تغيير المخطط الداخلي دون الحاجة لتغيير المخطط المفاهيمي. وبالتالي لا حاجة لتغيير المخططات الخارجية أيضًا.`]
],
x:`<b>Logical</b>: أضفت عمود «البريد» لجدول الطلاب (تغيير في Conceptual) وشاشة الدرجات القديمة (External) تشتغل بدون تعديل.<br><b>Physical</b>: نقلت الملفات لقرص أسرع أو أضفت فهرسًا (تغيير في Internal) والمخطط المفاهيمي ما تغيّر.<br>قاعدة الحفظ: كل نوع اسمه على اسم المخطط الذي «يتغيّر»: Logical ← Conceptual، Physical ← Internal.`,
q:[
{k:'def', q:`Define: Data independence`, a:`The capacity to change the schema at one level without having to change the schema at the next higher level.\nIt has two types: logical and physical data independence.`, aa:`القدرة على تغيير مخطط مستوى دون تغيير المستوى الأعلى منه. نوعان: منطقية وفيزيائية.`, b:2, p:3, w:`سؤال مراجعة 1. التعريف العام من الكتاب، والنوعان من السلايد`},
{k:'diff', q:`What is the difference between logical data independence and physical data independence?`, tb:[[`Logical data independence`,`Physical data independence`],[`The capacity to change the conceptual schema without having to change external schemas or application programs.`,`The capacity to change the internal schema without having to change the conceptual schema.`],[`Example: adding a new data item (column).`,`Example: changing storage structures or adding an index.`]], aa:`المنطقية: تغيير Conceptual بدون تغيير External. الفيزيائية: تغيير Internal بدون تغيير Conceptual.`, b:2, p:3, w:`سؤال مراجعة 4 بالحرف`}
]
},

{n:12, t:`DBMS Languages`, ta:`لغات نظام إدارة قواعد البيانات`, i:3,
p:[
[`**Data Definition Language (DDL):** Used by the DBA and database designers to specify the conceptual schema of a database.`,`**لغة تعريف البيانات (DDL):** يستخدمها مدير القاعدة ومصمموها لتحديد المخطط المفاهيمي لقاعدة البيانات.`],
[`- In many DBMSs, the DDL is also used to define internal and external schemas (views).`,`في كثير من أنظمة الـ DBMS تُستخدم الـ DDL أيضًا لتعريف المخططات الداخلية والخارجية (العروض).`],
[`- In some DBMSs, separate **Storage Definition Language (SDL)** and **View Definition Language (VDL)** are used to define internal and external schemas.`,`في بعض الأنظمة تُستخدم لغة منفصلة لتعريف التخزين **(SDL)** ولغة لتعريف العروض **(VDL)** لتعريف المخططات الداخلية والخارجية.`],
[`**Data Manipulation Language (DML):** Used to specify database retrievals and updates.`,`**لغة معالجة البيانات (DML):** تُستخدم لتحديد عمليات الاسترجاع والتحديث في قاعدة البيانات.`],
[`- DML commands (**data sublanguage**) can be embedded in a general-purpose programming language (**host language**), such as COBOL, C or an Assembly Language.`,`أوامر الـ DML (**اللغة الفرعية للبيانات**) يمكن تضمينها داخل لغة برمجة عامة (**اللغة المضيفة**) مثل COBOL أو C أو لغة التجميع.`]
],
x:`<b>DDL</b> = أوامر «البناء»: <code>CREATE TABLE</code>، <code>ALTER</code>، <code>DROP</code>. <b>DML</b> = أوامر «التعامل مع البيانات»: <code>SELECT</code>، <code>INSERT</code>، <code>UPDATE</code>، <code>DELETE</code>.<br><b>SDL</b> للتخزين (Internal) و<b>VDL</b> للعروض (External).<br>لو كتبت SQL داخل برنامج C: لغة C = <b>host language</b>، وأوامر SQL بداخلها = <b>data sublanguage</b>.`,
q:[
{k:'def', q:`Define: DDL`, a:`Data Definition Language: used by the DBA and database designers to specify the conceptual schema of a database.`, aa:`لغة يستخدمها المدير والمصممون لتعريف المخطط المفاهيمي.`, b:1, p:3, w:`الواجب 1 (س1) + سؤال مراجعة 1`},
{k:'def', q:`Define: DML`, a:`Data Manipulation Language: used to specify database retrievals and updates.`, aa:`لغة لتحديد الاسترجاع والتحديث.`, b:1, p:3, w:`الواجب 1 (س1) + سؤال مراجعة 1`},
{k:'def', q:`Define: SDL and VDL`, a:`**SDL (Storage Definition Language):** used to define the internal schema.\n**VDL (View Definition Language):** used to define the external schemas (views).`, aa:`SDL لتعريف المخطط الداخلي، و VDL لتعريف العروض الخارجية.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Host language and data sublanguage`, a:`**Host language:** a general-purpose programming language (such as C or COBOL) in which DML commands are embedded.\n**Data sublanguage:** the DML commands embedded in the host language.`, aa:`اللغة المضيفة = لغة البرمجة العامة. اللغة الفرعية = أوامر الـ DML داخلها.`, b:2, p:2, w:`سؤال مراجعة 1`},
{k:'def', q:`Define: Query language`, a:`A high-level DML used in a standalone interactive manner (for example SQL).`, aa:`لغة DML عالية المستوى تُستخدم مباشرة بشكل تفاعلي، مثل SQL.`, p:2, w:`سؤال مراجعة 1. التعريف من الكتاب، ليس في السلايدات`}
],
tr:[`DDL تعرّف المخطط (البنية)، و DML تسترجع وتحدّث (البيانات).`, `SDL ← Internal schema. VDL ← External schema (views).`]
},

{n:13, t:`DBMS Languages (Continued)`, ta:`لغات الـ DBMS (تابع)`, i:3,
p:[
[`**High Level or Non-procedural Languages:** e.g., SQL, are set-oriented and specify what data to retrieve rather than how to retrieve. Also called **declarative** languages.`,`**اللغات عالية المستوى أو غير الإجرائية:** مثل SQL، موجّهة للمجموعات، وتحدد «ما» البيانات المطلوبة لا «كيف» تُسترجع. وتسمى أيضًا لغات **تصريحية**.`],
[`**Low Level or Procedural Languages:** record-at-a-time; they specify how to retrieve data and include constructs such as looping.`,`**اللغات منخفضة المستوى أو الإجرائية:** سجلًّا سجلًّا؛ تحدد «كيف» تُسترجع البيانات، وتتضمن تراكيب مثل الحلقات التكرارية.`]
],
x:`<b>Non-procedural</b>: تقول «أعطني الطلاب الذين معدلهم فوق 4» والنظام يتصرف (SQL). <b>Procedural</b>: تكتب الخطوات: افتح الملف، اقرأ سجلًا، افحصه، انتقل للتالي (loop).`,
q:[
{k:'diff', q:`What is the difference between procedural and nonprocedural DMLs?`, tb:[[`Nonprocedural (high-level) DML`,`Procedural (low-level) DML`],[`Specifies **what** data to retrieve.`,`Specifies **how** to retrieve data.`],[`Set-oriented (many records at once).`,`Record-at-a-time.`],[`Also called declarative. Example: SQL.`,`Includes constructs such as looping.`]], aa:`غير الإجرائية: «ماذا» ومجموعة سجلات مرة واحدة (SQL). الإجرائية: «كيف» وسجل واحد كل مرة بحلقات.`, b:2, p:3, w:`سؤال مراجعة 6 بالحرف`}
],
tr:[`SQL = Non-procedural = Declarative = set-oriented.`]
},

{n:14, t:`DBMS Interfaces`, ta:`واجهات نظام إدارة قواعد البيانات`, i:3,
p:[
[`**User-friendly interfaces:**`,`**واجهات سهلة الاستخدام:**`],
[`- **Menu-based**, popular for browsing on the web`,`**قائمة الخيارات**، شائعة لتصفّح الويب`],
[`- **Forms-based**, designed for naïve users`,`**النماذج (الاستمارات)**، مصممة للمستخدمين البسطاء`],
[`- **Graphical User Interface** (Point and Click, Drag and Drop, etc.)`,`**الواجهة الرسومية** (أشِر واضغط، اسحب وأفلت، إلخ)`],
[`- **Natural language:** requests in written English`,`**اللغة الطبيعية:** طلبات مكتوبة بالإنجليزية`],
[`- **Speech** as Input and Output`,`**الكلام** كإدخال وإخراج`],
[`**Parametric interfaces** (e.g., bank tellers) using function keys.`,`**الواجهات البارامترية** (مثل صرّافي البنوك) باستخدام مفاتيح الوظائف.`],
[`**Interfaces for the DBA:** Creating accounts, granting authorizations, setting system parameters, changing schemas or access paths.`,`**واجهات مدير القاعدة:** إنشاء الحسابات، منح الصلاحيات، ضبط معاملات النظام، تغيير المخططات أو مسارات الوصول.`]
],
x:`أمثلة: <b>Menu-based</b> = قوائم تختار منها. <b>Forms-based</b> = استمارة تعبّيها (مثل التسجيل في موقع). <b>GUI</b> = سحب وإفلات. <b>Natural language</b> = تكتب سؤالك بالإنجليزي. <b>Speech</b> = تتكلم. <b>Parametric</b> = أزرار جاهزة للصرّاف. <b>DBA interfaces</b> = أدوات المدير.`,
q:[
{k:'list', q:`List down the different types of user-friendly interfaces.`, a:`1. Menu-based interfaces\n2. Forms-based interfaces\n3. Graphical user interfaces (GUI)\n4. Natural language interfaces\n5. Speech input and output`, aa:`1. القوائم 2. النماذج 3. الرسومية 4. اللغة الطبيعية 5. الكلام.`, b:2, p:3, w:`سؤال مراجعة 7`},
{k:'explain', q:`Discuss the different types of user-friendly interfaces and the types of users who typically use each.`, a:`- **Menu-based:** for users browsing on the web.\n- **Forms-based:** for naïve users.\n- **GUI:** for users who point and click, drag and drop.\n- **Natural language:** for users who write requests in English.\n- **Speech:** for users who speak instead of typing.\n- **Parametric interfaces:** for parametric users such as bank tellers (function keys).\n- **DBA interfaces:** for the DBA (accounts, authorizations, parameters, schemas).`, aa:`كل واجهة ومن يستخدمها: القوائم لمتصفحي الويب، النماذج للبسطاء، البارامترية لصرّاف البنك، وواجهات المدير للـ DBA.`, b:2, p:2, w:`سؤال مراجعة 11`}
],
tr:[`Forms-based مصممة لـ naïve users. Parametric interfaces لصرّاف البنك (function keys).`]
},

{n:15, t:`The Database System Environment: DBMS Component Modules`, ta:`بيئة نظام قاعدة البيانات: وحدات مكونات الـ DBMS`, i:1, img:1,
p:[[`# Figure 2.3: Component modules of a DBMS and their interactions.`,`# الشكل 2.3: وحدات مكونات الـ DBMS وتفاعلاتها.`]],
x:`الرسمة تقسم الـ DBMS إلى جزأين: فوق = <b>المستخدمون</b> (DBA، مستخدم عرضي، مبرمج، مستخدم بارامتري) وأدواتهم (DDL compiler، Query compiler، Precompiler...). تحت = <b>التنفيذ</b>: Runtime Database Processor، System Catalog، Stored Data Manager، Concurrency Control/Backup/Recovery، وفي الأسفل Stored Database.<br>لا يوجد عليها سؤال «ارسم» في أسئلة المراجعة؛ اقرأها للفهم فقط.`,
q:[
{k:'explain', q:`With what other computer system software does a DBMS interact?`, a:`- The **operating system** (to access the stored data on disk).\n- **Compilers** of host programming languages.\n- **Application development environments** and CASE tools.\n- **Communications (network) software** for remote users.`, aa:`نظام التشغيل، مترجمات لغات البرمجة، بيئات تطوير التطبيقات، وبرامج الاتصالات.`, p:1, w:`سؤال مراجعة 8. الجواب من الكتاب (القسم 2.4)، ليس مكتوبًا في السلايدات`}
]
},

{n:16, t:`Database System Utilities`, ta:`أدوات خدمة نظام قاعدة البيانات`, i:3,
p:[
[`To perform certain functions such as:`,`لأداء وظائف معيّنة مثل:`],
[`- **Loading** data stored in files into a database. Includes data conversion tools.`,`**التحميل:** تحميل بيانات مخزنة في ملفات إلى قاعدة البيانات، ويشمل أدوات تحويل البيانات.`],
[`- **Backing up** the database periodically on tape.`,`**النسخ الاحتياطي** للقاعدة بشكل دوري على شريط.`],
[`- **Database storage reorganization:** reorganizes a set of database files into different file organizations, and creates new access paths to improve performance.`,`**إعادة تنظيم التخزين:** يعيد تنظيم مجموعة ملفات القاعدة بتنظيمات ملفات مختلفة، وينشئ مسارات وصول جديدة لتحسين الأداء.`],
[`- **Performance monitoring utility** monitors database usage and provides statistics to the DBA, such as whether or not to reorganize files or whether to add or drop indexes to improve performance.`,`**أداة مراقبة الأداء** تراقب استخدام القاعدة وتقدّم إحصائيات لمدير القاعدة، مثل: هل يعيد تنظيم الملفات أم لا، وهل يضيف فهارس أو يحذفها لتحسين الأداء.`]
],
x:`<b>Utility</b> = برنامج مساعد يقوم بمهمة صيانة محددة. أربع أدوات: تحميل البيانات، النسخ الاحتياطي، إعادة التنظيم، مراقبة الأداء.`,
q:[
{k:'def', q:`Define: Database utility`, a:`A program that helps the DBA perform certain functions such as loading data, backup, storage reorganization and performance monitoring.`, aa:`برنامج يساعد المدير في وظائف مثل التحميل والنسخ الاحتياطي وإعادة التنظيم ومراقبة الأداء.`, b:2, p:3, w:`سؤال مراجعة 1`},
{k:'list', q:`Discuss some types of database utilities and tools and their functions.`, a:`**Utilities:**\n1. **Loading:** loads data from files into the database (data conversion tools).\n2. **Backup:** copies the database periodically on tape.\n3. **Storage reorganization:** reorganizes database files and creates new access paths to improve performance.\n4. **Performance monitoring:** monitors database usage and gives statistics to the DBA.\n**Tools:** data dictionary (repository), application development environments, CASE tools.`, aa:`الأدوات الأربع مع وظيفة كل واحدة، ثم أدوات مثل قاموس البيانات وأدوات CASE (السلايد التالي).`, b:2, p:3, w:`سؤال مراجعة 12`}
]
},

{n:17, t:`Tools and Application Environments`, ta:`الأدوات وبيئات التطبيقات`, i:3,
p:[
[`**Data dictionary / repository:** Used to store schema descriptions and other information such as design decisions, application program descriptions, user information, usage standards, etc.`,`**قاموس البيانات / المستودع:** يُستخدم لتخزين أوصاف المخططات ومعلومات أخرى مثل قرارات التصميم، أوصاف برامج التطبيقات، معلومات المستخدمين، معايير الاستخدام، إلخ.`],
[`- **Active data dictionary** is accessed by DBMS software and users/DBA.`,`**قاموس البيانات النشط** يصل إليه برنامج الـ DBMS والمستخدمون/مدير القاعدة.`],
[`- **Passive data dictionary** is accessed by users/DBA only.`,`**قاموس البيانات الخامل** يصل إليه المستخدمون/مدير القاعدة فقط.`],
[`**Application Development Environments** and **CASE** (computer-aided software engineering) tools.`,`**بيئات تطوير التطبيقات** وأدوات **CASE** (هندسة البرمجيات بمساعدة الحاسب).`],
[`- Examples: PowerBuilder (Sybase), Builder (Borland)`,`أمثلة: PowerBuilder (من Sybase)، و Builder (من Borland)`]
],
x:`<b>Data dictionary</b> مثل الـ catalog لكنه أوسع: يخزّن الوصف + قرارات التصميم + معلومات المستخدمين. <b>Active</b>: الـ DBMS نفسه يقرأ منه. <b>Passive</b>: للبشر فقط.`,
q:[
{k:'def', q:`Define: Data dictionary / repository`, a:`Used to store schema descriptions and other information such as design decisions, application program descriptions, user information and usage standards.`, aa:`يخزّن أوصاف المخططات ومعلومات أخرى مثل قرارات التصميم ومعلومات المستخدمين.`, b:1, p:3, w:`الواجب 1 (س1)`},
{k:'diff', q:`What is the difference between an active and a passive data dictionary?`, a:`An **active** data dictionary is accessed by the DBMS software and by users/DBA.\nA **passive** data dictionary is accessed by users/DBA only.`, aa:`النشط: الـ DBMS والمستخدمون. الخامل: المستخدمون والمدير فقط.`, b:1, p:2, w:`مقارنة صريحة في السلايد`}
]
},

{n:18, t:`Review questions`, ta:`أسئلة المراجعة`, i:2, img:1,
x:`أسئلة الدكتور في آخر الشابتر، وتحت كل سؤال رابط جوابه.`,
rq:[
{q:`1. Define the following terms: data model, database schema, database state, internal schema, conceptual schema, external schema, data independence, access path, DDL, DML, SDL, VDL, query language, host language, data sublanguage, database utility etc.`, a:`عرّف المصطلحات التالية.`, go:[3,4,6,7,10,11,12,16]},
{q:`2. List down the main categories of data models.`, a:`عدّد الفئات الرئيسية لنماذج البيانات.`, go:[4]},
{q:`3. What is the difference between a database schema and a database state?`, a:`ما الفرق بين مخطط القاعدة وحالتها؟`, go:[7]},
{q:`4. What is the difference between logical data independence and physical data independence?`, a:`ما الفرق بين الاستقلالية المنطقية والفيزيائية؟`, go:[11]},
{q:`5. Draw the diagram of three-schema architecture.`, a:`ارسم معمارية المخططات الثلاثة.`, go:[9]},
{q:`6. What is the difference between procedural and nonprocedural DMLs?`, a:`ما الفرق بين الـ DML الإجرائية وغير الإجرائية؟`, go:[13]},
{q:`7. List down the different types of user-friendly interfaces.`, a:`عدّد أنواع الواجهات سهلة الاستخدام.`, go:[14]},
{q:`8. With what other computer system software does a DBMS interact?`, a:`مع أي برمجيات أخرى يتفاعل الـ DBMS؟`, go:[15]},
{q:`9. Discuss the main categories of data models.`, a:`ناقش الفئات الرئيسية لنماذج البيانات.`, go:[4,5]},
{q:`10. Explain the three-schema architecture with the help of its diagram.`, a:`اشرح معمارية المخططات الثلاثة مع الرسم.`, go:[9,10]},
{q:`11. Discuss the different types of user-friendly interfaces and the types of users who typically use each.`, a:`ناقش أنواع الواجهات ومن يستخدم كل نوع.`, go:[14]},
{q:`12. Discuss some types of database utilities and tools and their functions.`, a:`ناقش أنواع أدوات قاعدة البيانات ووظائفها.`, go:[16,17]}
]}
]});
