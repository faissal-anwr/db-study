DB.ch({
id:'ch4', no:4, tab:'ش4', short:'ER', pdf:'Chapter 4 Data Modeling Using the Entity-  Relationship (ER) Model.pdf',
t:'Data Modeling Using the Entity-Relationship (ER) Model', ta:'نمذجة البيانات بنموذج الكيان-العلاقة (ER)',
intro:`أهم شابتر للرسم: «ارسم مخطط ER» لحالة مكتوبة (جامعة، شركة، تسجيل أونلاين، تأجير فيديو)، ومعه تعاريف الصفات بأنواعها، الكيان الضعيف، العلاقة العودية، ونسب الارتباط. حلول أسئلة الرسم كلها مرسومة في آخر الشابتر.`,
slides:[
{n:1, t:`Chapter 4: Data Modeling Using the Entity-Relationship (ER) Model`, ta:`الشابتر 4: نمذجة البيانات بنموذج الكيان-العلاقة`, i:0, skip:`صفحة الغلاف.`},
{n:2, t:`Overview`, ta:`نظرة عامة (فهرس الشابتر)`, i:0, skip:`فهرس الشابتر فقط. (مكتوب فيه «Chapter 3» لأنه رقم الفصل في الكتاب).`},

{n:3, t:`ER Model`, ta:`نموذج الكيان-العلاقة`, i:2,
p:[
[`**Entity-Relationship (ER) model:**`,`**نموذج الكيان-العلاقة (ER):**`],
[`- In this chapter, we follow the traditional approach of focusing on the database structures and constraints during conceptual database design.`,`في هذا الفصل نتبع الأسلوب التقليدي بالتركيز على تراكيب قاعدة البيانات وقيودها أثناء التصميم المفاهيمي.`],
[`- We present the modeling concepts of the Entity-Relationship (ER) model, which is a popular high-level conceptual data model.`,`نعرض مفاهيم النمذجة لنموذج الكيان-العلاقة (ER)، وهو نموذج بيانات مفاهيمي عالي المستوى شائع.`],
[`- This model is frequently used (ER diagrams) for the conceptual design of database applications, and many database design tools employ its concepts.`,`يُستخدم هذا النموذج كثيرًا (بمخططات ER) في التصميم المفاهيمي لتطبيقات قواعد البيانات، وكثير من أدوات التصميم تعتمد مفاهيمه.`]
],
x:`نموذج ER = طريقة رسم القاعدة قبل بنائها: مستطيلات للكيانات، أشكال بيضاوية للصفات، معيّنات للعلاقات. هو «High-level conceptual model» من الشابتر 2.`,
q:[
{k:'def', q:`What do you understand by Entity-Relationship (ER) model?`, a:`A popular high-level conceptual data model. It is used (with ER diagrams) for the conceptual design of database applications. It describes data as entities, attributes and relationships.`, aa:`نموذج بيانات مفاهيمي عالي المستوى، يُستخدم بمخططات ER في التصميم المفاهيمي، ويصف البيانات ككيانات وصفات وعلاقات.`, b:2, p:3, w:`سؤال مراجعة 2`}
]
},

{n:4, t:`Figure 3.1: Main phases of database design`, ta:`الشكل 3.1: المراحل الرئيسية لتصميم قاعدة البيانات`, i:3, img:1,
p:[[`# A simplified diagram to illustrate the main phases of database design.`,`# مخطط مبسّط يوضح المراحل الرئيسية لتصميم قاعدة البيانات.`]],
x:`ابدأ من فوق: العالم المصغّر ← جمع المتطلبات وتحليلها ← تنقسم لفرعين: <b>البيانات</b> (يسار) و<b>العمليات</b> (يمين). فرع البيانات: Conceptual design ← Logical design ← Physical design. هذا الفرع هو المهم وهو شرح السلايد التالي.`,
q:[
{k:'draw', q:`Draw a simplified diagram to illustrate the main phases of database design.`, a:`Draw it as below.`, aa:`إذا ضاق الوقت ارسم العمود الأيسر على الأقل: Miniworld ← Requirements ← Conceptual design ← Logical design ← Physical design، مع المخرج تحت كل مرحلة.`, p:3, w:`سؤال مراجعة 12 بالحرف`, fig:'phases'}
]
},

{n:5, t:`Using High-Level Conceptual Data Models for Database Design`, ta:`استخدام النماذج المفاهيمية عالية المستوى في تصميم القاعدة`, i:3,
p:[
[`**Database design process steps:**`,`**خطوات عملية تصميم قاعدة البيانات:**`],
[`1. **Requirements collection and analysis:** Interview database users to understand and document their data requirements & functional requirements (operations, transactions, retrievals and updates).`,`1. **جمع المتطلبات وتحليلها:** مقابلة مستخدمي القاعدة لفهم وتوثيق متطلبات البيانات والمتطلبات الوظيفية (العمليات، المعاملات، الاسترجاع والتحديث).`],
[`2. Create a **conceptual schema** using a high-level conceptual data model (ER Model). This step is called **conceptual design**.`,`2. إنشاء **مخطط مفاهيمي** باستخدام نموذج مفاهيمي عالي المستوى (نموذج ER). وتسمى هذه الخطوة **التصميم المفاهيمي**.`],
[`3. **Logical design** or **data model mapping:** Mapping of database schema in the implementation data model of the DBMS.`,`3. **التصميم المنطقي** أو **تحويل نموذج البيانات:** تحويل مخطط القاعدة إلى نموذج البيانات التنفيذي للـ DBMS.`],
[`4. **Physical design phase:** In which the internal storage structures, file organizations, indexes, access paths, and physical design parameters for the database files are specified.`,`4. **مرحلة التصميم الفيزيائي:** تُحدَّد فيها تراكيب التخزين الداخلية، وتنظيم الملفات، والفهارس، ومسارات الوصول، ومعاملات التصميم الفيزيائي لملفات القاعدة.`]
],
x:`أربع خطوات بالترتيب: <b>1) اسأل الناس</b> ماذا يحتاجون. <b>2) ارسم ER</b> (Conceptual). <b>3) حوّل الرسمة إلى جداول</b> (Logical/mapping). <b>4) قرّر التخزين والفهارس</b> (Physical).<br>دور النموذج عالي المستوى (ER): يعطي صورة واضحة يفهمها المستخدمون والمصممون قبل أي تفاصيل تقنية.`,
q:[
{k:'list', q:`List the main steps (phases) of the database design process.`, a:`1. **Requirements collection and analysis:** interview users to know their data and functional requirements.\n2. **Conceptual design:** create a conceptual schema using a high-level data model (ER model).\n3. **Logical design (data model mapping):** map the schema to the data model of the DBMS.\n4. **Physical design:** specify the internal storage structures, indexes and access paths.`, aa:`1. جمع المتطلبات. 2. التصميم المفاهيمي (ER). 3. التصميم المنطقي (التحويل). 4. التصميم الفيزيائي.`, b:2, p:3, w:`محتوى سؤال مراجعة 1 و12`},
{k:'explain', q:`Discuss the role of a high-level data model in the database design process.`, a:`In the conceptual design step, we use a high-level conceptual data model (the ER model) to create the conceptual schema. It describes the users' data requirements as entities, relationships and constraints, without storage details. It is easy for users to understand, and it is later mapped to the data model of the DBMS (logical design).`, aa:`في التصميم المفاهيمي نستخدم نموذج ER لرسم المخطط المفاهيمي: يصف المتطلبات بدون تفاصيل تخزين، ويفهمه المستخدمون، ثم يُحوَّل لاحقًا لنموذج الـ DBMS.`, b:2, p:3, w:`سؤال مراجعة 1`}
],
tr:[`Logical design = data model mapping. Conceptual design = إنشاء مخطط ER.`, `الفهارس ومسارات الوصول تُحدَّد في Physical design.`]
},

{n:6, t:`ER-Diagram Notation for ER Schemas`, ta:`رموز مخطط ER`, i:3, img:1,
p:[[`# Symbol and meaning of each shape used in ER diagrams.`,`# الرمز ومعنى كل شكل يُستخدم في مخططات ER.`]],
x:`احفظ الأشكال: <b>مستطيل</b> = كيان، <b>مستطيل مزدوج</b> = كيان ضعيف، <b>معيّن</b> = علاقة، <b>معيّن مزدوج</b> = علاقة تعريفية، <b>بيضاوي</b> = صفة، <b>خط تحت الاسم</b> = مفتاح، <b>بيضاوي مزدوج</b> = متعددة القيم، <b>بيضاوي متقطع</b> = مشتقة، <b>خط مزدوج</b> = مشاركة كلية.`,
fig:'ernot',
q:[
{k:'list', q:`Discuss the conventions for displaying an ER schema as an ER diagram.`, a:`- Entity type: rectangle.\n- Weak entity type: double rectangle.\n- Relationship type: diamond.\n- Identifying relationship: double diamond.\n- Attribute: oval.\n- Key attribute: oval with the name underlined.\n- Multivalued attribute: double oval.\n- Composite attribute: oval connected to its component ovals.\n- Derived attribute: dashed oval.\n- Total participation: double line.\n- Cardinality ratio: 1, N, M written on the lines.`, aa:`كل شكل ومعناه كما في الرسمة.`, p:3, w:`سؤال مراجعة 11`, fig:'ernot'}
]
},

{n:7, t:`Entity Types, Entity Sets, Attributes, and Keys`, ta:`أنواع الكيانات، مجموعات الكيانات، الصفات، والمفاتيح`, i:3,
p:[
[`**Entities:** The basic object that the ER model represents is an entity, which is a thing in the real world with an independent physical OR conceptual existence.`,`**الكيانات:** العنصر الأساسي الذي يمثّله نموذج ER هو الكيان، وهو شيء في العالم الحقيقي له وجود مستقل، مادي أو معنوي.`],
[`- E.g. a particular person, car, house, employee or a company, a job, a university course.`,`مثل: شخص معيّن، سيارة، بيت، موظف، أو شركة، وظيفة، مقرر جامعي.`],
[`**Attributes:** The particular properties that describe an entity.`,`**الصفات:** الخصائص المحددة التي تصف الكيان.`],
[`- E.g. an EMPLOYEE entity may be described by the employee's ssn, name, age, address, salary, sex, department etc.`,`مثلًا: كيان الموظف قد يوصف برقم الضمان، الاسم، العمر، العنوان، الراتب، الجنس، القسم إلخ.`]
],
x:`<b>Physical</b> = شيء تلمسه (سيارة، موظف). <b>Conceptual</b> = شيء معنوي (وظيفة، مقرر). <b>Attribute value</b> = القيمة الفعلية للصفة، مثل Name = Ali.`,
q:[
{k:'def', q:`Define: Entity`, a:`A thing in the real world with an independent physical or conceptual existence. Example: an employee, a car, a course.`, aa:`شيء في العالم الحقيقي له وجود مستقل مادي أو معنوي.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'def', q:`Define: Attribute`, a:`The particular properties that describe an entity. Example: employee name, salary.`, aa:`الخصائص التي تصف الكيان.`, b:1, p:3, w:`سؤال مراجعة 4`},
{k:'def', q:`Define: Attribute value`, a:`The value of an attribute for a particular entity. Example: Name = 'Ali', Age = 25.`, aa:`قيمة الصفة لكيان معيّن.`, p:2, w:`سؤال مراجعة 4. ليس معرّفًا في السلايد، من الكتاب`}
]
},

{n:8, t:`Composite and Simple Attributes`, ta:`الصفات المركّبة والبسيطة`, i:3,
p:[
[`**Composite Attributes:** Composite attributes can be divided into smaller subparts.`,`**الصفات المركّبة:** يمكن تقسيمها إلى أجزاء أصغر.`],
[`- E.g. The Address attribute of the EMPLOYEE can be subdivided into Street_address, City, State, and Zip.`,`مثل: صفة العنوان للموظف يمكن تقسيمها إلى الشارع، المدينة، الولاية، والرمز البريدي.`],
[`Attributes that are not divisible are called **Simple (Atomic) Attributes**.`,`الصفات التي لا تنقسم تسمى **صفات بسيطة (ذرّية)**.`],
[`- E.g. Zip, University ID, Section, Grade etc.`,`مثل: الرمز البريدي، الرقم الجامعي، الشعبة، الدرجة إلخ.`]
],
x:`<b>Composite</b>: Name ← (Fname, Minit, Lname). <b>Simple/Atomic</b>: ما ينقسم، مثل Grade. في الرسم: الصفة المركّبة بيضاوي متصل ببيضاويات أجزائها.`,
q:[
{k:'def', q:`Define: Composite attribute`, a:`An attribute that can be divided into smaller subparts. Example: Address (Street_address, City, State, Zip).`, aa:`صفة تنقسم لأجزاء أصغر، مثل العنوان.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`What is the difference between a composite attribute and a simple (atomic) attribute?`, a:`A **composite** attribute can be divided into smaller subparts (e.g. Address).\nA **simple (atomic)** attribute is not divisible (e.g. Zip, Grade).`, aa:`المركّبة تنقسم، والبسيطة لا تنقسم.`, b:2, p:2, w:`تعريفان متقابلان في نفس السلايد`}
]
},

{n:9, t:`Single-Valued and Multivalued Attributes`, ta:`الصفات أحادية القيمة ومتعددة القيم`, i:3,
p:[
[`**Single-Valued Attributes:** Most attributes have a single value for a particular entity; such attributes are called single-valued.`,`**الصفات أحادية القيمة:** معظم الصفات لها قيمة واحدة لكل كيان؛ وتسمى أحادية القيمة.`],
[`- E.g. Age is a single-valued attribute of a person.`,`مثل: العمر صفة أحادية القيمة للشخص.`],
[`**Multivalued Attributes:** have a set of values for the same entity.`,`**الصفات متعددة القيم:** لها مجموعة قيم لنفس الكيان.`],
[`- E.g. (1) a Colors attribute for a car: cars with one color have a single value, whereas two-tone cars have two color values.`,`مثال (1): صفة الألوان للسيارة: السيارة ذات اللون الواحد لها قيمة واحدة، بينما السيارة ذات اللونين لها قيمتان.`],
[`- E.g. (2) One person may not have a college degree, another person may have one, and a third person may have two or more degrees; therefore, different people can have different numbers of values for the College_degrees attribute. Such attributes are called multivalued.`,`مثال (2): شخص قد لا يملك شهادة جامعية، وآخر يملك واحدة، وثالث يملك اثنتين أو أكثر؛ لذلك يختلف عدد قيم صفة الشهادات من شخص لآخر. وتسمى هذه الصفات متعددة القيم.`]
],
x:`<b>Multivalued</b> = أكثر من قيمة لنفس الشخص: أرقام الجوال، الشهادات، ألوان السيارة. تُرسم <b>بيضاوي مزدوج</b> وتُكتب بين { }.`,
q:[
{k:'def', q:`Define: Multivalued attribute`, a:`An attribute that has a set of values for the same entity. Example: Colors of a car, College_degrees of a person.`, aa:`صفة لها مجموعة قيم لنفس الكيان، مثل ألوان السيارة.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`What is the difference between a single-valued and a multivalued attribute?`, a:`A **single-valued** attribute has a single value for a particular entity (e.g. Age).\nA **multivalued** attribute has a set of values for the same entity (e.g. Colors of a car).`, aa:`أحادية القيمة: قيمة واحدة. متعددة القيم: عدة قيم لنفس الكيان.`, b:2, p:2, w:`تعريفان متقابلان`}
]
},

{n:10, t:`Stored and Derived Attributes`, ta:`الصفات المخزّنة والمشتقة`, i:3,
p:[
[`In some cases, two (or more) attribute values are related.`,`في بعض الحالات تكون قيم صفتين (أو أكثر) مرتبطة.`],
[`- E.g. (1) the Age and Birth_date attributes of a person. For a particular person entity, the value of Age can be determined from the current (today's) date and the value of that person's Birth_date; hence Age is called a **Derived attribute** and is derived from the Birth_date attribute, which is called a **stored attribute**.`,`مثال (1): صفتا العمر وتاريخ الميلاد للشخص. يمكن معرفة عمر شخص من تاريخ اليوم وتاريخ ميلاده؛ لذلك يسمى العمر **صفة مشتقة**، وهو مشتق من تاريخ الميلاد الذي يسمى **صفة مخزّنة**.`],
[`- E.g. (2) An attribute Number_of_employees (derived) of a DEPARTMENT entity can be derived by counting the number of employees related to (working for) that department.`,`مثال (2): صفة عدد الموظفين (مشتقة) لكيان القسم يمكن اشتقاقها بعدّ الموظفين المرتبطين بهذا القسم (العاملين فيه).`]
],
x:`<b>Stored</b> = نخزّنه فعلًا (تاريخ الميلاد). <b>Derived</b> = نحسبه من غيره ولا نحتاج تخزينه (العمر). تُرسم المشتقة <b>بيضاوي متقطع</b>.`,
q:[
{k:'def', q:`Define: Derived attribute`, a:`An attribute whose value can be determined (derived) from another attribute. Example: Age is derived from Birth_date.`, aa:`صفة تُحسب من صفة أخرى، مثل العمر من تاريخ الميلاد.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`What is the difference between a stored and a derived attribute?`, a:`A **stored** attribute is stored in the database (e.g. Birth_date).\nA **derived** attribute is calculated from a stored attribute (e.g. Age from Birth_date).`, aa:`المخزّنة محفوظة، والمشتقة تُحسب منها.`, b:2, p:2, w:`تعريفان متقابلان بمثال واحد`}
]
},

{n:11, t:`NULL Values`, ta:`القيم الفارغة NULL`, i:3,
p:[
[`**NULL Values:** In some cases, a particular entity may not have an applicable value (not known / unavailable) for an attribute. For such situations, a special value called NULL is created.`,`**القيم الفارغة:** في بعض الحالات قد لا يكون لكيان معيّن قيمة منطبقة لصفة ما (غير معروفة / غير متاحة). لهذه الحالات أُنشئت قيمة خاصة تسمى NULL.`],
[`- E.g. (1) The Apartment_number attribute of an address applies only to addresses that are in apartment buildings and not to other types of residences, such as single-family homes.`,`مثال (1): صفة رقم الشقة في العنوان تنطبق فقط على العناوين في عمارات الشقق، لا على أنواع السكن الأخرى مثل البيوت المستقلة.`],
[`- E.g. (2) A College_degrees attribute applies only to people with college degrees.`,`مثال (2): صفة الشهادات الجامعية تنطبق فقط على من لديهم شهادات جامعية.`],
[`NULL can also be used if we do not know the value of an attribute for a particular entity, e.g. if we do not know the home phone number of 'Ali'.`,`ويمكن استخدام NULL أيضًا إذا لم نعرف قيمة صفة لكيان معيّن، مثل: لا نعرف رقم هاتف منزل «علي».`]
],
x:`حالتان: <b>1) لا تنطبق</b> (ساكن في بيت، فلا يوجد رقم شقة). <b>2) غير معروفة</b> (عنده هاتف لكن لا نعرف رقمه). الشابتر 7 يضيف حالة ثالثة: موجودة لكنها غير متاحة.`,
q:[
{k:'list', q:`List the various cases where use of a NULL value would be appropriate.`, a:`1. **Not applicable:** the attribute does not apply to the entity (e.g. Apartment_number for a single-family home; College_degrees for a person with no degree).\n2. **Unknown:** we do not know the value (e.g. the home phone number of Ali).\n(Also: the value exists but is not available.)`, aa:`1. لا تنطبق. 2. غير معروفة. (وثالثًا: موجودة لكنها غير متاحة).`, b:2, p:3, w:`سؤال مراجعة 3 بالحرف`}
]
},

{n:12, t:`Complex Attributes`, ta:`الصفات المعقّدة`, i:2,
p:[
[`**Complex Attributes:** Composite and multivalued attributes can be nested arbitrarily. Such attributes are called complex attributes.`,`**الصفات المعقّدة:** الصفات المركّبة ومتعددة القيم يمكن أن تتداخل بأي شكل. وتسمى هذه الصفات صفات معقّدة.`],
[`- Composite attributes are written between parentheses ( ).`,`الصفات المركّبة تُكتب بين قوسين ( ).`],
[`- Multivalued attributes are written between braces { }.`,`الصفات متعددة القيم تُكتب بين معقوفين { }.`],
[`Example:`,`مثال:`],
[`$\{Address_phone(
   {Phone(Area_code, Phone_number)},
   Address(Street_address(Number, Street, Apartment_number), City, State, Zip)
)}`,`الشخص له عدة (عناوين+هواتف)، وكل هاتف مركّب من رمز المنطقة والرقم، وكل عنوان مركّب من الشارع (رقم، شارع، شقة) والمدينة والولاية والرمز.`]
],
x:`المعقّدة = مركّبة داخل متعددة أو العكس. القاعدة: <b>( )</b> مركّبة، <b>{ }</b> متعددة القيم.`,
q:[
{k:'def', q:`Define: Complex attribute`, a:`Composite and multivalued attributes nested arbitrarily. Composite parts are written in ( ) and multivalued in { }.`, aa:`صفات مركّبة ومتعددة متداخلة؛ ( ) للمركّبة و { } للمتعددة.`, b:2, p:3, w:`سؤال مراجعة 4`}
],
tr:[`( ) = Composite. { } = Multivalued.`]
},

{n:13, t:`Entity Types and Entity Sets`, ta:`أنواع الكيانات ومجموعات الكيانات`, i:3,
p:[
[`**Entity Types:** An entity type defines a collection (or set) of entities that have the same attributes.`,`**نوع الكيان:** يعرّف مجموعة من الكيانات التي لها نفس الصفات.`],
[`**Entity Sets:** The collection of all entities of a particular entity type in the database at any point in time is called an entity set.`,`**مجموعة الكيانات:** مجموعة كل الكيانات من نوع معيّن الموجودة في قاعدة البيانات في أي لحظة تسمى مجموعة الكيانات.`]
],
x:`<b>Entity</b> = موظف واحد (Ali). <b>Entity type</b> = «الموظف» كقالب له صفات (الاسم، الراتب...). <b>Entity set</b> = كل الموظفين المخزنين الآن.<br>تشبه فكرة Schema و State في الشابتر 2: النوع = القالب، المجموعة = الموجود الآن.`,
q:[
{k:'diff', q:`What is an entity type? What is an entity set? Explain the differences among an entity, an entity type, and an entity set.`, tb:[[`Entity`,`Entity type`,`Entity set`],[`One thing in the real world.`,`Defines a collection of entities that have the same attributes.`,`All entities of one entity type in the database at a point in time.`],[`Example: employee Ali.`,`Example: EMPLOYEE (Name, Ssn, Salary).`,`Example: all employees stored now.`]], aa:`الكيان: واحد. النوع: القالب بالصفات. المجموعة: كل الموجودين الآن.`, b:2, p:3, w:`سؤال مراجعة 9 بالحرف`}
]
},

{n:14, t:`Key Attributes`, ta:`الصفات المفتاحية`, i:3, img:1,
p:[
[`**Key Attributes:** An important constraint on the entities of an entity type is the key or uniqueness constraint on attributes.`,`**الصفات المفتاحية:** قيد مهم على كيانات نوع معيّن هو قيد المفتاح أو التفرّد على الصفات.`],
[`- Has one or more attributes in an entity.`,`يتكون من صفة أو أكثر في الكيان.`],
[`- Values are distinct/different for each record.`,`قيمه مختلفة لكل سجل.`],
[`- Used to identify each entity uniquely.`,`يُستخدم لتمييز كل كيان بشكل فريد.`],
[`- Use underlined name inside the oval to define it.`,`يُرسم بوضع خط تحت الاسم داخل البيضاوي.`],
[`Such an attribute is called a **key attribute**.`,`هذه الصفة تسمى **صفة مفتاحية**.`],
[`# Figure 3.7: The CAR entity type with two key attributes, Registration and Vehicle_id.`,`# الشكل 3.7: نوع الكيان CAR له صفتان مفتاحيتان: Registration و Vehicle_id.`]
],
x:`المفتاح مثل رقم الهوية: لا يتكرر. قد يكون للكيان أكثر من مفتاح (السيارة: رقم اللوحة ورقم الهيكل). في الشكل، Registration مركّب (State, Number) ومع ذلك مفتاح، و Color متعددة القيم.`,
q:[
{k:'def', q:`Define: Key attribute`, a:`An attribute whose values are distinct for each entity, so it is used to identify each entity uniquely. It is drawn underlined inside the oval.`, aa:`صفة قيمها لا تتكرر، تميّز كل كيان، ويُوضع خط تحتها.`, b:2, p:3, w:`سؤال مراجعة 4`}
]
},

{n:15, t:`Value Sets (Domains) of Attributes`, ta:`مجموعات القيم (النطاقات) للصفات`, i:3,
p:[
[`**Value Sets (Domains) of Attributes:** A set of values that may be assigned to that attribute for each individual entity in an entity set is called a value set or domain.`,`**مجموعات القيم (النطاقات):** مجموعة القيم التي يمكن إسنادها لصفة ما لكل كيان في مجموعة الكيانات تسمى مجموعة القيم أو النطاق.`],
[`- E.g. (1) In the Employee entity, if the range of ages allowed for employees is between 20 and 58, then the value set of the Age attribute consists of integer numbers between 20 and 58. Age: Domain[20-58]`,`مثال (1): في كيان الموظف، إذا كان مدى الأعمار المسموح بين 20 و58، فمجموعة قيم صفة العمر هي الأعداد الصحيحة بين 20 و58.`],
[`- E.g. (2) The value set for the Name attribute is the set of strings of alphabetic characters and some special characters. Name: Domain[a-z],[A-Z], blank space, dot, #, _, @ etc.`,`مثال (2): مجموعة قيم صفة الاسم هي النصوص من الحروف الأبجدية وبعض الرموز الخاصة.`]
],
x:`<b>Attribute</b> = اسم الخاصية (Age). <b>Value set/Domain</b> = القيم المسموحة لها (من 20 إلى 58).`,
q:[
{k:'def', q:`Define: Value set (domain)`, a:`The set of values that may be assigned to an attribute for each entity. Example: Age: integers between 20 and 58.`, aa:`القيم المسموح إسنادها للصفة، مثل العمر من 20 إلى 58.`, b:2, p:3, w:`سؤال مراجعة 4`},
{k:'diff', q:`Explain the difference between an attribute and a value set.`, a:`An **attribute** is a property that describes an entity (e.g. Age).\nA **value set (domain)** is the set of values that can be assigned to that attribute (e.g. integers between 20 and 58).`, aa:`الصفة = الخاصية نفسها. مجموعة القيم = القيم المسموحة لها.`, b:2, p:3, w:`سؤال مراجعة 5 بالحرف`}
]
},

{n:16, t:`Initial Conceptual Design of the COMPANY Database`, ta:`التصميم المفاهيمي المبدئي لقاعدة بيانات الشركة`, i:2,
p:[
[`An entity type **DEPARTMENT** with attributes Name, Number, Locations, Manager, and Manager_start_date. Locations is the only multivalued attribute. Name and Number are (separate) key attributes because each was specified to be unique.`,`نوع الكيان **DEPARTMENT** بصفات: الاسم، الرقم، المواقع، المدير، وتاريخ بدء المدير. المواقع هي الصفة الوحيدة متعددة القيم. الاسم والرقم صفتان مفتاحيتان (كل واحدة منفصلة) لأن كلًا منهما محدد بأنه فريد.`],
[`An entity type **PROJECT** with attributes Name, Number, Location, and Controlling_department. Both Name and Number are (separate) key attributes.`,`نوع الكيان **PROJECT** بصفات: الاسم، الرقم، الموقع، والقسم المسؤول. الاسم والرقم كلاهما صفة مفتاحية (منفصلة).`]
],
x:`هذا مثال عملي على كيف تقرأ وصفًا مكتوبًا وتستخرج منه الكيانات وصفاتها: «unique» = مفتاح، «several locations» = متعددة القيم.`
},

{n:17, t:`Initial Conceptual Design of the COMPANY Database (continued)`, ta:`التصميم المبدئي لقاعدة الشركة (تابع)`, i:2,
p:[
[`An entity type **EMPLOYEE** with attributes Name, Ssn, Sex, Address, Salary, Birth_date, Department, and Supervisor. Both Name and Address may be composite attributes and Ssn is the key attribute.`,`نوع الكيان **EMPLOYEE** بصفات: الاسم، رقم الضمان، الجنس، العنوان، الراتب، تاريخ الميلاد، القسم، والمشرف. الاسم والعنوان قد يكونان صفتين مركّبتين، و Ssn هو الصفة المفتاحية.`],
[`An entity type **DEPENDENT** with attributes Employee, Dependent_name, Sex, Birth_date, and Relationship (to the employee).`,`نوع الكيان **DEPENDENT** بصفات: الموظف، اسم التابع، الجنس، تاريخ الميلاد، وصلة القرابة (بالموظف).`]
],
x:`لاحظ: Department و Supervisor و Employee مكتوبة هنا كصفات، لكن في التصميم النهائي (سلايد 29) تصير <b>علاقات</b> (WORKS_FOR، SUPERVISION، DEPENDENTS_OF). قاعدة: أي صفة تشير لكيان آخر تتحول لعلاقة.`
},

{n:18, t:`Relationship Types, Relationship Sets, Roles, and Structural Constraints`, ta:`أنواع العلاقات، مجموعاتها، الأدوار، والقيود البنيوية`, i:3, img:1,
p:[
[`A **Relationship** relates two or more distinct entities with a specific meaning.`,`**العلاقة** تربط كيانين مختلفين أو أكثر بمعنى محدد.`],
[`- E.g. EMPLOYEE Ali works on a PROJECT, or EMPLOYEE Hussian manages the Research DEPARTMENT.`,`مثل: الموظف علي يعمل على مشروع، أو الموظف حسين يدير قسم البحث.`],
[`# Figure (a): WORKS_ON between EMPLOYEE and PROJECT. Figure (b): MANAGES between EMPLOYEE and DEPARTMENT.`,`# الشكل (أ): علاقة يعمل_على بين الموظف والمشروع. الشكل (ب): علاقة يدير بين الموظف والقسم.`]
],
x:`في الرسمة كل نقطة r = <b>relationship instance</b> (رابط واحد بين موظف ومشروع معيّنين). الخطوط توضح من مرتبط بمن.`,
q:[
{k:'def', q:`Define: Relationship`, a:`A relationship relates two or more distinct entities with a specific meaning. Example: EMPLOYEE Ali works on a PROJECT.`, aa:`رابط بين كيانين أو أكثر بمعنى محدد.`, b:1, p:3, w:`سؤال مراجعة 4`}
]
},

{n:19, t:`Relationship Types and Relationship Sets`, ta:`أنواع العلاقات ومجموعات العلاقات`, i:3,
p:[
[`Relationships of the same type are grouped or typed into a **relationship type**.`,`العلاقات من نفس النوع تُجمع في **نوع علاقة**.`],
[`- E.g. the WORKS_ON relationship type in which EMPLOYEEs and PROJECTs participate, or the MANAGES relationship type in which EMPLOYEEs and DEPARTMENTs participate, in the previous figures (a-b).`,`مثل: نوع العلاقة WORKS_ON الذي يشارك فيه الموظفون والمشاريع، أو نوع العلاقة MANAGES الذي يشارك فيه الموظفون والأقسام، في الشكلين السابقين (أ-ب).`],
[`A relationship type R among n entity types E1, E2, ..., En defines a set of associations, or a **relationship set**, among entities from these entity types.`,`نوع العلاقة R بين n من أنواع الكيانات E1, E2, ..., En يعرّف مجموعة من الارتباطات، أو **مجموعة علاقة**، بين كيانات من هذه الأنواع.`]
],
x:`نفس فكرة الكيانات: <b>Relationship instance</b> = رابط واحد (علي يعمل على مشروع X). <b>Relationship type</b> = WORKS_ON كقالب. <b>Relationship set</b> = كل روابط WORKS_ON الموجودة الآن.`,
q:[
{k:'diff', q:`What is a relationship type? Explain the differences among a relationship instance, a relationship type, and a relationship set.`, tb:[[`Relationship instance`,`Relationship type`,`Relationship set`],[`One association between particular entities.`,`Relationships of the same type grouped together (defines the association).`,`The set of all relationship instances of that type.`],[`Example: Ali works on ProductX.`,`Example: WORKS_ON between EMPLOYEE and PROJECT.`,`Example: all WORKS_ON links stored now.`]], aa:`النسخة: رابط واحد. النوع: القالب. المجموعة: كل الروابط الموجودة.`, b:2, p:3, w:`سؤال مراجعة 10 بالحرف`},
{k:'def', q:`Define: Instance (relationship instance)`, a:`One association between particular entities, e.g. employee Ali works on project ProductX.`, aa:`رابط واحد بين كيانات معيّنة.`, p:2, w:`سؤال مراجعة 4 (كلمة instance)`}
]
},

{n:20, t:`Relationship Degree`, ta:`درجة العلاقة`, i:3, img:1,
p:[
[`**Degree of a Relationship Type:** The degree of a relationship type is the number of participating entity types. Hence, the WORKS_FOR relationship is of degree two.`,`**درجة نوع العلاقة:** هي عدد أنواع الكيانات المشاركة فيها. لذلك علاقة WORKS_FOR درجتها اثنان.`],
[`A relationship type of degree two is called **Binary**, and one of degree three is called **Ternary**.`,`نوع العلاقة من الدرجة الثانية يسمى **ثنائي**، ومن الدرجة الثالثة يسمى **ثلاثي**.`],
[`# Left: binary relationship WORKS_FOR. Right: ternary relationship SUPPLY among SUPPLIER, PART and PROJECT.`,`# يسار: علاقة ثنائية WORKS_FOR. يمين: علاقة ثلاثية SUPPLY بين المورّد والقطعة والمشروع.`]
],
x:`<b>Degree</b> = كم كيان يشارك؟ 2 = <b>Binary</b> (موظف + قسم). 3 = <b>Ternary</b> (مورّد يورّد قطعة لمشروع).`,
q:[
{k:'def', q:`Define: Degree of a relationship type`, a:`The number of participating entity types. Degree two is called binary, and degree three is called ternary.`, aa:`عدد الكيانات المشاركة: 2 ثنائية، 3 ثلاثية.`, b:1, p:2, w:`تعريف صريح`}
]
},

{n:21, t:`Relationship as Attributes (attributes of relationships)`, ta:`صفات العلاقات`, i:2,
p:[
[`A relationship type can have attributes.`,`نوع العلاقة يمكن أن تكون له صفات.`],
[`- E.g. HoursPerWeek of WORKS_ON; its value for each relationship instance describes the number of hours per week that an EMPLOYEE works on a PROJECT.`,`مثل: عدد الساعات أسبوعيًا لعلاقة WORKS_ON؛ قيمتها لكل نسخة علاقة تصف عدد الساعات التي يعمل فيها موظف على مشروع في الأسبوع.`]
],
x:`عدد الساعات ليس صفة للموظف وحده ولا للمشروع وحده، بل <b>للرابط بينهما</b>، لذلك يُرسم متصلًا بالمعيّن.`
},

{n:22, t:`Role Names`, ta:`أسماء الأدوار`, i:2,
p:[
[`Each entity type that participates in a relationship type plays a particular role in the relationship.`,`كل نوع كيان يشارك في نوع علاقة يلعب دورًا معيّنًا فيها.`],
[`The **role name** signifies the role that a participating entity from the entity type plays in each relationship instance, and helps to explain what the relationship means.`,`**اسم الدور** يبيّن الدور الذي يلعبه الكيان المشارك في كل نسخة علاقة، ويساعد على شرح معنى العلاقة.`],
[`For example, in the WORKS_FOR relationship type, EMPLOYEE plays the role of employee or worker and DEPARTMENT plays the role of department or employer.`,`مثلًا، في نوع العلاقة WORKS_FOR يلعب EMPLOYEE دور الموظف أو العامل، ويلعب DEPARTMENT دور القسم أو جهة العمل.`]
],
x:`الدور = «بأي صفة يشارك الكيان؟». مهم جدًا في العلاقة العودية (السلايد التالي) لأن الكيان نفسه يشارك مرتين.`
},

{n:23, t:`Role Names and Recursive Relationships`, ta:`أسماء الأدوار والعلاقات العودية`, i:3, img:1,
p:[
[`We can also have a **Recursive relationship** type.`,`يمكن أن يكون لدينا أيضًا نوع **علاقة عودية**.`],
[`Both participations are the same entity type in different roles.`,`طرفا المشاركة من نفس نوع الكيان لكن بدورين مختلفين.`],
[`- E.g. SUPERVISION relationships between EMPLOYEE (in role of supervisor or boss) and (another) EMPLOYEE (in role of subordinate or worker).`,`مثل: علاقات الإشراف بين موظف (بدور المشرف أو الرئيس) وموظف (آخر) (بدور المرؤوس أو العامل).`],
[`In the following figure, the first role participation is labeled with 1 and the second role participation is labeled with 2.`,`في الشكل التالي، المشاركة بالدور الأول مُعلَّمة بـ 1، والمشاركة بالدور الثاني مُعلَّمة بـ 2.`],
[`In an ER diagram, we need to display role names to distinguish participations.`,`في مخطط ER نحتاج لعرض أسماء الأدوار لتمييز المشاركتين.`]
],
x:`<b>Recursive</b> = الكيان يرتبط بنفسه. الموظف يشرف على موظف. نفس الجدول مرتين، وهذا سبب استخدام aliases (E و S) في SQL (الشابتر 3).`,
q:[
{k:'def', q:`What is meant by a recursive relationship type? Give some examples.`, a:`A relationship type in which the same entity type participates more than once, in different roles.\nExamples:\n- SUPERVISION: an EMPLOYEE (supervisor) supervises another EMPLOYEE (supervisee).\n- PREREQUISITE: a COURSE is a prerequisite of another COURSE.\n- MARRIED_TO: a PERSON is married to another PERSON.`, aa:`علاقة يشارك فيها نفس الكيان مرتين بدورين مختلفين: الموظف يشرف على موظف، المقرر متطلب لمقرر.`, b:2, p:3, w:`سؤال مراجعة 6 بالحرف. المثال الأول من السلايد، والباقي أمثلة صحيحة إضافية`}
]
},

{n:24, t:`Constraints on Relationship Types`, ta:`القيود على أنواع العلاقات`, i:3,
p:[
[`**Maximum Cardinality** (also known as ratio constraints):`,`**الحد الأقصى للارتباط** (ويسمى أيضًا قيود النسبة):`],
[`- One-to-One (1:1)`,`واحد إلى واحد (1:1)`],
[`- One-to-Many (1:N) or Many-to-One (N:1)`,`واحد إلى متعدد (1:N) أو متعدد إلى واحد (N:1)`],
[`- Many-to-Many (M:N)`,`متعدد إلى متعدد (M:N)`],
[`**Minimum Cardinality** (also called participation constraint or existence dependency constraints):`,`**الحد الأدنى للارتباط** (ويسمى أيضًا قيد المشاركة أو قيود الاعتماد الوجودي):`],
[`- zero (optional participation, not existence-dependent)`,`صفر (مشاركة اختيارية، غير معتمد في وجوده)`],
[`- one or more (mandatory, existence-dependent)`,`واحد أو أكثر (مشاركة إلزامية، معتمد في وجوده)`]
],
x:`<b>Cardinality ratio</b> = كم كيان من الطرف الآخر <b>كحد أقصى</b>؟ (1:1، 1:N، M:N).<br><b>Participation</b> = هل المشاركة <b>إلزامية</b>؟ إلزامية = <b>Total</b> (خط مزدوج)، اختيارية = <b>Partial</b> (خط مفرد). مثال: كل موظف لازم يعمل في قسم (Total)، لكن ليس كل موظف مديرًا (Partial).`,
q:[
{k:'list', q:`List the constraints on binary relationship types.`, a:`1. **Cardinality ratio (maximum cardinality):** 1:1, 1:N (or N:1), M:N.\n2. **Participation constraint (minimum cardinality):**\n- zero: optional (partial) participation, not existence-dependent.\n- one or more: mandatory (total) participation, existence-dependent.`, aa:`1. نسبة الارتباط: 1:1، 1:N، M:N. 2. قيد المشاركة: صفر (اختيارية) أو واحد فأكثر (إلزامية).`, b:2, p:2, w:`أساس كل أسئلة رسم ER (طلب القيود في أسئلة 14-16)`},
{k:'diff', q:`What is the difference between total and partial participation?`, a:`**Total (mandatory) participation:** every entity must participate in the relationship (minimum one). Drawn with a double line.\n**Partial (optional) participation:** an entity may not participate (minimum zero). Drawn with a single line.`, aa:`الكلية: كل كيان لازم يشارك (خط مزدوج). الجزئية: المشاركة اختيارية (خط مفرد).`, p:2, w:`الفكرة في السلايد بمسميات min cardinality، والمصطلحان من الكتاب ومن رموز السلايد 6`}
],
tr:[`Minimum cardinality = participation constraint = existence dependency.`, `صفر = optional = غير معتمد في وجوده. واحد فأكثر = mandatory = معتمد في وجوده.`]
},

{n:25, t:`One-to-One (1:1) RELATIONSHIP (MANAGES)`, ta:`علاقة واحد إلى واحد (يدير)`, i:2, img:1,
x:`كل موظف يدير قسمًا واحدًا على الأكثر، وكل قسم له مدير واحد. لاحظ أن بعض الموظفين (e1, e2...) لا يديرون شيئًا (مشاركة جزئية)، لكن كل قسم له مدير (مشاركة كلية).`
},
{n:26, t:`Many-to-one (N:1) RELATIONSHIP (WORKS_FOR)`, ta:`علاقة متعدد إلى واحد (يعمل_في)`, i:2, img:1,
x:`كل موظف يعمل في قسم واحد فقط، والقسم فيه موظفون كثيرون. من جهة الموظف: N، ومن جهة القسم: 1.`
},
{n:27, t:`Many-to-Many (M:N) RELATIONSHIP (WORKS_ON)`, ta:`علاقة متعدد إلى متعدد (يعمل_على)`, i:2, img:1,
x:`الموظف يعمل على عدة مشاريع، والمشروع يعمل عليه عدة موظفين. (عنوان السلايد مكتوب WORKS_FOR بالخطأ، والصحيح WORKS_ON كما في الرسمة).`
},

{n:28, t:`Weak Entity Types`, ta:`أنواع الكيانات الضعيفة`, i:3, img:1,
p:[
[`A **weak entity** does not have a key attribute itself; hence it is identified by a **partial key**, which is the attribute that can uniquely identify weak entities that are related to the same owner entity.`,`**الكيان الضعيف** ليس له صفة مفتاحية خاصة به؛ لذلك يُميَّز بـ**مفتاح جزئي**، وهو الصفة التي تميّز بشكل فريد الكيانات الضعيفة المرتبطة بنفس الكيان المالك.`],
[`A weak entity must participate in an **identifying relationship** type with an **owner** or **identifying entity type**.`,`الكيان الضعيف يجب أن يشارك في نوع **علاقة تعريفية** مع نوع **كيان مالك** أو **كيان معرِّف**.`],
[`**Example:** Suppose that a DEPENDENT entity is identified by the dependent's first name and birthdate, and the specific EMPLOYEE that the dependent is related to. DEPENDENT is a weak entity type with EMPLOYEE as its identifying entity type via the identifying relationship type DEPENDENT_OF.`,`**مثال:** لنفترض أن كيان التابع يُميَّز باسمه الأول وتاريخ ميلاده، وبالموظف المعيّن الذي يرتبط به. DEPENDENT نوع كيان ضعيف، ونوعه المعرِّف (المالك) هو EMPLOYEE، عبر نوع العلاقة التعريفية DEPENDENT_OF.`]
],
x:`ابن الموظف «Ahmad» قد يتكرر اسمه عند موظف آخر، فلا يتميّز وحده. يتميّز فقط مع رقم الموظف (الأب). الرسم: <b>مستطيل مزدوج</b> للضعيف، <b>معيّن مزدوج</b> للعلاقة التعريفية، <b>خط متقطع</b> تحت المفتاح الجزئي، والمشاركة <b>كلية</b> دائمًا.`,
q:[
{k:'def', q:`Define the terms owner entity type, weak entity type, identifying relationship type, and partial key.`, a:`- **Weak entity type:** an entity type that does not have a key attribute of its own.\n- **Owner (identifying) entity type:** the entity type that identifies the weak entity (e.g. EMPLOYEE).\n- **Identifying relationship type:** the relationship that relates a weak entity to its owner (e.g. DEPENDENT_OF).\n- **Partial key:** the attribute that can uniquely identify weak entities related to the same owner entity (e.g. dependent's first name).`, aa:`الضعيف: بلا مفتاح. المالك: الذي يعرّفه. العلاقة التعريفية: تربطهما. المفتاح الجزئي: يميّز الضعيف داخل نفس المالك.`, b:2, p:3, w:`سؤال مراجعة 7 بالحرف`}
],
tr:[`الكيان الضعيف مشاركته في العلاقة التعريفية <b>كلية</b> دائمًا.`]
},

{n:29, t:`ER DIAGRAM OF COMPANY SCHEMA`, ta:`مخطط ER لقاعدة بيانات الشركة`, i:3, img:1,
p:[[`# Entity types are: EMPLOYEE, DEPARTMENT, PROJECT, DEPENDENT. All role names are included, and structural constraints are written as (min, max).`,`# أنواع الكيانات: الموظف، القسم، المشروع، التابع. كل أسماء الأدوار موجودة، والقيود البنيوية مكتوبة بصيغة (أدنى، أقصى).`]],
x:`أهم رسمة في الشابتر، وهي نموذج لأي سؤال رسم:<br>• <b>WORKS_FOR</b>: الموظف (1,1) والقسم (4,N).<br>• <b>MANAGES</b>: الموظف (0,1) والقسم (1,1)، وصفتها StartDate.<br>• <b>CONTROLS</b>: القسم (0,N) والمشروع (1,1).<br>• <b>WORKS_ON</b>: الموظف (1,N) والمشروع (1,N)، وصفتها Hours.<br>• <b>SUPERVISION</b>: علاقة عودية على الموظف (supervisor / supervisee).<br>• <b>DEPENDENTS_OF</b>: علاقة تعريفية مع الكيان الضعيف DEPENDENT.<br>صيغة (min,max): (0,1) = اختياري وواحد كحد أقصى. (1,N) = إلزامي ومتعدد.`
},

{n:30, t:`Review questions (1–8)`, ta:`أسئلة المراجعة (1–8)`, i:2, img:1,
x:`أسئلة الدكتور، وتحت كل سؤال رابط جوابه. سؤال 8 جوابه هنا مباشرة.`,
rq:[
{q:`1. Discuss the role of a high-level data model in the database design process.`, a:`ناقش دور النموذج عالي المستوى في عملية تصميم القاعدة.`, go:[5]},
{q:`2. What do you understand by Entity-Relationship model?`, a:`ماذا تفهم من نموذج الكيان-العلاقة؟`, go:[3]},
{q:`3. List the various cases where use of a NULL value would be appropriate.`, a:`عدّد الحالات التي يكون فيها استخدام NULL مناسبًا.`, go:[11]},
{q:`4. Define the following terms: entity, attribute, attribute value, relationship, instance, composite attribute, multivalued attribute, derived attribute, complex attribute, key attribute, and value set (domain).`, a:`عرّف المصطلحات التالية.`, go:[7,8,9,10,12,14,15,18,19]},
{q:`5. Explain the difference between an attribute and a value set.`, a:`اشرح الفرق بين الصفة ومجموعة القيم.`, go:[15]},
{q:`6. What is meant by a recursive relationship type? Give some examples of recursive relationship types.`, a:`ما المقصود بالعلاقة العودية؟ أعطِ أمثلة.`, go:[23]},
{q:`7. Define the terms owner entity type, weak entity type, identifying relationship type, and partial key.`, a:`عرّف: الكيان المالك، الكيان الضعيف، العلاقة التعريفية، المفتاح الجزئي.`, go:[28]},
{q:`8. Construct a preliminary design of Department, Employee, Product, Car, Student, Teacher, Mobile, Class, book etc with all its possible attributes.`, a:`اعمل تصميمًا مبدئيًا لهذه الكيانات بكل صفاتها الممكنة. (الجواب تحت)`}
],
q:[
{k:'er', q:`Construct a preliminary design of Department, Employee, Product, Car, Student, Teacher, Mobile, Class, Book with all possible attributes.`, a:`Write each entity with its attributes. Underline the key. Use ( ) for composite, { } for multivalued.`, aa:`لكل كيان: الاسم ثم صفاته، والمفتاح تحته خط. لا يوجد جواب واحد صحيح؛ المهم مفتاح واضح ونوعان أو أكثر من الصفات.`, p:2, w:`سؤال مراجعة 8`, fig:'prelim'}
]
},

{n:31, t:`Review questions (9–13)`, ta:`أسئلة المراجعة (9–13)`, i:2, img:1,
x:`سؤال 13 (نسب الارتباط) جوابه هنا مباشرة.`,
rq:[
{q:`9. What is an entity type? What is an entity set? Explain the differences among an entity, an entity type, and an entity set.`, a:`ما نوع الكيان؟ ما مجموعة الكيانات؟ اشرح الفروق بين الكيان ونوعه ومجموعته.`, go:[13]},
{q:`10. What is a relationship type? Explain the differences among a relationship instance, a relationship type, and a relationship set.`, a:`ما نوع العلاقة؟ اشرح الفروق بين نسخة العلاقة ونوعها ومجموعتها.`, go:[19]},
{q:`11. Discuss the conventions for displaying an ER schema as an ER diagram.`, a:`ناقش أعراف رسم مخطط ER.`, go:[6]},
{q:`12. Draw a simplified diagram to illustrate the main phases of database design.`, a:`ارسم مخططًا مبسطًا لمراحل تصميم القاعدة.`, go:[4]},
{q:`13. For the following binary relationships, suggest cardinality ratios based on the common-sense meaning of the entity types.`, a:`اقترح نسبة الارتباط لكل علاقة ثنائية حسب المعنى المنطقي. (الجواب تحت)`}
],
q:[
{k:'list', q:`Suggest cardinality ratios for: STUDENT–EXAM, TEACHER–OFFICE, STUDENT–TEACHER, CLASSROOM–WALL, COURSE–TEXTBOOK, PRODUCT–PRICE, BOOK–COURSE.`, tb:[[`Entity 1`,`Ratio`,`Entity 2`,`Why`],[`STUDENT`,`M:N`,`EXAM`,`A student takes many exams; an exam is taken by many students.`],[`TEACHER`,`1:1`,`OFFICE`,`Each teacher has one office (N:1 if teachers share an office).`],[`STUDENT`,`M:N`,`TEACHER`,`A student has many teachers; a teacher has many students.`],[`CLASSROOM`,`1:N`,`WALL`,`A classroom has many walls; a wall belongs to one classroom.`],[`COURSE`,`M:N`,`TEXTBOOK`,`A course uses many textbooks; a textbook is used in many courses.`],[`PRODUCT`,`N:1`,`PRICE`,`Each product has one price; the same price can belong to many products.`],[`BOOK`,`M:N`,`COURSE`,`A book is used in many courses; a course uses many books.`]], aa:`اكتب النسبة ومعها سبب قصير؛ السبب يحميك إذا كان للدكتور رأي آخر في حالة مثل TEACHER–OFFICE أو PRODUCT–PRICE.`, p:3, w:`سؤال مراجعة 13. الأزواج مقروءة من جدول السلايد، والنسب حسب المعنى المنطقي (بعضها له أكثر من جواب مقبول)`}
]
},

{n:32, t:`Review question 14: UNIVERSITY database`, ta:`سؤال المراجعة 14: قاعدة بيانات الجامعة`, i:3, img:1,
p:[
[`14. Draw an ER diagram of UNIVERSITY database that captures all the given requirements. Specify key attribute(s) of each entity set. For each relationship set, specify structural constraints and participation constraints.`,`14. ارسم مخطط ER لقاعدة بيانات الجامعة يغطي كل المتطلبات. حدد المفتاح لكل كيان، ولكل علاقة حدد القيود البنيوية وقيود المشاركة.`],
[`- For each STUDENT, the university maintains student Name, student ID, SSN, Address, Phone, Birthdate, Gender, Level, Major (CS, IS, CNET). Both SSN and Student Number have unique values for each student.`,`لكل طالب تحفظ الجامعة: الاسم، الرقم الجامعي، رقم الضمان، العنوان، الهاتف، تاريخ الميلاد، الجنس، المستوى، التخصص (CS, IS, CNET). رقم الضمان والرقم الجامعي فريدان لكل طالب.`],
[`- Each DEPARTMENT is described by a Name, Department code, Department Phone, and Office address. Both Name and Code have unique values for each department.`,`كل قسم يوصف بالاسم، رمز القسم، هاتف القسم، وعنوان المكتب. الاسم والرمز فريدان لكل قسم.`],
[`- Each COURSE has a Course Name, Description, Course Code, Credit Hours, Level, and Offering Department. The value of Course Code is unique for each course.`,`كل مقرر له اسم، وصف، رمز، ساعات معتمدة، مستوى، والقسم الذي يطرحه. رمز المقرر فريد لكل مقرر.`],
[`- Each SECTION is associated with an Instructor, Semester, Year, Course, and Section Number. The Section Number distinguishes sections of the same course that are taught during the same semester.`,`كل شعبة مرتبطة بمحاضر، فصل، سنة، مقرر، ورقم شعبة. رقم الشعبة يميّز شُعب نفس المقرر التي تُدرَّس في نفس الفصل.`]
],
x:`<b>طريقة الحل لأي حالة:</b> 1) كل اسم بحروف كبيرة = كيان. 2) «unique» = مفتاح (خط تحته). 3) أي صفة تشير لكيان آخر (Major، Offering Department، Course) = علاقة وليست صفة. 4) كيان لا يتميّز إلا مع غيره (SECTION يتميّز برقمه داخل نفس المقرر) = كيان ضعيف. 5) اكتب 1 و N على كل علاقة، وخط مزدوج للمشاركة الإلزامية.`,
q:[
{k:'er', q:`Draw an ER diagram of the UNIVERSITY database.`, a:`**Entities and keys:**\n- STUDENT: Student_ID (key), SSN (key), Name, Address, Phone, Birthdate, Gender, Level.\n- DEPARTMENT: Dname (key), Dcode (key), Dphone, Office.\n- COURSE: Course_code (key), Cname, Description, Credit_hours, Level.\n- SECTION (weak): partial key (Sec_number, Semester, Year), Instructor.\n**Relationships:**\n- MAJORS_IN: STUDENT N : 1 DEPARTMENT (student total).\n- OFFERS: DEPARTMENT 1 : N COURSE (course total).\n- HAS_SECTION (identifying): COURSE 1 : N SECTION (section total).`, aa:`الكيانات الأربعة بمفاتيحها، وثلاث علاقات. Major صار علاقة MAJORS_IN مع القسم، والقسم المسؤول صار علاقة OFFERS، والشعبة كيان ضعيف تابع للمقرر.`, p:3, w:`سؤال مراجعة 14، والدكتور يطلب رسم مخططات في الاختبار`, fig:'erUni'}
]
},

{n:33, t:`Review question 15: COMPANY database`, ta:`سؤال المراجعة 15: قاعدة بيانات الشركة`, i:3, img:1,
p:[
[`15. Draw an ER diagram of COMPANY database that captures all the given requirements. Specify key attribute(s) of each entity set. For each relationship set, specify structural constraints and participation constraints.`,`15. ارسم مخطط ER لقاعدة بيانات الشركة يغطي كل المتطلبات. حدد المفاتيح والقيود.`],
[`- For each DEPARTMENT, the company maintains Name, department Number, Manager, Location. Both Name and department Number have unique values.`,`لكل قسم تحفظ الشركة: الاسم، رقم القسم، المدير، الموقع. الاسم والرقم فريدان.`],
[`- Each PROJECT is described by a Name, Number, Location, and Controlling Department. Both Name and Number have unique values.`,`كل مشروع يوصف بالاسم، الرقم، الموقع، والقسم المسؤول. الاسم والرقم فريدان.`],
[`- Each EMPLOYEE has a SSN, Name, Sex, Department, Address, and Salary. The value of SSN is unique for each employee, whereas Name, a composite attribute, has Fname, Minit and Lname as its subparts.`,`كل موظف له رقم ضمان، اسم، جنس، قسم، عنوان، راتب. رقم الضمان فريد، والاسم صفة مركّبة من الاسم الأول والأوسط والأخير.`]
],
x:`Manager و Controlling Department و Department صفات تشير لكيانات أخرى، فتصير علاقات: MANAGES و CONTROLS و WORKS_FOR. وهذا نسخة مختصرة من رسمة السلايد 29.`,
q:[
{k:'er', q:`Draw an ER diagram of the COMPANY database.`, a:`**Entities and keys:**\n- EMPLOYEE: Ssn (key), Name (Fname, Minit, Lname), Sex, Address, Salary.\n- DEPARTMENT: Dname (key), Dnumber (key), Locations.\n- PROJECT: Pname (key), Pnumber (key), Plocation.\n**Relationships:**\n- WORKS_FOR: EMPLOYEE N : 1 DEPARTMENT (both total).\n- MANAGES: EMPLOYEE 1 : 1 DEPARTMENT (department total).\n- CONTROLS: DEPARTMENT 1 : N PROJECT (project total).`, aa:`ثلاثة كيانات وثلاث علاقات. الاسم مركّب (ثلاثة أجزاء). Locations رسمتها متعددة القيم مثل رسمة الكتاب؛ لو كتب الدكتور Location مفردًا ارسمها بيضاوي عادي.`, p:3, w:`سؤال مراجعة 15`, fig:'erCompany'}
]
},

{n:34, t:`Review question 16: ONLINE COURSE REGISTRATION database`, ta:`سؤال المراجعة 16: قاعدة بيانات التسجيل في المقررات أونلاين`, i:3, img:1,
p:[
[`16. Draw an ER diagram of ONLINE COURSE REGISTRATION database that captures all the given requirements. Specify key attribute(s) of each entity set. For each relationship set, specify structural constraints and participation constraints.`,`16. ارسم مخطط ER لقاعدة بيانات التسجيل في المقررات أونلاين. حدد المفاتيح والقيود.`],
[`- For each USER, the portal maintains user ID, Name, E-mail. Each user has a unique ID. Name is a composite attribute with Fname, Midname, Lname.`,`لكل مستخدم تحفظ البوابة: رقم المستخدم، الاسم، البريد. لكل مستخدم رقم فريد. الاسم مركّب من الأول والأوسط والأخير.`],
[`- Each COURSE is described by a course Code, Description, Category, and Term. Both Code and Term have unique values for each course.`,`كل مقرر يوصف بالرمز، الوصف، التصنيف، والفصل. الرمز والفصل فريدان لكل مقرر.`],
[`- Each LECTURE has a lecture Title ID, Duration, and Date. The value of ID is unique for each lecture.`,`كل محاضرة لها رقم عنوان، مدة، وتاريخ. الرقم فريد لكل محاضرة.`]
],
x:`السؤال لم يذكر العلاقات صراحة، فنستنتجها بالمنطق: المستخدم <b>يسجّل</b> في مقررات (M:N)، والمقرر <b>فيه</b> محاضرات (1:N، والمحاضرة لا توجد بدون مقرر فمشاركتها كلية).`,
q:[
{k:'er', q:`Draw an ER diagram of the ONLINE COURSE REGISTRATION database.`, a:`**Entities and keys:**\n- USER: User_ID (key), Name (Fname, Midname, Lname), Email.\n- COURSE: Code (key), Term (key), Description, Category.\n- LECTURE: Title_ID (key), Duration, Date.\n**Relationships:**\n- REGISTERS: USER M : N COURSE (partial on both sides), attribute Reg_date.\n- HAS: COURSE 1 : N LECTURE (lecture total).`, aa:`ثلاثة كيانات وعلاقتان. Reg_date صفة اختيارية أضفتها على علاقة التسجيل، تقدر تحذفها.`, p:3, w:`سؤال مراجعة 16. العلاقات مستنتجة لأن السؤال لم يذكرها`, fig:'erOnline'}
]
},

{n:35, t:`Review question 17: Video rental company (part 1)`, ta:`سؤال المراجعة 17: شركة تأجير الفيديو (الجزء 1)`, i:2, img:1,
p:[
[`17. Read the following case study, which describes the data requirements for a video rental company.`,`17. اقرأ دراسة الحالة التالية التي تصف متطلبات بيانات شركة تأجير فيديو.`],
[`- The company has several branches. The data held on each branch is the branch address (street, city, state, zip code) and the telephone number. Each branch is given a branch number, which is unique throughout the company.`,`للشركة عدة فروع. بيانات كل فرع: العنوان (الشارع، المدينة، الولاية، الرمز البريدي) ورقم الهاتف. لكل فرع رقم فريد على مستوى الشركة.`],
[`- Each branch is allocated staff, which includes a Manager. The Manager is responsible for the day-to-day running of a given branch. The data held on a member of staff is his or her name, position, and salary. Each member of staff is given a staff number, which is unique throughout the company.`,`لكل فرع موظفون منهم مدير، والمدير مسؤول عن التشغيل اليومي للفرع. بيانات الموظف: الاسم، الوظيفة، الراتب. لكل موظف رقم فريد على مستوى الشركة.`],
[`- Each branch has a stock of videos. The data held on a video is the catalog number, video number, title, category, daily rental, cost, status, and the names of the main actors and the director. The catalog number uniquely identifies each video.`,`لكل فرع مخزون أفلام. بيانات الفيلم: رقم الكتالوج، رقم النسخة، العنوان، التصنيف، الإيجار اليومي، التكلفة، الحالة، وأسماء الممثلين الرئيسيين والمخرج. رقم الكتالوج يميّز كل فيلم.`],
[`- In most cases there are several copies of each video at a branch, and the individual copies are identified using the video number. A video is given a category such as Action, Adult, Children, Drama, Horror, or Sci-Fi. The status indicates whether a specific copy of a video is available for rent.`,`غالبًا توجد عدة نسخ من كل فيلم في الفرع، وتُميَّز كل نسخة برقم النسخة. للفيلم تصنيف مثل أكشن، أطفال، دراما، رعب، خيال علمي. والحالة تبيّن هل النسخة متاحة للإيجار.`]
],
x:`تكملة الحالة وجوابها في السلايد التالي.`
},

{n:36, t:`Review question 17: Video rental company (part 2)`, ta:`سؤال المراجعة 17: شركة تأجير الفيديو (الجزء 2)`, i:2, img:1,
p:[
[`- Before hiring a video, a customer must first register as a member of a local branch. The data held on a member is the first and last name, address, and the date that the member registered at a branch. Each member is given a member number, which is unique throughout all branches. Once registered, a member is free to rent videos, up to a maximum of ten at any one time.`,`قبل الاستئجار يجب على العميل التسجيل كعضو في فرع. بيانات العضو: الاسم الأول والأخير، العنوان، وتاريخ تسجيله في الفرع. لكل عضو رقم فريد في كل الفروع. بعد التسجيل يستأجر حتى عشرة أفلام كحد أقصى في وقت واحد.`],
[`- The data held on each video rented is the rental number, the full name and number of the member, the video number, title, and daily rental, and the dates the video is rented out and returned. The rental number is unique throughout the company.`,`بيانات كل إيجار: رقم الإيجار، اسم العضو ورقمه، رقم النسخة، العنوان، الإيجار اليومي، وتاريخ الإخراج والإرجاع. رقم الإيجار فريد على مستوى الشركة.`],
[`(a) Identify the main entity types of the video rental company.`,`(أ) حدد أنواع الكيانات الرئيسية.`],
[`(b) Identify attributes and associate them with entity or relationship types.`,`(ب) حدد الصفات واربطها بالكيانات أو العلاقات.`],
[`(c) Determine candidate and primary key attributes for each (strong) entity type.`,`(ج) حدد المفاتيح المرشحة والأساسية لكل كيان قوي.`],
[`(d) Identify the main relationship types between the entity types and represent each relationship as an ER diagram.`,`(د) حدد العلاقات الرئيسية بين الكيانات وارسم كل علاقة بمخطط ER.`]
],
x:`سؤال طويل، واحتمال مجيئه كاملًا أقل. الأهم أن تعرف الطريقة: الأسماء الكبيرة = كيانات، «unique» = مفتاح، «up to ten» = قيد (0,10).`,
q:[
{k:'er', q:`Video rental company: identify entities, attributes, keys and relationships, and draw the ER diagram.`, a:`**(a, b, c) Entities, attributes and keys:**\n- BRANCH: Branch_no (key), Address (Street, City, State, Zip), Phone.\n- STAFF: Staff_no (key), Name, Position, Salary.\n- VIDEO: Catalog_no (key), Title, Category, Daily_rental, Cost, {Main_actors}, Director.\n- VIDEO_COPY: Video_no (key), Status.\n- MEMBER: Member_no (key), Name (Fname, Lname), Address.\n- RENTAL: Rental_no (key), Date_out, Date_returned.\n**(d) Relationships:**\n- WORKS_AT: STAFF N : 1 BRANCH.\n- MANAGES: STAFF 1 : 1 BRANCH (branch total).\n- STOCKS: BRANCH 1 : N VIDEO_COPY.\n- IS_COPY_OF: VIDEO 1 : N VIDEO_COPY.\n- REGISTERS_AT: MEMBER N : 1 BRANCH, attribute Date_registered.\n- MAKES: MEMBER 1 : N RENTAL (a member has at most 10 rentals at one time).\n- FOR: RENTAL N : 1 VIDEO_COPY.`, aa:`ستة كيانات وسبع علاقات. الرسمة تحت تعرض الكيانات والعلاقات مع المفتاح فقط؛ في الاختبار أضف بقية الصفات حول كل كيان.`, p:1, w:`سؤال مراجعة 17. حالة طويلة؛ احتمال مجيئها كاملة ضعيف، وفكرتها نفس الأسئلة 14-16`, fig:'erVideo'}
]
}
]});
