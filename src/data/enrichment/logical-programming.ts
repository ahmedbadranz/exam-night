import type { ChapterExtra } from '../../types'

export const logicalProgrammingExtras: Record<string, ChapterExtra> = {
  'logical-programming/c1': {
    summaryAr: `
# مقدمة في البرمجة المنطقية (Logic Programming)

## 1. نماذج البرمجة (Programming paradigms)

الـ **paradigm** هو أسلوب تفكير في طريقة كتابة البرنامج.

| النموذج | الفكرة الأساسية | لغات نموذجية |
|---|---|---|
| **Imperative** | تقول **إزاي** تحل المشكلة: تسلسل أوامر وتغييرات في الحالة | C, Pascal |
| **Procedural** | Imperative مع procedures/functions | C, Fortran |
| **Object-oriented** | نظّم الحالة والسلوك في objects | Java, C++ |
| **Functional** | الحساب كتقييم دوال؛ immutability وrecursion | Haskell, Lisp |
| **Declarative** | تقول **إيه** اللي صحيح / إيه اللي لازم يتحسب، مش إزاي | SQL, Prolog |
| **Logic** | أعلن facts وrules؛ والنظام بيستنتج الإجابات | Prolog |

الـ **imperative** بيشبه معمارية **Von Neumann** (ذاكرة + تعليمات متسلسلة).

الـ **functional** بيركّز على first-class functions وimmutability وrecursion — **مش** mutable state.

والـ **declarative** بيسيب الـ "how" (search strategy والتحسين) لـ runtime بتاع اللغة.

## 2. إيه اللي يميز الـ logic programming؟

برنامج الـ logic هو **مجموعة عبارات عن إيه اللي صحيح**، مش تسلسل خطوات. والنظام بيستخدم **logical deduction** عشان يجاوب الأسئلة.

- الأساس النظري: **first-order predicate logic**.
- الحساب = **theorem proving**: الاستعلام هو theorem لازم يتثبت من البرنامج.
- المبرمج بيوفّر **facts** و**rules**؛ والمحرك بيوفّر البحث.

## 3. Facts وRules وQueries

**Fact** — حقيقة غير مشروطة:

    parent(sarah, emma).

ده بيعلن إن Sarah parent لـ Emma. الـ facts مش محتاجة إثبات؛ بتتقبل كصحيحة.

**Rule** — حقيقة شرطية، وتسمى **Horn clause**:

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

تتقرأ: *X هو grandparent لـ Z **لو** X parent لـ Y **و** Y parent لـ Z.*

- **Head** — النتيجة (grandparent(X, Z)).
- **Body** — الشروط (parent(X, Y), parent(Y, Z)).
- **:-** تتقرأ **"if"**.
- **,** بين الأهداف معناها **AND**.
- **;** معناها **OR**.

**Query** — سؤال بيتوجه للبرنامج:

    ?- grandparent(sarah, Who).

الاستعلام بيشبه fact أو rule head. وبيبدأ عملية **theorem-proving**:

1. وحّد (unify) الاستعلام مع fact أو rule head.
2. لو كان rule، فـ body بتاعه بيبقى sub-goals جديدة.
3. كمّل لحد ما كل الـ sub-goals تتحقق، أو كل البدائل تخلص.

**yes/no query** فيها constants بس. و**generative query** فيها variables وبتطلب من Prolog يلاقي كل القيم اللي بتخليها صحيحة.

## 4. ليه الـ Rules مهمة

الـ Rules بتوفر **abstraction**. بدل ما تكتب كل grandparent facts صريحة، rule واحدة بتستنتجهم كلهم من parent facts. ده **knowledge representation + inference**: معرفة جديدة بتُستنتج عن طريق **chaining** للـ rules.

## 5. Resolution

- **Resolution Principle** قدّمها **Alan Robinson** (1965).
- الـ logic programming بيستخدم صيغة مقيدة وفعّالة اسمها **SLD resolution**:
  - **S**elective
  - **L**inear
  - **D**efinite clause resolution
- الـ **SLD** بتشتغل على **definite clauses** (Horn clauses فيها literal موجب واحد بالظبط).
- Prolog اتطورت بواسطة **Alain Colmerauer** و**Philippe Roussel** (مرسيليا)، بمساهمات من **Robert Kowalski** (المنطق) و**David Warren** (Warren Abstract Machine, WAM).

## 6. المعنى Declarative مقابل Procedural

برنامج Prolog له قراءتين:

| القراءة | السؤال اللي بتجاوب عليه |
|---|---|
| **Declarative** | *إيه اللي صحيح منطقياً؟* — معنى الـ facts والـ rules |
| **Procedural** | *إزاي Prolog بتبحث عن الإثبات؟* — ترتيب الـ clauses وترتيب الأهداف والـ backtracking |

المفروض الاتنين يتفقوا. لكن عملياً، **ترتيب الـ clauses** و**ترتيب الأهداف** بيأثروا على هل البرنامج المنطقي الصحيح بينتهي وكام سرعته. وعشان كده Prolog بتوصف بأنها **procedural interpretation of a declarative language**.

## 7. مصطلحات أساسية

- **Horn clause** — clause فيها literal موجب واحد على الأكثر؛ rule أو fact.
- **Predicate** — علاقة لها اسم، مثل parent/2 (الاسم + الـ arity).
- **Arity** — عدد الـ arguments بتاع الـ predicate.
- **Goal** — استدعاء predicate وProlog بتحاول تحققه.
- **Knowledge base** — مجموعة الـ facts والـ rules.

## 8. مصطلحات Prolog وقواعد الـ syntax

كل حاجة في Prolog عبارة عن **term**. فيه أربع أنواع:

| النوع | أمثلة | القاعدة |
|---|---|---|
| **Atom** | \`sarah\`, \`emma\`, \`likes\` | يبدأ بحرف **صغير**، أو يكون بين quotes: \`'New York'\` |
| **Variable** | \`X\`, \`Who\`, \`_Temp\` | يبدأ بحرف **كبير** أو \`_\` |
| **Number** | \`42\`, \`3.14\` | integer أو float |
| **Compound term** | \`parent(sarah, emma)\`, \`f(X, g(Y))\` | functor + arguments |

الـ predicate بتتعرف بـ **اسمها وarity**، وتتكتب \`parent/2\`. و\`parent/2\` و\`parent/3\` predicates مختلفين.

حقائق syntax بيستغلها الامتحان:

- كل clause بتنتهي بـ **نقطة** \`.\` — نسيانها syntax error.
- \`,\` جوه الـ body معناها **AND**؛ و\`;\` معناها **OR**؛ و\`->\` معناها if-then.
- \`_\` هو الـ **anonymous variable**: كل \`_\` متغير مختلف ومش بيتم ربطه للاستخدام بعدين.
- \`%\` بيبدأ تعليق سطر؛ و\`/* … */\` تعليق بلوك.
- الـ atoms اللي فيها مسافات أو حروف كبيرة لازم تتكتب بين quotes: \`'John'\` atom، بينما \`John\` variable.

## 9. الـ Unification واستعلام متتبع

**Unification** بيخلي termين متطابقين عن طريق إيجاد **substitution** لمتغيراتهم. ده العملية الأساسية ورا كل خطوة في Prolog.

البرنامج:

    parent(sarah, emma).
    parent(emma, john).
    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

الاستعلام:

    ?- grandparent(sarah, Who).

التتبع:

1. وحّد الاستعلام مع رأس الـ rule \`grandparent(X, Z)\`: \`X = sarah\`، \`Z = Who\`.
2. الـ body بيبقى أهداف جديدة: \`parent(sarah, Y)\`، \`parent(Y, Who)\`.
3. \`parent(sarah, Y)\` بتتوحد مع الـ fact الأول: \`Y = emma\`.
4. \`parent(emma, Who)\` بتتوحد مع الـ fact التاني: \`Who = john\`.
5. مفيش أهداف باقية، فالاستعلام بينجح بـ **\`Who = john\`**.

لو المستخدم كتب \`;\`، Prolog بتعمل **backtrack** لآخر choice point وتدور على حل تاني. ولو مفيش، بتطبع \`false\` (أو \`no\`).

**Unification مش comparison.** \`X = Y\` بتحاول التوحيد؛ \`X == Y\` بتختبر التطابق من غير ربط؛ \`X \= Y\` بتنجح لما مفيش توحيد. \`2 = 1 + 1\` بيفشل لأن \`1 + 1\` مش بيتقيّم بـ \`=/2\`؛ بينما \`2 =:= 1 + 1\` بينجح لأن \`=:=\` بتقيّم الحساب.

## 10. ترتيب البحث والـ Backtracking

Prolog بتدور **من فوق لتحت** في الـ clauses و**من الشمال لليمين** في الأهداف. كل clause ممكن تطابق بتعمل **choice point**.

معطى:

    likes(mary, wine).
    likes(john, wine).
    likes(john, beer).

الاستعلام \`?- likes(john, X).\` بيربط \`X = wine\` الأول. وعند الـ backtracking بيلاقي \`X = beer\`. ترتيب الإجابات بيتبع ترتيب الـ facts في الملف — وده الجانب الـ **procedural** في Prolog.

نتيجتين:

- **ترتيب الـ clauses بيغيّر الإجابات والانتهاء.** rule متكررة قبل الـ base case ممكن تلف للأبد.
- **الهدف اللي بيفشل بيطلق backtracking** لآخر choice point، وبيلغي الربط اللي حصل بعده.

مثال infinite loop كلاسيكي:

    loop :- loop.

\`?- loop.\` عمره ما ينتهي لأن كل محاولة بتعمل نفس الهدف من جديد. منطقيًا الـ clause سليمة؛ عمليًا قاتلة.

## 11. الـ Recursion مع Base Case

علاقة الـ ancestor هي المثال المتكرر القياسي:

    ancestor(X, Y) :- parent(X, Y).                 % base case
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y). % recursive case

تتبع \`?- ancestor(sarah, Who).\` مع الـ parent facts اللي فوق:

1. جرّب الـ base case: \`parent(sarah, Who)\` بيدّي \`Who = emma\`.
2. عند الـ backtracking، جرّب الـ recursive case: \`parent(sarah, Z)\` بيدّي \`Z = emma\`، وبعدين \`ancestor(emma, Who)\`.
3. بالتكرار، \`parent(emma, Who)\` بيدّي \`Who = john\`.
4. الـ backtracking تاني ممكن يلاقي أحفاد أكتر.

الـ **base case لازم تيجي الأول** في الصيغة دي. لو الـ recursive clause كانت الأول، Prolog هيفضل يتكرر قبل ما يجرّب الـ parent fact المباشر، والاستعلام ممكن يلف.

## 12. فخاخ الامتحان

- الـ **fact** غير شرطية؛ والـ **rule** عندها body. \`parent(sarah, emma).\` fact مش rule.
- \`:-\` معناها **if**، والـ head هو **النتيجة** مش الشرط.
- \`,\` هي **AND**، و\`;\` هي **OR**، و\`.\` بتنتهي الـ clause.
- **الـ atoms تبدأ صغيرة؛ والمتغيرات تبدأ كبيرة.** \`john\` atom؛ \`John\` variable.
- \`_\` مجهول وكل ظهور مستقل؛ \`_X\` متغير مسمّى (تحذير بس لو مش مستخدم).
- Prolog **declarative في المعنى لكن procedural في التنفيذ**؛ ترتيب الـ clauses والأهداف مهم.
- الـ Unification **بتربط** المتغيرات؛ مش نفس المساواة الحسابية.
- الـ SLD resolution بتشتغل على **Horn clauses**؛ والـ resolution العامة في first-order logic أقوى من اللي Prolog بتنفذه.
`,
    examples: [
      {
        title: 'A family knowledge base',
        kind: 'code',
        language: 'prolog',
        caption: 'Facts plus a recursive rule.',
        captionAr: 'facts مع rule متكررة.',
        code: `parent(ali, omar).
parent(omar, sara).
parent(sara, nour).

male(ali).
male(omar).
female(sara).
female(nour).

% X is an ancestor of Y if X is a parent of Y
ancestor(X, Y) :- parent(X, Y).

% ...or if X is a parent of someone who is an ancestor of Y
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

% queries
?- ancestor(ali, nour).     % true
?- ancestor(nour, ali).     % false
?- ancestor(ali, Who).      % Who = omar ; Who = sara ; Who = nour`,
        solution: `The first rule is the **base case**; the second is the **recursive case**. Prolog proves \`ancestor(ali, nour)\` by chaining \`parent(ali, omar)\` → \`parent(omar, sara)\` → \`parent(sara, nour)\`. The query with \`Who\` returns **three solutions** on backtracking.`,
        solutionAr: `القاعدة الأولى هي **base case**، والتانية **recursive case**. Prolog بيثبت \`ancestor(ali, nour)\` بسلسلة \`parent(ali, omar)\` → \`parent(omar, sara)\` → \`parent(sara, nour)\`. الاستعلام بـ \`Who\` بيرجع **3 حلول** مع الـ backtracking.`,
      },
      {
        title: 'Rule with AND and OR',
        kind: 'code',
        language: 'prolog',
        caption: 'Comma means AND, semicolon means OR.',
        captionAr: 'الفاصلة AND والفاصلة المنقوطة OR.',
        code: `% AND: both goals must succeed
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

% OR: either goal is enough
sibling(X, Y) :-
    parent(P, X),
    parent(P, Y),
    X \\= Y.

% OR written explicitly
can_enter(X) :- adult(X) ; has_ticket(X).`,
        solution: `\`grandparent\` uses a **comma** to join two goals: both must be true. \`can_enter\` uses a **semicolon**: Prolog tries \`adult(X)\` first, and if it fails it tries \`has_ticket(X)\`. The same rule could be written as two separate clauses.`,
        solutionAr: `\`grandparent\` بتستخدم **comma** بين هدفين: لازم الاتنين ينجحوا. \`can_enter\` بتستخدم **semicolon**: Prolog بيجرب \`adult(X)\` الأول، ولو فشل بيجرب \`has_ticket(X)\`. نفس القاعدة ممكن تتكتب كـ clause منفصلة لكل حالة.`,
      },
    ],
  },

  'logical-programming/c2': {
    summaryAr: `
# Syntax وSemantics في Prolog

## 1. المصطلحات (Terms)

كل حاجة في Prolog هي **term**. وفيه أربع أنواع:

| النوع | أمثلة | القاعدة |
|---|---|---|
| **Atom** | john, cat, 'CS 312' | يبدأ بحرف **صغير (lowercase)**، أو يكون بين علامات اقتباس |
| **Number** | 42, 3.14, −7 | Integer أو real |
| **Variable** | X, Who, _Temp, _ | يبدأ بحرف **كبير (uppercase)** أو underscore |
| **Compound term** | parent(ali, omar), book(prolog, 2026) | functor(arg1, …, argn) |

- الـ **functor** هو اسم الـ compound term: في book(prolog, 2026)، الـ functor هو **book**.
- الـ **arity** هو عدد الـ arguments: parent(ali, omar) عنده arity **2**، وبيتكتب parent/2.
- الـ compound term ممكن يحتوي compound terms، فيكوّن هيكل **شبه شجرة**: owns(john, book(prolog, clocksin)).
- أي atom فيه مسافات أو رموز خاصة لازم يكون **بين علامات اقتباس**: 'CS 312'.
- الـ anonymous variable **_** بتستخدم لما تكون محتاج قيمة شكلياً بس مش هتستخدمها. وكل _ بتعتبر متغير جديد.

## 2. Facts

الـ fact هو predicate متبوع بنقطة:

    cat(tom).
    parent(ali, omar).

بيعلن حقيقة غير مشروطة: Tom قط؛ وAli parent لـ Omar.

## 3. Rules

    Head :- Body.

- **:-** معناها **if**.
- الـ body ممكن يحتوي كذا goal مفصولين بفواصل (**AND**) أو semicolons (**OR**).
- الـ rule بتعبّر عن **conditional truth**: الـ head صحيح لما كل goals الـ body تكون صحيحة.

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

المتغيرات **local to the clause**. نفس اسم المتغير جوه نفس الـ clause معناه نفس القيمة؛ ونفس الاسم في clauses مختلفة ملهوش علاقة ببعضه.

## 4. Unification

الـ **unification** بتخلي termين متطابقين عن طريق **binding variables**. وهي العملية الأساسية في Prolog.

قواعد الـ unification:

1. الـ atomين يتوحدوا بس لو كانوا متطابقين.
2. المتغير يتوحد مع أي حاجة (وبيتعمله binding).
3. الرقمين يتوحدوا بس لو كانوا متساويين.
4. الـ compound termين يتوحدوا بس لو **functors وarities متطابقة**، وarguments بتوعهم تتوحد **recursively**.

مثال:

    ?- likes(john, X) = likes(john, pizza).

بينجح مع **X = pizza**.

الـ unification مختلفة عن فحص المساواة العادي: المساواة بتقارن بس، بينما unification بتقدر **تعمل bind للمتغيرات** وتنشر الـ bindings دي على الاستعلام كله.

لو الـ unification فشلت في أي نقطة، Prolog بتعمل **backtrack** لآخر choice point.

## 5. الـ Occurs check

بشكل افتراضي Prolog بتتجاهل الـ **occurs check**، فـ X = f(X) ممكن تنجح وتكوّن term دائري (cyclic). الـ occurs check (unify_with_occurs_check/2) بيمنع ده لكنه بيكلف وقت.

## 6. القوائم (Lists)

القائمة compound term بـ functor **.**/2 (dot) وarity 2، وبتتكتب بأقواس مربعة.

    [a, b, c]
    []                 القائمة الفاضية
    [H | T]            الـ head H والـ tail T

- **Head** — أول عنصر.
- **Tail** — باقي القائمة (وهي نفسها قائمة).
- [a, b, c] هي بالظبط '.'(a, '.'(b, '.'(c, []))).

Built-ins مفيدة:

- member(X, L) — X عنصر في L.
- append(A, B, C) — C هو concatenation بتاع A وB.
- length(L, N) — N عدد العناصر.
- reverse(L, R) — R هو عكس L.

القوائم بتتعالج recursively: القائمة الفاضية هي الـ base case، و[H|T] هي الـ recursive case.

## 7. الحساب (Arithmetic)

Prolog بتفرّق بين **terms** و**evaluated expressions**.

- 2 + 3 هو term، مش الرقم 5.
- عامل **is** بيقيّم الناحية اليمين ويوحد الناتج مع الناحية الشمال:

    X is 2 + 3.      → X = 5
    X =:= 5.         → مساواة رقمية (بتقيّم الناحيتين)

عوامل المقارنة (الناحيتين بيتقيّموا):

| العامل | المعنى |
|---|---|
| =:= | يساوي |
| \\\\= | لا يساوي |
| < | أصغر من |
| > | أكبر من |
| =< | أصغر من أو يساوي |
| >= | أكبر من أو يساوي |

**مقارنة الـ Terms** (بدون تقييم): ==, \\\\==, @<, @>, @=<, @>=.

## 8. عوامل المساواة

| العامل | المعنى |
|---|---|
| **=** | Unification (ممكن تعمل binding للمتغيرات) |
| **\\\\=** | غير قابل للتوحيد (not unifiable) |
| **==** | Terms متطابقة (بدون binding) |
| **\\\\==** | Terms غير متطابقة |
| **is** | تقييم حسابي وunification |

> **فخ الامتحان:** X = 2 + 3 بتربط X بالـ term 2 + 3؛ أما X is 2 + 3 بتربط X بالرقم 5.

## 9. Recursion

Prolog ملهاش loops؛ التكرار بيتعبّر عنه بـ **recursion**:

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

أي recursive predicate محتاج **base case** و**recursive case**، والاستدعاء recursive لازم يتقدم ناحية الـ base case.

## 10. معالجة القوائم خطوة بخطوة

القوائم بتتعالج بمطابقة \`[]\` و\`[H|T]\`.

**\`member/2\`:**

    member(X, [X|_]).
    member(X, [_|T]) :- member(X, T).

تتبع \`?- member(b, [a, b, c]).\`

1. الـ clause الأول: \`X = b\`، والـ head \`[b|_]\` مقابل \`[a,b,c]\` → \`b\` ≠ \`a\`، فشل.
2. الـ clause التاني: تخطى \`a\`، وكرر على \`[b, c]\`.
3. الـ clause الأول مع \`[b, c]\`: \`X = b\`، والـ head يطابق → **true**.

**\`append/3\`:**

    append([], L, L).
    append([H|T], L, [H|R]) :- append(T, L, R).

تتبع \`?- append([a, b], [c, d], R).\`

1. الـ clause الـ recursive: \`H = a\`، ومحتاج \`append([b], [c,d], R1)\`.
2. الـ clause الـ recursive: \`H = b\`، ومحتاج \`append([], [c,d], R2)\`.
3. الـ base case: \`R2 = [c, d]\`.
4. الرجوع بيدّي \`R1 = [b, c, d]\` و\`R = [a, b, c, d]\`.

**\`length/2\`:**

    len([], 0).
    len([_|T], N) :- len(T, N1), N is N1 + 1.

تتبع \`?- len([a, b], N).\`

1. \`len([b], N1)\` → \`len([], N2)\` → \`N2 = 0\`.
2. \`N1 is 0 + 1\` → \`N1 = 1\`.
3. \`N is 1 + 1\` → **\`N = 2\`**.

لاحظ إن \`is\` ضرورية للحساب. لو كتبت \`N = N1 + 1\` كان \`N\` هيتربط بالـ **term** \`N1 + 1\`، مش برقم.

## 11. التكرار الحسابي: factorial وgcd

**Factorial:**

    fact(0, 1).
    fact(N, F) :- N > 0, N1 is N - 1, fact(N1, F1), F is N * F1.

تتبع \`?- fact(3, F).\`

1. \`3 > 0\`، \`N1 = 2\`، كرر \`fact(2, F1)\`.
2. \`2 > 0\`، \`N1 = 1\`، كرر \`fact(1, F2)\`.
3. \`1 > 0\`، \`N1 = 0\`، كرر \`fact(0, F3)\` → base case \`F3 = 1\`.
4. الرجوع: \`F2 = 1 × 1 = 1\`، \`F1 = 2 × 1 = 2\`، \`F = 3 × 2 = 6\`.

**Greatest common divisor (Euclid):**

    gcd(X, 0, X).
    gcd(X, Y, G) :- Y > 0, R is X mod Y, gcd(Y, R, G).

تتبع \`?- gcd(48, 18, G).\`

1. \`48 mod 18 = 12\` → \`gcd(18, 12, G)\`.
2. \`18 mod 12 = 6\` → \`gcd(12, 6, G)\`.
3. \`12 mod 6 = 0\` → \`gcd(6, 0, G)\`.
4. الـ base case → **\`G = 6\`**.

الشرط \`Y > 0\` بيمنع الـ clause التاني من اللف لما \`Y\` توصل 0؛ وبعدها الـ base case بتعالجها. ده مكافئ Prolog لشرط loop + حالة توقف.

## 12. الـ Unification بتفصيل

| الهدف | النتيجة | ليه |
|---|---|---|
| \`f(X, b) = f(a, Y)\` | \`X = a, Y = b\` | نفس الـ functor/arity، والـ arguments بتتوحد |
| \`f(X, X) = f(a, b)\` | **بيفشل** | \`X\` لازم تكون \`a\` و\`b\` مع بعض |
| \`f(X) = g(X)\` | **بيفشل** | الـ functors مختلفة |
| \`f(X) = f(a, b)\` | **بيفشل** | الـ arities مختلفة (1 مقابل 2) |
| \`X = f(X)\` | بينجح افتراضيًا | مفيش occurs check → term دائري |
| \`X = 3, X = 4\` | **بيفشل** | \`X\` مش ممكن تكون 3 و4 |

الـ **occurs check** هو اختبار إن المتغير مش موجود جوه الـ term اللي بيتوحد معاه. Prolog القياسية بتسيبه لسرعة الأداء، فـ \`X = f(X)\` بيعمل term لا نهائي. و\`unify_with_occurs_check(X, f(X))\` بيفشل بدل كده. نظريًا الـ occurs check لازم لسلامة المنطق؛ عمليًا Prolog بيقايضه بالسرعة.

## 13. فخاخ الامتحان

- \`X = 2 + 3\` بيدّي الـ **term** \`2 + 3\`؛ و\`X is 2 + 3\` بيدّي **5**.
- \`=:=\` بتقارن أرقام بعد التقييم؛ و\`==\` بتقارن terms بدون تقييم.
- \`=<\` معناها "أصغر من أو يساوي" في Prolog — **مش** \`<=\`.
- \`[_|T]\` بتتجاهل الـ head؛ و\`[H|T]\` بتربطه.
- \`append([], L, L)\` هي الـ base case؛ من غيرها التكرار مش هينتهي.
- المتغير **محلي في الـ clause**؛ نفس الاسم في clause تانية غير مرتبط.
- فشل الـ unification بيطلق **backtracking**، مش exception.
- الـ cyclic term من \`X = f(X)\` قانوني افتراضيًا لكن بيكسر predicates كتير بتمشي عليه.
`,
    examples: [
      {
        title: 'member/2 and length/2',
        kind: 'code',
        language: 'prolog',
        caption: 'Classic recursive list predicates.',
        captionAr: 'أشهر predicates متكررة على الـ lists.',
        code: `% member(X, L): X occurs in list L
member(X, [X | _]).
member(X, [_ | T]) :- member(X, T).

% length(L, N): N is the number of elements in L
length([], 0).
length([_ | T], N) :-
    length(T, N1),
    N is N1 + 1.

% queries
?- member(b, [a, b, c]).      % true
?- member(X, [a, b, c]).      % X = a ; X = b ; X = c
?- length([a, b, c], N).      % N = 3`,
        solution: `\`member\` has two clauses: the **base case** matches when the head equals \`X\`, and the **recursive case** skips the head and searches the tail. \`length\` recurses to \`[]\` (length 0) and adds 1 while unwinding. Note the use of \`is\` to evaluate \`N1 + 1\`.`,
        solutionAr: `\`member\` فيها clause للـ **base case** لما الـ head يساوي \`X\`، وclause **recursive** بتتخطى الـ head وتدور في الـ tail. \`length\` بتفضل تتكرر لحد \`[]\` (طول 0) وتضيف 1 وهي راجعة. لاحظ استخدام \`is\` لتقييم \`N1 + 1\`.`,
      },
      {
        title: 'Unification trace',
        kind: 'problem',
        caption: 'What does Prolog bind?',
        captionAr: 'Prolog هيربط إيه؟',
        solution: `Query: \`?- f(X, b) = f(a, Y).\`

1. Both terms have the same functor \`f/2\`, so unify arguments pairwise.
2. \`X = a\` binds \`X\`.
3. \`b = Y\` binds \`Y\`.
4. Result: \`X = a, Y = b\` → **true**.

Query: \`?- f(X, X) = f(a, b).\`
1. \`X = a\` from the first argument.
2. The second argument now requires \`a = b\`, which fails.
3. Result: **false**.

Query: \`?- X = 2 + 3, Y is X.\`
- \`X\` is bound to the **term** \`2 + 3\`.
- \`is\` evaluates it, so \`Y = 5\`.`,
        solutionAr: `الاستعلام: \`?- f(X, b) = f(a, Y).\`

1. الاتنين نفس الـ functor \`f/2\`، فنوحّد الـ arguments واحد واحد.
2. \`X = a\` بيربط \`X\`.
3. \`b = Y\` بيربط \`Y\`.
4. الناتج: \`X = a, Y = b\` → **true**.

الاستعلام: \`?- f(X, X) = f(a, b).\`
1. \`X = a\` من الـ argument الأول.
2. الـ argument التاني بقى بيلزم \`a = b\`، وده بيفشل.
3. الناتج: **false**.

الاستعلام: \`?- X = 2 + 3, Y is X.\`
- \`X\` اتربط بالـ **term** \`2 + 3\`.
- \`is\` بتقيّمه، فـ \`Y = 5\`.`,
      },
    ],
  },

  'logical-programming/c3': {
    summaryAr: `
# الـ Interpreter ونموذج التنفيذ في Prolog

## 1. الـ Interpreter

Prolog أفضل وصف لها إنها **theorem prover**، مش executor تقليدي.

- لما تعمل **consult** لملف، الـ facts والـ rules بتاعته بتتحمل في الـ **internal database** (knowledge base).
- الاستعلام بيتحول إلى **goal**؛ والـ interpreter بيحاول يثبته من قاعدة البيانات.
- النتيجة بتكون **success مع bindings**، أو **failure**، أو ممكن يدخل في loop.

## 2. العملية الأساسية: Unification

كل خطوة تنفيذ بتعتمد على **unification**:

1. خد الـ goal الحالي.
2. حاول توحده مع head بتاع clause، بالترتيب اللي الـ clauses ظاهرة بيه.
3. لو توحد مع **fact**، الـ goal بينجح فوراً مع الـ bindings.
4. لو توحد مع **rule**، goals الـ body بتاعتها بتبقى sub-goals جديدة.

من غير unification، Prolog هتفقد **قوتها الـ declarative** ومش هتقدر تنشر الـ bindings.

## 3. استراتيجية البحث

Prolog بتستخدم بحث **depth-first, left-to-right**:

- **Left-to-right** — الـ goals في الـ body بتتحل بالترتيب المكتوب.
- **Depth-first** — بعد اختيار clause، Prolog بتلتزم بـ sub-goals بتاعتها قبل ما تجرب الـ clause اللي بعدها.

النتائج المترتبة:

- ترتيب **الـ clauses** مهم: أول clause مطابقة بتتجرب الأول.
- ترتيب **الـ goals** مهم: recursive rule بترتيب سيئ ممكن تلف للأبد.
- البحث بيكوّن **شجرة مسارات إثبات محتملة**.

## 4. Choice points والـ Backtracking

الـ **choice point** بتتعمل كل ما يبقى فيه أكتر من clause (أو أكتر من إجابة) ممكنة تحقق goal.

لما goal **تفشل**، Prolog بتعمل **backtrack**:

1. ترجع لآخر choice point.
2. **تفك (release) الـ bindings** اللي اتعملت من النقطة دي.
3. تجرب البديل اللي بعده.

ده **non-determinism متطبق بالـ backtracking**. وبيخلي الاستعلام الواحد يطلع كذا حل.

مثال:

    parent(mary, john).
    parent(mary, anne).

    ?- parent(mary, X).

X = john الأول؛ وعند الـ backtracking، X = anne.

## 5. SLD Resolution

تنفيذ Prolog هو **SLD resolution**:

- **Selective** — بيتختار goal واحدة في كل مرة (الأقصى شمالاً).
- **Linear** — الـ resolvent عبارة عن تسلسل goals مشتق من اللي قبله.
- **Definite** — الـ clauses هي definite (Horn) clauses.

اجتماع SLD resolution مع depth-first search بيكون **complete للـ Horn clauses بس لما مساحة البحث تكون محدودة (finite)**؛ الفروع اللانهائية ممكن تسبب non-termination.

## 6. Recursion والـ Termination

Prolog ملهاش loop constructs؛ التكرار بيتعمل بالـ recursion.

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

- الـ **base case** لازم تيجي قبل (أو تكون قابلة للتمييز عن) الـ recursive case.
- كل recursive call لازم تصغّر المشكلة (list أقصر، رقم أصغر).
- recursive rule فيها الـ recursive goal **قبل** الـ base case ممكن تلف للأبد.

## 7. عامل الـ Cut (!)

الـ **cut** هو control operator بيـ**commit** على الاختيارات اللي اتعملت لحد دلوقتي.

- بترمي (discard) الـ choice points اللي اتعملت من وقت الدخول في الـ parent goal.
- بتمنع الـ backtracking للـ clauses الأسبق في الـ predicate.
- **مش** بتأثر على الاختيارات اللي اتعملت قبل استدعاء الـ predicate.

استخدامات شائعة:

- تخلي الـ predicate **deterministic** لما تكون إجابة واحدة صحيحة بس.
- تنفيذ **if-then-else**.
- منع استكشاف غير ضروري.

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

من غير الـ cut، الـ clause التانية ممكن تنجح كمان عند الـ backtracking، فتدّيك إجابة تانية غلط.

## 8. Negation as Failure

Prolog ملهاش classical negation. بتستخدم **negation as failure**:

    \\+ Goal

بتنجح لو الـ Goal **فشلت**، وتفشل لو الـ Goal نجحت. ودي سليمة (sound) للـ ground goals، لكن ممكن تدّي نتائج غير متوقعة لما المتغيرات تكون unbound.

## 9. fail وإجبار الـ Backtracking

الـ built-in **fail** بتفشل دايماً. وكتير بتتستخدم مع loop لإجبار Prolog تجرب كل البدائل:

    print_all :- parent(mary, X), write(X), nl, fail.
    print_all.

أول clause بتطبع إجابة وبعدين تفشل، فتجبر الـ backtracking؛ والـ clause التانية بتخلي الـ predicate ينجح في الآخر.

## 10. Tracing

- **trace.** بتشغّل الـ debugger.
- **notrace.** بتقفله.
- الـ trace بيوضح ports: **Call** و**Exit** و**Redo** و**Fail**، ودي بتكشف البحث والـ backtracking خطوة بخطوة.

## 11. Built-in Collection Predicates

- **findall(X, Goal, List)** — بتجمع كل الحلول، بما فيهم التكرار.
- **bagof(X, Goal, List)** — بتجمع الحلول مجمعة حسب الـ free variables؛ وتفشل لو مفيش حلول.
- **setof(X, Goal, List)** — زي bagof لكن بترتب وتشيل التكرار.

## 12. التعقيد وتحذيرات عملية

- Depth-first search ممكن تستهلك stack كبير في الـ recursion العميق.
- الـ left-recursive rules ممكن تلف للأبد؛ أعد كتابتها بحيث تستهلك الـ input الأول.
- ترتيب الـ facts بيأثر على أنهي حل يظهر الأول، لكن مش على مجموعة الحلول (لو البحث بينتهي).
- الـ Cut بتغيّر المعنى **procedural** وممكن تدمر القراءة **declarative** لو استخدمت بلا حذر.

## 13. الـ Cut خطوة بخطوة

الـ cut \`!\` بينجح دايمًا، لكن كـ **side effect** بيرمي الـ choice points اللي اتعملت من وقت الدخول في الـ predicate الحالي. وبعد الـ cut، Prolog مش هيقدر يرجع للـ clauses الأسبق في نفس الـ predicate.

**Deterministic maximum:**

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

- \`?- max(3, 5, M).\` → \`3 >= 5\` بتفشل **قبل** الـ cut، فالـ clause الأول بيفشل عادي والتاني بيدّي \`M = 5\`.
- \`?- max(7, 5, M).\` → \`7 >= 5\` بتنجح، والـ cut بيثبت على الـ clause دي، و\`M = 7\`. ولو طلبت حلول أكتر بيرجع \`false\`، لأن الـ cut شال الـ clause البديلة.

**استخدام خطر — "first" child:**

    parent(mary, john).
    parent(mary, anne).

    first_child(P, C) :- parent(P, C), !.

\`?- first_child(mary, C).\` بيدّي \`C = john\`؛ ولما تكتب \`;\` بيدّي \`false\`. الـ cut رمى الـ parent fact التانية، فالـ predicate مابقاش يقدر يعدّد كل الأطفال. الـ cut بيخلي الـ predicate أسرع لكن **أقل عمومية**.

**If-then-else:**

    classify(N, positive) :- N > 0, !.
    classify(N, zero)     :- N =:= 0, !.
    classify(_, negative).

الـ cuts بتخلي الـ clauses متنافية. نفس المنطق ممكن يتكتب بـ \`-> ;\`:

    classify(N, C) :- ( N > 0 -> C = positive ; C = non_positive ).

## 14. findall مقابل bagof مقابل setof

معطى:

    age(mary, 25).
    age(john, 25).
    age(anne, 30).

| الهدف | الناتج | ملاحظات |
|---|---|---|
| \`findall(X, age(X, _), L)\` | \`L = [mary, john, anne]\` | عمره ما بيفشل؛ و\`[]\` لما مفيش حلول |
| \`setof(X, age(X, _), L)\` | \`L = [anne, john, mary]\` | بيرتب ويشيل التكرار |
| \`bagof(X, age(X, A), L)\` | \`A = 25, L = [mary, john]\` بعدين \`A = 30, L = [anne]\` | بيجمّع حسب المتغير الحر \`A\`؛ و**بيفشل** لو مفيش حلول |

الفرق الجوهري هو **المتغير الحر**. في \`bagof\`، المتغير \`A\` مش مربوط بالـ template \`X\`، فـ \`bagof\` بتطلع حل لكل قيمة لـ \`A\`. أما في \`findall\`، المتغيرات الحرة بتتعامل existentially وكل الحلول بتتجمع في list واحدة.

عشان كده \`bagof\` ممكن تفشل: لو مفيش حلول يبقى مفيش group ترجعه، بينما \`findall\` بترجع الـ list الفاضية بسهولة.

## 15. قراءة الـ Trace

شغّل الـ debugger بـ \`trace.\` وقفله بـ \`notrace.\`. Prolog بتطبع أربع **ports**:

| Port | المعنى |
|---|---|
| **Call** | الهدف على وشك المحاولة |
| **Exit** | الهدف نجح |
| **Redo** | الـ backtracking دخل الهدف تاني لحل تاني |
| **Fail** | الهدف فشل |

لـ \`?- max(7, 5, M).\` التتبع المبسط:

    Call:  max(7, 5, _)
    Call:  7 >= 5
    Exit:  7 >= 5
    Exit:  max(7, 5, 7)

لأي هدف فيه بدائل، الـ \`Exit\` بيتلوه \`Redo\` لما تطلب إجابات أكتر، وبعدها إما \`Exit\` تاني أو \`Fail\`. والمسافات البادئة بتوضح **عمق** شجرة الإثبات، وده بالظبط depth-first stack.

مخرجات الـ trace أسرع طريقة تشخّص بيها \`false\` غير متوقع: بتشوف أنهي sub-goal فشل وانهي clause اتختار.

## 16. فخاخ الامتحان

- الـ cut **مش بترجع** الـ bindings؛ هي بس بترمي الـ choice points. الربط اللي حصل قبل الـ cut بيفضل.
- \`\+ Goal\` هي **negation as failure**، مش classical negation. \`\+ X = 1\` والمتغير \`X\` غير مربوط **بيفشل**، لأن \`X = 1\` بينجح ويربط \`X\`.
- \`findall\` عمرها ما بتفشل؛ \`bagof\` بتفشل لما مفيش حلول؛ \`setof\` بترتب وتشيل التكرار.
- Prolog بتدور **depth-first**، مش breadth-first، فهي **incomplete** على الفروع اللانهائية.
- ترتيب الـ clauses بيغيّر **أنهي** حل يظهر الأول، لكن مش **مجموعة** الحلول لما البحث بينتهي.
- الـ **left-recursive** rule زي \`p(X) :- p(X).\` بتلف قبل ما توصل لأي base case.
- الـ cut جوه predicate بتقص بدائل **نفس الـ predicate**، مش أي اختيارات عشوائية في الـ caller.
- \`fail\` built-in بيفشل دايمًا؛ وبيتستخدم عن قصد لإجبار backtracking شامل.
`,
    examples: [
      {
        title: 'Backtracking with multiple solutions',
        kind: 'code',
        language: 'prolog',
        caption: 'Watch the choice points.',
        captionAr: 'راقب الـ choice points.',
        code: `likes(ali, tea).
likes(ali, coffee).
likes(sara, tea).

?- likes(ali, Drink).
% Drink = tea ;
% Drink = coffee ;
% false.

?- likes(Who, tea).
% Who = ali ;
% Who = sara ;
% false.

?- findall(X, likes(X, tea), L).
% L = [ali, sara].`,
        solution: `The first query creates a **choice point** after \`Drink = tea\`: when the user types \`;\`, Prolog backtracks and tries the next clause, producing \`coffee\`. \`findall\` removes the need for manual backtracking by collecting every solution into a list.`,
        solutionAr: `أول استعلام بيعمل **choice point** بعد \`Drink = tea\`: لما المستخدم يكتب \`;\`، Prolog بيرجع ويجرب الـ clause اللي بعدها ويطلع \`coffee\`. \`findall\` بتلغي الحاجة للـ backtracking اليدوي بجمع كل الحلول في list.`,
      },
      {
        title: 'Cut changes the search',
        kind: 'code',
        language: 'prolog',
        caption: 'Compare max/3 with and without !.',
        captionAr: 'قارن max/3 مع وبدون !.',
        code: `% without cut: both clauses are tried
max(X, Y, X) :- X >= Y.
max(X, Y, Y) :- X < Y.

% with cut: commit to the first matching clause
max2(X, Y, X) :- X >= Y, !.
max2(_, Y, Y).

?- max2(5, 3, M).    % M = 5
?- max2(2, 9, M).    % M = 9`,
        solution: `In \`max2\`, the \`!\` tells Prolog: once \`X >= Y\` succeeds, **do not try** the second clause. The second clause can then drop its guard and still be correct. Without the cut, Prolog would keep a choice point and could return a second, wrong answer if the caller backtracks.`,
        solutionAr: `في \`max2\`، الـ \`!\` بتقول لـ Prolog: بمجرد ما \`X >= Y\` تنجح، **متجربش** الـ clause التانية. عشان كده الـ clause التانية ممكن تشيل الشرط وتبقى صحيحة. من غير الـ cut، Prolog كان هيسيب choice point وممكن يرجع إجابة تانية غلط لو الـ caller عمل backtrack.`,
      },
    ],
  },
  'logical-programming/c4': {
    summaryAr: `# القوائم والـ Recursion والـ Input/Output في Prolog

## 1. من المنطق لبرامج عملية

الفصلين 2 و3 قدّموا syntax القوائم و proof search. الفصل ده بيحوّل الأساس ده لبرامج Prolog شغّالة: **lists** للمجموعات الديناميكية، و**recursion** للتراكيب ذات الطول غير المحدد، و**I/O** للتفاعل مع المستخدم والملفات. الثلاثة مع بعض هما أساس الـ symbolic computation والـ NLP وتطبيقات الـ AI.

## 2. القوائم في Prolog

الـ **list** هي collection مرتبة (ordered) بتتكتب بين square brackets: \`[apple, banana, cherry]\`. العناصر ممكن تكون atoms أو أرقام أو variables أو حتى lists تانية. الـ **empty list** \`[]\` هي الـ base case (نقطة النهاية / termination point) في معالجة القوائم.

صيغة الـ **head–tail** \`[Head|Tail]\` بتفكّك الـ list: الـ \`Head\` هو أول عنصر، والـ \`Tail\` هو باقي القائمة. في \`[a,b,c]\`، الـ \`Head = a\` والـ \`Tail = [b,c]\`؛ لاحظ إن الـ tail نفسه list، ومش آخر عنصر.

| العملية | معناها |
|---|---|
| Head extraction | استرجاع أول عنصر |
| Tail extraction | استرجاع القائمة اللي بعد أول عنصر |
| Membership check | التأكد إن العنصر موجود في القائمة |
| Concatenation | ضم قائمتين مع بعض |
| Length calculation | عدّ عدد عناصر القائمة |

أشهر الـ predicates اللي بتتبني بالـ recursion:

    % member/2: X is an element of the list
    member(X, [X|_]).
    member(X, [_|T]) :- member(X, T).

    % append/3: concatenate two lists
    append([], L, L).
    append([H|T], L2, [H|R]) :- append(T, L2, R).

    % length/2: number of elements
    length([], 0).
    length([_|T], N) :- length(T, M), N is M + 1.

الاستعلامات: \`?- member(3, [1,2,3,4]).\` → true؛ و\`?- append([1,2],[3,4],X).\` → \`X = [1,2,3,4]\`؛ و\`?- length([a,b,c],N).\` → \`N = 3\`.

### القوائم كتمثيل للبيانات

| الاستخدام | الفكرة |
|---|---|
| Sets | مجموعات غير مرتبة (unordered) |
| Sequences | قوائم مرتبة (ordered) |
| Stacks / queues | تراكيب LIFO / FIFO |
| Trees | بيانات هرمية (hierarchical) على شكل nested lists |

مثال: \`family(john, [mary, tom, alice]).\` ده structured ونested data.

## 3. الـ Recursion في Prolog

Prolog ملهاش loops زي \`for\` أو \`while\`. التكرار بيتعمل بالـ **recursion**: الـ predicate بينادي نفسه على نسخة أصغر من نفس المشكلة.

### مبادئ الـ recursion

1. **Base case** — بيحدد إمتى الـ recursion تقف (مثلاً الـ empty list). من غيره بيحصل infinite recursion.
2. **Recursive step** — بيقسّم المشكلة لأجزاء أصغر وينادي الـ predicate عليها.

    % Sum of elements in a list
    sum([], 0).
    sum([H|T], S) :- sum(T, S1), S is H + S1.

### معالجة البيانات بالـ recursion

    % Counting elements
    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

    % Reversing a list
    reverse([], []).
    reverse([H|T], R) :- reverse(T, RT), append(RT, [H], R).

    % Finding the maximum
    max([X], X).
    max([H|T], M) :- max(T, M1), (H > M1 -> M = H ; M = M1).

### Tail recursion والكفاءة

الـ predicate يبقى **tail-recursive** لو الـ recursive call هي آخر عملية في الـ clause. Prolog يقدر يعمل لها optimization فتشغل في constant stack space. الـ **accumulator** بيحمل الناتج الوسيط (intermediate result)، والـ base case بترجّعه:

    % Tail-recursive factorial with accumulator
    factorial(N, F) :- fact_acc(N, 1, F).
    fact_acc(0, A, A).
    fact_acc(N, A, F) :-
        N > 0,
        A1 is A * N,
        N1 is N - 1,
        fact_acc(N1, A1, F).

### عمليات متقدمة على القوائم

    % Filtering even numbers
    even_numbers([], []).
    even_numbers([H|T], [H|R]) :- 0 is H mod 2, even_numbers(T, R).
    even_numbers([_|T], R) :- even_numbers(T, R).

    % Mapping: apply a transformation to all elements
    square_list([], []).
    square_list([H|T], [S|R]) :- S is H * H, square_list(T, R).

    % Sorting using insertion sort
    insert(X, [Y|T], [Y|R]) :- X > Y, insert(X, T, R).
    insert(X, L, [X|L]).
    sort_list([], []).
    sort_list([H|T], R) :- sort_list(T, S), insert(H, S, R).

القوائم مع الـ recursion بيكوّنوا toolbox قوي لكتابة الـ filtering والـ mapping والـ sorting بطريقة declarative.

## 4. الـ Input/Output في Prolog

Prolog declarative في الأساس، لكن البرامج العملية لازم تتفاعل مع المستخدم والعالم الخارجي.

### الـ Output الأساسي

| الـ Predicate | وظيفته |
|---|---|
| \`write(Term)\` | يعرض term من غير تنسيق إضافي |
| \`writeln(Term)\` | يعرض term وبعده newline |
| \`nl\` | يطبع سطر جديد |
| \`tab(N)\` | يدخل N مسافة |

    display_list([]).
    display_list([H|T]) :- write(H), tab(1), display_list(T).

### قراءة الـ Input

- \`read(X)\` — بيقرأ Prolog term من الـ standard input.
- \`readln(L)\` أو \`read_line_to_codes/2\` — قراءة على مستوى السطر (line-based input).

    ask_name :-
        write('Enter your name: '),
        read(Name),
        write('Hello, '), write(Name), nl.

دمج الـ I/O مع الـ recursion بيدعم برامج تفاعلية زي الأنظمة الخبرية الصغيرة أو واجهات الـ chat.

## 5. التعامل مع الملفات (File handling)

Prolog بيدعم file I/O عن طريق الـ built-in predicates دي:

| الـ Predicate | وظيفته |
|---|---|
| \`open(File, Mode, Stream)\` | يفتح ملف (\`read\` أو \`write\`) ويرجّع stream handle |
| \`read(Stream, Term)\` | يقرأ term من الـ stream |
| \`write(Stream, Term)\` | يكتب term على الـ stream |
| \`close(Stream)\` | يقفل الـ stream |

    save_data(File, Data) :-
        open(File, write, Stream),
        write(Stream, Data), nl(Stream),
        close(Stream).

الـ file handling بيوفّر **persistent data**: الـ logs وقواعد البيانات وأنظمة الاستنتاج تفضل موجودة بعد ما الذاكرة تتفضّى.

## 6. دمج القوائم والـ recursion والـ I/O

    input_numbers(List) :-
        write('Enter a number (or stop to finish): '),
        read(X),
        (X = stop -> List = []
        ; input_numbers(Rest), List = [X|Rest]).

    sum([], 0).
    sum([H|T], S) :- sum(T, S1), S is H + S1.

    run :-
        input_numbers(L),
        sum(L, S),
        write('The sum is: '), write(S), nl.

الكود ده بيدمج معالجة البيانات والمنطق والتحكم في برنامج واحد.

## 7. الأخطاء الشائعة والـ debugging

| الخطأ الشائع | النتيجة / الحل |
|---|---|
| نسيان الـ base cases | infinite recursion؛ لازم تحدد حالة التوقف دائمًا |
| unification غلط | bindings غير متوقعة؛ راجع ترتيب الـ arguments |
| لخبطة حسابية | نسيت \`is/2\` للتقييم |
| استخدام غلط للـ variables | إعادة استخدام variables بشكل غلط بين recursive calls |

استخدم \`trace/0\` والـ debugger لمشاهدة الـ goal calls والـ backtracking. عمليات الـ I/O هي **imperative** (لها side effects)، ومش declarative.

## 8. فخاخ الامتحان

- \`[H|T] = [a,b,c]\` بتدّي \`H = a\` و\`T = [b,c]\` — الـ tail قائمة، مش آخر عنصر.
- \`[]\` هي الـ base case في recursion القوائم؛ نسيانها بيعمل infinite recursion.
- استخدم \`is/2\` للحساب، مش \`=\` (اللي بتوحّد مع term).
- الـ recursive call لازم تقرب من الـ base case؛ النداء قبل استهلاك أي input ممكن يلف للأبد.
- \`write/1\` و\`nl/0\` و\`read/1\` لهم side effects و imperative، مش clauses منطقية خالصة.
- \`append([], L, L)\` هي الـ base case؛ و\`append([H|T], L2, [H|R])\` بتبني رأس الناتج.`,
    examples: [
      {
        title: "Complete list toolkit: member, append, length, reverse",
        kind: 'code',
        language: "prolog",
        caption: "Four classic recursive list predicates and sample queries.",
        captionAr: "أربعة predicates متكررة كلاسيكية على القوائم مع استعلامات تجريبية.",
        code: `% member/2: X is an element of list L
member(X, [X|_]).
member(X, [_|T]) :- member(X, T).

% append/3: L3 is L1 followed by L2
append([], L, L).
append([H|T], L2, [H|R]) :- append(T, L2, R).

% length/2: N is the number of elements in L
length([], 0).
length([_|T], N) :- length(T, N1), N is N1 + 1.

% reverse/2: R is L in reverse order
reverse([], []).
reverse([H|T], R) :- reverse(T, RT), append(RT, [H], R).

?- member(b, [a,b,c]).            % true
?- member(X, [a,b,c]).            % X = a ; X = b ; X = c
?- append([1,2], [3,4], R).       % R = [1,2,3,4]
?- length([a,b,c], N).            % N = 3
?- reverse([1,2,3], R).           % R = [3,2,1]`,
        solution: `Each predicate has a **base case** for \`[]\` and a **recursive clause** that processes \`[H|T]\`. \`member/2\` either finds \`X\` at the head or skips the head and recurses on the tail. \`append/3\` removes the head of the first list and puts it back on the result after the recursive call returns. \`length/2\` recurses to the empty list and adds 1 while unwinding, using \`is\` to evaluate \`N1 + 1\`. \`reverse/2\` reverses the tail first, then appends the head at the end with \`append/3\`. All four terminate because every recursive call works on a shorter list until \`[]\` is reached.`,
        solutionAr: `كل predicate فيها **base case** للـ \`[]\` و**recursive clause** بتعالج \`[H|T]\`. الـ \`member/2\` إما بتلاقي \`X\` في الـ head أو بتتخطى الـ head وتكرر على الـ tail. الـ \`append/3\` بتشيل الـ head من أول قائمة وترجّعه على الناتج بعد ما الـ recursive call ترجع. الـ \`length/2\` بتفضل تتكرر لحد القائمة الفاضية وتضيف 1 وهي راجعة، وبتستخدم \`is\` لتقييم \`N1 + 1\`. الـ \`reverse/2\` بتعكس الـ tail الأول وبعدين تضيف الـ head في الآخر بـ \`append/3\`. الأربعة بيقفوا لأن كل recursive call بتشتغل على list أقصر لحد ما توصل للـ \`[]\`.`,
      },
      {
        title: "Interactive sum: lists, recursion and I/O",
        kind: 'code',
        language: "prolog",
        caption: "Read numbers until stop, build a list, then sum it recursively.",
        captionAr: "اقرأ أرقام لحد stop، ابنِ list، وبعدين اجمعها بالـ recursion.",
        code: `input_numbers(List) :-
    write('Enter a number (or stop to finish): '),
    read(X),
    (X = stop -> List = []
    ; input_numbers(Rest), List = [X|Rest]).

sum([], 0).
sum([H|T], S) :- sum(T, S1), S is H + S1.

run :-
    input_numbers(L),
    sum(L, S),
    write('The sum is: '), write(S), nl.`,
        solution: `\`read/1\` reads one Prolog term. When the user types \`stop\`, the base branch sets \`List = []\`; otherwise the recursive call reads the rest of the numbers and \`[X|Rest]\` places the current number in front. \`sum/2\` recurses down the list, adds \`H\` to the sum of the tail, and uses \`is\` to evaluate the arithmetic. Finally \`run/0\` combines the list, the sum and \`write/1\` output in one program — a typical mix of declarative predicates and imperative I/O.`,
        solutionAr: `الـ \`read/1\` بتقرأ term واحد. لما المستخدم يكتب \`stop\`، الفرع الأساسي يحط \`List = []\`؛ غير كده الـ recursive call تقرأ باقي الأرقام و\`[X|Rest]\` تحط الرقم الحالي في الأول. الـ \`sum/2\` بتنزل في الـ list، وتضيف \`H\` لمجموع الـ tail، وتستخدم \`is\` لتقييم الحساب. وأخيرًا \`run/0\` بتدمج الـ list والمجموع والطباعة بـ \`write/1\` في برنامج واحد — وده مزيج نموذجي بين predicates declarative وعمليات I/O imperative.`,
      },
    ],
  },
  'logical-programming/c5': {
    summaryAr: `# الحساب والـ Control Structures ومعالجة البيانات في Prolog

## 1. المنطق والتحكم (Logic and control)

Prolog declarative في معناها، لكن البرامج العملية محتاجة كمان **numeric computation** و**control of execution** و**structured data management**. اللغة بتوفر الحاجات دي عن طريق built-in predicates و operators و conditional constructs، فبتدمج الاستنتاج المنطقي مع الحساب الخوارزمي.

## 2. الحساب في Prolog (Arithmetic)

Prolog بتدعم **integers** و**real (floating-point)** numbers، لكن التعبيرات الحسابية مش بتتقيّم تلقائيًا. لازم تجبر التقييم باستخدام الـ **\`is/2\`** operator.

    X is 3 + 4.        % X = 7   (arithmetic evaluation)
    X = 3 + 4.         % X = 3 + 4   (term +(3,4), NOT 7) -- structural unification

> **فخ امتحان:** \`=\` بتعمل **unification** هيكلي بس؛ و\`is\` بتعمل **arithmetic evaluation**.

| العملية | الرمز | مثال | النتيجة |
|---|---|---|---|
| Addition | \`+\` | \`X is 2 + 3.\` | \`X = 5\` |
| Subtraction | \`-\` | \`X is 7 - 4.\` | \`X = 3\` |
| Multiplication | \`*\` | \`X is 6 * 5.\` | \`X = 30\` |
| Division | \`/\` | \`X is 10 / 4.\` | \`X = 2.5\` |
| Integer division | \`//\` | \`X is 10 // 4.\` | \`X = 2\` |
| Modulus | \`mod\` | \`X is 10 mod 4.\` | \`X = 2\` |
| Power | \`**\` | \`X is 2 ** 3.\` | \`X = 8\` |

| المقارنة | المعنى | ملاحظة |
|---|---|---|
| \`=:=\` | تساوي عددي (equal numerically) | بتقيّم الطرفين؛ مش بتعمل unification |
| \`=\\=\` | عدم تساوي عددي | عكس \`=:=\` |
| \`<\`، \`>\`، \`=<\`، \`>=\` | مقارنات رقمية | أقل من أو يساوي تتكتب \`=<\` مش \`<=\` |

    ?- X is 10 / 2, X > 3.
    X = 5.

### الحساب داخل الـ recursive predicates

    % Factorial
    fact(0, 1).
    fact(N, F) :-
        N > 0,
        N1 is N - 1,
        fact(N1, F1),
        F is N * F1.

الـ base case بيوقف الـ recursion عند \`N = 0\` (\`0! = 1\`)، والـ recursive step بيحسب factorials أصغر وبيضرب. التعريف declarative، لكن \`is\` بتفرض التقييم الإجرائي.

### الحسابات بالـ accumulator

    % Sum of a list using an accumulator
    sum_list(L, S) :- sum_acc(L, 0, S).
    sum_acc([], A, A).
    sum_acc([H|T], A, S) :-
        A1 is A + H,
        sum_acc(T, A1, S).

الـ **accumulator** بيمرّر النتائج الوسيطة (intermediate results) للأمام وبيستخدم عادة مع **tail recursion**، فـ Prolog يقدر يشتغل في constant stack space — وده مهم مع البيانات الكبيرة.

## 3. الـ Control structures

### التحكم الشرطي — if-then-else

    max(X, Y, M) :-
        (X >= Y -> M = X ; M = Y).

\`Condition -> Then ; Else\`: لو \`Condition\` نجحت، Prolog بينفّذ \`ThenPart\`؛ وإلا بينفّذ \`ElsePart\`. وبيلتزم بالفرع اللي اختاره فيمنع backtracking غير ضروري ويحسّن الوضوح والكفاءة. **فخ امتحان:** \`->\` بتفصل الشرط عن فرع الـ *then*، و\`;\` بتفصل فرع الـ *then* عن فرع الـ *else*.

### الـ Conjunction والـ Disjunction

| الرابط | المعنى | مثال |
|---|---|---|
| \`,\` (conjunction) | AND — كل الـ subgoals لازم تنجح | \`good_student(X) :- hardworking(X), attends_class(X).\` |
| \`;\` (disjunction) | OR — يكفي واحد من الـ subgoals ينجح | \`weekend(today) :- saturday(today) ; sunday(today).\` |

الـ interpreter بيجرّب أهداف الـ conjunction بالتسلسل وبدائل الـ disjunction واحد ورا التاني، وبيعمل backtracking لما يحتاج.

### Negation as failure

الـ negation في Prolog هي **negation as failure**، وتتكتب \`\\+ Goal\`. بتنجح لما Prolog **ميقدرش يثبت** \`Goal\`، وده بيعتمد على **Closed-World Assumption**: أي حاجة مش معروف إنها صحيحة تُعتبر غلط.

    not_rich(X) :- \\+ rich(X).

دي مش classical logical negation. هي **non-monotonic** (إضافة facts ممكن تغيّر النتيجة) ولازم تُستخدم بحرص مع المتغيرات غير المربوطة (uninstantiated variables) لأن النتايج ممكن تبقى ملتبسة.

### الـ Cut operator (!) وتقليم البحث

الـ cut \`!\` بيلتزم بالاختيارات اللي اتعملت لحد النقطة دي وبيمنع الـ backtracking لما قبلها:

    grade(Mark, pass) :- Mark >= 50, !.
    grade(_, fail).

لما \`Mark >= 50\` تنجح، الـ cut بيمنع Prolog يجرب الـ clause التانية. **Green cuts** بتحسّن الكفاءة من غير تغيير المعنى المنطقي؛ و**red cuts** بتغيّر المعنى المنطقي ولازم تُستخدم بحرص.

### الـ fail predicate

\`fail/0\` بتفشل دايمًا بشكل متعمد. بتستخدم لإجبار الـ backtracking وتوليد كل الحلول — وده **failure-driven loop**:

    print_all :-
        fact(X),
        write(X), nl,
        fail.
    print_all.

الـ clause الأولى تطبع كل \`fact(X)\` عن طريق الـ backtracking؛ والـ clause التانية بتنجح بهدوء لإنهاء الـ loop.

## 4. معالجة البيانات والتراكيب

### الـ Compound terms

الـ compound terms بتمثّل الكائنات (objects) والسجلات (records) والشجر (trees) في صورة رمزية:

    person(name(john, smith), age(30), address(Cairo)).

### القوائم والشجر

القوائم هي أكثر data structure استخدامًا، أما **trees** فبتوفّر تمثيل هرمي (hierarchical) مفيد في AI reasoning والـ parsing والـ symbolic computation:

    % Binary tree inorder traversal
    inorder(nil, []).
    inorder(tree(L, X, R), List) :-
        inorder(L, LL),
        inorder(R, RL),
        append(LL, [X|RL], List).

### الإدارة الديناميكية للبيانات

| الـ Predicate | وظيفته |
|---|---|
| \`assert(Fact)\` | إضافة fact أو rule جديدة لقاعدة البيانات |
| \`retract(Fact)\` | حذف fact أو rule مطابقة |
| \`retractall(Predicate)\` | حذف كل الـ clauses المطابقة |

    ?- assert(parent(john, mary)).
    ?- retract(parent(john, mary)).

الأوامر دي بتخلي البرنامج يحدّث قاعدة معرفته وقت التشغيل (**runtime**) — وده أساسي في الأنظمة الخبرية والأنظمة المتكيفة.

### الـ File I/O والاستمرارية

    % Save all facts to a file
    save_facts(File) :-
        open(File, write, Stream),
        fact(X),
        write(Stream, X), nl(Stream),
        fail.
    save_facts(File) :-
        close(File).

الكود بيلف على كل \`fact\` بالـ backtracking ويكتبه في ملف، وده بيوضح **persistent data** بعد ما الذاكرة تتفضّى.

## 5. أمثلة عملية وأخطاء شائعة

| المثال | دوره |
|---|---|
| Grading system | تقييم مبني على القواعد مع conditional control والـ cut |
| Recursive search | الـ \`member/2\` بتمشي على القوائم بالـ unification والـ recursion |
| Knowledge-base update | تعديل ديناميكي بـ \`retract\` و\`assert\` |
| Interactive menu | معالجة اختيارات بتدمج الـ recursion والـ I/O والـ control |

    % Interactive menu
    menu :-
        write('1. Add Fact'), nl,
        write('2. Show Facts'), nl,
        write('3. Exit'), nl,
        read(Choice),
        process(Choice).
    process(1) :- write('Enter fact: '), read(F), assert(F), menu.
    process(2) :- listing, menu.
    process(3) :- write('Goodbye!'), nl.

| الخطأ الشائع | النتيجة |
|---|---|
| استخدام \`=\` بدل \`is\` في الحساب | unification رمزي بدل التقييم الرقمي |
| نسيان الـ cut لما يحتاج | نتايج زيادة وbacktracking غير ضروري |
| نسيان الـ base case | infinite recursion / عدم انتهاء |
| استخدام negation مع متغيرات غير مربوطة | نتايج غير متوقعة بسبب الـ CWA |
| نسيان قفل الـ file streams | مشاكل في الـ I/O |

## 6. فخاخ الامتحان

- \`X = 3 + 4\` بتربط الـ term \`3 + 4\`؛ و\`X is 3 + 4\` بتربط \`7\`.
- مقارنات الأرقام (\`=:=\`، \`=\\=\`، \`<\`، \`=<\`) بتقيّم؛ و\`=\` بتعمل unification.
- \`=<\` معناها أقل من أو يساوي — و\`<=\` مش operator في Prolog.
- \`(Cond -> Then ; Else)\` بتلتزم بفرع واحد؛ و\`,\` هي AND و\`;\` هي OR.
- \`\\+ Goal\` هي negation as failure مبنية على closed-world assumption.
- \`assert/1\` بتضيف clauses، و\`retract/1\` بتحذف clause مطابقة، و\`retractall/1\` بتحذف كل المطابق؛ والتغييرات دي مش بتترجع بالـ backtracking.
- \`fail/0\` بتفشل دايمًا وبتستخدم في failure-driven loops.`,
    examples: [
      {
        title: "is/2 versus =/2 and a recursive factorial",
        kind: 'code',
        language: "prolog",
        caption: "Evaluation with is/2, structural unification with =/2, and arithmetic recursion.",
        captionAr: "التقييم بـ is/2، والـ unification الهيكلي بـ =/2، والـ recursion الحسابي.",
        code: `?- X = 3 + 4.
X = 3+4.

?- X is 3 + 4.
X = 7.

?- X = 7, X =:= 3 + 4.
true.

?- X = 7, X == 3 + 4.
false.

fact(0, 1).
fact(N, F) :-
    N > 0,
    N1 is N - 1,
    fact(N1, F1),
    F is N * F1.

?- fact(4, F).
F = 24.`,
        solution: `\`=\` performs **structural unification**: \`X = 3 + 4\` binds \`X\` to the compound term \`3 + 4\`. \`is/2\` **evaluates** the right-hand side first, so \`X is 3 + 4\` gives \`7\`. \`=:=\` compares numeric values after evaluation, while \`==\` compares terms without evaluation, which is why \`7 == 3 + 4\` is false. In \`fact/2\`, the base case \`fact(0, 1)\` stops the recursion at \`0! = 1\`. Each recursive step computes \`N - 1\` with \`is\`, obtains \`(N-1)!\`, then uses \`is\` again to multiply by \`N\`: 1 → 1 → 2 → 6 → 24.`,
        solutionAr: `الـ \`=\` بتعمل **unification هيكلي**: \`X = 3 + 4\` بتربط \`X\` بالـ compound term \`3 + 4\`. أما \`is/2\` فبتـ**تقيّم** الطرف اليمين الأول، فـ \`X is 3 + 4\` بتدّي \`7\`. والـ \`=:=\` بتقارن القيم الرقمية بعد التقييم، بينما \`==\` بتقارن الـ terms من غير تقييم، عشان كده \`7 == 3 + 4\` بتطلع false. في \`fact/2\`، الـ base case \`fact(0, 1)\` بتوقف الـ recursion عند \`0! = 1\`. كل خطوة recursive بتحسب \`N - 1\` بـ \`is\`، وتجيب \`(N-1)!\`، وبعدين تستخدم \`is\` تاني للضرب في \`N\`: 1 → 1 → 2 → 6 → 24.`,
      },
      {
        title: "if-then-else, cut and dynamic knowledge base",
        kind: 'code',
        language: "prolog",
        caption: "Branching with -> ;, committing with !, and updating facts with retract/assert.",
        captionAr: "التفرع بـ -> ؛ والتعهد بالـ ! وتحديث الحقائق بـ retract/assert.",
        code: `max(X, Y, M) :-
    (X >= Y -> M = X ; M = Y).

grade(Mark, pass) :- Mark >= 50, !.
grade(_, fail).

update_student(Name, Score) :-
    retract(student(Name, _)),
    assert(student(Name, Score)).

?- max(7, 3, M).               % M = 7
?- grade(65, G).               % G = pass
?- grade(30, G).               % G = fail
?- assert(student(ali, 70)),
   update_student(ali, 85),
   student(ali, S).            % S = 85`,
        solution: `\`max/3\` uses \`(Condition -> Then ; Else)\`: if \`X >= Y\` succeeds, \`M = X\` is chosen and the else branch is skipped. In \`grade/2\`, the **cut** \`!\` commits to the first clause once \`Mark >= 50\`; Prolog will not try the second clause after that point. \`update_student/2\` removes the old \`student(ali, _)\` fact with \`retract/1\` and adds the new score with \`assert/1\`. These database changes happen at runtime and are **not undone by backtracking**.`,
        solutionAr: `الـ \`max/3\` بتستخدم \`(Condition -> Then ; Else)\`: لو \`X >= Y\` نجحت، بيختار \`M = X\` ويتخطى فرع الـ else. وفي \`grade/2\`، الـ **cut** \`!\` بيلتزم بأول clause بمجرد ما \`Mark >= 50\`، فـ Prolog مش هيجرب الـ clause التانية بعد النقطة دي. والـ \`update_student/2\` بتشيل الـ fact القديم \`student(ali, _)\` بـ \`retract/1\` وتضيف الدرجة الجديدة بـ \`assert/1\`. التغييرات دي بتحصل وقت التشغيل ومش بتترجع بالـ backtracking.`,
      },
    ],
  },
  'logical-programming/c6': {
    summaryAr: `# تمثيل المعرفة والأنظمة الخبرية وتطبيقات البرمجة المنطقية

## 1. تمثيل المعرفة في Prolog

**Knowledge Representation (KR)** هي طريقة ترميز معلومات العالم الحقيقي في شكل يقدر الكمبيوتر يستنتج منه (reason about it). في Prolog المعرفة بتتمثّل في **facts** و**rules** و**relationships**، وده بيسمح للنظام يستنتج خصائص الكيانات والفئات (entities and classes).

    bird(sparrow).
    bird(eagle).
    penguin(polly).
    flies(X) :- bird(X), \\+ penguin(X).

Prolog بيستنتج إن \`sparrow\` و\`eagle\` بيطيروا، بينما \`polly\` لأ. المعرفة مخزّنة **declaratively** من غير procedural code.

## 2. تراكيب المعرفة (Knowledge structures)

| البنية | الفكرة في Prolog |
|---|---|
| **Semantic networks** | رسم (graph) من المفاهيم (nodes) والعلاقات (edges) زي \`is-a\` و\`part-of\`؛ الاستنتاج بيمشي في التسلسل الهرمي (inheritance) |
| **Frames** | قوالب منظمة (structured templates) بتوصف الكائنات وخصائصها (attributes) |
| **Production rules** | قواعد \`if–then\` بتتحكم في الأنظمة الخبرية |

    isa(canary, bird).
    isa(bird, animal).
    color(canary, yellow).

    frame(car, [type:vehicle, wheels:4, engine:yes]).

    diagnosis(flu) :- symptom(fever), symptom(cough).

## 3. آليات الاستنتاج (Reasoning mechanisms)

| الآلية | بتبدأ من | إزاي بتشتغل | الاستخدام |
|---|---|---|---|
| **Backward chaining** | الـ goal (السؤال) | بتدور في الـ facts/rules لإثباته | آلية Prolog القياسية؛ goal-driven؛ الإجابة على الاستعلامات والتشخيص |
| **Forward chaining** | الحقائق المعروفة (facts) | بتطبّق القواعد لتوليد حقائق جديدة | data-driven؛ توسيع المعرفة تلقائيًا |

الاستنتاج في Prolog بيستخدم **unification** و**resolution**:

1. اختر goal.
2. دوّر على clause الـ head بتاعها بيتوحد مع الـ goal.
3. استبدل الـ goal بالـ subgoals اللي في الـ body.
4. كرّر لحد ما كل الـ subgoals تتحل أو يحصل فشل.

ده **logical deduction** اتحوّل لحساب قابل للتنفيذ (executable computation).

### التعامل مع عدم اليقين (Uncertainty)

المنطق الكلاسيكي ثنائي (\`true\`/\`false\`)، لكن معرفة العالم الحقيقي فيها عدم يقين. Prolog يقدر يقرّب عدم اليقين عن طريق:

- meta-predicates زي \`maybe/1\` و**confidence factors**؛
- امتدادات احتمالية زي **ProbLog**؛
- أنظمة المنطق الغائم (fuzzy logic) زي **fuzzy-Prolog**.

    risk(high, fever, 0.8).

التمثيلات دي بتسمح بـ approximate reasoning بدل الإثبات الثنائي الدقيق.

## 4. الأنظمة الخبرية (Expert systems)

الـ **expert system** بيحاكي اتخاذ القرار البشري في مجال ضيق (narrow domain). مكوناته هي:

| المكوّن | دوره |
|---|---|
| **Knowledge base** | الحقائق والقواعد اللي بتوصف المجال |
| **Inference engine** | تطبّق القواعد لتستنتج النتايج |
| **User interface** | تتواصل مع المستخدم في الاستعلامات والتفسيرات |

في Prolog، الـ knowledge base هو البرنامج نفسه، وآلية الاستنتاج المدمجة بتشتغل كـ inference engine.

### مثال التشخيص الطبي

    symptom(john, fever).
    symptom(john, cough).
    disease(john, flu) :-
        symptom(john, fever),
        symptom(john, cough).

    ?- disease(john, What).
    What = flu.

نفس نمط القواعد (rule-based) بيتوسّع للمالية (finance) والصيانة (maintenance) والاستدلال القانوني (legal reasoning).

### اكتساب المعرفة والتفسير (Explanation)

التحديثات الديناميكية عن طريق \`assert/1\` و\`retract/1\` بتخلي الأنظمة الخبرية **تتعلم** قواعد جديدة وقت التشغيل (runtime). وpredicates زي \`trace/0\` و\`why/how\` اللي المستخدم بيعرّفها بتوفّر **explanation facilities**:

    why(Goal) :-
        write('Because the system tries to prove '), write(Goal), nl.

Prolog يقدر يبرّر استنتاجاته (justify conclusions)، وده اللي بيميّزه عن خوارزميات الصندوق الأسود (black-box algorithms).

## 5. تطبيقات البرمجة المنطقية

| المجال | الاستخدام |
|---|---|
| **Artificial intelligence** | إثبات النظريات (theorem proving)، التخطيط (planning)، الألعاب، والاستدلال المبني على المعرفة |
| **Natural-language processing** | **Definite Clause Grammars (DCGs)** بتوصف قواعد اللغة للتحليل (parsing) والتوليد (generation) |
| **Databases** | قواعد البيانات الاستنتاجية (deductive databases) والاستعلامات المتكررة (recursive queries) |
| **Decision support** | التشخيص الطبي، اكتشاف الأعطال، تحليل المخاطر المالية، الاستدلال القانوني، والتعليم |
| **Robotics** | نماذج العالم (world models)، التخطيط، والوكلاء الأذكياء (intelligent agents) |

    sentence --> noun_phrase, verb_phrase.
    noun_phrase --> determiner, noun.
    verb_phrase --> verb, noun_phrase.

    ancestor(X, Y) :- parent(X, Y).
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

    move(Block, From, To) :-
        clear(Block),
        clear(To),
        on(Block, From),
        retract(on(Block, From)),
        assert(on(Block, To)).

الشفافية المنطقية (logical transparency) وقابلية التفسير (explainability) في Prolog قيمين جدًا في كل المجالات دي.

## 6. المزايا والتحديات

| المزايا | التحديات |
|---|---|
| وضوح declarative — الحقائق والقواعد بتعكس التفكير البشري | الـ backtracking ممكن يكون بطيء مع قواعد بيانات ضخمة جدًا |
| مرونة (flexibility) — قاعدة المعرفة بتكبر من غير إعادة تصميم الكود | قابلية التوسع (scalability) محتاجة modular architectures |
| شفافية (transparency) — خطوات الإثبات سهلة التتبع | عدم اليقين محتاج امتدادات احتمالية (probabilistic extensions) |
| تكامل قوي مع الـ AI لحل المشاكل الرمزية | قواعد المعرفة لازم تتنقّى (curated) لتجنب التناقضات |

الأبحاث في constraint logic programming و probabilistic Prolog مستمرة لمعالجة التحديات دي.

## 7. فخاخ الامتحان

- **KR** في Prolog = facts + rules؛ والهدف ترميز العالم للاستنتاج.
- \`bird(sparrow).\` معناها إن *sparrow instance of bird* — وهي **fact** مش rule.
- الـ **semantic network** = مفاهيم + علاقات؛ والـ **frame** = structured template بخصائص (attributes).
- \`flies(X) :- bird(X), \\+ penguin(X).\` تتقرأ: *X يطير لو X طائر ومش بطريق*.
- **Backward chaining** هي goal-driven؛ و**forward chaining** هي data-driven.
- الآلية الأساسية في Prolog هي backward chaining مع unification.
- في النظام الخبير، الـ knowledge base بتخزن facts وrules؛ والـ inference engine بتستنتج النتايج.
- \`assert/1\` بتضيف facts ديناميكيًا؛ وexplanation facilities بتبرّر الاستنتاجات.
- الـ DCGs بتستخدم في natural-language processing؛ و\`-->\` هو رمز قاعدة الـ DCG.`,
    examples: [
      {
        title: "A small medical expert system",
        kind: 'code',
        language: "prolog",
        caption: "Facts plus a diagnosis rule; Prolog's backward chaining infers the disease.",
        captionAr: "facts مع قاعدة تشخيص؛ والـ backward chaining في Prolog بيستنتج المرض.",
        code: `symptom(john, fever).
symptom(john, cough).
symptom(sara, headache).
symptom(sara, fever).

disease(X, flu) :-
    symptom(X, fever),
    symptom(X, cough).
disease(X, cold) :-
    symptom(X, fever),
    symptom(X, headache).

?- disease(john, What).
What = flu.

?- disease(sara, What).
What = cold.

?- disease(Who, flu).
Who = john.`,
        solution: `The facts form the **knowledge base**; the two \`disease/2\` rules form the **inference rules**. When the query \`?- disease(john, What).\` is asked, Prolog uses **backward chaining** (goal-driven reasoning): it tries the first rule, unifies \`X = john\`, then checks the subgoals \`symptom(john, fever)\` and \`symptom(john, cough)\`. Both succeed, so \`What = flu\`. For Sara the first rule fails on \`cough\` and backtracking tries the second rule, producing \`cold\`. The third query binds \`Who\` to every patient whose symptoms imply flu.`,
        solutionAr: `الـ facts بتكوّن الـ **knowledge base**؛ وقاعدتين \`disease/2\` هما **inference rules**. لما الاستعلام \`?- disease(john, What).\` يتسأل، Prolog بيستخدم **backward chaining** (goal-driven reasoning): بيجرب القاعدة الأولى، يوحّد \`X = john\`، وبعدين يفحص الـ subgoals \`symptom(john, fever)\` و\`symptom(john, cough)\`. الاتنين بينجحوا، فيطلع \`What = flu\`. بالنسبة لسارة القاعدة الأولى تفشل عند \`cough\` والـ backtracking يجرب القاعدة التانية ويطلع \`cold\`. والاستعلام التالت بيربط \`Who\` بكل مريض الأعراض بتاعته بتدل على الأنفلونزا.`,
      },
      {
        title: "Semantic network: is-a inheritance with rules",
        kind: 'code',
        language: "prolog",
        caption: "Concepts and is-a links as facts; a recursive rule inherits properties up the hierarchy.",
        captionAr: "مفاهيم ووصلات is-a كحقائق؛ وقاعدة متكررة تورّث الخصائص في التسلسل الهرمي.",
        code: `% Semantic network edges (concepts and is-a relations)
isa(canary, bird).
isa(robin, bird).
isa(bird, animal).

% Properties attached to concepts
property(bird, feathers).
property(bird, wings).
property(animal, moves).

% inherits(X, P): X has property P directly or through its superclasses
inherits(X, P) :- property(X, P).
inherits(X, P) :- isa(X, Super), inherits(Super, P).

?- inherits(canary, P).
% P = feathers ;
% P = wings ;
% P = moves.`,
        solution: `The \`isa/2\` facts are the **edges** of a semantic network and the \`property/2\` facts attach attributes to concepts. The recursive rule \`inherits/2\` first checks whether \`X\` has the property directly; otherwise it follows an \`isa\` link to a superclass and recurses. For \`canary\`, Prolog finds \`feathers\` and \`wings\` from \`bird\`, then follows \`isa(bird, animal)\` to inherit \`moves\`. This is the same idea as attribute inheritance in frames and object-oriented systems: knowledge is stored once at the most general concept and reused by all descendants.`,
        solutionAr: `الـ facts \`isa/2\` هي **الحواف** في الـ semantic network، والـ facts \`property/2\` بتربط الخصائص بالمفاهيم. القاعدة المتكررة \`inherits/2\` بتتأكد الأول إن \`X\` عندها الخاصية مباشرة؛ وإلا بتمشي على وصلة \`isa\` للـ superclass وتكرر. لـ \`canary\`، Prolog بيلاقي \`feathers\` و\`wings\` من \`bird\`، وبعدين يتبع \`isa(bird, animal)\` عشان يرث \`moves\`. دي نفس فكرة وراثة الخصائص في الـ frames والأنظمة object-oriented: المعرفة تتخزن مرة واحدة عند المفهوم الأعم وتتستخدم تاني لكل الفروع.`,
      },
    ],
  },
  'logical-programming/c7': {
    summaryAr: `# التطبيقات والمزايا المتقدمة للبرمجة المنطقية

## 1. مقدمة: القابلية للتوسع والعملية

البرمجة المنطقية الحديثة مش محدودة بالاستنتاج الرمزي أو المسائل الأكاديمية. أساسها الـ declarative (\`facts + rules + inference\`) بيتوسّع لـ **constraint solving** و**meta-programming** و**web intelligence** و**databases** و**NLP** و**robotics** والأنظمة الهجينة (hybrid systems). فكرتان بتحرّكا الفصل ده: **extensibility** — القدرة على التفاعل مع paradigms تانية زي procedural وfunctional وobject-oriented — و**practicality** — إنها تشتغل كقلب الاستنتاج (inference core) في أنظمة صناعية.

## 2. الـ Constraint Logic Programming (CLP)

Prolog العادية بتعتمد على unification وbacktracking، لكن المشاكل اللي فيها **arithmetic constraints** أو scheduling أو optimization ممكن تخلي البحث الشامل (exhaustive search) غير كفء. الـ **Constraint Logic Programming (CLP)** بتدمج الاستنتاج المنطقي مع **constraint satisfaction**. بدل ما تربط المتغير بقيمة فورًا، Prolog بتسجّل قيود زي \`X #> 5\` و\`Y #< 10\` و\`X + Y #= 15\` وبعدين بتنادي constraint solver يلاقي تعيينات متسقة (consistent assignments).

| النسخة | المجال (Domain) | أمثلة استخدام |
|---|---|---|
| **CLP(FD)** | مجالات محدودة (قيم صحيحة) | الجدولة (scheduling)، المواعيد |
| **CLP(R)** | الأعداد الحقيقية | التحسين (optimization)، الهندسة |
| **CLP(B)** | القيم المنطقية (Boolean) | التحقق من الدوائر (hardware verification) |

    :- use_module(library(clpfd)).
    schedule(X, Y) :-
        X #< Y,
        X #>= 1,
        Y #=< 5,
        label([X, Y]).

الرموز \`#<\` و\`#>=\` و\`#=<\` هي **constraint operators**، مش مقارنات عادية. و\`label/1\` بيعدّد الحلول الصالحة. المزية الأساسية للـ CLP هي **تقليل مساحة البحث عن طريق constraint propagation**؛ وده بيسمح بنمذجة declarative للمشاكل الرقمية والتجميعية (combinatorial)، وتخصيص الموارد (resource allocation)، وتصميم الدوائر، وتخطيط المسارات (route planning).

## 3. الـ Meta-programming والـ self-interpretation

الـ **Meta-programming** معناها كتابة برامج **بتفكّر في** أو بتتعامل مع برامج تانية. لأن كود Prolog نفسه متمثّل كـ terms وfacts، فالبرامج تقدر تفحص أو تحوّل أو تولّد قواعد جديدة.

    clause_count(P, N) :-
        findall(P, clause(P, _), L),
        length(L, N).

الـ meta-predicate دي بتعدّ الـ clauses المعرّفة للـ \`P\`. التطبيقات بتشمل تحليل البرامج والـ debugging، وأنظمة التفسير التلقائي (إجابات \`why/how\`)، وتحويل المعرفة (knowledge transformation)، وexpert-system shells. والـ **meta-interpreter** يقدر يحاكي نموذج تشغيل Prolog نفسه، وده بيوضح الطبيعة الانعكاسية (reflective nature) للغة: Prolog تقدر تستنتج عن نفسها.

## 4. هندسة المعرفة والأنظمة القائمة على القواعد

**Knowledge engineering** هي عملية **التقاط (capturing)** معرفة الخبراء من مجال معين والتحقق منها وإدارتها. المكونات المعتادة هي:

| المكوّن | دوره |
|---|---|
| Knowledge base | facts وrules مكتوبة declaratively |
| Inference engine | rule interpreter بيستخدم backward أو forward chaining |
| Explanation and learning modules | تبرير الاستنتاجات وتحديث المعرفة |

    fault(engine, overheat) :-
        sensor(temp, high),
        \\+ coolant_flow(normal).

الأنظمة المتقدمة بتضيف certainty factors أو temporal reasoning أو تكامل مع قواعد البيانات والحساسات (sensors).

## 5. معالجة اللغة الطبيعية بالـ DCGs

الـ **Definite Clause Grammars (DCGs)** بتوفّر syntax خاص لقواعد اللغة في Prolog. بتعرّف التراكيب النحوية (syntactic structures) وبتترجم تلقائيًا لـ clauses عادية في Prolog بمعاملات من نوع list. والـ DCGs بتحلّل (parse) أو تولّد (generate) جمل اللغة الطبيعية:

    sentence --> noun_phrase, verb_phrase.
    noun_phrase --> determiner, noun.
    determiner --> [the].
    noun --> [cat].
    verb_phrase --> verb, noun_phrase.
    verb --> [chased].

الاستعلام \`?- phrase(sentence, [the,cat,chased,the,mouse]).\` بينجح لو الجملة بتطابق القواعد. ولأن الـ DCGs **executable grammars**، فهي بتوحّد الوصف اللغوي مع الحساب، وبتستخدم في الـ **parsing** وأنظمة الترجمة والـ **chatbots** ووكلاء الإجابة على الأسئلة (question-answering agents) واستخراج الدلالة (semantic extraction) واسترجاع المعلومات (information retrieval).

## 6. البرمجة المنطقية وقواعد البيانات

البرمجة المنطقية هي أساس الـ **deductive databases**: البيانات وقواعد الاستنتاج (inference rules) بيتواجدوا مع بعض، والقواعد بتشتغل كـ **views**، والاستعلامات المتكررة (recursive queries) اللي مش ممكنة في SQL العادي بتبقى طبيعية.

    ancestor(X, Y) :- parent(X, Y).
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

القواعد دي بتدعم استنتاج البيانات (data reasoning)، والاستعلام الدلالي (semantic querying)، وتكامل المعرفة بين المصادر. والـ **Datalog** هي لغة مبسّطة شبيهة بـ Prolog للاستدلال على قواعد البيانات؛ والـ **OWL** (ontological web languages) اتطورت من الأسس دي.

## 7. التكامل مع paradigms تانية

| التقنية | إسهامها |
|---|---|
| **Logtalk** | امتدادات object-oriented لـ Prolog — encapsulation وinheritance |
| **F-Prolog / λ-Prolog** | بتدمج الاستنتاج المنطقي مع functional abstraction |
| **C / Python / Java interfaces** | الأداء (performance) والـ GUI والتكامل مع الأنظمة الخارجية |

الأنظمة الهجينة دي بتسمح ببناء تطبيقات modular وقابلة للصيانة (maintainable) بتشتغل فيها البرمجة المنطقية كمكوّن استنتاج (**inference component**) جوه أنظمة أكبر زي intelligent assistants و web servers و simulation environments.

## 8. الـ AI والـ Robotics والـ Semantic Web

في الـ AI والـ robotics، البرمجة المنطقية بتوفّر الاستنتاج الرمزي (symbolic reasoning) للتخطيط (planning)، واستنتاج الإدراك (perception reasoning) بعلاقات مكانية زي \`left-of\` و\`inside\`، والنمذجة المعرفية (cognitive modeling) للاعتقادات (beliefs) والنوايا (intentions)، والأنظمة التفاعلية (reactive systems).

    goal(clean).
    action(sweep) :- dirty.
    action(stop) :- clean.

الـ agent بيقيّم الحقائق الحالية ويختار الفعل المناسب. وعلى الـ **Semantic Web**، الأونتولوجيات RDF وOWL بتستخدم rule-based inference؛ وأدوات زي **SWI-Prolog Semantic Web Library** و**RDF store** بتخلي Prolog reasoning backend لتطبيقات الويب القائمة على المعرفة.

## 9. القيود واتجاهات البحث

| القيود | الشرح |
|---|---|
| تنفيذ أبطأ | مقارنة باللغات الإجرائية المرتجمة (compiled imperative languages) |
| التعامل مع البيانات الضخمة | مفيش دعم مدمج للبيانات الضخمة جدًا |
| عدم اليقين والاستنتاج الاحتمالي | محتاج امتدادات (extensions) |
| الـ debugging | قواعد المعرفة الكبيرة ممكن تبقى معقدة |

| اتجاه البحث | الفكرة |
|---|---|
| **ProbLog** | بيضيف الاحتمالات (probabilities) للبرمجة المنطقية |
| **Constraint Handling Rules (CHR)** | نظام قائم على القواعد للتعامل مع القيود |
| **Neuro-symbolic AI** | بيدمج الشبكات العصبية مع الاستنتاج المنطقي |
| **Distributed / parallel Prolog** | قابلية التوسع على بيئات multi-core والسحابة (cloud) |

المزية الأساسية للبرمجة المنطقية في الأنظمة الحديثة تفضل **declarative reasoning وexplainability** مقارنة بأساليب الصندوق الأسود (black-box approaches).

## 10. فخاخ الامتحان

- الـ CLP بتدمج البرمجة المنطقية مع **constraint solving**؛ والـ CLP(FD) بتتعامل مع **finite integer domains**.
- أمر المكتبة هو \`:- use_module(library(clpfd)).\` و\`label/1\` بيعدّد الحلول.
- في قواعد الـ DCG الرابط هو \`-->\` مش \`:-\`؛ والـ DCGs بتستخدم في الـ NLP.
- الـ **Meta-programming** بتتعامل مع الكود كبيانات (code as data)؛ و\`findall/3\` بتجمع كل الحلول.
- **Logtalk** بتضيف خصائص object-oriented (encapsulation وinheritance) لـ Prolog.
- **Datalog** بتستخدم في database reasoning؛ و**RDF/OWL** بيدعموا Semantic Web reasoning.
- **ProbLog** بتتعامل مع الاستنتاج تحت عدم اليقين؛ و**neuro-symbolic AI** بتدمج الشبكات العصبية مع المنطق الرمزي.
- القيد الأساسي لـ Prolog القياسية في الأنظمة الكبيرة هو **بطء التنفيذ ومشاكل scalability**.`,
    examples: [
      {
        title: "CLP(FD): constraint propagation and labeling",
        kind: 'code',
        language: "prolog",
        caption: "Finite-domain constraints narrow the search before label/1 enumerates solutions.",
        captionAr: "قيود المجال المحدود بتضيّق البحث قبل ما label/1 يعدّد الحلول.",
        code: `:- use_module(library(clpfd)).

% X, Y, Z are distinct values between 1 and 4
puzzle(X, Y, Z) :-
    X #>= 1, X #=< 4,
    Y #>= 1, Y #=< 4,
    Z #>= 1, Z #=< 4,
    all_different([X, Y, Z]),
    X #< Y,
    Y #< Z,
    label([X, Y, Z]).

?- puzzle(X, Y, Z).
X = 1, Y = 2, Z = 3 ;
X = 1, Y = 2, Z = 4 ;
X = 1, Y = 3, Z = 4 ;
X = 2, Y = 3, Z = 4.`,
        solution: `The directive \`:- use_module(library(clpfd)).\` loads finite-domain constraint programming. The \`#>=\`, \`#=<\` and \`#<\` operators post **constraints** rather than evaluating immediately, and \`all_different/1\` adds a global constraint. Prolog's constraint solver performs **propagation** to remove impossible values and prune the search space. Only when \`label([X, Y, Z])\` is called are the remaining finite-domain variables assigned concrete values and enumerated on backtracking. Plain backtracking would have tested all 4×4×4 = 64 assignments; the constraints leave only four increasing triples.`,
        solutionAr: `التوجيه \`:- use_module(library(clpfd)).\` بيحمّل برمجة القيود للمجال المحدود. والعمليات \`#>=\` و\`#=<\` و\`#<\` بتحط **قيود** بدل التقييم الفوري، و\`all_different/1\` بتضيف قيد عام (global constraint). الـ constraint solver في Prolog بيعمل **propagation** عشان يشيل القيم المستحيلة ويقلّل مساحة البحث. ولما \`label([X, Y, Z])\` تتنادى بس، المتغيرات الباقية في المجال المحدود تاخد قيم رقمية وتتعدّد مع الـ backtracking. الـ backtracking العادي كان هيجرب 4×4×4 = 64 احتمال؛ لكن القيود بتسيب أربع تلاثيات متزايدة بس.`,
      },
      {
        title: "Meta-programming: counting clauses and a tiny meta-interpreter",
        kind: 'code',
        language: "prolog",
        caption: "Treating predicates and goals as data with clause/2, findall/3 and call/1.",
        captionAr: "التعامل مع الـ predicates والأهداف كبيانات باستخدام clause/2 وfindall/3 وcall/1.",
        code: `:- dynamic(parent/2).

parent(tom, bob).
parent(bob, ann).
parent(bob, pat).

clause_count(P, N) :-
    findall(P, clause(P, _), L),
    length(L, N).

% A tiny meta-interpreter for facts and conjunctive rules
solve(true).
solve((A, B)) :- solve(A), solve(B).
solve(Head) :- clause(Head, Body), solve(Body).

?- clause_count(parent, N).
N = 3.

?- solve(parent(tom, Who)).
Who = bob.

?- clause(parent(bob, X), Body).
X = ann, Body = true ;
X = pat, Body = true.`,
        solution: `Because Prolog clauses are stored as terms, \`clause(Head, Body)\` can inspect them and \`findall/3\` collects every matching head into a list, which \`length/2\` counts. \`solve/1\` is a **meta-interpreter**: \`solve(true)\` succeeds trivially, \`solve((A,B))\` solves both conjunctive goals with \`call\`-like recursion, and the last clause looks up a clause via \`clause(Head, Body)\` and solves its body. This shows the reflective nature of Prolog: programs and goals are data that a program can analyse, simulate or transform — the basis of debuggers, explanation systems and expert-system shells.`,
        solutionAr: `لأن clauses برولوج متخزنة كـ terms، فالـ \`clause(Head, Body)\` تقدر تفحصها، و\`findall/3\` بتجمع كل matching head في list، و\`length/2\` بتعدّها. والـ \`solve/1\` هي **meta-interpreter**: الـ \`solve(true)\` بتنجح تلقائيًا، و\`solve((A,B))\` بتحل الهدفين المتصلين بـ AND بالتكرار شبه \`call\`، وآخر clause بتدور على clause بـ \`clause(Head, Body)\` وتحل الـ body بتاعها. ده بيوضح الطبيعة الانعكاسية لـ Prolog: البرامج والأهداف بيانات يقدر البرنامج يحللها أو يحاكيها أو يحولها — وده أساس الـ debuggers وأنظمة التفسير وexpert-system shells.`,
      },
    ],
  },
}
