import type { ChapterExtra } from '../../types'

export const linearAlgebraExtras: Record<string, ChapterExtra> = {
  'linear-algebra/c1': {
    summaryAr: `
# المعادلات الخطية والأنظمة

## 1. المعادلات الخطية

المعادلة **الخطية (linear equation)** في المتغيرات x1, x2, …, xn بتكون على الشكل:

    a1x1 + a2x2 + … + anxn = b

- كل متغير بيظهر **لأس واحد (first power)** بس.
- مفيش حاصل ضرب بين متغيرين، ولا جذور، ولا دوال مثلثية.
- الـ **system** هو مجموعة من معادلة خطية واحدة أو أكثر تستخدم نفس المتغيرات.
- الـ **solution** هي tuple من القيم بيحقق **كل** معادلة في نفس الوقت.

**المعنى الهندسي**

- معادلة واحدة في متغيرين → **خط (line)** في المستوى.
- معادلتين في متغيرين → **تقاطع** خطين.
- تلات معادلات في تلات متغيرات → تقاطع تلات مستويات (planes).

## 2. الصيغة المصفوفية (Matrix form)

النظام

    a11x1 + a12x2 = b1
    a21x1 + a22x2 = b2

ممكن يتكتب على شكل **Ax = b**، حيث A هي **coefficient matrix**، وx عمود المتغيرات، وb هو **constant vector**.

الـ **augmented matrix** [A | b] بتحتفظ بالمعاملات والثوابت مع بعض:

    [ a11 a12 | b1 ]
    [ a21 a22 | b2 ]

## 3. عمليات الصفوف الابتدائية

العمليات دي **مش بتغيّر مجموعة الحل**:

1. **Swap** صفين: Ri ↔ Rj.
2. **Multiply** صف في scalar غير صفري: Ri → k·Ri، بشرط k ≠ 0.
3. **Add a multiple** من صف لصف تاني: Ri → Ri + k·Rj.

استخدمها عشان تحذف المتغيرات وتوصل لصيغة مثلثية (echelon form).

## 4. REF وRREF

**Row Echelon Form (REF)**

- كل الصفوف غير الصفرية فوق أي صف كله أصفار.
- الـ **leading entry** (أول رقم غير صفر) في كل صف بيكون على يمين الـ leading entry بتاع الصف اللي فوقه.
- القيم تحت أي leading entry بتكون صفر.

**Reduced Row Echelon Form (RREF)** — هي REF بالإضافة إلى:

- كل leading entry بتكون **1**.
- كل leading entry بتكون **القيمة غير الصفرية الوحيدة** في عمودها.

| REF | RREF |
|---|---|
| نمط السلّم (staircase) | سلّم مع leading 1s |
| أصفار تحت الـ pivots | أصفار فوق وتحت الـ pivots |
| سريعة مع back-substitution | بتديك الحل مباشرة |

## 5. Gaussian مقابل Gauss-Jordan

- **Gaussian elimination** → REF، وبعدين **back-substitution**.
- **Gauss-Jordan elimination** → RREF، فالحل بيتقرأ مباشرة.

الاتنين بيستخدموا عمليات الصفوف الابتدائية بس، فالاتنين بيحافظوا على مجموعة الحل.

## 6. النتائج الثلاث المحتملة

لنظام Ax = b، واحدة بالظبط من الحالات دي صحيحة:

| الحالة | اللي بتشوفه في الـ echelon form | الحل |
|---|---|---|
| **Unique solution** | pivot في كل عمود متغير، ومفيش صف متناقض | حل واحد بالظبط |
| **Infinitely many** | pivots أقل من المتغيرات؛ وفيه **free variable** واحدة على الأقل | عائلة parametric |
| **No solution** | صف على شكل [0 0 … 0 \\| c] مع c ≠ 0 | inconsistent |

الـ **free variable** هي متغير عمودها ملهوش pivot؛ عيّن لها parameter (مثلاً t) وعبّر عن الباقي بدلالتها.

> **قاعدة الامتحان:** عدد الـ pivots = عدد الـ basic variables. والـ free variables = إجمالي المتغيرات − عدد الـ pivots.

## 7. الأنظمة المتجانسة (Homogeneous)

النظام بيكون **homogeneous** لما **b = 0**: Ax = 0.

- بيكون **consistent دايماً** — لأن x = 0 (الحل التافه trivial solution) بيحقق دايماً.
- لو عدد **المتغيرات أكبر من عدد المعادلات**، فبيبقى فيه **عدد لا نهائي** من الحلول تلقائياً (non-trivial solutions موجودة).
- مجموعة حل النظام المتجانس بتكون **subspace** (بتحتوي 0 ومقفولة تحت الجمع والضرب في scalar).

في النظام غير المتجانس، الحل العام بيكون على الشكل:

    x = p + xh

حيث p حل خاص (particular solution) وxh الحل العام للنظام المتجانس Ax = 0.

## 8. المتجهات والتركيبات الخطية

الـ **linear combination** للمتجهات v1, …, vk هي:

    c1v1 + c2v2 + … + ckvk

حيث c1, …, ck أرقام scalar.

- السؤال هل b تركيبة خطية من أعمدة A هو نفس السؤال هل **Ax = b consistent**.
- الـ **span** لمجموعة متجهات هو مجموعة كل التركيبات الخطية الممكنة منها.

## 9. مثال محلول

حل:

    x + 2y = 5
    3x + 4y = 11

الـ augmented matrix:

    [ 1 2 | 5 ]
    [ 3 4 | 11 ]

R2 → R2 − 3R1:

    [ 1 2 |  5 ]
    [ 0 −2 | −4 ]

Back-substitution: −2y = −4 → y = 2؛ وبعدين x + 4 = 5 → x = 1.

**الحل: (1, 2).**

## 10. الـ Rank ونظرية الاتساق

الـ **rank** لمصفوفة هو عدد الـ pivots في الـ echelon form، وده بيساوي عدد الصفوف (والأعمدة) المستقلة خطيًا.

لنظام فيه **m معادلة وn متغير**، قارن:

- **rank(A)** — عدد الـ pivots في جزء المعاملات.
- **rank([A | b])** — عدد الـ pivots في الـ augmented matrix كلها.

| الشرط | النتيجة |
|---|---|
| rank(A) **<** rank([A \| b]) | **Inconsistent** — مفيش حل |
| rank(A) **=** rank([A \| b]) **= n** | حل **وحيد** |
| rank(A) **=** rank([A \| b]) **< n** | **عدد لا نهائي** من الحلول، مع **n − rank** متغير حر |

ظهور pivot في **عمود الثوابت** هو بالظبط الصف المتناقض \`[0 … 0 | c]\` حيث \`c ≠ 0\`. وعشان كده rank([A | b]) بيطلع أعلى من rank(A) في حالة عدم الاتساق.

**نتائج تستحق الحفظ:**

- لو المتغيرات أكتر من المعادلات (\`n > m\`) فعدد الـ pivots على الأكثر \`m\`، يعني فيه على الأقل \`n − m\` متغير حر. أي نظام متسق في الحالة دي له **عدد لا نهائي** من الحلول — مش حل وحيد أبدًا.
- النظام **المربع** \`n × n\` له حل وحيد **لو وفقط لو** rank(A) = n (المصفوفة قابلة للعكس، وdet A ≠ 0).
- أي نظام **homogeneous** فيه متغيرات أكتر من المعادلات له حلول غير صفرية، لأن rank(A) ≤ m < n.

## 11. مثال محلول: عدد لا نهائي من الحلول

حل:

    x + 2y + z = 4
    2x + 4y + 2z = 8

المعادلة التانية هي بالظبط ضعف الأولى، فمش بتضيف معلومة. في الـ augmented matrix، \`R2 → R2 − 2R1\`:

    [ 1 2 1 | 4 ]
    [ 0 0 0 | 0 ]

فيه **pivot واحد** و**تلات متغيرات**، يعني \`3 − 1 = 2\` متغير حر. خلي \`y = s\` و\`z = t\`. من الصف الأول:

    x = 4 − 2s − t

الحل العام:

    (x, y, z) = (4, 0, 0) + s(−2, 1, 0) + t(−1, 0, 1)

المتجه الأول هو **particular solution**، والاتنين التانيين بيولّدوا مجموعة حلول النظام الـ homogeneous. مجموعة الحلول هنا **مستوى (plane)** في الفراغ الثلاثي، مش نقطة واحدة.

## 12. مثال محلول: مفيش حل مع فحص هندسي

حل:

    x + y = 2
    x + y = 5

الـ augmented matrix:

    [ 1 1 | 2 ]
    [ 1 1 | 5 ]

\`R2 → R2 − R1\` بيدّي \`[0 0 | 3]\`، ومعناها \`0 = 3\` — مستحيل. هنا rank(A) = 1 لكن rank([A | b]) = 2، فالنظام **inconsistent**. هندسيًا المعادلتان بتمثلان **خطين متوازيين** مش بيتقابلوا أبدًا.

في الفراغ الثلاثي، تلات مستويات ممكن تكون غير متسقة بطريقتين: مستويين متوازيين، أو تلاتة بيتقاطعوا زوجيًا على تلات خطوط متوازية مختلفة (شكل "prism") من غير نقطة مشتركة. الـ row reduction بيفرّق بينهم من غير أي رسم.

## 13. اختيار استراتيجية الحل

| الحالة | أسرع طريقة |
|---|---|
| نظام 2 × 2 | Substitution أو Cramer's rule؛ وافحص det A ≠ 0 |
| 3 × 3 أو أكبر، وعايز حل وحيد | Gaussian elimination + back-substitution |
| عايز مجموعة الحلول كاملة أو المتغيرات الحرة | Gauss-Jordan لحد RREF |
| كذا right-hand side بنفس A | احسب A⁻¹ مرة، أو حلل A (LU) |
| سؤال نظري عن عدد الحلول | قارن الـ ranks؛ ماتحلّش |

الـ row reduction بياخد **O(n³)** عملية حسابية لمصفوفة n × n، وعشان كده الأنظمة الكبيرة بتستخدم طرق عددية متخصصة بدل الحذف اليدوي.

## 14. فخاخ الامتحان

- **REF مش RREF.** الـ back-substitution بيشتغل على REF؛ والحل بيتقرأ مباشرة من RREF بس.
- ضرب صف في **صفر** **مش** elementary row operation — بيدمّر المعلومة.
- **rank(A) = rank([A | b])** شرط للاتساق؛ لكن المساواة لوحدها مش كفاية للوحدة.
- الـ **free variable** هي اللي **عمودها** ملهوش pivot، مش المتغير المسموح يكون صفر.
- الأنظمة الـ **homogeneous دايمًا متسقة**، لكن ده لا يعني أن كل نظام غير homogeneous متسق.
- "n معادلة في n مجهول" **مش** ضمان لحل وحيد؛ لازم تفحص الـ determinant أو الـ rank.
- عدد الحلول **مش** بيتغير بالـ elementary row operations، فتقدر تقف أول ما النمط يبان.
`, 
    examples: [
      {
        title: 'Solve a 2 × 2 system',
        kind: 'problem',
        caption: 'Use an augmented matrix and RREF.',
        captionAr: 'استخدم augmented matrix و RREF.',
        solution: `Solve:
\`x + 2y = 5\`
\`3x − y = 1\`

Augmented matrix:
\`\`\`
[ 1   2 | 5 ]
[ 3  -1 | 1 ]
\`\`\`

\`R2 ← R2 − 3R1\`:
\`\`\`
[ 1   2 |  5 ]
[ 0  -7 | -14 ]
\`\`\`

\`R2 ← −R2 / 7\`:
\`\`\`
[ 1   2 | 5 ]
[ 0   1 | 2 ]
\`\`\`

\`R1 ← R1 − 2R2\`:
\`\`\`
[ 1   0 | 1 ]
[ 0   1 | 2 ]
\`\`\`

So \`x = 1\`, \`y = 2\`. There are **2 pivots** for **2 variables** → a **unique solution**.`,
        solutionAr: `حل:
\`x + 2y = 5\`
\`3x − y = 1\`

الـ augmented matrix:
\`\`\`
[ 1   2 | 5 ]
[ 3  -1 | 1 ]
\`\`\`

\`R2 ← R2 − 3R1\`:
\`\`\`
[ 1   2 |  5 ]
[ 0  -7 | -14 ]
\`\`\`

\`R2 ← −R2 / 7\`:
\`\`\`
[ 1   2 | 5 ]
[ 0   1 | 2 ]
\`\`\`

\`R1 ← R1 − 2R2\`:
\`\`\`
[ 1   0 | 1 ]
[ 0   1 | 2 ]
\`\`\`

إذن \`x = 1\` و \`y = 2\`. فيه **2 pivots** لـ **2 variables** → **حل وحيد**.`,
      },
      {
        title: 'Detect no solution and infinite solutions',
        kind: 'problem',
        caption: 'Read the last row of the reduced matrix.',
        captionAr: 'اقرأ آخر صف في المصفوفة المختزلة.',
        solution: `**No solution** — the last row becomes:
\`[ 0  0  0 | 5 ]\`
This says \`0 = 5\`, which is impossible.

**Infinitely many solutions** — the last row becomes:
\`[ 0  1  −2 | 3 ]\`
There is no pivot in the third column, so \`z\` is a **free variable**. Let \`z = t\`:
\`y = 3 + 2t\`, then back-substitute to get \`x\` in terms of \`t\`.

The number of solutions is decided by the **number of pivots**, not by the number of equations.`,
        solutionAr: `**مفيش حل** — آخر صف بيبقى:
\`[ 0  0  0 | 5 ]\`
ده معناه \`0 = 5\`، وده مستحيل.

**حلول لا نهائية** — آخر صف بيبقى:
\`[ 0  1  −2 | 3 ]\`
مفيش pivot في العمود التالت، فـ \`z\` بتبقى **free variable**. خلي \`z = t\`:
\`y = 3 + 2t\`، وبعدين back-substitution لإيجاد \`x\` بدلالة \`t\`.

عدد الحلول بيتحدد بعدد الـ **pivots**، مش بعدد المعادلات.`,
      },
    ],
  },

  'linear-algebra/c2': {
    summaryAr: `
# جبر المصفوفات والمعكوسات والفضاءات الجزئية

## 1. عمليات المصفوفات

**الجمع / الطرح** — بس للمصفوفات من **نفس الحجم**؛ وبتجمع العناصر المتناظرة.

**الضرب في scalar** — اضرب كل عنصر في الـ scalar.

**ضرب المصفوفات** — A·B بيكون معرّف بس لما عدد **أعمدة A** يساوي عدد **صفوف B**.

- لو A بحجم m × n وB بحجم n × p، فالناتج AB بحجم **m × p**.
- العنصر (i, j) في AB هو dot product بين **الصف i من A** و**العمود j من B**.
- ضرب المصفوفات **مش commutative**: AB ≠ BA في العموم.
- لكنه **associative**: (AB)C = A(BC).
- وبيتوزع على الجمع: A(B + C) = AB + AC.

> **فحص الأبعاد:** (m × n)(n × p) → m × p. الأبعاد الداخلية لازم تتطابق.

## 2. الـ Transpose والمصفوفات الخاصة

الـ **transpose** Aᵀ بيتحصل عليه بتبديل الصفوف والأعمدة: (Aᵀ)ij = Aji.

الخصائص:

- (Aᵀ)ᵀ = A
- (A + B)ᵀ = Aᵀ + Bᵀ
- (AB)ᵀ = BᵀAᵀ — الترتيب بيتعكس.

المصفوفة تكون **symmetric** لو Aᵀ = A. وده بيستلزم إنها مربعة.

مصفوفات خاصة:

- **Identity matrix I** — 1s على القطر و0s في الباقي؛ AI = IA = A.
- **Zero matrix** — كل العناصر 0.
- **Diagonal matrix** — العناصر غير الصفرية على القطر الرئيسي بس.

## 3. معكوس المصفوفة (Inverse)

المصفوفة المربعة A بتكون **invertible** (non-singular) لو فيه A⁻¹ بحيث:

    A A⁻¹ = A⁻¹ A = I

**صيغة 2 × 2**

لـ A = [a b; c d]:

    A⁻¹ = (1 / (ad − bc)) · [ d −b; −c a ]

والمصفوفة بتكون invertible بالظبط لما **ad − bc ≠ 0**.

**الطريقة العامة (Gauss-Jordan)**

كوّن الـ augmented matrix [A | I] واعمل row-reduce لحد ما الناحية الشمال تبقى I. ساعتها الناحية اليمين بتكون A⁻¹:

    [A | I] → [I | A⁻¹]

لو الناحية الشمال مش قادرة تبقى I (ظهر صف أصفار)، فـ A **singular** وملهاش inverse.

**طريقة الـ Adjoint**

    A⁻¹ = adj(A) / det(A)

حيث adj(A) هو transpose بتاع cofactor matrix، بشرط det(A) ≠ 0.

## 4. امتى المصفوفة تكون invertible؟

لأي مصفوفة n × n اسمها A، العبارات دي كلها متكافئة:

- A invertible.
- det(A) ≠ 0.
- A عندها **n pivots** (full rank).
- أعمدة A **linearly independent**.
- Ax = 0 له **الحل التافه بس**.
- Ax = b له **حل وحيد لكل b**.

## 5. حل Ax = b باستخدام الـ inverse

لو A invertible:

    Ax = b  →  x = A⁻¹b

ده حل أنيق لكنه مكلف حسابياً للمصفوفات الكبيرة؛ والـ elimination عادةً أسرع.

## 6. الاستقلال الخطي (Linear independence)

المتجهات v1, …, vk تكون **linearly independent** لو:

    c1v1 + … + ckvk = 0

بيستلزم إن c1 = … = ck = 0. غير كده تكون **linearly dependent** — يعني على الأقل متجه واحد تركيبة خطية من الباقي.

**الاختبار:** حط المتجهات كأعمدة في مصفوفة واعمل row-reduce. المتجهات مستقلة بالظبط لما **كل عمود يكون فيه pivot**.

حقائق مفيدة:

- أي مجموعة فيها zero vector بتكون dependent دايماً.
- أكتر من n متجه في Rⁿ بيكونوا dependent دايماً.
- n متجه في Rⁿ بيكونوا independent بالظبط لما المصفوفة اللي بيكوّنوها تكون invertible.

## 7. الفضاءات الجزئية (Subspaces)

الـ **subspace** في Rⁿ هو مجموعة H بحيث:

1. بتحتوي على **zero vector**.
2. مقفولة تحت **الجمع**: u, v ∈ H → u + v ∈ H.
3. مقفولة تحت **الضرب في scalar**: u ∈ H وc scalar → cu ∈ H.

فضاءات جزئية مهمة مرتبطة بمصفوفة A بحجم m × n:

| الفضاء الجزئي | التعريف | بيوجد في |
|---|---|---|
| **Column space** Col(A) | كل التركيبات الخطية لأعمدة A | Rᵐ |
| **Null space** Nul(A) | كل حلول Ax = 0 | Rⁿ |
| **Row space** Row(A) | كل التركيبات الخطية للصفوف | Rⁿ |

- Col(A) = Rᵐ بالظبط لما Ax = b يكون consistent لكل b.
- Nul(A) دايماً subspace، لأن الأنظمة المتجانسة بتحتوي 0 دايماً.

## 8. الأساس والبُعد والرتبة

الـ **basis** لفضاء جزئي هي مجموعة متجهات بتكون:

- **linearly independent**، و
- **spanning** (كل متجه في الفضاء تركيبة خطية منها).

الـ **dimension** هو عدد المتجهات في أي basis.

- **rank(A)** = dimension بتاع Col(A) = عدد الـ pivots في A.
- **nullity(A)** = dimension بتاع Nul(A) = عدد الـ free variables.

**نظرية Rank–Nullity:**

    rank(A) + nullity(A) = n   (عدد الأعمدة)

ودي واحدة من أكتر الحقائق اللي بتيجي في الامتحان.

## 9. معكوس محلول: Gauss-Jordan لمصفوفة 3 × 3

هات معكوس:

    A = [ 1 2 0 ]
        [ 0 1 3 ]
        [ 2 1 1 ]

اكتب [A | I] وابدأ الحذف:

    [ 1 2 0 | 1 0 0 ]
    [ 0 1 3 | 0 1 0 ]
    [ 2 1 1 | 0 0 1 ]

R3 → R3 − 2R1:

    [ 1 2  0 |  1 0 0 ]
    [ 0 1  3 |  0 1 0 ]
    [ 0 −3 1 | −2 0 1 ]

R3 → R3 + 3R2:

    [ 1 2 0 |  1  0 0 ]
    [ 0 1 3 |  0  1 0 ]
    [ 0 0 10| −2  3 1 ]

R3 → R3 / 10:

    [ 1 2 0 |  1    0   0 ]
    [ 0 1 3 |  0    1   0 ]
    [ 0 0 1 | −0.2 0.3 0.1 ]

R2 → R2 − 3R3، وبعدين R1 → R1 − 2R2:

    [ 1 0 0 | −0.2 −0.2  0.6 ]
    [ 0 1 0 |  0.6  0.1 −0.3 ]
    [ 0 0 1 | −0.2  0.3  0.1 ]

البلوك اليمين هو A⁻¹. **اتحقق:** الصف الأول من A في العمود الأول من A⁻¹ = \`1(−0.2) + 2(0.6) + 0(−0.2) = 1\`، وباقي العناصر بتطلع 0، يعني \`A A⁻¹ = I\`.

الدرس مش الحساب، الدرس هو **عادة التحقق**: اضرب A في المعكوس اللي طلعته واتأكد إن الناتج I. أي إشارة غلط في الحذف بتنتشر في كل حتة.

## 10. المحددات: بتشفر إيه؟

لـ **2 × 2**: \`det [a b; c d] = ad − bc\`.

للمصفوفات الأكبر استخدم **cofactor expansion على أي صف أو عمود**:

    det(A) = Σ (−1)^(i+j) · a_ij · det(M_ij)

حيث \`M_ij\` هو الـ minor الناتج من حذف الصف i والعمود j. التوسيع على الصف أو العمود اللي فيه أكتر أصفار بيقلل الشغل.

خصائص مهمة:

| الخاصية | النتيجة |
|---|---|
| \`det(I) = 1\` | الـ identity حجمها 1 |
| \`det(AB) = det(A)det(B)\` | الـ determinant ضربي |
| \`det(Aᵀ) = det(A)\` | خصائص الصفوف والأعمدة متطابقة |
| تبديل صفين | بيغيّر الإشارة |
| ضرب صف في k | بيضرب الـ determinant في k |
| جمع مضاعف من صف على صف تاني | **لا يغيّر** الـ determinant |
| صف أصفار أو صفين متساويين | \`det(A) = 0\` |
| \`det(A) ≠ 0\` | A invertible |

هندسيًا، |det(A)| هو **معامل تكبير المساحة** في 2D أو **معامل تكبير الحجم** في 3D. الـ determinant الصفري بيطيّش الفراغ على بُعد أقل، وده بالظبط سبب استحالة العكس.

## 11. مثال محلول: column space وnull space والـ rank والـ nullity

خلي:

    A = [ 1 2 3 ]
        [ 2 4 6 ]

اعمل row-reduce:

    [ 1 2 3 ]
    [ 0 0 0 ]

- **rank(A) = 1** (pivot واحد).
- **n = 3** أعمدة، إذن **nullity = 3 − 1 = 2** بنظرية rank–nullity.
- أساس **Col(A)** هو عمود الـ pivot من المصفوفة الأصلية: \`{(1, 2)}\`. بيمد خط في R².
- حل \`Ax = 0\`: \`x1 + 2x2 + 3x3 = 0\`، إذن \`x1 = −2x2 − 3x3\`. بخلي \`x2 = s\` و\`x3 = t\`:

    x = s(−2, 1, 0) + t(−3, 0, 1)

أساس **Nul(A)** هو \`{(−2, 1, 0), (−3, 0, 1)}\`، وبُعده 2 — مطابق للـ nullity.

لاحظ إن الأساسين عايشين في **فضائين مختلفين**: Col(A) ⊂ R² بينما Nul(A) ⊂ R³. خلط الاتنين فخ امتحان.

## 12. نظرية المصفوفة القابلة للعكس كشبكة حقائق واحدة

لأي مصفوفة n × n اسمها A، كل العبارات دي **متكافئة** — إثبات واحدة يثبت الكل:

1. A invertible.
2. \`det(A) ≠ 0\`.
3. rank(A) = n.
4. الأعمدة linearly independent.
5. الصفوف linearly independent.
6. \`Ax = 0\` له \`x = 0\` بس.
7. \`Ax = b\` له حل وحيد لكل b.
8. Col(A) = Rⁿ.
9. Nul(A) = {0}.
10. الـ transpose Aᵀ invertible.

أسئلة الامتحان كتير بتدّي حقيقة وتطلب أنهي حقائق تانية تتبع. لو المصفوفة **مش مربعة** النظرية مش تنطبق: مصفوفة 2 × 3 ممكن أعمدةها مستقلة لكن مالهاش معكوس.

## 13. فخاخ الامتحان

- \`AB ≠ BA\` عمومًا؛ عمرك ما تختصر مصفوفات كأنها أرقام.
- \`(AB)ᵀ = BᵀAᵀ\` و\`(AB)⁻¹ = B⁻¹A⁻¹\` — الترتيب **بيتعكس** في الاتنين.
- \`A² = 0\` **مش** معناها \`A = 0\`؛ فيه nilpotent matrices.
- \`AB = AC\` **مش** معناها \`B = C\` إلا لو A invertible.
- الـ **rank** بيعد pivots في مصفوفة **المعاملات**؛ إضافة عمود الثوابت ممكن ترفع الـ rank بس لما النظام inconsistent.
- الـ **nullity** هو \`n − rank\`، حيث n عدد **الأعمدة** مش الصفوف.
- Col(A) عايش في Rᵐ وNul(A) عايش في Rⁿ لمصفوفة m × n.
- الأساس لازم يكون **مستقل ومولّد مع بعض**؛ أي خاصية لوحدها مش كفاية.
`,
    examples: [
      {
        title: 'Inverse of a 2 × 2 matrix',
        kind: 'problem',
        caption: 'Compute det first, then swap and negate.',
        captionAr: 'احسب الـ det الأول، بعدين بدّل وغيّر الإشارات.',
        solution: `For \`A = [4 7; 2 6]\`:

\`det(A) = (4)(6) − (7)(2) = 24 − 14 = 10\`

Since \`det(A) ≠ 0\`, the inverse exists:

\`\`\`
A⁻¹ = (1/10) [ 6  -7 ]
             [ -2  4 ]
\`\`\`

Check: \`A A⁻¹ = I\`.

If the determinant had been 0, \`A\` would be **singular** and have no inverse.`,
        solutionAr: `لـ \`A = [4 7; 2 6]\`:

\`det(A) = (4)(6) − (7)(2) = 24 − 14 = 10\`

بما إن \`det(A) ≠ 0\`، المعكوس موجود:

\`\`\`
A⁻¹ = (1/10) [ 6  -7 ]
             [ -2  4 ]
\`\`\`

تحقق: \`A A⁻¹ = I\`.

لو الـ determinant كان 0، كانت \`A\` بقت **singular** ومالهاش معكوس.`,
      },
      {
        title: 'Rank–Nullity in action',
        kind: 'problem',
        caption: 'Find rank and nullity of a 3 × 4 matrix.',
        captionAr: 'احسب rank و nullity لمصفوفة 3 × 4.',
        solution: `A \`3 × 4\` matrix has \`n = 4\` columns. After row reduction, suppose it has **2 pivots**.

- \`rank(A) = 2\` (two independent columns).
- \`nullity(A) = n − rank = 4 − 2 = 2\` (two free variables).

So \`Ax = 0\` has **2 free variables** and therefore infinitely many solutions, forming a 2-dimensional null space.`,
        solutionAr: `مصفوفة \`3 × 4\` عندها \`n = 4\` أعمدة. بعد row reduction، لو فيها **2 pivots**:

- \`rank(A) = 2\` (عمودين مستقلين).
- \`nullity(A) = n − rank = 4 − 2 = 2\` (متغيرين حرين).

إذن \`Ax = 0\` فيه **2 free variables** وبالتالي حلول لا نهائية، بيكوّنوا null space بُعدها 2.`,
      },
      {
        title: 'Inverse of a 2 × 2 matrix from its determinant',
        kind: 'code',
        language: 'text',
        caption: 'Compute A⁻¹, then verify that A A⁻¹ = I.',
        captionAr: 'احسب A⁻¹، ثم تأكد إن A A⁻¹ = I.',
        code: `A = [ 4  7 ]
    [ 2  6 ]

Step 1: det(A) = ad − bc
              = (4)(6) − (7)(2)
              = 24 − 14
              = 10

Step 2: swap a and d, negate b and c
        [ 6  −7 ]
        [ −2  4 ]

Step 3: divide by det(A)

A⁻¹ = 1/10 [ 6  −7 ]  = [ 0.6  −0.7 ]
           [ −2  4 ]    [ −0.2  0.4 ]

Step 4: check A A⁻¹
Row 1 · Col 1: 4(0.6) + 7(−0.2) = 2.4 − 1.4 = 1
Row 1 · Col 2: 4(−0.7) + 7(0.4) = −2.8 + 2.8 = 0
Row 2 · Col 1: 2(0.6) + 6(−0.2) = 1.2 − 1.2 = 0
Row 2 · Col 2: 2(−0.7) + 6(0.4) = −1.4 + 2.4 = 1`,
        solution: `1. **Check the determinant first.** det(A) = 24 − 14 = 10 ≠ 0, so the inverse exists. If the determinant had been 0, the correct answer would be "no inverse".
2. **Swap the diagonal, negate the off-diagonal.** The adjugate of [[a, b], [c, d]] is [[d, −b], [−c, a]].
3. **Divide every entry by the determinant**, not just the first one: A⁻¹ = (1/det A) · adj(A).
4. **Verify by multiplication.** The identity matrix confirms both the arithmetic and the order: A A⁻¹ = A⁻¹ A = I.
5. **A quick sanity check** is that det(A⁻¹) = 1/10, and indeed 0.6(0.4) − (−0.7)(−0.2) = 0.24 − 0.14 = 0.10.

Exam trap: a common mistake is dividing only one row by the determinant, or forgetting the sign changes on b and c.`,
        solutionAr: `1. **افحص الـ determinant الأول.** det(A) = 24 − 14 = 10 ≠ 0، فالـ inverse موجود. ولو كان الـ determinant صفر، الإجابة الصح كانت "مفيش inverse".
2. **بدّل القطر، واعكس إشارة العناصر خارج القطر.** الـ adjugate للمصفوفة [[a, b], [c, d]] هو [[d, −b], [−c, a]].
3. **اقسم كل عنصر على الـ determinant**، مش أول عنصر بس: A⁻¹ = (1/det A) · adj(A).
4. **تأكد بالضرب.** مصفوفة الوحدة بتأكد الحساب والترتيب: A A⁻¹ = A⁻¹ A = I.
5. **فحص سريع**: det(A⁻¹) = 1/10، وفعلًا 0.6(0.4) − (−0.7)(−0.2) = 0.24 − 0.14 = 0.10.

فخ الامتحان: غلطة شائعة إنك تقسم صف واحد بس على الـ determinant، أو تنسى تغيير إشارة b وc.`,
      },
    ],
  },

  'linear-algebra/c3': {
    summaryAr: `
# المحددات (Determinants)

## 1. التعريف

الـ **determinant** هو رقم scalar واحد بيتحسب من مصفوفة **مربعة**. بيتكتب det(A) أو |A|.

- معرّف **للمصفوفات المربعة بس**.
- بيقولك هل المصفوفة invertible: det(A) ≠ 0 يعني invertible؛ وdet(A) = 0 يعني singular.
- لمصفوفة 1 × 1: det[a] = a.

## 2. محدد 2 × 2

لـ A = [a b; c d]:

    det(A) = ad − bc

يعني حاصل ضرب القطر الرئيسي ناقص حاصل ضرب القطر التاني.

**مثال:** A = [4 3; 2 1] → det(A) = (4)(1) − (3)(2) = 4 − 6 = −2.

## 3. محدد 3 × 3 بطريقة Cofactor Expansion

لـ

    A = [ a11 a12 a13 ]
        [ a21 a22 a23 ]
        [ a31 a32 a33 ]

بالنشر على طول الصف الأول:

    det(A) = a11(a22a33 − a23a32)
           − a12(a21a33 − a23a31)
           + a13(a21a32 − a22a31)

الإشارات بتتبادل **+ − +** على طول الصف الأول.

## 4. الـ Minors والـ Cofactors

- **Minor Mij** — المحدد اللي بيفضل بعد حذف **الصف i** و**العمود j**.
- **Cofactor Cij = (−1)^(i+j) · Mij** — الـ minor مع إشارته.

نمط الإشارات لمصفوفة 3 × 3:

    [ + − + ]
    [ − + − ]
    [ + − + ]

الـ determinant هو مجموع كل عنصر في صف مضروب في الـ cofactor بتاعه:

    det(A) = a11C11 + a12C12 + a13C13

ممكن تنشر على طول **أي صف أو أي عمود** وتوصل لنفس النتيجة. اختار الصف أو العمود اللي فيه **أكبر عدد أصفار** توفر مجهود.

## 5. خصائص المحددات

خلي A وB مصفوفتين n × n.

| الخاصية | النتيجة |
|---|---|
| محدد الـ identity | det(I) = 1 |
| الـ Transpose | det(Aᵀ) = det(A) |
| الضرب | det(AB) = det(A)·det(B) |
| المعكوس | det(A⁻¹) = 1 / det(A) |
| الضرب في scalar | det(kA) = kⁿ · det(A) |
| صف أو عمود أصفار | det(A) = 0 |
| صفين أو عمودين متساويين | det(A) = 0 |
| تبديل صفين (Row swap) | بيغيّر إشارة الـ det |
| إضافة multiple من صف لصف تاني | **مش** بيغيّر الـ det |
| ضرب صف في k | بيضرب الـ det في k |
| مصفوفة مثلثية | det = حاصل ضرب عناصر القطر |

الخصائص دي بتساعدك تبسّط الـ determinant قبل ما تنشر.

## 6. الـ Determinant والـ Invertibility

لأي مصفوفة n × n اسمها A، العبارات دي متكافئة:

- det(A) ≠ 0
- A invertible
- A عندها full rank (n pivots)
- أعمدة A linearly independent
- Ax = 0 له الحل التافه بس

لو det(A) = 0، فالمصفوفة **singular**: ملهاش inverse، وأعمدتها dependent، وAx = 0 له حلول non-trivial.

## 7. Cofactor Matrix والـ Adjoint

- الـ **cofactor matrix** بتستبدل كل عنصر aij بالـ cofactor Cij بتاعه.
- الـ **adjoint** adj(A) هو **transpose** بتاع الـ cofactor matrix.
- وبعدين:

    A⁻¹ = adj(A) / det(A)

ودي الطريقة القياسية لعكس مصفوفة 3 × 3 باليد.

## 8. مثال محلول

احسب محدد

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

انشر على طول الصف الأول (الإشارات + − +):

- C11: (3)(4) − (1)(2) = 12 − 2 = 10
- C12: (−1)(4) − (1)(0) = −4
- C13: (−1)(2) − (3)(0) = −2

    det(A) = 1(10) − 0(−4) + 2(−2) = 10 − 0 − 4 = 6

وبما إن 6 ≠ 0، فـ A invertible.

> **اختبار سريع لـ 3 × 3:** قاعدة Sarrus (بتكرار أول عمودين) مناسبة للتأكد، لكن cofactor expansion هي الطريقة المطلوبة في الكورس.

## 9. استخدام عمليات الصفوف قبل التوسيع

توسيع الـ determinant مكلف، فبسّط الأول. عملية "جمع مضاعف من صف على صف تاني" **لا تغيّر الـ determinant**، وعشان كده هي مثالية لصناعة الأصفار.

ابدأ تاني بالمصفوفة:

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

طبّق R2 → R2 + R1:

    [ 1 0 2 ]
    [ 0 3 3 ]
    [ 0 2 4 ]

فكّ على **العمود الأول** — عنصرين منهم أصفار:

    det(A) = 1 · det[3 3; 2 4] = (3)(4) − (3)(2) = 12 − 6 = 6

نفس الإجابة السابقة بحساب أقل بكتير. دي الاستراتيجية في الامتحان: **اصنع أصفار، وبعدين فكّ على الصف أو العمود اللي فيه أكتر أصفار.**

افتكر تأثير العمليات التانية:

- تبديل صفين **بيضرب** الـ determinant في −1.
- ضرب صف في k **بيضرب** الـ determinant في k.

لو استخدمت أي عملية من دول، عدّل الناتج في الآخر. أما جمع مضاعف من صف فمش محتاج أي تعديل.

## 10. قاعدة Cramer

لنظام مربع \`Ax = b\` فيه \`det(A) ≠ 0\`، كل متغير نسبة بين determinantين:

    xi = det(Ai) / det(A)

حيث \`Ai\` هي A بعد استبدال العمود i بـ b.

حل:

    x + y + z = 6
    2x − y + z = 3
    x + 2y − z = 2

احسب determinant المعاملات:

    D = det [ 1  1  1 ]
            [ 2 −1  1 ]
            [ 1  2 −1 ]

    D = 1(1 − 2) − 1(−2 − 1) + 1(4 + 1) = −1 + 3 + 5 = 7

استبدل العمود الأول بـ \`(6, 3, 2)\`:

    Dx = det [ 6  1  1 ]
             [ 3 −1  1 ]
             [ 2  2 −1 ]
       = 6(1 − 2) − 1(−3 − 2) + 1(6 + 2) = −6 + 5 + 8 = 7

إذن \`x = 7/7 = 1\`. استبدال العمود التاني بيدّي \`Dy = 14\`، يعني \`y = 2\`. واستبدال العمود التالت بيدّي \`Dz = 21\`، يعني \`z = 3\`.

**الإجابة: (1, 2, 3).** تحقق في المعادلة التانية: \`2(1) − 2 + 3 = 3\`. ✓

قاعدة Cramer أنيقة لـ 2 × 2 و3 × 3 لكنها محتاجة \`n + 1\` determinant، فهي أبطأ بكتير من الـ elimination في الأنظمة الكبيرة. هي أداة امتحان وصيغة نظرية بالأساس.

## 11. المعنى الهندسي: المساحة والحجم والاتجاه

لمتجهين \`u = (a, c)\` و\`v = (b, d)\` في المستوى، المصفوفة \`[a b; c d]\` عندها:

    |det| = |ad − bc| = مساحة متوازي الأضلاع اللي بيولّدوه u و v

لو المتجهان متوازيان، متوازي الأضلاع بيتطبق على قطعة مستقيمة ومساحته 0 — وده يطابق \`det = 0\` والاعتماد الخطي.

في 3D، \`|det(A)|\` هو **حجم** متوازي السطوح اللي بتولّده الأعمدة التلاتة. وفي n بُعد هو معامل تكبير الحجم n-الأبعاد للتحويل الخطي.

**الإشارة** بتشفر الاتجاه:

- موجبة → التحويل بيحافظ على الاتجاه؛
- سالبة → بيقلب الاتجاه (انعكاس)؛
- صفر → بيطيّش الفراغ على بُعد أقل.

عشان كده المصفوفة اللي أعمدتها dependent تكون singular: بتسحق اتجاه كامل على لا شيء، ومفيش معكوس يقدر يسترجع المعلومة الضايعة.

## 12. فخاخ الامتحان

- الـ determinant معرّف **للمصفوفات المربعة بس**؛ مصفوفة 2 × 3 مالهاش determinant.
- \`det(kA) = kⁿ det(A)\`، **مش** \`k det(A)\` — كل صف بيتضرب.
- \`det(A + B) ≠ det(A) + det(B)\` عمومًا؛ الـ determinant **مش** جمعي.
- \`det(AB) = det(A)det(B)\` لكن \`det(A + B)\` مفيش له صيغة بسيطة.
- تبديل الصفوف بيغيّر **الإشارة**؛ ونسيان تصحيحها أشهر درجة بتضيع.
- جمع مضاعف من صف على صف تاني بيسيب الـ determinant **زي ما هو**.
- \`det(A) = 0\` معناها **singular**، مش "الـ determinant مش موجود".
- قاعدة Cramer محتاجة \`det(A) ≠ 0\`؛ لو صفر يبقى مينفعش تطبقها.
`,
    examples: [
      {
        title: '3 × 3 determinant by cofactors',
        kind: 'problem',
        caption: 'Expand along the first row.',
        captionAr: 'فك على الصف الأول.',
        solution: `For
\`\`\`
A = [ 1  2  3 ]
    [ 0  1  4 ]
    [ 5  6  0 ]
\`\`\`

Expand along row 1:

\`det(A) = 1·det[1 4; 6 0] − 2·det[0 4; 5 0] + 3·det[0 1; 5 6]\`

- \`det[1 4; 6 0] = (1)(0) − (4)(6) = −24\`
- \`det[0 4; 5 0] = (0)(0) − (4)(5) = −20\`
- \`det[0 1; 5 6] = (0)(6) − (1)(5) = −5\`

So \`det(A) = 1(−24) − 2(−20) + 3(−5) = −24 + 40 − 15 = 1\`.

\`det ≠ 0\` → the matrix is **invertible**.`,
        solutionAr: `لـ
\`\`\`
A = [ 1  2  3 ]
    [ 0  1  4 ]
    [ 5  6  0 ]
\`\`\`

نفك على الصف الأول:

\`det(A) = 1·det[1 4; 6 0] − 2·det[0 4; 5 0] + 3·det[0 1; 5 6]\`

- \`det[1 4; 6 0] = (1)(0) − (4)(6) = −24\`
- \`det[0 4; 5 0] = (0)(0) − (4)(5) = −20\`
- \`det[0 1; 5 6] = (0)(6) − (1)(5) = −5\`

إذن \`det(A) = 1(−24) − 2(−20) + 3(−5) = −24 + 40 − 15 = 1\`.

\`det ≠ 0\` → المصفوفة **invertible**.`,
      },
      {
        title: 'Use properties instead of expanding',
        kind: 'problem',
        caption: 'Spot the zero without full calculation.',
        captionAr: 'اكتشف الصفر من غير حساب كامل.',
        solution: `1. If two rows are identical, \`det = 0\`.
2. If one row is a multiple of another, \`det = 0\`.
3. If a row is all zeros, \`det = 0\`.
4. Swapping two rows flips the sign: \`det(B) = −det(A)\`.
5. Adding \`3 × R1\` to \`R2\` leaves the determinant unchanged.
6. For an upper-triangular matrix, multiply the diagonal:
\`det = 2 × 5 × (−1) = −10\`.

These rules let you answer many exam questions in seconds.`,
        solutionAr: `1. لو صفين متطابقين → \`det = 0\`.
2. لو صف مضاعف لصف تاني → \`det = 0\`.
3. لو صف كله أصفار → \`det = 0\`.
4. تبديل صفين بيقلب الإشارة: \`det(B) = −det(A)\`.
5. إضافة \`3 × R1\` للـ \`R2\` مش بتغيّر الـ determinant.
6. للمصفوفة المثلثية العليا، اضرب القطر:
\`det = 2 × 5 × (−1) = −10\`.

القواعد دي بتخليك تحل أسئلة كتير في ثواني.`,
      },
    ],
  },
  'linear-algebra/c4': {
    summaryAr: `# القيم الذاتية والمتجهات الذاتية والتعامد

## 1. القيم الذاتية والمتجهات الذاتية

المصفوفة المربعة A بتحوّل متجه x. الـ **eigenvector** هو متجه غير صفري اتجاهه مش بيتغيّر تحت A: الناتج بيكون مضاعف scalar لنفس x.

    Ax = λx,   x ≠ 0

- x هو **eigenvector** للمصفوفة A (ولازم يكون غير الـ zero vector).
- λ هي الـ **eigenvalue** المقابلة (العامل الـ scalar).
- أي مضاعف غير صفري من eigenvector بيفضل eigenvector بنفس الـ eigenvalue: A(cx) = c(Ax) = λ(cx).
- هندسيًا، A بتمدّد أو بتقلب الـ eigenvector على خطه نفسه، ومش بتلفه لاتجاه جديد.

مثلًا لو A = [2 0; 0 3] وx = (1, 0)، فإن Ax = (2, 0) = 2x، إذن λ = 2 بتاعة x.

## 2. المعادلة المميّزة (Characteristic Equation)

بنلاقي الـ eigenvalues من شرط إن (A − λI)x = 0 ليها حل غير صفري x. النظام المتجانس ليه حل غير تافه بالظبط لما مصفوفته تبقى singular، إذن:

    det(A − λI) = 0

دي هي الـ **characteristic equation**. لمصفوفة 2 × 2 اسمها A = [a b; c d] بتبقى:

    λ² − (a + d)λ + (ad − bc) = 0

يعني المعاملين هما نفس الحقيقتين اللي تعرفهم:

| المعامل | المعنى |
|---|---|
| a + d | الـ **trace** tr(A) = مجموع الـ eigenvalues |
| ad − bc | الـ **determinant** det(A) = حاصل ضرب الـ eigenvalues |

للمصفوفة n × n المعادلة المميّزة polynomial من الدرجة n، ففيه n eigenvalues بعدّ التكرار (ممكن تبقى complex). أي مصفوفة حقيقية فردية الترتيب ليها eigenvalue حقيقي واحد على الأقل؛ والمصفوفات زوجية الترتيب ممكن مالهاش eigenvalues حقيقية، زي دوران 90°.

## 3. إيجاد الـ Eigenvectors

الخطوة 1: حل det(A − λI) = 0 وتحديد كل eigenvalue اسمه λ.
الخطوة 2: لكل λ، حل (A − λI)x = 0 واوصف كل الحلول x ≠ 0.
الخطوة 3: اكتب eigenvector واحد، أو basis للـ eigenspace.

الـ eigenvectors بتوع الـ eigenvalues المختلفة بيكونوا **linearly independent** (المجموعة المحتوية عليهم من eigenvalues مختلفة مستقلة). لكنهم **مش** بالضرورة متعامدين — ضمان التعامد للـ eigenvalues المختلفة بيحصل بس للمصفوفات الـ **symmetric** (القسم 9).

| λ | اللي بنحله | الإجابة المعتادة |
|---|---|---|
| λ1 | (A − λ1I)x = 0 | اتجاه واحد من الـ null space |
| λ2 | (A − λ2I)x = 0 | اتجاه تاني مستقل |

## 4. مثال محلول: eigenvalues بقيم 5 و2

خد A = [4 1; 2 3]. عندنا tr(A) = 7 وdet(A) = 10، إذن:

    λ² − 7λ + 10 = 0   →   (λ − 5)(λ − 2) = 0

الـ eigenvalues: λ = 5 وλ = 2.

- لـ λ = 5: ‏A − 5I = [−1 1; 2 −2]، إذن −x1 + x2 = 0، يعني x2 = x1. الـ eigenvector هو (1, 1). تحقق: A(1, 1) = (5, 5) = 5(1, 1). ✓
- لـ λ = 2: ‏A − 2I = [2 1; 2 1]، إذن 2x1 + x2 = 0، يعني x2 = −2x1. الـ eigenvector هو (1, −2). تحقق: A(1, −2) = (2, −2) = 2(1, −2). ✓

## 5. حالات خاصة لازم تتعرف عليها

- **Identity matrix I:** كل متجه eigenvector، وكل الـ eigenvalues تساوي 1.
- **Triangular matrix:** الـ eigenvalues هي بالظبط مداخل القطر.
- **Diagonal matrix:** الـ eigenvalues هي مداخل القطر، والـ standard basis vectors بتكون eigenvectors لما تكون المداخل مختلفة.
- **Zero matrix:** الـ eigenvalue الوحيد هو 0، وكل متجه غير صفري eigenvector.
- **Trace وdeterminant:** دايمًا راجع الـ eigenvalues بتوعك على tr(A) وdet(A)؛ أي اختلاف معناه غلطة حسابية.

## 6. القطرنة (Diagonalization)

المصفوفة المربعة A بتكون **diagonalizable** لما أقدر أكتبها كده:

    A = PDP⁻¹

حيث D قطرية وP قابلة للعكس. أعمدة P هي eigenvectors للمصفوفة A، ومداخل قطر D هي الـ eigenvalues المقابلة، بنفس الترتيب.

A بتكون diagonalizable بالظبط لما يبقى ليها **n eigenvectors مستقلين خطيًا**. وجود n eigenvalues مختلفة كفاية، لكن الـ eigenvalue المتكرر ممكن يشتغل برضه لو الـ eigenspace بتاعه كبير كفاية.

ليه بنقطرن؟ عشان الـ powers بتبقى سهلة، لأن:

    A² = PD²P⁻¹,   Aᵏ = PDᵏP⁻¹

وDᵏ بتتاخد برفع كل مدخل قطري للأس k. خد بالك إن A² = PDP⁻¹ · PDP⁻¹ = PD²P⁻¹، فالـ P⁻¹P اللي في النص بتلغي بعض — **ممنوع** تكتب P²D²P⁻².

## 7. مثال محلول: قطرنة مصفوفة 2 × 2

خد A = [2 1; 1 2]. عندنا λ² − 4λ + 3 = 0، إذن λ = 3 وλ = 1.

- λ = 3: ‏A − 3I = [−1 1; 1 −1]، إذن x1 = x2. الـ eigenvector: (1, 1).
- λ = 1: ‏A − I = [1 1; 1 1]، إذن x1 = −x2. الـ eigenvector: (1, −1).

حط الـ eigenvectors أعمدة في P وحط الـ eigenvalues على قطر D بنفس الترتيب:

    P = [ 1  1 ],   D = [ 3 0 ],   P⁻¹ = (1/2)[ 1  1 ]
        [ 1 −1 ]       [ 0 1 ]          [ 1 −1 ]

تحقق: اضرب PDP⁻¹ وهتلاقيها رجعت A. وخطوة امتحان متكررة بعدها A² = PD²P⁻¹ مع D² = [9 0; 0 1].

## 8. الـ Inner Product والطول والزاوية

الـ **inner product** (dot product) بين u = (u1, …, un) وv = (v1, …, vn) في Rⁿ هو:

    u · v = u1v1 + u2v2 + … + unvn

الخواص: ‏u · v = v · u؛ ‏(u + v) · w = u · w + v · w؛ ‏(cu) · v = c(u · v)؛ ‏u · u ≥ 0، وبتساوي صفر بس لو u = 0.

- **الطول (norm):** ‏||v|| = √(v · v). مثلًا ||(3, 4)|| = √(9 + 16) = 5.
- **Unit vector في اتجاه v:** ‏v / ||v||.
- **الزاوية:** ‏cos θ = (u · v) / (||u|| · ||v||).
- الـ **orthogonal vectors** متعامدة: ‏u · v = 0.

المتجهان المتوازيان بيحققوا |u · v| = ||u|| · ||v|| — جيب تمام الزاوية بينهم ±1.

## 9. المجموعات المتعامدة والإسقاط وGram–Schmidt

المجموعة بتكون **orthogonal** لما كل زوجين فيها الـ dot product بتاعهم صفر. ولو كل متجه طوله 1 كمان فالمجموعة **orthonormal**. المتجهات غير الصفرية المتعامدة مع بعض مستقلة خطيًا تلقائيًا.

الـ **projection** بتاع u على v (‏v ≠ 0) هو مكوّن u الموازي لـ v:

    projᵥ(u) = ((u · v) / (v · v)) · v

وهو موازٍ لـ **v** — المتجه اللي أسقطت عليه. الـ orthonormal basis مريحة لأن الإحداثيات بتطلع من الـ projections على طول: ‏x = Σ (x · vᵢ) vᵢ.

الـ **Gram–Schmidt** بيحوّل أي مجموعة مستقلة لمجموعة orthogonal (وبعدين orthonormal لو حبيت) بتمثل نفس الـ subspace: احتفظ بأول متجه، واطرح من كل متجه بعد كده الـ projections بتاعته على كل اللي قبله، وبعدين اقسم على الأطوال لو عايز unit vectors. شغلتها إنها **تعامِد مجموعة متجهات** — مش قطرنة مصفوفات ولا إيجاد eigenvalues.

للمصفوفة الـ **symmetric**، كل الـ eigenvalues حقيقية، والـ eigenvectors بتوع الـ eigenvalues المختلفة متعامدة. دي الصيغة الصح للجملة اللي الورقة بتمتحن فيها: الـ eigenvalues المختلفة بتدي independence عمومًا، والتعامد بيحصل للمصفوفات الـ symmetric.

## 10. فخاخ الامتحان

- ‏det(A − λI) = 0 بتجيب الـ eigenvalues؛ ‏Ax = b وA = PDP⁻¹ لا.
- الـ zero vector **عمره ما بيكون** eigenvector، رغم إن A0 = λ0 صح.
- الـ eigenvectors بتوع الـ eigenvalues المختلفة مستقلون، **مش** بالضرورة متعامدين.
- الـ diagonal matrix ممكن تبقى singular برضه (صفر على القطر) — diagonal مش معناها invertible.
- ‏tr(A) = مجموع الـ eigenvalues وdet(A) = حاصل ضربها: استخدمهم تراجع إجاباتك.
- لو A = PDP⁻¹ فإن A² = PD²P⁻¹، وممنوع P²D²P⁻² أبدًا.
- ‏projᵥ(u) بيشاور في اتجاه v، مش اتجاه u.
- الـ orthogonal محتاجة بس dot products تساوي صفر؛ الـ orthonormal محتاجة كمان كل طول = 1.`,
    examples: [
      {
        title: "Eigenvalues and eigenvectors of [4 1; 2 3]",
        kind: 'problem',
        caption: "Characteristic equation, then (A − λI)x = 0 for each λ.",
        captionAr: "المعادلة المميّزة، وبعدين (A − λI)x = 0 لكل λ.",
        solution: `For A = [4 1; 2 3], tr(A) = 4 + 3 = 7 and det(A) = 12 − 2 = 10, so the characteristic equation is λ² − 7λ + 10 = 0, giving λ = 5 and λ = 2.

- λ = 5: solve (A − 5I)x = 0, i.e. −x₁ + x₂ = 0, so x₂ = x₁. Eigenvector: (1, 1). Check: A(1, 1) = (5, 5) = 5(1, 1). ✓
- λ = 2: solve (A − 2I)x = 0, i.e. 2x₁ + x₂ = 0, so x₂ = −2x₁. Eigenvector: (1, −2). Check: A(1, −2) = (2, −2) = 2(1, −2). ✓

The two eigenvectors are linearly independent, as distinct eigenvalues guarantee — but they are not orthogonal ((1,1)·(1,−2) = −1 ≠ 0), because A is not symmetric.`,
        solutionAr: `لـ A = [4 1; 2 3]، عندنا tr(A) = 4 + 3 = 7 وdet(A) = 12 − 2 = 10، إذن المعادلة المميّزة هي λ² − 7λ + 10 = 0، فبتدي λ = 5 وλ = 2.

- ‏λ = 5: حل (A − 5I)x = 0، يعني −x₁ + x₂ = 0، إذن x₂ = x₁. الـ eigenvector: (1, 1). تحقق: A(1, 1) = (5, 5) = 5(1, 1). ✓
- ‏λ = 2: حل (A − 2I)x = 0، يعني 2x₁ + x₂ = 0، إذن x₂ = −2x₁. الـ eigenvector: (1, −2). تحقق: A(1, −2) = (2, −2) = 2(1, −2). ✓

الـ eigenvectorان مستقلان خطيًا، زي ما الـ eigenvalues المختلفة بتضمن — لكنهم مش متعامدين ((1,1)·(1,−2) = −1 ≠ 0)، لأن A مش symmetric.`,
      },
      {
        title: "Gram–Schmidt on v₁ = [1, 1, 0], v₂ = [1, 0, 1]",
        kind: 'problem',
        caption: "Subtract the projection of v₂ onto v₁.",
        captionAr: "اطرح الـ projection بتاع v₂ على v₁.",
        solution: `Start with w₁ = v₁ = (1, 1, 0).

Project v₂ onto w₁: v₂ · w₁ = (1)(1) + (0)(1) + (1)(0) = 1, and w₁ · w₁ = 1 + 1 + 0 = 2, so proj = (1/2)w₁ = (0.5, 0.5, 0).

Subtract: w₂ = v₂ − proj = (1, 0, 1) − (0.5, 0.5, 0) = (0.5, −0.5, 1).

Check orthogonality: w₁ · w₂ = (1)(0.5) + (1)(−0.5) + (0)(1) = 0. ✓ The set {w₁, w₂} is orthogonal and spans the same subspace as {v₁, v₂}. To orthonormalize, divide each by its length: ||w₁|| = √2 and ||w₂|| = √(0.25 + 0.25 + 1) = √1.5.`,
        solutionAr: `ابدأ بـ w₁ = v₁ = (1, 1, 0).

أسقط v₂ على w₁: ‏v₂ · w₁ = (1)(1) + (0)(1) + (1)(0) = 1، وw₁ · w₁ = 1 + 1 + 0 = 2، إذن الـ projection = (1/2)w₁ = (0.5, 0.5, 0).

اطرح: ‏w₂ = v₂ − proj = (1, 0, 1) − (0.5, 0.5, 0) = (0.5, −0.5, 1).

تحقق من التعامد: ‏w₁ · w₂ = (1)(0.5) + (1)(−0.5) + (0)(1) = 0. ✓ المجموعة {w₁, w₂} متعامدة وبتمثل نفس الـ subspace بتاع {v₁, v₂}. وللتحويل لـ orthonormal، اقسم كل واحد على طوله: ‏||w₁|| = √2 و||w₂|| = √(0.25 + 0.25 + 1) = √1.5.`,
      }
    ],
  },

  'linear-algebra/c5': {
    summaryAr: `# المتسلسلات ومتسلسلات القوى

## 1. المتسلسلة والمجاميع الجزئية والتقارب

الـ **series** هو مجموع حدود متتابعة:

    Σ aₙ = a₁ + a₂ + a₃ + …

مجموع أول n حدود هو الـ **partial sum** ‏Sₙ = a₁ + a₂ + … + aₙ. الـ series **بيتقارب (converges)** لما المجاميع الجزئية تقرب لنهاية محدودة:

    lim (n → ∞) Sₙ = S

وساعتها S بيكون مجموع الـ series. ولو النهاية مش موجودة أو لا نهائية، الـ series **بيتباعد (diverges)**.

نتيجة أولى مهمة: لو الـ series اتقارب فلازم حدوده تروح للصفر. ولو aₙ مش رايحة لـ 0 فالـ series بيتباعد — ده الـ **n-th term test** (القسم 5).

## 2. المتسلسلة الهندسية (Geometric Series)

الـ **geometric series** ليها نسبة ثابتة r بين كل حدين متتاليين:

    a + ar + ar² + ar³ + …

- لو |r| < 1 بتتقارب، ومجموعها a / (1 − r).
- لو |r| ≥ 1 بتتباعد (الحدود مش بتنكمش للصفر).

مثلًا: ‏1 + 1/2 + 1/4 + … فيها a = 1 وr = 1/2، فالمجموع 1 / (1 − 1/2) = 2. والمتسلسلة 1 + 2 + 3 + 4 + … بتتباعد لأن حدودها بتكبر.

وأشهر حالة خاصة بترجع تظهر كـ power series في القسم 7: ‏1 + x + x² + … = 1 / (1 − x) عند |x| < 1.

## 3. المتسلسلة التوافقية والـ p-series

الـ **harmonic series** بتتباعد رغم إن حدودها بتنقص وتروح للصفر:

    Σ 1/n = 1 + 1/2 + 1/3 + 1/4 + …

البرهان بالتجميع: ‏1/2 + 1/3 + 1/4 > ‏3 × (1/4)، والأربعة حدود اللي بعدها أكبر من 4 × (1/8)، وهكذا. كل مجموعة بتضيف 1/2 على الأقل، وعدد لا نهائي من المجموعات بيدي مجموع بلا حدود. أول خمسة مجاميع جزئية بتجمع لحوالي 2.2833، والمجموع الكلي بيكبر بلا حدود.

الـ **p-series** هي Σ 1/nᵖ:

| p | السلوك |
|---|---|
| p > 1 | بتتقارب |
| p ≤ 1 | بتتباعد (وبتشمل الـ harmonic series عند p = 1) |

متسلسلة مربعات العكس Σ 1/n² (‏p = 2) بتتقارب للقيمة المشهورة π²/6 ≈ 1.6449؛ ومجموعها الجزئي لحد n = 4 حوالي 1.4236 أصلًا.

## 4. المتسلسلات المتناوبة: التقارب المطلق والشرطي

الـ **alternating series** بتغيّر إشارتها كل حد، زي الـ alternating harmonic series:

    Σ (−1)ⁿ⁺¹ / n = 1 − 1/2 + 1/3 − 1/4 + …

هي بتتقارب (لـ ln 2) باختبار الـ alternating series في القسم 5، لكن متسلسلة القيم المطلقة هي الـ harmonic series المتباعدة. المتسلسلة دي **conditionally convergent**.

- **Absolutely convergent:** ‏Σ |aₙ| بتتقارب. وده أقوى وبيستلزم دايمًا تقارب Σ aₙ.
- **Conditionally convergent:** ‏Σ aₙ بتتقارب لكن Σ |aₙ| بتتباعد.

الـ alternating harmonic series هي المثال القياسي للتقارب الشرطي؛ أما متسلسلة مربعات العكس فبتتقارب مطلقًا لأن كل حدودها موجبة وهي متقاربة.

## 5. اختبارات التقارب

| الاختبار | القاعدة | النتيجة |
|---|---|---|
| n-th term | ‏lim aₙ ≠ 0 (أو مش موجودة) | بتتباعد |
| Ratio | ‏L = lim |aₙ₊₁ / aₙ| < 1 | بتتقارب مطلقًا |
| Ratio | ‏L > 1 | بتتباعد |
| Ratio | ‏L = 1 | غير حاسمة (inconclusive) |
| Root | ‏L = lim |aₙ|^(1/n) < 1 (أو > 1) | بتتقارب مطلقًا (أو بتتباعد) |
| Comparison | ‏0 ≤ aₙ ≤ bₙ وΣ bₙ متقاربة | Σ aₙ متقاربة |
| Integral | f موجبة ومستمرة ومتناقصة | Σ f(n) والـ ∫ f ليهم نفس السلوك |
| Alternating | الحدود بتنقص في المقدار وتروح لـ 0 | الـ series بتتقارب |

اختبار الـ ratio عند L = 1 **غير حاسم**، مش معناه تباعد: الـ harmonic series (‏L = 1 وبتتباعد) وΣ 1/n² (‏L = 1 وبتتقارب) بيورجوك ليه محتاج اختبار تاني. مثال الـ integral test: ‏Σ 1/n² بتتقارب لأن ∫ من 1 ل∞ لـ dx/x² = 1 محدودة.

## 6. أمثلة محلولة على الاختبارات

اختبر Σ n / 2ⁿ باختبار الـ ratio:

    |aₙ₊₁ / aₙ| = ((n + 1)/2ⁿ⁺¹) / (n / 2ⁿ) = (n + 1) / (2n) → 1/2 < 1

إذن الـ series بتتقارب (مطلقًا). واختبر Σ nⁿ / n! بنفس الطريقة: النسبة بتروح لـ e > 1، فهي بتتباعد.

واختبر Σ 1/(n² + 1) بالمقارنة مع Σ 1/n²: بما إن 0 ≤ 1/(n² + 1) ≤ 1/n² والـ p-series عند p = 2 متقاربة، فالمتسلسلة بتاعتنا متقاربة.

## 7. متسلسلات القوى: المركز ونصف قطر التقارب

الـ **power series** مجموع لا نهائي بالشكل:

    Σ aₙ (x − c)ⁿ = a₀ + a₁(x − c) + a₂(x − c)² + …

- c هو **مركز** الـ series.
- الـ series بتتقارب مطلقًا عند |x − c| < R وبتتباعد عند |x − c| > R.
- R هو **radius of convergence**؛ وممكن يكون 0 أو عدد موجب أو ∞.
- عند الطرفين |x − c| = R الـ series ممكن تتقارب أو تتباعد — افحصهم منفصلين حدًا بحد.

نصف القطر بيتلاقى باختبار الـ ratio على |aₙ₊₁(x − c)ⁿ⁺¹| / |aₙ(x − c)ⁿ|: شرط |ratio| < 1 بيديك الفترة |x − c| < R.

## 8. أمثلة محلولة على نصف القطر

مثال أ: ‏Σ (x − 2)ⁿ / n!. نسبة الحدود المتتالية مقدارها |x − 2| / (n + 1)، ودي بتروح لـ 0 لأي x ثابت. إذن L = 0 < 1 دايمًا: الـ series بتتقارب عند **كل** x حقيقي، وR = ∞.

مثال ب: ‏Σ xⁿ. النسبة هي |x|، فبتتقارب بالظبط عند |x| < 1: ‏R = 1، والمركز 0، والطرفان x = ±1 بيتباعدوا (في الأول 1 + 1 + 1 + … الحدود مش بتنكمش، وفي التاني 1 − 1 + 1 − 1 + … تهتز — وعند فحص طرف الـ power series بتختبر المتسلسلة العددية الناتجة مباشرة).

مثال ج: ‏Σ (x − 1)ⁿ / n. النسبة بتروح لـ |x − 1|، إذن R = 1. عند x = 2 الـ series بتبقى الـ harmonic series المتباعدة؛ وعند x = 0 بتبقى الـ alternating harmonic series اللي بتتقارب. فترة التقارب: [0, 2).

## 9. فخاخ الامتحان

- إن الحدود تروح للصفر **شرط لازم مش كفاية**: الـ harmonic series هي المثال المضاد.
- اختبار الـ ratio عند L = 1 ما بيحسمش حاجة — ممنوع تكتب "بتتباعد" عند L = 1.
- الـ power series عمرها ما بتتقارب برا نصف قطرها: ‏|x − c| > R دايمًا تباعد.
- الطرفان x = c ± R بيتحققوا منفصلين؛ متخمنش.
- ‏Σ 1/n توافقي **ومتباعدة**؛ وΣ 1/n² بتتقارب لـ π²/6؛ متبدّلهمش.
- اختبار الـ alternating محتاج الحدود تنقص وتروح لـ 0 **في المقدار المطلق**.
- التقارب المطلق بيستلزم التقارب، لكن التقارب لوحده ممكن يكون شرطيًا بس.
- إن Σ aₙ تتباعد، ده لوحده مش بيخلي Σ |aₙ| تتباعد أو تتقارب — افحص منفصلًا.`,
    examples: [
      {
        title: "Ratio test on Σ n/2ⁿ",
        kind: 'problem',
        caption: "Compute L and conclude absolute convergence.",
        captionAr: "احسب L واستنتج التقارب المطلق.",
        solution: `Let aₙ = n/2ⁿ. The ratio of successive terms is:

    |aₙ₊₁/aₙ| = ((n + 1)/2ⁿ⁺¹) / (n/2ⁿ) = (n + 1)/(2n)

As n → ∞ this tends to 1/2. Since L = 1/2 < 1, the ratio test gives absolute convergence.

Contrast with Σ nⁿ/n!: there the ratio tends to e > 1, so that series diverges. And contrast with Σ 1/n², where L = 1: the ratio test is inconclusive there, and the p-series rule (p = 2 > 1) is what proves convergence.`,
        solutionAr: `خد aₙ = n/2ⁿ. نسبة الحدود المتتالية هي:

    |aₙ₊₁/aₙ| = ((n + 1)/2ⁿ⁺¹) / (n/2ⁿ) = (n + 1)/(2n)

ومع n → ∞ دي بتروح لـ 1/2. وبما إن L = 1/2 < 1، فاختبار الـ ratio بيدي تقاربًا مطلقًا.

وقارن ده بـ Σ nⁿ/n!: هناك النسبة بتروح لـ e > 1، فالمتسلسلة دي بتتباعد. وقارن كمان بـ Σ 1/n² حيث L = 1: اختبار الـ ratio غير حاسم هناك، وقاعدة الـ p-series ‏(p = 2 > 1) هي اللي بتثبت التقارب.`,
      },
      {
        title: "Radius and interval of Σ (x − 1)ⁿ/n",
        kind: 'problem',
        caption: "Ratio test on the general term, then check both endpoints.",
        captionAr: "اختبار الـ ratio على الحد العام، وبعدين افحص الطرفين.",
        solution: `Let aₙ(x) = (x − 1)ⁿ/n. The ratio of successive terms is |(x − 1)/(n + 1)| · (n/|x − 1|)... in magnitude it simplifies to |x − 1| · n/(n + 1), which tends to L = |x − 1|.

- L < 1 ⟺ |x − 1| < 1: converges absolutely, so R = 1.
- L > 1 ⟺ |x − 1| > 1: diverges.

Endpoints, checked separately:
- x = 2: the series is Σ 1/n, the harmonic series — diverges.
- x = 0: the series is Σ (−1)ⁿ/n, the alternating harmonic series — converges.

Radius of convergence R = 1, interval of convergence [0, 2).`,
        solutionAr: `خد aₙ(x) = (x − 1)ⁿ/n. نسبة الحدود المتتالية في المقدار بتبسط لـ |x − 1| · n/(n + 1)، ودي بتروح لـ L = |x − 1|.

- ‏L < 1 ⟺ |x − 1| < 1: بتتقارب مطلقًا، إذن R = 1.
- ‏L > 1 ⟺ |x − 1| > 1: بتتباعد.

الطرفان، بيتحققوا منفصلين:
- ‏x = 2: الـ series بتبقى Σ 1/n، الـ harmonic series — بتتباعد.
- ‏x = 0: الـ series بتبقى Σ (−1)ⁿ/n، الـ alternating harmonic series — بتتقارب.

نصف قطر التقارب R = 1، وفترة التقارب [0, 2).`,
      }
    ],
  },

  'linear-algebra/c6': {
    summaryAr: `# متسلسلات فورييه

## 1. الـ Trigonometric Polynomials

الـ **trigonometric polynomial** من الدرجة N هو مجموع محدود من الـ sines والـ cosines لحد التردد N:

    P(x) = a₀/2 + Σ (aₙ cos nx + bₙ sin nx),   n = 1 … N

مثلًا P₂(x) = 1 + 2cos x + 3sin x + 4cos 2x + 5sin 2x هو trigonometric polynomial من الدرجة 2 (بنكتبه a₀/2 كواحد). وهو بيقرّب دالة دورها 2π. أما الـ **trigonometric series** فهي نفس المجموع لكن مسموح يمتد للانهاية؛ والـ Fourier series هي الـ trigonometric series اللي معاملاتها بتيجي من الدالة نفسها (القسم 2).

## 2. الـ Fourier Series لدالة دورها 2π

لدالة f معرّفة على [−π, π] وممتدة دوريًا بدور 2π، الـ Fourier series هي:

    f(x) ~ a₀/2 + Σ (aₙ cos nx + bₙ sin nx),   n = 1, 2, …

بالمعاملات (والاصطلاح ده مستخدم في كل الفصل):

    a₀ = (1/π) ∫ f(x) dx,   aₙ = (1/π) ∫ f(x) cos(nx) dx,   bₙ = (1/π) ∫ f(x) sin(nx) dx

حيث كل تكامل من −π لπ. بعض الكتب بتمتص الـ 1/2 في a₀؛ هنا a₀/2 هو الحد الثابت، فلما f(x) = 1 هتبقى الـ series هي الحد الثابت 1 وبس.

## 3. الدوال الزوجية والفردية

| نوع الدالة | التعريف | المعاملات |
|---|---|---|
| **Even** | ‏f(−x) = f(x) | ‏bₙ = 0 لكل n؛ حدود cosine وبس (وa₀/2) |
| **Odd** | ‏f(−x) = −f(x) | ‏a₀ = aₙ = 0 لكل n؛ حدود sine وبس |

فحص الـ parity الأول بيقلل شغل التكامل للنص وبيشيل عائلات كاملة من الحدود. الـ sine-only series معناها إن الدالة فردية؛ والـ cosine-only series معناها إنها زوجية.

## 4. مثال محلول: ‏f(x) = x على [−π, π]

‏f(x) = x فردية، إذن a₀ = aₙ = 0. ولحساب معاملات الـ sine:

    bₙ = (1/π) ∫ x sin(nx) dx = 2(−1)ⁿ⁺¹ / n

إذن

    x ~ Σ 2(−1)ⁿ⁺¹ sin(nx) / n = 2[ sin x − sin(2x)/2 + sin(3x)/3 − … ]

## 5. مثال محلول: ‏f(x) = x² على [−π, π]

‏f(x) = x² زوجية، إذن كل bₙ = 0. احسب a₀ = (1/π) ∫ x² dx = 2π²/3، فالحد الثابت a₀/2 = π²/3، و:

    aₙ = (1/π) ∫ x² cos(nx) dx = 4(−1)ⁿ / n²

إذن

    x² ~ π²/3 + Σ 4(−1)ⁿ cos(nx) / n²

حدود cosine بس، زي ما الـ parity بيتنبأ بالظبط.

## 6. متسلسلات الـ Sine والـ Cosine على [0, π]

على [0, π] (أو [0, L]) بتختار امتداد وبتحتفظ بعائلة واحدة:

| الـ Series | الامتداد | الصورة | المعامل |
|---|---|---|---|
| **Sine series** | الامتداد الفردي (odd extension) | ‏Σ bₙ sin(nx) | ‏bₙ = (2/π) ∫₀^π f(x) sin(nx) dx |
| **Cosine series** | الامتداد الزوجي (even extension) | ‏a₀/2 + Σ aₙ cos(nx) | ‏aₙ = (2/π) ∫₀^π f(x) cos(nx) dx |

يعني الـ sine series بتستخدم للـ **odd extension** والـ cosine series للـ **even extension** — والورقة بتمتحن دي بالظبط. مثال: ‏f(x) = x على [0, π] بالامتداد الفردي بيدي نفس الـ sine series بتاعة القسم 4، لأن الامتداد الفردي لـ x من [0, π] على [−π, π] هو x نفسها.

## 7. دوال الدور 2L، على [−L, L]

لدالة دورها 2L على [−L, L]، عوّض عن nx بـ nπx/L:

    f(x) ~ a₀/2 + Σ [aₙ cos(nπx/L) + bₙ sin(nπx/L)]

    a₀ = (1/L) ∫ f dx,  aₙ = (1/L) ∫ f(x) cos(nπx/L) dx,  bₙ = (1/L) ∫ f(x) sin(nπx/L) dx

والتكاملات من −L لـ L. مثال: ‏f(x) = x على [−L, L] فردية، وbₙ = 2L(−1)ⁿ⁺¹ / (nπ)، إذن:

    x ~ Σ [2L(−1)ⁿ⁺¹ / (nπ)] sin(nπx/L)

ولو حطيت L = π هترجع للقسم 4.

## 8. فترات اعتباطية [a, b]

لدالة f على [a, b] طولها 2L = b − a، ومركزها m = (a + b)/2:

1. ازح المتغير: حط t = x − m، فالفترة بتبقى [−L, L] في t.
2. أعد كتابة الدالة بدلالة t (مثلًا f(x) = x على [0, 2] بتبقى t + 1 مع t في [−1, 1]).
3. احسب a₀ وaₙ وbₙ بصيغ [−L, L] في القسم 7، وبعدين عوّض بـ t تاني.

مثال مختصر: ‏f(x) = x على [0, 2] ليها L = 1 وt = x − 1، إذن f = t + 1 على [−1, 1]. الجزء الثابت بيدي 1، والجزء الفردي t بيدي Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπt). إذن x ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπ(x − 1)) على [0, 2].

## 9. تقارب الـ Fourier Series

الـ Fourier series ممكن تمثل دوال **piecewise continuous** (piecewise smooth)، مش الدوال المستمرة أو القابلة للاشتقاق بس — بما فيها الدوال اللي فيها jump discontinuities.

- عند نقطة f مستمرة عندها، الـ series بتتقارب لـ f(x).
- عند jump discontinuity، بتتقارب لـ **midpoint** بين النهايتين اليسرى واليمنى، ‏(f(x⁺) + f(x⁻)) / 2.
- عند الطرفين بتتقارب لـ midpoint امتدادها الدوري، وهو نفس قانون الـ midpoint.

يعني "الـ Fourier series بتتقارب لـ f في كل حتة" غلط للدوال المتقطعة، و"بتتقارب للـ midpoint عند القفزات" هي الجملة الصح.

## 10. فخاخ الامتحان

- الدالة الـ even → حدود cosine بس؛ الـ odd → حدود sine بس. الـ sine series للـ odd **extensions**، والـ cosine series للـ even extensions.
- الحد الثابت هنا a₀/2 مع a₀ = (1/π) ∫ f — اتأكد الاصطلاح اللي السؤال مستخدمه قبل ما تكتب المعاملات.
- الدالة الدورية 2π بتتمثل بـ cos(nx) وsin(nx)؛ ودالة الدور 2L محتاج cos(nπx/L) وsin(nπx/L).
- الـ Fourier series بتمثل الدوال الـ piecewise continuous؛ الاشتقاق مش مطلوب.
- عند القفزات الـ series بتجمع للـ midpoint، مش لقيمة أي ناحية.
- الـ trigonometric polynomial مجموع **محدود** من sines وcosines؛ أما الـ Fourier series فهي لا نهائية.
- ‏f(x) = x على [−π, π] ليها حدود sine بس؛ وf(x) = x² ليها حدود cosine بس (بالإضافة لـ π²/3).`,
    examples: [
      {
        title: "Fourier series of f(x) = x on [−π, π]",
        kind: 'problem',
        caption: "Odd function: sine coefficients only.",
        captionAr: "دالة فردية: معاملات sine وبس.",
        solution: `f(x) = x is odd, so a₀ = aₙ = 0 for every n. The sine coefficients are:

    bₙ = (1/π) ∫₋π^π x sin(nx) dx = 2(−1)ⁿ⁺¹/n

(evaluate the integral: ∫ x sin(nx) dx from −π to π equals 2π(−1)ⁿ⁺¹/n, and dividing by π gives the value above).

Therefore:

    x ~ Σ 2(−1)ⁿ⁺¹ sin(nx)/n = 2[ sin x − sin(2x)/2 + sin(3x)/3 − sin(4x)/4 + … ]

At x = π the series sums to 0, the midpoint of the jump of the periodic extension (f jumps from π to −π), which illustrates the midpoint rule of Section 9.`,
        solutionAr: `‏f(x) = x فردية، إذن a₀ = aₙ = 0 لكل n. ومعاملات الـ sine هي:

    bₙ = (1/π) ∫₋π^π x sin(nx) dx = 2(−1)ⁿ⁺¹/n

(احسب التكامل: ∫ x sin(nx) dx من −π لـ π بيساوي 2π(−1)ⁿ⁺¹/n، والقسمة على π بتدي القيمة اللي فوق).

إذن:

    x ~ Σ 2(−1)ⁿ⁺¹ sin(nx)/n = 2[ sin x − sin(2x)/2 + sin(3x)/3 − sin(4x)/4 + … ]

عند x = π الـ series بتجمع لـ 0، وهو midpoint القفزة في الامتداد الدوري (‏f بتقفز من π لـ −π)، وده بيورّي قاعدة الـ midpoint في القسم 9.`,
      },
      {
        title: "Fourier series of f(x) = x on [0, 2] by shifting",
        kind: 'problem',
        caption: "Shift to [−1, 1] with t = x − 1, then use period 2L.",
        captionAr: "ازح لـ [−1, 1] بـ t = x − 1، وبعدين استخدم الدور 2L.",
        solution: `The interval [0, 2] has length 2, so 2L = 2 and L = 1, with centre m = 1. Put t = x − 1, so t runs over [−1, 1] and f(x) = x becomes t + 1 as a function of t.

- The constant part 1 contributes a₀/2 = 1.
- The odd part t on [−1, 1] has sine coefficients bₙ = 2(−1)ⁿ⁺¹/(nπ) by the period-2L formula with L = 1.

So in t: f ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπt). Substituting t = x − 1 back:

    x ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπ(x − 1))   on [0, 2]

The shift method turns any [a, b] into the standard [−L, L] formulas.`,
        solutionAr: `الفترة [0, 2] طولها 2، إذن 2L = 2 وL = 1، والمركز m = 1. حط t = x − 1، فـ t بيمشي على [−1, 1] وf(x) = x بتبقى t + 1 كدالة في t.

- الجزء الثابت 1 بيساهم بـ a₀/2 = 1.
- الجزء الفردي t على [−1, 1] معاملات الـ sine بتاعته bₙ = 2(−1)ⁿ⁺¹/(nπ) بصيغة الدور 2L مع L = 1.

إذن في t: ‏f ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπt). وبالتعويض بـ t = x − 1 تاني:

    x ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπ(x − 1))   على [0, 2]

طريقة الإزاحة بتحوّل أي [a, b] لصيغ [−L, L] القياسية.`,
      }
    ],
  },
}
