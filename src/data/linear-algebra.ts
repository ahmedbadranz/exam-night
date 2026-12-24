import type { Subject } from '../types'

export const linearAlgebra: Subject = {
  id: 'linear-algebra',
  name: 'Linear Algebra',
  nameAr: 'الجبر الخطي',
  code: 'BS-201',
  tagline: 'Linear systems, matrices, determinants, eigenvalues, series and Fourier series.',
  taglineAr: 'النظم الخطية والمصفوفات والمحددات والقيم الذاتية والمتسلسلات وفورييه.',
  description:
    'A focused exam-night guide to Linear Algebra: solving linear systems, matrix algebra and inverses, subspaces and rank, determinants, eigenvalues and diagonalization, inner products and orthogonality, series and power series, and Fourier series — plus exam-style questions and a matrix calculator.',
  descriptionAr:
    'مراجعة مركّزة للجبر الخطي: حل النظم الخطية وجبر المصفوفات والمعكوس والفضاءات الجزئية والرتبة والمحددات وخواصها — مع أسئلة على نمط الامتحان وحاسبة للمصفوفات.',
  color: '#6d3fc4',
  soft: '#f1ebff',
  icon: 'sigma',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Linear Equations and Systems
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Linear Equations and Systems',
      subtitle: 'Augmented matrices, row reduction, REF/RREF and solution cases',
      summary: `
# Linear Equations and Systems

## 1. Linear equations

A **linear equation** in the variables x1, x2, …, xn has the form:

    a1x1 + a2x2 + … + anxn = b

- Each variable appears to the **first power** only.
- No products of variables, no roots, no trig functions.
- A **system** is a collection of one or more linear equations using the same variables.
- A **solution** is a tuple of values that satisfies **every** equation at once.

**Geometric meaning**

- One equation in two variables → a **line** in the plane.
- Two equations in two variables → the **intersection** of two lines.
- Three equations in three variables → the intersection of three planes.

## 2. Matrix form

The system

    a11x1 + a12x2 = b1
    a21x1 + a22x2 = b2

can be written as **Ax = b**, where A is the **coefficient matrix**, x is the column of variables, and b is the **constant vector**.

The **augmented matrix** [A | b] keeps the coefficients and constants together:

    [ a11 a12 | b1 ]
    [ a21 a22 | b2 ]

## 3. Elementary row operations

These operations do **not** change the solution set:

1. **Swap** two rows: Ri ↔ Rj.
2. **Multiply** a row by a non-zero scalar: Ri → k·Ri, k ≠ 0.
3. **Add a multiple** of one row to another: Ri → Ri + k·Rj.

Use them to eliminate variables and reach a triangular (echelon) form.

## 4. REF and RREF

**Row Echelon Form (REF)**

- All non-zero rows are above any all-zero rows.
- The **leading entry** (first non-zero) of each row is to the right of the leading entry of the row above.
- Entries below a leading entry are zero.

**Reduced Row Echelon Form (RREF)** — REF plus:

- Every leading entry is **1**.
- Every leading entry is the **only non-zero** entry in its column.

| REF | RREF |
|---|---|
| Staircase pattern | Staircase with leading 1s |
| Zeros below pivots | Zeros above and below pivots |
| Fast for back-substitution | Gives the solution directly |

## 5. Gaussian vs Gauss-Jordan elimination

- **Gaussian elimination** → REF, then **back-substitution**.
- **Gauss-Jordan elimination** → RREF, so the solution is read directly.

Both use only elementary row operations, so both preserve the solution set.

## 6. The three possible outcomes

For a system Ax = b, exactly one of these is true:

| Case | What you see in the echelon form | Solution |
|---|---|---|
| **Unique solution** | A pivot in every variable column, no contradictory row | Exactly one |
| **Infinitely many** | Fewer pivots than variables; at least one **free variable** | Parametric family |
| **No solution** | A row of the form [0 0 … 0 | c] with c ≠ 0 | Inconsistent |

A **free variable** is a variable whose column has no pivot; assign it a parameter (for example t) and express the others in terms of it.

> **Exam rule:** number of pivots = number of basic variables. Free variables = total variables − pivots.

## 7. Homogeneous systems

A system is **homogeneous** when **b = 0**: Ax = 0.

- It is **always consistent** — x = 0 (the trivial solution) always works.
- If there are **more variables than equations**, there are automatically **infinitely many** solutions (non-trivial solutions exist).
- The solution set of a homogeneous system is a **subspace** (it contains 0 and is closed under addition and scalar multiplication).

For a non-homogeneous system, the general solution has the form:

    x = p + xh

where p is one particular solution and xh is the general solution of the homogeneous system Ax = 0.

## 8. Vectors and linear combinations

A **linear combination** of vectors v1, …, vk is:

    c1v1 + c2v2 + … + ckvk

for scalars c1, …, ck.

- Asking whether b is a linear combination of the columns of A is the same as asking whether **Ax = b is consistent**.
- The **span** of a set of vectors is the set of all their linear combinations.

## 9. Worked example

Solve:

    x + 2y = 5
    3x + 4y = 11

Augmented matrix:

    [ 1 2 | 5 ]
    [ 3 4 | 11 ]

R2 → R2 − 3R1:

    [ 1 2 |  5 ]
    [ 0 −2 | −4 ]

Back-substitution: −2y = −4 → y = 2; then x + 4 = 5 → x = 1.

**Solution: (1, 2).**

## 10. Rank and the consistency theorem

The **rank** of a matrix is the number of pivots in its echelon form, which equals the number of linearly independent rows (and columns).

For a system of **m equations in n variables**, compare:

- **rank(A)** — pivots in the coefficient part.
- **rank([A | b])** — pivots in the whole augmented matrix.

| Condition | Conclusion |
|---|---|
| rank(A) **<** rank([A \| b]) | **Inconsistent** — no solution |
| rank(A) **=** rank([A \| b]) **= n** | **Unique** solution |
| rank(A) **=** rank([A \| b]) **< n** | **Infinitely many** solutions, with **n − rank** free variables |

A pivot appearing in the **constant column** is exactly the contradictory row \`[0 … 0 | c]\`, \`c ≠ 0\`. That is why rank([A | b]) jumps above rank(A) in the inconsistent case.

**Consequences worth memorising:**

- More variables than equations (\`n > m\`) means at most \`m\` pivots, so there are at least \`n − m\` free variables. A consistent system in that case therefore has **infinitely many** solutions — never exactly one.
- A **square** system \`n × n\` has a unique solution **iff** rank(A) = n (the matrix is invertible, det A ≠ 0).
- Every **homogeneous** system with more variables than equations has non-trivial solutions, because rank(A) ≤ m < n.

## 11. Worked example: infinitely many solutions

Solve:

    x + 2y + z = 4
    2x + 4y + 2z = 8

The second equation is exactly twice the first, so it adds no information. In the augmented matrix, R2 → R2 − 2R1:

    [ 1 2 1 | 4 ]
    [ 0 0 0 | 0 ]

There is **one pivot** and **three variables**, so there are \`3 − 1 = 2\` free variables. Let \`y = s\` and \`z = t\`. From the first row:

    x = 4 − 2s − t

The general solution is:

    (x, y, z) = (4, 0, 0) + s(−2, 1, 0) + t(−1, 0, 1)

The first vector is one **particular solution**; the other two span the solution set of the homogeneous system. The solution set is a **plane** in 3D, not a single point.

## 12. Worked example: no solution and a geometric check

Solve:

    x + y = 2
    x + y = 5

The augmented matrix:

    [ 1 1 | 2 ]
    [ 1 1 | 5 ]

R2 → R2 − R1 gives \`[0 0 | 3]\`, which says \`0 = 3\` — impossible. Here rank(A) = 1 but rank([A | b]) = 2, so the system is **inconsistent**. Geometrically the two equations describe **parallel lines** that never meet.

In 3D, three planes can be inconsistent in two ways: two parallel planes, or three planes that pairwise intersect along three different parallel lines (a triangular "prism" with no common point). Row reduction distinguishes these without any drawing.

## 13. Choosing a solving strategy

| Situation | Fastest approach |
|---|---|
| 2 × 2 system | Substitution or Cramer's rule; check det A ≠ 0 |
| 3 × 3 or larger, unique solution wanted | Gaussian elimination + back-substitution |
| Need the full solution set or free variables | Gauss-Jordan to RREF |
| Many right-hand sides with the same A | Compute A⁻¹ once, or factor A (LU) |
| Theoretical question about number of solutions | Compare ranks; do not solve |

Row reduction is **O(n³)** arithmetic operations for an n × n matrix, which is why large systems use specialised numerical methods rather than hand elimination.

## 14. Exam traps

- **REF is not RREF.** Back-substitution works on REF; the solution is read directly only from RREF.
- Multiplying a row by **zero** is **not** an elementary row operation — it destroys information.
- **rank(A) = rank([A | b])** is required for consistency; equality alone does not give uniqueness.
- A **free variable** is one whose **column** has no pivot, not a variable that is allowed to be zero.
- **Homogeneous systems are always consistent**, but that does not mean every non-homogeneous system is.
- "n equations in n unknowns" does **not** guarantee a unique solution; the determinant or rank must be checked.
- The number of solutions is **not** changed by elementary row operations, so you may stop as soon as the pattern is clear.
`,
      keyTerms: [
        { term: 'Linear equation', definition: 'An equation in which every variable appears to the first power, with no products of variables.' },
        { term: 'System of linear equations', definition: 'A set of linear equations that must be satisfied simultaneously.' },
        { term: 'Augmented matrix', definition: 'The coefficient matrix with the constant vector appended as an extra column: [A | b].' },
        { term: 'Elementary row operation', definition: 'Row swap, row scaling by a non-zero constant, or adding a multiple of one row to another.' },
        { term: 'REF', definition: 'Row Echelon Form — staircase form with zeros below each leading entry.' },
        { term: 'RREF', definition: 'Reduced Row Echelon Form — REF with leading 1s and zeros above and below each pivot.' },
        { term: 'Pivot', definition: 'The first non-zero entry in a row of an echelon form; it identifies a basic variable.' },
        { term: 'Free variable', definition: 'A variable whose column has no pivot; it can be assigned a parameter.' },
        { term: 'Consistent system', definition: 'A system that has at least one solution.' },
        { term: 'Homogeneous system', definition: 'A system of the form Ax = 0; it always has the trivial solution.' },
        { term: 'Linear combination', definition: 'A sum c1v1 + … + ckvk of vectors multiplied by scalars.' },
      ],
      formulas: [
        { label: 'Matrix form', expr: 'Ax = b' },
        { label: 'Basic vs free variables', expr: 'basic = pivots, free = n − pivots' },
        { label: 'Homogeneous solution', expr: 'Ax = 0 always consistent (x = 0)' },
        { label: 'Non-homogeneous general solution', expr: 'x = p + xh' },
      ],
      hintsAr: [
        { title: 'إزاي تعرف عدد الحلول بسرعة', body: 'بعد ما توصل للـ echelon form: لو لقيت صف زي [0 0 0 | رقم مش صفر] يبقى مفيش حل. لو كل المتغيرات ليها pivot يبقى حل وحيد. لو فيه متغير من غير pivot يبقى فيه free variable والحلول لانهائية.' },
        { title: 'العمليات المسموحة', body: 'مسموح تبدّل صفوف، تضرب صف في رقم مش صفر، أو تجمع مضاعف من صف على صف تاني. ممنوع تضرب صف في صفر أو تجمع صفين في صف واحد من غير ما تحافظ على التاني.' },
        { title: 'النظام المتجانس', body: 'Ax = 0 دايمًا فيه حل x = 0 (trivial). لو عدد المتغيرات أكبر من عدد المعادلات، لازم يبقى فيه حلول غير صفرية (non-trivial) — دي نقطة بتتكرر في الامتحانات.' },
      ],
      questions: [
        {
          id: 'la-c1-q1',
          type: 'mcq',
          prompt: 'Which of the following is a linear equation?',
          options: ['x² + y = 3', '2x − 5y = 7', 'xy = 4', '√x + y = 1'],
          answer: 1,
          explanation: 'A linear equation has every variable to the first power with no products. x², xy and √x are non-linear.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q2',
          type: 'mcq',
          prompt: 'The augmented matrix of a system contains:',
          options: [
            'Only the coefficients',
            'The coefficients and the constants',
            'Only the constants',
            'The variables and their powers',
          ],
          answer: 1,
          explanation: 'The augmented matrix [A | b] appends the constant vector b as an extra column to the coefficient matrix.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q3',
          type: 'mcq',
          prompt: 'Which operation is NOT an elementary row operation?',
          options: [
            'Swapping two rows',
            'Multiplying a row by a non-zero constant',
            'Adding a multiple of one row to another',
            'Multiplying a row by zero',
          ],
          answer: 3,
          explanation: 'Multiplying a row by zero destroys information and changes the solution set, so it is not allowed.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q4',
          type: 'mcq',
          prompt: 'A row of the form [0 0 0 | 5] in an echelon form means the system has:',
          options: ['A unique solution', 'Infinitely many solutions', 'No solution', 'Exactly two solutions'],
          answer: 2,
          explanation: 'The row represents 0 = 5, a contradiction, so the system is inconsistent and has no solution.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q5',
          type: 'mcq',
          prompt: 'If a system has 4 variables and 3 pivots, how many free variables are there?',
          options: ['0', '1', '3', '4'],
          answer: 1,
          explanation: 'Free variables = total variables − pivots = 4 − 3 = 1, so the system has infinitely many solutions (if consistent).',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q6',
          type: 'mcq',
          prompt: 'A homogeneous system Ax = 0 is:',
          options: [
            'Always inconsistent',
            'Always consistent, because x = 0 is a solution',
            'Consistent only if A is invertible',
            'Solvable only with a unique solution',
          ],
          answer: 1,
          explanation: 'The zero vector always satisfies Ax = 0, so a homogeneous system always has at least the trivial solution.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q7',
          type: 'mcq',
          prompt: 'A homogeneous system with more variables than equations:',
          options: [
            'Has only the trivial solution',
            'Has infinitely many solutions',
            'Is always inconsistent',
            'Has exactly one non-zero solution',
          ],
          answer: 1,
          explanation: 'There cannot be a pivot in every column, so at least one free variable exists and non-trivial solutions appear.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q8',
          type: 'mcq',
          prompt: 'Gauss-Jordan elimination differs from Gaussian elimination because it:',
          options: [
            'Stops at REF and uses back-substitution',
            'Continues to RREF, eliminating above the pivots too',
            'Only works on square matrices',
            'Avoids row swaps completely',
          ],
          answer: 1,
          explanation: 'Gauss-Jordan continues until every pivot is 1 and every other entry in a pivot column is 0, so the solution is read directly.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q9',
          type: 'mcq',
          prompt: 'In RREF, every leading entry must be:',
          options: ['0', '1', 'Any non-zero number', 'Equal to the constant term'],
          answer: 1,
          explanation: 'By definition each pivot in RREF is 1 and is the only non-zero entry in its column.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q10',
          type: 'mcq',
          prompt: 'The system x + y = 2, 2x + 2y = 4 has:',
          options: ['No solution', 'A unique solution', 'Infinitely many solutions', 'Exactly two solutions'],
          answer: 2,
          explanation: 'The second equation is twice the first, so the rows are dependent. One pivot for two variables leaves a free variable.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q11',
          type: 'mcq',
          prompt: 'A linear combination of vectors v1 and v2 has the form:',
          options: ['v1 · v2', 'c1v1 + c2v2', 'v1 × v2', 'v1 / v2'],
          answer: 1,
          explanation: 'A linear combination multiplies each vector by a scalar and adds the results.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q12',
          type: 'mcq',
          prompt: 'Asking whether b is a linear combination of the columns of A is equivalent to asking whether:',
          options: ['A is square', 'Ax = b is consistent', 'det(A) = 0', 'A has a zero row'],
          answer: 1,
          explanation: 'Ax = b expresses b as a linear combination of the columns of A, with x giving the coefficients.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q13',
          type: 'mcq',
          prompt: 'The general solution of a consistent non-homogeneous system can be written as:',
          options: ['x = xh only', 'x = p + xh', 'x = 0', 'x = A − b'],
          answer: 1,
          explanation: 'p is one particular solution and xh is the general solution of the associated homogeneous system.',
          difficulty: 'hard',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q14',
          type: 'tf',
          prompt: 'Elementary row operations can change the solution set of a linear system.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'They are reversible and preserve the solution set; that is why elimination is valid.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q15',
          type: 'tf',
          prompt: 'A system with a pivot in every variable column has a unique solution if it is consistent.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'No free variables remain, so every variable is determined by back-substitution.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q16',
          type: 'tf',
          prompt: 'Every homogeneous system has at least one solution.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The trivial solution x = 0 always satisfies Ax = 0.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'la-c1-q17',
          type: 'mcq',
          prompt: 'A vector v is a linear combination of vectors u1, …, un if:',
          options: ['v is perpendicular to every ui', 'v can be written as c1u1 + c2u2 + … + cnun', 'v is larger in magnitude than every ui', 'v has the same direction as u1'],
          answer: 1,
          explanation: 'A linear combination multiplies each vector by a scalar and adds the results; any real scalars are allowed.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q18',
          type: 'mcq',
          prompt: 'The vectors (1, 0) and (0, 1) can be combined to produce:',
          options: ['every vector in R2', 'only horizontal vectors', 'only vertical vectors', 'no vector in R2'],
          answer: 0,
          explanation: 'They are the standard basis: (x, y) = x(1,0) + y(0,1), so their span is all of R2.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q19',
          type: 'mcq',
          prompt: 'A set of vectors is linearly dependent if:',
          options: ['one vector is a linear combination of the others', 'no vector can be written using the others', 'they are all perpendicular', 'they all have the same magnitude'],
          answer: 0,
          explanation: 'Dependence means a non-trivial combination equals zero, which is equivalent to one vector lying in the span of the rest.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q20',
          type: 'mcq',
          prompt: 'If a vector v is NOT a linear combination of some vectors, this means:',
          options: ['v is the zero vector', 'v lies outside the span of these vectors', 'v is always perpendicular to them', 'v must be linearly independent'],
          answer: 1,
          explanation: 'The span is exactly the set of all linear combinations, so failing to be one means lying outside it.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q21',
          type: 'mcq',
          prompt: 'A vector v is in the span of {u1, u2} exactly when:',
          options: ['v = 0 only', 'v = c1u1 + c2u2 for some scalars c1, c2', 'u1 and u2 are perpendicular', 'u1 = u2'],
          answer: 1,
          explanation: 'Span is the set of all linear combinations; the coefficients can be any real numbers.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q22',
          type: 'mcq',
          prompt: 'If vectors are linearly independent, then:',
          options: ['one is a linear combination of the others', 'none can be written as a combination of the others', 'they are all parallel', 'they have the same magnitude'],
          answer: 1,
          explanation: 'The only combination equal to zero has all coefficients zero, so no vector is redundant.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q23',
          type: 'mcq',
          prompt: 'Which of these sets spans R2?',
          options: ['{(1, 0)}', '{(1, 1)}', '{(1, 0), (0, 1)}', '{(2, 2)}'],
          answer: 2,
          explanation: 'Two independent vectors in R2 span the plane; a single vector spans only a line.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q24',
          type: 'tf',
          prompt: 'The zero vector can be written as a linear combination of any set of vectors.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Choose every coefficient equal to zero: 0u1 + … + 0un = 0, so the zero vector is always in the span.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c1-q25',
          type: 'tf',
          prompt: 'A linear combination requires all of its coefficients to be positive.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Coefficients may be negative, zero or fractional; positivity is not required.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
      ],
      flashcards: [
        { id: 'la-c1-f1', front: 'Define a linear equation.', back: 'An equation where every variable appears to the first power, with no products of variables.' },
        { id: 'la-c1-f2', front: 'What is an augmented matrix?', back: '[A | b] — the coefficient matrix with the constants appended as an extra column.' },
        { id: 'la-c1-f3', front: 'Three elementary row operations?', back: 'Swap rows; multiply a row by a non-zero scalar; add a multiple of one row to another.' },
        { id: 'la-c1-f4', front: 'REF vs RREF?', back: 'REF has zeros below pivots. RREF also has leading 1s and zeros above and below each pivot.' },
        { id: 'la-c1-f5', front: 'How do you detect no solution?', back: 'A row [0 0 … 0 | c] with c ≠ 0 appears — a contradiction.' },
        { id: 'la-c1-f6', front: 'How do you count free variables?', back: 'Free variables = total variables − number of pivots.' },
        { id: 'la-c1-f7', front: 'Why is Ax = 0 always consistent?', back: 'x = 0 always satisfies it (the trivial solution).' },
        { id: 'la-c1-f8', front: 'General solution of a non-homogeneous system?', back: 'x = p + xh, where p is one particular solution and xh solves Ax = 0.' },
        { id: 'la-c1-f9', front: 'What does Ax = b mean in terms of columns?', back: 'b is a linear combination of the columns of A, with x as the coefficients.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Matrix Algebra, Inverses and Subspaces
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Matrix Algebra, Inverses and Subspaces',
      subtitle: 'Operations, transpose, inverse, independence, rank and dimension',
      summary: `
# Matrix Algebra, Inverses and Subspaces

## 1. Matrix operations

**Addition / subtraction** — only for matrices of the **same size**; add corresponding entries.

**Scalar multiplication** — multiply every entry by the scalar.

**Matrix multiplication** — A·B is defined only when the number of **columns of A** equals the number of **rows of B**.

- If A is m × n and B is n × p, then AB is **m × p**.
- Entry (i, j) of AB is the dot product of **row i of A** and **column j of B**.
- Matrix multiplication is **not commutative**: AB ≠ BA in general.
- It **is associative**: (AB)C = A(BC).
- It distributes over addition: A(B + C) = AB + AC.

> **Dimension check:** (m × n)(n × p) → m × p. The inner dimensions must match.

## 2. Transpose and special matrices

The **transpose** Aᵀ is obtained by swapping rows and columns: (Aᵀ)ij = Aji.

Properties:

- (Aᵀ)ᵀ = A
- (A + B)ᵀ = Aᵀ + Bᵀ
- (AB)ᵀ = BᵀAᵀ — the order reverses.

A matrix is **symmetric** if Aᵀ = A. This requires a square matrix.

Special matrices:

- **Identity matrix I** — 1s on the diagonal, 0s elsewhere; AI = IA = A.
- **Zero matrix** — all entries 0.
- **Diagonal matrix** — non-zero entries only on the main diagonal.

## 3. Inverse of a matrix

A square matrix A is **invertible** (non-singular) if there exists A⁻¹ such that:

    A A⁻¹ = A⁻¹ A = I

**2 × 2 formula**

For A = [a b; c d]:

    A⁻¹ = (1 / (ad − bc)) · [ d −b; −c a ]

The matrix is invertible exactly when **ad − bc ≠ 0**.

**General method (Gauss-Jordan)**

Form the augmented matrix [A | I] and row-reduce until the left side becomes I. The right side is then A⁻¹:

    [A | I] → [I | A⁻¹]

If the left side cannot become I (a zero row appears), A is **singular** and has no inverse.

**Adjoint method**

    A⁻¹ = adj(A) / det(A)

where adj(A) is the transpose of the cofactor matrix, and det(A) ≠ 0.

## 4. When is a matrix invertible?

For an n × n matrix A, the following are equivalent:

- A is invertible.
- det(A) ≠ 0.
- A has **n pivots** (full rank).
- The columns of A are **linearly independent**.
- Ax = 0 has **only the trivial solution**.
- Ax = b has a **unique solution for every b**.

## 5. Solving Ax = b with the inverse

If A is invertible:

    Ax = b  →  x = A⁻¹b

This is elegant but computationally expensive for large matrices; elimination is usually faster.

## 6. Linear independence

Vectors v1, …, vk are **linearly independent** if:

    c1v1 + … + ckvk = 0

implies c1 = … = ck = 0. Otherwise they are **linearly dependent** — at least one vector is a linear combination of the others.

**Test:** put the vectors as the columns of a matrix and row-reduce. The vectors are independent exactly when **every column has a pivot**.

Useful facts:

- A set containing the zero vector is always dependent.
- More than n vectors in Rⁿ are always dependent.
- n vectors in Rⁿ are independent exactly when the matrix they form is invertible.

## 7. Subspaces

A **subspace** of Rⁿ is a set H that:

1. Contains the **zero vector**.
2. Is closed under **addition**: u, v ∈ H → u + v ∈ H.
3. Is closed under **scalar multiplication**: u ∈ H, c scalar → cu ∈ H.

Important subspaces associated with an m × n matrix A:

| Subspace | Definition | Lives in |
|---|---|---|
| **Column space** Col(A) | All linear combinations of the columns of A | Rᵐ |
| **Null space** Nul(A) | All solutions of Ax = 0 | Rⁿ |
| **Row space** Row(A) | All linear combinations of the rows | Rⁿ |

- Col(A) = Rᵐ exactly when Ax = b is consistent for every b.
- Nul(A) is always a subspace, because homogeneous systems always include 0.

## 8. Basis, dimension and rank

A **basis** of a subspace is a set of vectors that is both:

- **linearly independent**, and
- **spanning** (every vector in the subspace is a combination of them).

The **dimension** is the number of vectors in any basis.

- **rank(A)** = dimension of Col(A) = number of pivots in A.
- **nullity(A)** = dimension of Nul(A) = number of free variables.

**Rank–Nullity Theorem:**

    rank(A) + nullity(A) = n   (number of columns)

This is one of the most examinable facts in the course.

## 9. Worked inverse: Gauss-Jordan on a 3 × 3 matrix

Find the inverse of:

    A = [ 1 2 0 ]
        [ 0 1 3 ]
        [ 2 1 1 ]

Write [A | I] and eliminate:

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

R2 → R2 − 3R3, then R1 → R1 − 2R2:

    [ 1 0 0 | −0.2 −0.2  0.6 ]
    [ 0 1 0 |  0.6  0.1 −0.3 ]
    [ 0 0 1 | −0.2  0.3  0.1 ]

The right-hand block is A⁻¹. **Verify:** row 1 of A times column 1 of A⁻¹ is \`1(−0.2) + 2(0.6) + 0(−0.2) = 1\`, and the other entries give 0, so \`A A⁻¹ = I\`.

The lesson is the **verification habit**: always multiply A by your candidate inverse and confirm the identity. A single wrong sign in elimination propagates everywhere.

## 10. Determinants: what they encode

For a **2 × 2** matrix, \`det [a b; c d] = ad − bc\`.

For larger matrices use **cofactor expansion along any row or column**:

    det(A) = Σ (−1)^(i+j) · a_ij · det(M_ij)

where \`M_ij\` is the minor obtained by deleting row i and column j. Expanding along the row or column with the most zeros minimises work.

Key properties:

| Property | Consequence |
|---|---|
| \`det(I) = 1\` | Identity has volume 1 |
| \`det(AB) = det(A)det(B)\` | Determinant is multiplicative |
| \`det(Aᵀ) = det(A)\` | Row and column properties match |
| Swapping two rows | Changes the sign |
| Multiplying a row by k | Multiplies the determinant by k |
| Adding a multiple of a row to another | **Does not change** the determinant |
| A has a zero row or two equal rows | \`det(A) = 0\` |
| \`det(A) ≠ 0\` | A is invertible |

Geometrically, |det(A)| is the **area scale factor** in 2D or the **volume scale factor** in 3D. A zero determinant collapses space onto a lower dimension, which is exactly why the matrix cannot be inverted.

## 11. Worked example: column space, null space, rank and nullity

Let:

    A = [ 1 2 3 ]
        [ 2 4 6 ]

Row-reduce:

    [ 1 2 3 ]
    [ 0 0 0 ]

- **rank(A) = 1** (one pivot).
- **n = 3** columns, so **nullity = 3 − 1 = 2** by rank–nullity.
- A basis for **Col(A)** is the pivot column of the original matrix: \`{(1, 2)}\`. It spans a line in R².
- Solve \`Ax = 0\`: \`x1 + 2x2 + 3x3 = 0\`, so \`x1 = −2x2 − 3x3\`. With \`x2 = s\`, \`x3 = t\`:

    x = s(−2, 1, 0) + t(−3, 0, 1)

A basis for **Nul(A)** is \`{(−2, 1, 0), (−3, 0, 1)}\`, which has dimension 2 — matching the nullity.

Notice the bases live in **different spaces**: Col(A) ⊂ R² while Nul(A) ⊂ R³. An exam trap is to mix the two.

## 12. The invertible-matrix theorem as one web of facts

For an n × n matrix A, all of these are **equivalent** — proving one proves all:

1. A is invertible.
2. \`det(A) ≠ 0\`.
3. rank(A) = n.
4. The columns are linearly independent.
5. The rows are linearly independent.
6. \`Ax = 0\` has only \`x = 0\`.
7. \`Ax = b\` has a unique solution for every b.
8. Col(A) = Rⁿ.
9. Nul(A) = {0}.
10. The transpose Aᵀ is invertible.

Exam questions often give one fact and ask which others follow. If the matrix is **not square**, the theorem does not apply: a 2 × 3 matrix can have independent columns but still no inverse.

## 13. Exam traps

- \`AB ≠ BA\` in general; never cancel matrices as if they were numbers.
- \`(AB)ᵀ = BᵀAᵀ\` and \`(AB)⁻¹ = B⁻¹A⁻¹\` — the order **reverses** in both.
- \`A² = 0\` does **not** imply \`A = 0\`; nilpotent matrices exist.
- \`AB = AC\` does **not** imply \`B = C\` unless A is invertible.
- **rank** counts pivots in the **coefficient** matrix; adding the constant column can raise the rank only when the system is inconsistent.
- **nullity** is \`n − rank\`, where n is the number of **columns**, not rows.
- Col(A) lives in Rᵐ and Nul(A) lives in Rⁿ for an m × n matrix.
- A basis must be **both** independent and spanning; either property alone is not enough.
`,
      keyTerms: [
        { term: 'Matrix multiplication', definition: 'Defined when columns of A equal rows of B; entry (i,j) is row i of A times column j of B.' },
        { term: 'Transpose', definition: 'The matrix obtained by swapping rows and columns; (Aᵀ)ij = Aji.' },
        { term: 'Symmetric matrix', definition: 'A square matrix equal to its transpose: Aᵀ = A.' },
        { term: 'Identity matrix', definition: 'A square matrix with 1s on the diagonal and 0s elsewhere; AI = IA = A.' },
        { term: 'Invertible matrix', definition: 'A square matrix A for which A⁻¹ exists with AA⁻¹ = A⁻¹A = I.' },
        { term: 'Singular matrix', definition: 'A square matrix with no inverse; equivalently det(A) = 0.' },
        { term: 'Adjoint', definition: 'The transpose of the cofactor matrix; A⁻¹ = adj(A)/det(A).' },
        { term: 'Linear independence', definition: 'A set of vectors where the only zero combination has all coefficients zero.' },
        { term: 'Subspace', definition: 'A set containing 0 and closed under addition and scalar multiplication.' },
        { term: 'Rank', definition: 'The dimension of the column space, equal to the number of pivots.' },
        { term: 'Nullity', definition: 'The dimension of the null space, equal to the number of free variables.' },
      ],
      formulas: [
        { label: 'Multiplication dimensions', expr: '(m × n)(n × p) = m × p' },
        { label: '2 × 2 inverse', expr: 'A⁻¹ = (1/(ad − bc)) [d −b; −c a]' },
        { label: 'Adjoint formula', expr: 'A⁻¹ = adj(A) / det(A)' },
        { label: 'Transpose of a product', expr: '(AB)ᵀ = BᵀAᵀ' },
        { label: 'Rank–Nullity', expr: 'rank(A) + nullity(A) = n' },
      ],
      hintsAr: [
        { title: 'ضرب المصفوفات', body: 'شرط الضرب: عدد أعمدة الأولى = عدد صفوف التانية. الناتج بياخد عدد صفوف الأولى × عدد أعمدة التانية. وافتكر إن AB مش بالضرورة يساوي BA.' },
        { title: 'معكوس 2×2', body: 'بدّل места a و d، غيّر إشارة b و c، واقسم على ad − bc. لو ad − bc = 0 يبقى المصفوفة مالهاش معكوس (singular).' },
        { title: 'الرانك والـ nullity', body: 'rank = عدد الـ pivots، و nullity = عدد المتغيرات الحرة (free variables). ومجموعهم دايمًا = عدد الأعمدة n. لو نسيت، ارجع للـ rank-nullity theorem.' },
      ],
      questions: [
        {
          id: 'la-c2-q1',
          type: 'mcq',
          prompt: 'If A is 3 × 4 and B is 4 × 2, what is the size of AB?',
          options: ['3 × 2', '4 × 4', '2 × 3', 'Undefined'],
          answer: 0,
          explanation: 'The inner dimensions match (4 = 4), so the product is 3 × 2 (rows of A × columns of B).',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q2',
          type: 'mcq',
          prompt: 'Which statement about matrix multiplication is generally true?',
          options: ['AB = BA always', 'AB ≠ BA in general', 'AB is always defined', 'AB is always symmetric'],
          answer: 1,
          explanation: 'Matrix multiplication is not commutative; AB and BA may differ, or one may not even be defined.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q3',
          type: 'mcq',
          prompt: 'The transpose of a product satisfies:',
          options: ['(AB)ᵀ = AᵀBᵀ', '(AB)ᵀ = BᵀAᵀ', '(AB)ᵀ = AB', '(AB)ᵀ = A⁻¹B⁻¹'],
          answer: 1,
          explanation: 'Transposing a product reverses the order: (AB)ᵀ = BᵀAᵀ.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q4',
          type: 'mcq',
          prompt: 'A square matrix A is symmetric if:',
          options: ['A = A⁻¹', 'Aᵀ = A', 'A = I', 'det(A) = 1'],
          answer: 1,
          explanation: 'Symmetry means the matrix equals its transpose, so entry (i,j) equals entry (j,i).',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q5',
          type: 'mcq',
          prompt: 'For A = [2 1; 5 3], what is det(A)?',
          options: ['1', '6', '11', '−1'],
          answer: 0,
          explanation: 'det = (2)(3) − (1)(5) = 6 − 5 = 1.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q6',
          type: 'mcq',
          prompt: 'The 2 × 2 matrix [a b; c d] is invertible exactly when:',
          options: ['a + d ≠ 0', 'ad − bc ≠ 0', 'ab − cd ≠ 0', 'a = d'],
          answer: 1,
          explanation: 'The determinant ad − bc must be non-zero; otherwise the matrix is singular.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q7',
          type: 'mcq',
          prompt: 'Which row operation is used in the Gauss-Jordan method to find A⁻¹?',
          options: [
            'Reduce A to REF only',
            'Row-reduce [A | I] until the left side becomes I',
            'Multiply A by its transpose',
            'Replace A by its cofactor matrix',
          ],
          answer: 1,
          explanation: 'Applying the same row operations to I produces A⁻¹ on the right: [A | I] → [I | A⁻¹].',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q8',
          type: 'mcq',
          prompt: 'If det(A) = 0, then A is:',
          options: ['Invertible', 'Singular', 'The identity matrix', 'Symmetric'],
          answer: 1,
          explanation: 'A zero determinant means no inverse exists; the matrix is singular.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q9',
          type: 'mcq',
          prompt: 'The vectors v1, …, vk are linearly independent when:',
          options: [
            'Some vi is a combination of the others',
            'The only solution of c1v1 + … + ckvk = 0 is all ci = 0',
            'They span Rⁿ',
            'One of them is the zero vector',
          ],
          answer: 1,
          explanation: 'Independence means no non-trivial combination gives the zero vector.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q10',
          type: 'mcq',
          prompt: 'Any set of more than n vectors in Rⁿ is:',
          options: ['Independent', 'Dependent', 'A basis', 'Orthogonal'],
          answer: 1,
          explanation: 'There are not enough dimensions to keep more than n vectors independent, so the set must be dependent.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q11',
          type: 'mcq',
          prompt: 'A subspace of Rⁿ must contain:',
          options: ['Only the zero vector', 'The zero vector and be closed under addition and scalar multiplication', 'A basis of n vectors', 'An identity matrix'],
          answer: 1,
          explanation: 'Those three conditions define a subspace. Every subspace contains 0.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q12',
          type: 'mcq',
          prompt: 'The null space of an m × n matrix A consists of:',
          options: [
            'All vectors b for which Ax = b is consistent',
            'All solutions of Ax = 0',
            'All linear combinations of the rows of A',
            'The pivot columns of A',
          ],
          answer: 1,
          explanation: 'Nul(A) = {x : Ax = 0}, a subspace of Rⁿ.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q13',
          type: 'mcq',
          prompt: 'The rank of a matrix equals:',
          options: [
            'The number of rows',
            'The number of pivots',
            'The number of zero rows',
            'The determinant',
          ],
          answer: 1,
          explanation: 'Rank is the dimension of the column space, which equals the number of pivots in an echelon form.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q14',
          type: 'mcq',
          prompt: 'For an m × n matrix A, the Rank–Nullity Theorem states:',
          options: [
            'rank(A) = nullity(A)',
            'rank(A) + nullity(A) = n',
            'rank(A) + nullity(A) = m',
            'rank(A) · nullity(A) = n',
          ],
          answer: 1,
          explanation: 'The pivots plus the free variables account for all n columns.',
          difficulty: 'hard',
          source: 'Chapter 2',
          hintAr: 'rank = عدد الـ pivots، nullity = عدد المتغيرات الحرة. مجموعهم = عدد الأعمدة n. متغلطش وتقول m (عدد الصفوف).',
        },
        {
          id: 'la-c2-q15',
          type: 'tf',
          prompt: 'If A is invertible, then Ax = b has a unique solution for every b.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The unique solution is x = A⁻¹b, which exists for any b.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q16',
          type: 'tf',
          prompt: 'A set containing the zero vector can still be linearly independent.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'If 0 is in the set, a non-trivial combination (coefficient 1 on the zero vector) gives 0, so the set is dependent.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'la-c2-q17',
          type: 'mcq',
          prompt: 'If A is an invertible matrix, then A · A⁻¹ =',
          options: ['0', 'A', 'I', 'A²'],
          answer: 2,
          explanation: 'The defining property of the inverse is A A⁻¹ = A⁻¹ A = I.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q18',
          type: 'mcq',
          prompt: 'If A is invertible, then (A⁻¹)⁻¹ equals:',
          options: ['A²', 'A', 'Aᵀ', 'A⁻¹'],
          answer: 1,
          explanation: 'The inverse of the inverse is the original matrix: (A⁻¹)⁻¹ = A.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q19',
          type: 'mcq',
          prompt: 'For two invertible matrices A and B, (AB)⁻¹ equals:',
          options: ['A⁻¹B⁻¹', 'B⁻¹A⁻¹', '(A + B)⁻¹', 'none of the above'],
          answer: 1,
          explanation: 'The inverse of a product reverses the order: (AB)⁻¹ = B⁻¹A⁻¹.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q20',
          type: 'mcq',
          prompt: 'If A is a 3×3 invertible matrix, which statement is true?',
          options: ['A has no inverse', 'A has infinitely many inverses', 'A has exactly one inverse', 'none of the above'],
          answer: 2,
          explanation: 'When an inverse exists it is unique; assuming AB = I and AC = I gives B = C.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q21',
          type: 'mcq',
          prompt: 'If A is invertible, which of the following is also invertible?',
          options: ['A²', '2A', 'Aᵀ', 'all of the above'],
          answer: 3,
          explanation: 'det(A²) = det(A)², det(2A) = 2³det(A) for 3×3, and det(Aᵀ) = det(A); all are non-zero.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q22',
          type: 'mcq',
          prompt: 'If A is invertible, the solution of Ax = b is:',
          options: ['x = A + b', 'x = A⁻¹b', 'x = Ab', 'x = bA⁻¹'],
          answer: 1,
          explanation: 'Multiply both sides on the left by A⁻¹: x = A⁻¹b.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q23',
          type: 'mcq',
          prompt: 'If det(A) = 5, then det(A⁻¹) =',
          options: ['1', '0', '5', '1/5'],
          answer: 3,
          explanation: 'det(A)det(A⁻¹) = det(I) = 1, so det(A⁻¹) = 1/det(A) = 1/5.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q24',
          type: 'mcq',
          prompt: 'Which of the following matrices can NEVER be invertible?',
          options: ['a matrix with determinant 1', 'a matrix with determinant −3', 'a matrix with a zero row', 'a matrix with non-zero determinant'],
          answer: 2,
          explanation: 'A zero row makes the determinant zero, and a matrix is invertible exactly when its determinant is non-zero.',
          difficulty: 'easy',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q25',
          type: 'tf',
          prompt: 'If A is invertible, then Aᵀ is also invertible.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'det(Aᵀ) = det(A) ≠ 0, so Aᵀ is invertible and (Aᵀ)⁻¹ = (A⁻¹)ᵀ.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q26',
          type: 'tf',
          prompt: 'A matrix with two identical rows can be invertible.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Identical rows make the rows dependent, so the determinant is zero and the matrix is singular.',
          difficulty: 'medium',
          source: 'Sheet 3',
        },
        {
          id: 'la-c2-q27',
          type: 'tf',
          prompt: 'If AB is invertible (with A and B square), then both A and B must be invertible.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'det(AB) = det(A)det(B) ≠ 0 forces both determinants to be non-zero.',
          difficulty: 'hard',
          source: 'Sheet 3',
        },
      ],
      flashcards: [
        { id: 'la-c2-f1', front: 'When is AB defined?', back: 'When the number of columns of A equals the number of rows of B. Result size: rows of A × columns of B.' },
        { id: 'la-c2-f2', front: 'Is matrix multiplication commutative?', back: 'No — AB ≠ BA in general.' },
        { id: 'la-c2-f3', front: 'Transpose of a product?', back: '(AB)ᵀ = BᵀAᵀ — the order reverses.' },
        { id: 'la-c2-f4', front: 'Inverse of a 2 × 2 matrix?', back: 'A⁻¹ = (1/(ad − bc)) [d −b; −c a], provided ad − bc ≠ 0.' },
        { id: 'la-c2-f5', front: 'Gauss-Jordan method for A⁻¹?', back: 'Row-reduce [A | I] to [I | A⁻¹].' },
        { id: 'la-c2-f6', front: 'Equivalent conditions for invertibility?', back: 'det(A) ≠ 0, n pivots, independent columns, Ax = 0 has only x = 0, Ax = b unique for every b.' },
        { id: 'la-c2-f7', front: 'Definition of linear independence?', back: 'c1v1 + … + ckvk = 0 implies every ci = 0.' },
        { id: 'la-c2-f8', front: 'Three subspace conditions?', back: 'Contains 0, closed under addition, closed under scalar multiplication.' },
        { id: 'la-c2-f9', front: 'Rank and nullity?', back: 'rank = number of pivots; nullity = number of free variables.' },
        { id: 'la-c2-f10', front: 'Rank–Nullity Theorem?', back: 'rank(A) + nullity(A) = n (number of columns).' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Determinants
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Determinants',
      subtitle: 'Definition, cofactor expansion, properties and singularity',
      summary: `
# Determinants

## 1. Definition

The **determinant** is a single scalar computed from a **square** matrix. It is written det(A) or |A|.

- It is defined **only for square matrices**.
- It tells you whether the matrix is invertible: det(A) ≠ 0 means invertible; det(A) = 0 means singular.
- For a 1 × 1 matrix: det[a] = a.

## 2. 2 × 2 determinant

For A = [a b; c d]:

    det(A) = ad − bc

That is the product of the main diagonal minus the product of the other diagonal.

**Example:** A = [4 3; 2 1] → det(A) = (4)(1) − (3)(2) = 4 − 6 = −2.

## 3. 3 × 3 determinant by cofactor expansion

For

    A = [ a11 a12 a13 ]
        [ a21 a22 a23 ]
        [ a31 a32 a33 ]

expanding along the first row:

    det(A) = a11(a22a33 − a23a32)
           − a12(a21a33 − a23a31)
           + a13(a21a32 − a22a31)

The signs alternate **+ − +** along the first row.

## 4. Minors and cofactors

- **Minor Mij** — the determinant left after deleting **row i** and **column j**.
- **Cofactor Cij = (−1)^(i+j) · Mij** — the minor with its sign.

Sign pattern for a 3 × 3 matrix:

    [ + − + ]
    [ − + − ]
    [ + − + ]

The determinant is the sum of each entry of a row multiplied by its cofactor:

    det(A) = a11C11 + a12C12 + a13C13

You may expand along **any row or any column** and get the same result. Choose the row or column with the **most zeros** to save work.

## 5. Properties of determinants

Let A and B be n × n matrices.

| Property | Result |
|---|---|
| Determinant of the identity | det(I) = 1 |
| Transpose | det(Aᵀ) = det(A) |
| Product | det(AB) = det(A)·det(B) |
| Inverse | det(A⁻¹) = 1 / det(A) |
| Scalar multiple | det(kA) = kⁿ · det(A) |
| Zero row or zero column | det(A) = 0 |
| Two equal rows or columns | det(A) = 0 |
| Row swap | Changes the sign of det |
| Adding a multiple of a row to another | Does **not** change det |
| Multiplying a row by k | Multiplies det by k |
| Triangular matrix | det = product of the diagonal entries |

These properties let you simplify a determinant before expanding.

## 6. Determinant and invertibility

For an n × n matrix A, the following are equivalent:

- det(A) ≠ 0
- A is invertible
- A has full rank (n pivots)
- The columns of A are linearly independent
- Ax = 0 has only the trivial solution

If det(A) = 0, the matrix is **singular**: it has no inverse, its columns are dependent, and Ax = 0 has non-trivial solutions.

## 7. Cofactor matrix and adjoint

- The **cofactor matrix** replaces each entry aij with its cofactor Cij.
- The **adjoint** adj(A) is the **transpose** of the cofactor matrix.
- Then:

    A⁻¹ = adj(A) / det(A)

This is the standard way to invert a 3 × 3 matrix by hand.

## 8. Worked example

Compute the determinant of

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

Expand along the first row (signs + − +):

- C11: (3)(4) − (1)(2) = 12 − 2 = 10
- C12: (−1)(4) − (1)(0) = −4
- C13: (−1)(2) − (3)(0) = −2

    det(A) = 1(10) − 0(−4) + 2(−2) = 10 − 0 − 4 = 6

Since 6 ≠ 0, A is invertible.

> **Shortcut check for 3 × 3:** Sarrus' rule (repeat the first two columns) is fine for checking, but cofactor expansion is the method expected in the course.

## 9. Using row operations before expanding

Expanding a determinant is expensive, so simplify first. The operation "add a multiple of one row to another" **does not change the determinant**, which makes it ideal for creating zeros.

Start again with:

    A = [ 1 0 2 ]
        [ −1 3 1 ]
        [ 0 2 4 ]

Apply R2 → R2 + R1:

    [ 1 0 2 ]
    [ 0 3 3 ]
    [ 0 2 4 ]

Expand along the first **column** — two entries are zero:

    det(A) = 1 · det[3 3; 2 4] = (3)(4) − (3)(2) = 12 − 6 = 6

Same answer as before, with much less arithmetic. This is the strategy to use in the exam: **create zeros, then expand along the row or column with the most zeros.**

Remember the effects of the other operations:

- Swapping two rows **multiplies** the determinant by −1.
- Multiplying a row by k **multiplies** the determinant by k.

If you use either operation, adjust the result at the end. Adding a multiple of a row never needs adjustment.

## 10. Cramer's rule

For a square system \`Ax = b\` with \`det(A) ≠ 0\`, each variable is a ratio of determinants:

    xi = det(Ai) / det(A)

where \`Ai\` is A with column i replaced by b.

Solve:

    x + y + z = 6
    2x − y + z = 3
    x + 2y − z = 2

Compute the coefficient determinant:

    D = det [ 1  1  1 ]
            [ 2 −1  1 ]
            [ 1  2 −1 ]

    D = 1(1 − 2) − 1(−2 − 1) + 1(4 + 1) = −1 + 3 + 5 = 7

Replace column 1 by \`(6, 3, 2)\`:

    Dx = det [ 6  1  1 ]
             [ 3 −1  1 ]
             [ 2  2 −1 ]
       = 6(1 − 2) − 1(−3 − 2) + 1(6 + 2) = −6 + 5 + 8 = 7

So \`x = 7/7 = 1\`. Replacing column 2 gives \`Dy = 14\`, so \`y = 2\`. Replacing column 3 gives \`Dz = 21\`, so \`z = 3\`.

**Answer: (1, 2, 3).** Check in the second equation: \`2(1) − 2 + 3 = 3\`. ✓

Cramer's rule is elegant for 2 × 2 and 3 × 3 but requires \`n + 1\` determinants, so it is far slower than elimination for large systems. It is mainly an exam tool and a theoretical formula.

## 11. Geometric meaning: area, volume and orientation

For two vectors \`u = (a, c)\` and \`v = (b, d)\` in the plane, the matrix \`[a b; c d]\` has:

    |det| = |ad − bc| = area of the parallelogram spanned by u and v

If the vectors are parallel, the parallelogram collapses to a segment and the area is 0 — which matches \`det = 0\` and linear dependence.

In 3D, \`|det(A)|\` is the **volume** of the parallelepiped spanned by the three columns. In n dimensions it is the n-dimensional volume scale factor of the linear transformation.

The **sign** encodes orientation:

- positive → the transformation preserves orientation;
- negative → it flips orientation (a reflection);
- zero → it collapses the space into a lower dimension.

This is why a matrix with dependent columns is singular: it squashes a whole direction onto nothing, and no inverse can recover the lost information.

## 12. Exam traps

- A determinant is defined **only for square matrices**; a 2 × 3 matrix has no determinant.
- \`det(kA) = kⁿ det(A)\`, **not** \`k det(A)\` — every row is scaled.
- \`det(A + B) ≠ det(A) + det(B)\` in general; the determinant is **not** additive.
- \`det(AB) = det(A)det(B)\` but \`det(A + B)\` has no simple formula.
- A row swap changes the **sign**; forgetting to restore it is the most common lost mark.
- Adding a multiple of a row to another leaves the determinant **unchanged**.
- \`det(A) = 0\` means **singular**, not "the determinant does not exist".
- Cramer's rule needs \`det(A) ≠ 0\`; if it is zero, the rule cannot be applied.
`,
      keyTerms: [
        { term: 'Determinant', definition: 'A scalar computed from a square matrix that indicates invertibility and scales volumes.' },
        { term: 'Minor', definition: 'The determinant obtained after deleting one row and one column.' },
        { term: 'Cofactor', definition: 'A minor multiplied by the sign (−1)^(i+j).' },
        { term: 'Cofactor expansion', definition: 'Computing a determinant as a sum of entries times their cofactors along a row or column.' },
        { term: 'Singular matrix', definition: 'A square matrix with determinant zero, hence no inverse.' },
        { term: 'Adjoint', definition: 'The transpose of the cofactor matrix, used in A⁻¹ = adj(A)/det(A).' },
        { term: 'Triangular matrix', definition: 'A matrix with zeros on one side of the diagonal; its determinant is the product of the diagonal entries.' },
      ],
      formulas: [
        { label: '2 × 2 determinant', expr: 'det[a b; c d] = ad − bc' },
        { label: 'Cofactor', expr: 'Cij = (−1)^(i+j) Mij' },
        { label: 'Product rule', expr: 'det(AB) = det(A) det(B)' },
        { label: 'Transpose rule', expr: 'det(Aᵀ) = det(A)' },
        { label: 'Inverse rule', expr: 'det(A⁻¹) = 1 / det(A)' },
        { label: 'Scalar rule', expr: 'det(kA) = kⁿ det(A)' },
        { label: 'Adjoint inverse', expr: 'A⁻¹ = adj(A) / det(A)' },
      ],
      hintsAr: [
        { title: 'الإشارات', body: 'في الـ cofactor expansion الإشارة بتعتمد على (i + j): لو زوجي يبقى +، لو فردي يبقى −. جدول 3×3 هو + − + / − + − / + − +.' },
        { title: 'أسرع طريقة', body: 'افتح على الصف أو العمود اللي فيه أكبر عدد من الأصفار، لأن الحدود اللي فيها صفر بتختفي. ده بيوفر وقت كبير في الامتحان.' },
        { title: 'خصائص بتتسأل كتير', body: 'det(AB) = det(A)det(B)، و det(Aᵀ) = det(A)، ولو فيه صفين متساويين أو صف أصفار يبقى الـ det = 0. وتبديل صفين بيغيّر إشارة الـ det.' },
      ],
      questions: [
        {
          id: 'la-c3-q1',
          type: 'mcq',
          prompt: 'The determinant is defined only for:',
          options: ['Square matrices', 'Rectangular matrices', 'Symmetric matrices', 'Identity matrices'],
          answer: 0,
          explanation: 'Determinants require the same number of rows and columns.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q2',
          type: 'mcq',
          prompt: 'For A = [3 2; 1 4], det(A) equals:',
          options: ['10', '14', '5', '12'],
          answer: 0,
          explanation: 'det = (3)(4) − (2)(1) = 12 − 2 = 10.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q3',
          type: 'mcq',
          prompt: 'A 2 × 2 matrix has determinant 0. The matrix is:',
          options: ['Invertible', 'Singular', 'Symmetric', 'The identity'],
          answer: 1,
          explanation: 'A zero determinant means no inverse exists; the matrix is singular.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q4',
          type: 'mcq',
          prompt: 'The cofactor Cij is defined as:',
          options: ['Mij', '(−1)^(i+j) Mij', '(−1)^i Mij', 'Mij / det(A)'],
          answer: 1,
          explanation: 'The cofactor is the minor multiplied by the sign determined by the position (i, j).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q5',
          type: 'mcq',
          prompt: 'Expanding a determinant along a row with many zeros is useful because:',
          options: [
            'It changes the determinant',
            'Terms multiplied by zero vanish, reducing the work',
            'It makes the matrix triangular',
            'It guarantees a positive determinant',
          ],
          answer: 1,
          explanation: 'Each term is entry × cofactor, so zero entries contribute nothing.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q6',
          type: 'mcq',
          prompt: 'If A is an n × n matrix and k is a scalar, det(kA) equals:',
          options: ['k det(A)', 'kⁿ det(A)', 'k² det(A)', 'det(A)'],
          answer: 1,
          explanation: 'Every one of the n rows is multiplied by k, and each row scaling multiplies the determinant by k.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q7',
          type: 'mcq',
          prompt: 'For square matrices A and B of the same size, det(AB) equals:',
          options: ['det(A) + det(B)', 'det(A) · det(B)', 'det(A) − det(B)', 'det(A)/det(B)'],
          answer: 1,
          explanation: 'The determinant is multiplicative: det(AB) = det(A) det(B).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q8',
          type: 'mcq',
          prompt: 'Swapping two rows of a matrix:',
          options: [
            'Leaves the determinant unchanged',
            'Multiplies the determinant by −1',
            'Makes the determinant zero',
            'Doubles the determinant',
          ],
          answer: 1,
          explanation: 'A row swap reverses orientation, so the determinant changes sign.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q9',
          type: 'mcq',
          prompt: 'If a matrix has two identical rows, its determinant is:',
          options: ['1', '0', 'Undefined', 'Equal to the trace'],
          answer: 1,
          explanation: 'Identical rows make the rows linearly dependent, so the determinant is zero.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q10',
          type: 'mcq',
          prompt: 'The determinant of a triangular matrix equals:',
          options: [
            'The sum of the diagonal entries',
            'The product of the diagonal entries',
            'Always 1',
            'Always 0',
          ],
          answer: 1,
          explanation: 'All cofactor terms except the diagonal product vanish, so det = a11·a22·…·ann.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q11',
          type: 'mcq',
          prompt: 'Adding a multiple of one row to another row:',
          options: [
            'Changes the sign of the determinant',
            'Multiplies the determinant by that multiple',
            'Leaves the determinant unchanged',
            'Sets the determinant to zero',
          ],
          answer: 2,
          explanation: 'This is an elementary row operation of the third type, and it preserves the determinant.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q12',
          type: 'mcq',
          prompt: 'Which formula gives the inverse using the adjoint?',
          options: ['A⁻¹ = adj(A) · det(A)', 'A⁻¹ = adj(A) / det(A)', 'A⁻¹ = det(A) / adj(A)', 'A⁻¹ = adj(A) + det(A)'],
          answer: 1,
          explanation: 'A⁻¹ = adj(A)/det(A), valid only when det(A) ≠ 0.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q13',
          type: 'mcq',
          prompt: 'det(Aᵀ) is equal to:',
          options: ['1/det(A)', 'det(A)', '−det(A)', 'det(A)²'],
          answer: 1,
          explanation: 'Transposing does not change the determinant.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q14',
          type: 'mcq',
          prompt: 'For an invertible matrix A, det(A⁻¹) equals:',
          options: ['det(A)', '1/det(A)', '−det(A)', '0'],
          answer: 1,
          explanation: 'From det(A·A⁻¹) = det(I) = 1, we get det(A⁻¹) = 1/det(A).',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q15',
          type: 'tf',
          prompt: 'A square matrix with det(A) = 0 can still be invertible.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'det(A) = 0 means the matrix is singular and has no inverse.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'la-c3-q16',
          type: 'tf',
          prompt: 'The determinant can be expanded along any row or any column.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Cofactor expansion works along any row or column, provided the correct sign pattern is used.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
      ],
      flashcards: [
        { id: 'la-c3-f1', front: 'Determinant of [a b; c d]?', back: 'ad − bc.' },
        { id: 'la-c3-f2', front: 'What does det(A) = 0 mean?', back: 'A is singular: no inverse, dependent columns, Ax = 0 has non-trivial solutions.' },
        { id: 'la-c3-f3', front: 'Cofactor formula?', back: 'Cij = (−1)^(i+j) · Mij, where Mij is the minor after deleting row i and column j.' },
        { id: 'la-c3-f4', front: 'Determinant sign pattern for 3 × 3?', back: '+ − + / − + − / + − +.' },
        { id: 'la-c3-f5', front: 'det(AB)?', back: 'det(A) · det(B).' },
        { id: 'la-c3-f6', front: 'det(Aᵀ)?', back: 'det(A) — transpose does not change the determinant.' },
        { id: 'la-c3-f7', front: 'Effect of swapping two rows?', back: 'The determinant changes sign (multiplied by −1).' },
        { id: 'la-c3-f8', front: 'Determinant of a triangular matrix?', back: 'The product of its diagonal entries.' },
        { id: 'la-c3-f9', front: 'Inverse using the adjoint?', back: 'A⁻¹ = adj(A) / det(A), with det(A) ≠ 0.' },
      ],
    },
    {
      id: 'c4',
      number: 4,
      title: "Eigenvalues, Eigenvectors and Orthogonality",
      subtitle: "Characteristic equation, diagonalization, inner product, projection and Gram–Schmidt",
      summary: `# Eigenvalues, Eigenvectors and Orthogonality

## 1. Eigenvalues and eigenvectors

A square matrix A transforms a vector x. An **eigenvector** is a non-zero vector whose direction is unchanged by A: the result is only a scalar multiple of x itself.

    Ax = λx,   x ≠ 0

- x is an **eigenvector** of A (it must not be the zero vector).
- λ is the corresponding **eigenvalue** (the scalar factor).
- Every non-zero multiple of an eigenvector is again an eigenvector with the same eigenvalue: A(cx) = c(Ax) = λ(cx).
- Geometrically, A only stretches or flips the eigenvector along its own line; it does not rotate it to a new direction.

For example, if A = [2 0; 0 3] and x = (1, 0), then Ax = (2, 0) = 2x, so λ = 2 belongs to x.

## 2. The characteristic equation

Eigenvalues are found from the condition that (A − λI)x = 0 has a non-zero solution x. A homogeneous system has a non-trivial solution exactly when its matrix is singular, so:

    det(A − λI) = 0

This is the **characteristic equation**. For a 2 × 2 matrix A = [a b; c d] it becomes:

    λ² − (a + d)λ + (ad − bc) = 0

So the two coefficients are the two facts you already know:

| Coefficient | Meaning |
|---|---|
| a + d | the **trace** tr(A) = sum of the eigenvalues |
| ad − bc | the **determinant** det(A) = product of the eigenvalues |

For an n × n matrix the characteristic equation is a polynomial of degree n, so there are n eigenvalues counting multiplicity (possibly complex). Every real square matrix of odd order has at least one real eigenvalue; even order matrices may have none, for example a 90° rotation.

## 3. Finding eigenvectors

Step 1: solve det(A − λI) = 0 to get each eigenvalue λ.
Step 2: for that λ, solve (A − λI)x = 0 and describe all solutions x ≠ 0.
Step 3: report one eigenvector, or a basis of the eigenspace.

Eigenvectors for different eigenvalues are **linearly independent** (a set containing eigenvectors of distinct eigenvalues is independent). They are **not** automatically orthogonal — orthogonality for distinct eigenvalues is guaranteed only for **symmetric** matrices (Section 9).

| λ | What to solve | Typical answer |
|---|---|---|
| λ1 | (A − λ1I)x = 0 | one null-space direction |
| λ2 | (A − λ2I)x = 0 | a second, independent direction |

## 4. Worked example: eigenvalues 5 and 2

Let A = [4 1; 2 3]. Then tr(A) = 7 and det(A) = 10, so:

    λ² − 7λ + 10 = 0   →   (λ − 5)(λ − 2) = 0

Eigenvalues: λ = 5 and λ = 2.

- For λ = 5: A − 5I = [−1 1; 2 −2], so −x1 + x2 = 0, giving x2 = x1. An eigenvector is (1, 1). Check: A(1, 1) = (5, 5) = 5(1, 1). ✓
- For λ = 2: A − 2I = [2 1; 2 1], so 2x1 + x2 = 0, giving x2 = −2x1. An eigenvector is (1, −2). Check: A(1, −2) = (2, −2) = 2(1, −2). ✓

## 5. Special cases worth recognising

- **Identity matrix I:** every vector is an eigenvector and every eigenvalue equals 1.
- **Triangular matrix:** the eigenvalues are exactly the diagonal entries.
- **Diagonal matrix:** the eigenvalues are the diagonal entries, with standard basis vectors as eigenvectors when the entries are distinct.
- **Zero matrix:** the only eigenvalue is 0, and every non-zero vector is an eigenvector.
- **Trace and determinant:** always check your eigenvalues against tr(A) and det(A); a mismatch means an arithmetic error.

## 6. Diagonalization

A square matrix A is **diagonalizable** when it can be written as:

    A = PDP⁻¹

where D is diagonal and P is invertible. The columns of P are eigenvectors of A, and the diagonal entries of D are the corresponding eigenvalues, in the same order.

A is diagonalizable exactly when it has **n linearly independent eigenvectors**. Having n distinct eigenvalues is enough, but a repeated eigenvalue can still work if its eigenspace is large enough.

Why diagonalize? Powers become easy, because:

    A² = PD²P⁻¹,   Aᵏ = PDᵏP⁻¹

and Dᵏ is obtained by raising each diagonal entry to the power k. Note that A² = PDP⁻¹ · PDP⁻¹ = PD²P⁻¹, so the middle P⁻¹P cancels — **do not** write P²D²P⁻².

## 7. Worked example: diagonalize a 2 × 2 matrix

Let A = [2 1; 1 2]. Then λ² − 4λ + 3 = 0, so λ = 3 and λ = 1.

- λ = 3: A − 3I = [−1 1; 1 −1], so x1 = x2. Eigenvector: (1, 1).
- λ = 1: A − I = [1 1; 1 1], so x1 = −x2. Eigenvector: (1, −1).

Put the eigenvectors as columns of P and the eigenvalues on a diagonal D, in matching order:

    P = [ 1  1 ],   D = [ 3 0 ],   P⁻¹ = (1/2)[ 1  1 ]
        [ 1 −1 ]       [ 0 1 ]          [ 1 −1 ]

Check: PDP⁻¹ should multiply back to A. A frequent exam step is then A² = PD²P⁻¹ with D² = [9 0; 0 1].

## 8. Inner product, length and angle

The **inner product** (dot product) of u = (u1, …, un) and v = (v1, …, vn) in Rⁿ is:

    u · v = u1v1 + u2v2 + … + unvn

Properties: u · v = v · u; (u + v) · w = u · w + v · w; (cu) · v = c(u · v); u · u ≥ 0, with equality only when u = 0.

- **Length (norm):** ||v|| = √(v · v). For example ||(3, 4)|| = √(9 + 16) = 5.
- **Unit vector in the direction of v:** v / ||v||.
- **Angle:** cos θ = (u · v) / (||u|| · ||v||).
- **Orthogonal vectors** are perpendicular: u · v = 0.

Two parallel vectors satisfy |u · v| = ||u|| · ||v|| — the cosine of the angle is ±1.

## 9. Orthogonal sets, projection and Gram–Schmidt

A set of vectors is **orthogonal** when every pair has dot product 0. If in addition every vector has length 1, the set is **orthonormal**. Non-zero mutually orthogonal vectors are automatically linearly independent.

The **projection** of u onto v (v ≠ 0) is the component of u parallel to v:

    projᵥ(u) = ((u · v) / (v · v)) · v

It is parallel to **v** — the vector you project onto. An orthonormal basis is handy because coordinates come straight from projections: x = Σ (x · vᵢ) vᵢ.

**Gram–Schmidt** turns any independent set into an orthogonal (then optionally orthonormal) set spanning the same subspace: keep the first vector, subtract from each later vector its projections onto all previous ones, then divide by lengths if unit vectors are wanted. Its job is to **orthogonalize a set of vectors** — not to diagonalize matrices or find eigenvalues.

For a **symmetric** matrix, all eigenvalues are real, and eigenvectors belonging to distinct eigenvalues are orthogonal. This is the correct version of the statement the sheet checks: distinct eigenvalues give independence in general, and orthogonality for symmetric matrices.

## 10. Exam traps

- det(A − λI) = 0 finds eigenvalues; Ax = b and A = PDP⁻¹ do not.
- The zero vector is **never** an eigenvector, even though A0 = λ0 holds.
- Eigenvectors of distinct eigenvalues are independent, **not** automatically orthogonal.
- A diagonal matrix can still be singular (a zero on the diagonal) — diagonal does not mean invertible.
- tr(A) = sum of eigenvalues, det(A) = product of eigenvalues: use them to check answers.
- If A = PDP⁻¹ then A² = PD²P⁻¹, never P²D²P⁻².
- projᵥ(u) points along v, not along u.
- Orthogonal uses only dot products equal to 0; orthonormal also needs every length equal to 1.`,
      keyTerms: [
        { term: "Eigenvalue", definition: "The scalar λ in Ax = λx for a non-zero eigenvector x." },
        { term: "Eigenvector", definition: "A non-zero vector x with Ax = λx; A only scales its direction." },
        { term: "Characteristic equation", definition: "det(A − λI) = 0, whose roots are the eigenvalues." },
        { term: "Trace", definition: "tr(A) = sum of eigenvalues = a + d for a 2 × 2 matrix." },
        { term: "Diagonalization", definition: "Writing A = PDP⁻¹ with P built from eigenvectors and D holding the eigenvalues." },
        { term: "Inner product", definition: "u · v = u₁v₁ + … + uₙvₙ, the dot product in Rⁿ." },
        { term: "Norm (length)", definition: "||v|| = √(v · v)." },
        { term: "Orthogonal", definition: "Two vectors with dot product 0; perpendicular." },
        { term: "Orthonormal", definition: "Mutually orthogonal unit vectors." },
        { term: "Projection", definition: "projᵥ(u) = ((u·v)/(v·v))v, the component of u parallel to v." },
        { term: "Gram–Schmidt", definition: "Building an orthogonal set by subtracting projections of each new vector on the previous ones." },
      ],
      formulas: [
        { label: "Eigenvalue equation", expr: "Ax = λx, x ≠ 0" },
        { label: "Characteristic equation", expr: "det(A − λI) = 0" },
        { label: "2 × 2 characteristic polynomial", expr: "λ² − tr(A)λ + det(A) = 0" },
        { label: "Diagonalization", expr: "A = PDP⁻¹, Aᵏ = PDᵏP⁻¹" },
        { label: "Inner product", expr: "u · v = Σ uᵢvᵢ" },
        { label: "Projection", expr: "projᵥ(u) = ((u·v)/(v·v)) v" },
      ],
      hintsAr: [
        { title: "إيجاد الـ eigenvalues", body: "حل det(A − λI) = 0 الأول وبعدين لكل λ حل (A − λI)x = 0. وراجع نفسك بـ trace = مجموع الـ eigenvalues وdet = حاصل ضربها." },
        { title: "القطرنة", body: "الأعمدة بتاعة P هي الـ eigenvectors وD فيها الـ eigenvalues بنفس الترتيب. وA² = PD²P⁻¹ مش P²D²P⁻²." },
        { title: "الـ orthogonal ونقطة الـ symmetric", body: "الـ eigenvalues المختلفة بتدي independence دايمًا، لكن orthogonality مضمونة بس للمصفوفات الـ symmetric. وGram–Schmidt بيعامِد متجهات مش بيقطرن مصفوفات." },
      ],
      questions: [
        {
          id: 'la-c4-q1',
          type: 'mcq',
          prompt: "If Ax = λx with x ≠ 0, then λ is called the:",
          options: ["Eigenvector", "Eigenvalue", "Determinant", "Projection"],
          answer: 1,
          explanation: "λ is the eigenvalue (the scalar factor); x is the eigenvector.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q2',
          type: 'mcq',
          prompt: "Which equation is used to find the eigenvalues of A?",
          options: ["Ax = b", "det(A − λI) = 0", "AᵀA = I", "A = PDP⁻¹"],
          answer: 1,
          explanation: "Eigenvalues are the roots of the characteristic equation det(A − λI) = 0.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q3',
          type: 'mcq',
          prompt: "For A = [2 1; 1 2], the eigenvalues are:",
          options: ["3 and 1", "2 and 2", "4 and −1", "0 and 3"],
          answer: 0,
          explanation: "λ² − 4λ + 3 = 0 gives λ = 3 and λ = 1.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q4',
          type: 'mcq',
          prompt: "For A = [4 1; 2 3], tr(A) = 7 and det(A) = 10. The eigenvalues are:",
          options: ["5 and 2", "7 and 10", "3 and 4", "−5 and −2"],
          answer: 0,
          explanation: "λ² − 7λ + 10 = (λ − 5)(λ − 2) = 0.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q5',
          type: 'mcq',
          prompt: "An eigenvector for λ = 2 of A = [4 1; 2 3] is:",
          options: ["(1, 1)", "(1, −2)", "(2, 1)", "(0, 0)"],
          answer: 1,
          explanation: "Solve 2x₁ + x₂ = 0, so x₂ = −2x₁; (1, −2) works and A(1,−2) = 2(1,−2).",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q6',
          type: 'mcq',
          prompt: "The trace of a matrix equals:",
          options: ["The product of its eigenvalues", "The sum of its eigenvalues", "Its determinant", "The number of pivots"],
          answer: 1,
          explanation: "tr(A) is the sum of the eigenvalues (with multiplicity).",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q7',
          type: 'mcq',
          prompt: "If a matrix has eigenvalues 2 and 3, its determinant is:",
          options: ["5", "6", "1", "−6"],
          answer: 1,
          explanation: "det(A) is the product of the eigenvalues: 2 × 3 = 6.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q8',
          type: 'mcq',
          prompt: "A matrix is diagonalizable if:",
          options: ["It has no eigenvalues", "It has enough linearly independent eigenvectors", "It is invertible", "It is singular"],
          answer: 1,
          explanation: "A = PDP⁻¹ needs n independent eigenvectors as columns of P.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q9',
          type: 'mcq',
          prompt: "If A = PDP⁻¹, then A² equals:",
          options: ["PD²P⁻¹", "P²D²P⁻²", "D² only", "P D² P"],
          answer: 0,
          explanation: "A² = PDP⁻¹PDP⁻¹ = PD²P⁻¹ because P⁻¹P = I.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q10',
          type: 'mcq',
          prompt: "All eigenvalues of the identity matrix are:",
          options: ["0", "1", "Undefined", "Equal to n"],
          answer: 1,
          explanation: "AI = IA, so every vector is an eigenvector with λ = 1.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q11',
          type: 'mcq',
          prompt: "Two vectors u and v are orthogonal when:",
          options: ["u + v = 0", "u · v = 0", "||u|| = ||v||", "u = v"],
          answer: 1,
          explanation: "Orthogonality means the dot product is zero (perpendicular).",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q12',
          type: 'mcq',
          prompt: "The length of the vector [3, 4] is:",
          options: ["7", "25", "5", "1"],
          answer: 2,
          explanation: "||[3,4]|| = √(9 + 16) = √25 = 5.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q13',
          type: 'mcq',
          prompt: "The projection of u onto v is parallel to:",
          options: ["u", "v", "u + v", "Neither u nor v"],
          answer: 1,
          explanation: "projᵥ(u) is a scalar multiple of v, so it is parallel to v.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q14',
          type: 'mcq',
          prompt: "For a symmetric matrix A, all eigenvalues are:",
          options: ["Imaginary", "Real", "Complex", "Zero"],
          answer: 1,
          explanation: "Symmetric matrices have only real eigenvalues, and eigenvectors for distinct eigenvalues are orthogonal.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q15',
          type: 'tf',
          prompt: "The zero vector can be an eigenvector of a matrix.",
          options: ["True", "False"],
          answer: 1,
          explanation: "False: eigenvectors must be non-zero by definition.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'la-c4-q16',
          type: 'tf',
          prompt: "Eigenvectors for distinct eigenvalues are always orthogonal.",
          options: ["True", "False"],
          answer: 1,
          explanation: "False in general; they are linearly independent, and orthogonal only for symmetric matrices.",
          difficulty: 'easy',
          source: 'Chapter 4',
        }
      ],
      flashcards: [
        { id: 'la-c4-f1', front: "Eigenvalue equation?", back: "Ax = λx with x ≠ 0; λ is the eigenvalue, x the eigenvector." },
        { id: 'la-c4-f2', front: "How to find eigenvalues?", back: "Solve det(A − λI) = 0 (the characteristic equation)." },
        { id: 'la-c4-f3', front: "2 × 2 characteristic polynomial?", back: "λ² − tr(A)λ + det(A) = 0." },
        { id: 'la-c4-f4', front: "Eigenvectors for distinct eigenvalues?", back: "Linearly independent (orthogonal only if A is symmetric)." },
        { id: 'la-c4-f5', front: "Diagonalizable means?", back: "A = PDP⁻¹ exists; equivalently n linearly independent eigenvectors." },
        { id: 'la-c4-f6', front: "Aᵏ from diagonalization?", back: "Aᵏ = PDᵏP⁻¹." },
        { id: 'la-c4-f7', front: "Length of v?", back: "||v|| = √(v · v); unit vector is v/||v||." },
        { id: 'la-c4-f8', front: "Orthogonal vs orthonormal?", back: "Orthogonal: dot products 0. Orthonormal: also every length 1." },
        { id: 'la-c4-f9', front: "Projection of u onto v?", back: "projᵥ(u) = ((u·v)/(v·v))v — parallel to v." },
        { id: 'la-c4-f10', front: "Gram–Schmidt purpose?", back: "Orthogonalize an independent set by subtracting previous projections." },
      ],
    },

    {
      id: 'c5',
      number: 5,
      title: "Series and Power Series",
      subtitle: "Convergence, geometric and p-series, convergence tests, radius of convergence",
      summary: `# Series and Power Series

## 1. Series, partial sums and convergence

A **series** is the sum of the terms of a sequence:

    Σ aₙ = a₁ + a₂ + a₃ + …

The sum of the first n terms is the **partial sum** Sₙ = a₁ + a₂ + … + aₙ. The series **converges** when the partial sums approach a finite limit:

    lim (n → ∞) Sₙ = S

and then S is called the sum of the series. If the limit does not exist or is infinite, the series **diverges**.

A first consequence: if a series converges, its terms must shrink to zero. If aₙ does not tend to 0, the series diverges — the **n-th term test** (Section 5).

## 2. Geometric series

A **geometric series** has a constant ratio r between consecutive terms:

    a + ar + ar² + ar³ + …

- If |r| < 1 it converges, with sum a / (1 − r).
- If |r| ≥ 1 it diverges (the terms do not shrink to zero).

Example: 1 + 1/2 + 1/4 + … has a = 1 and r = 1/2, so the sum is 1 / (1 − 1/2) = 2. The series 1 + 2 + 3 + 4 + … diverges because its terms grow.

The most-used special case appears again as a power series in Section 7: 1 + x + x² + … = 1 / (1 − x) for |x| < 1.

## 3. The harmonic series and p-series

The **harmonic series** diverges even though its terms decrease to zero:

    Σ 1/n = 1 + 1/2 + 1/3 + 1/4 + …

Proof by grouping: 1/2 + 1/3 + 1/4 > 3 × (1/4), the next four terms exceed 4 × (1/8), and so on. Each group adds at least 1/2, infinitely many groups give an unbounded total. Its first five partial sums add to about 2.2833, and the total grows without bound.

A **p-series** is Σ 1/nᵖ:

| p | Behaviour |
|---|---|
| p > 1 | converges |
| p ≤ 1 | diverges (this includes the harmonic series, p = 1) |

The series of inverse squares Σ 1/n² (p = 2) converges to the famous value π²/6 ≈ 1.6449; its partial sum up to n = 4 is already about 1.4236.

## 4. Alternating series: absolute and conditional convergence

An **alternating series** changes sign every term, for example the alternating harmonic series:

    Σ (−1)ⁿ⁺¹ / n = 1 − 1/2 + 1/3 − 1/4 + …

It converges (to ln 2) by the alternating series test in Section 5, but the series of absolute values is the divergent harmonic series. Such a series is **conditionally convergent**.

- **Absolutely convergent:** Σ |aₙ| converges. This is stronger and always implies Σ aₙ converges.
- **Conditionally convergent:** Σ aₙ converges but Σ |aₙ| diverges.

The alternating harmonic series is the standard example of conditional convergence; the inverse-squares series converges absolutely because all terms are positive and it converges.

## 5. Convergence tests

| Test | Rule | Conclusion |
|---|---|---|
| n-th term | lim aₙ ≠ 0 (or does not exist) | diverges |
| Ratio | L = lim |aₙ₊₁ / aₙ| < 1 | converges absolutely |
| Ratio | L > 1 | diverges |
| Ratio | L = 1 | inconclusive |
| Root | L = lim |aₙ|^(1/n) < 1 (or > 1) | converges absolutely (or diverges) |
| Comparison | 0 ≤ aₙ ≤ bₙ and Σ bₙ converges | Σ aₙ converges |
| Integral | f positive, continuous, decreasing | Σ f(n) and ∫ f behave the same |
| Alternating | terms decrease in size to 0 | series converges |

The ratio test with L = 1 is **inconclusive**, not divergent: both the harmonic series (L = 1, diverges) and Σ 1/n² (L = 1, converges) show why another test is needed. Integral test example: Σ 1/n² converges because ∫ from 1 to ∞ of dx/x² = 1 is finite.

## 6. Worked tests

Test Σ n / 2ⁿ with the ratio test:

    |aₙ₊₁ / aₙ| = ((n + 1)/2ⁿ⁺¹) / (n / 2ⁿ) = (n + 1) / (2n) → 1/2 < 1

so the series converges (absolutely). Test Σ nⁿ / n! in the same way: the ratio tends to e > 1, so it diverges.

Test Σ 1/(n² + 1) by comparison with Σ 1/n²: since 0 ≤ 1/(n² + 1) ≤ 1/n² and the p-series with p = 2 converges, our series converges.

## 7. Power series: centre and radius of convergence

A **power series** is an infinite sum of the form:

    Σ aₙ (x − c)ⁿ = a₀ + a₁(x − c) + a₂(x − c)² + …

- c is the **centre** of the series.
- The series converges absolutely for |x − c| < R and diverges for |x − c| > R.
- R is the **radius of convergence**; R can be 0, a positive number, or ∞.
- At the endpoints |x − c| = R the series may converge or diverge — check them separately, term by term.

The radius is found with the ratio test applied to |aₙ₊₁(x − c)ⁿ⁺¹| / |aₙ(x − c)ⁿ|: the condition |ratio| < 1 gives the interval |x − c| < R.

## 8. Worked radius examples

Example A: Σ (x − 2)ⁿ / n!. The ratio of successive terms has magnitude |x − 2| / (n + 1), which tends to 0 for every fixed x. So L = 0 < 1 always: the series converges for **every** real x, and R = ∞.

Example B: Σ xⁿ. The ratio is |x|, so it converges exactly when |x| < 1: R = 1, centre 0, and both endpoints x = ±1 diverge (1 + 1 + 1 + … and 1 − 1 + 1 − 1 + … neither shrink to zero in the first case and oscillate in the second — in a power series endpoint check you test the resulting numeric series directly).

Example C: Σ (x − 1)ⁿ / n. The ratio tends to |x − 1|, so R = 1. At x = 2 the series becomes the divergent harmonic series; at x = 0 it becomes the alternating harmonic series, which converges. Interval of convergence: [0, 2).

## 9. Exam traps

- Terms tending to 0 is **necessary but not sufficient**: the harmonic series is the counterexample.
- Ratio test L = 1 settles nothing — never write "diverges" for L = 1.
- A power series never converges outside its radius: |x − c| > R always diverges.
- Endpoints x = c ± R must be checked individually; do not guess.
- Σ 1/n is harmonic and **divergent**; Σ 1/n² converges to π²/6; do not swap them.
- Alternating series test needs terms decreasing to 0 **in absolute value**.
- Absolute convergence implies convergence, but convergence alone may be only conditional.
- If Σ aₙ diverges, that alone does not make Σ |aₙ| diverge or converge — check separately.`,
      keyTerms: [
        { term: "Series", definition: "The sum Σ aₙ of the terms of a sequence." },
        { term: "Partial sum", definition: "Sₙ = a₁ + … + aₙ, the sum of the first n terms." },
        { term: "Convergence", definition: "A series converges when lim Sₙ is finite." },
        { term: "Geometric series", definition: "a + ar + ar² + …; converges iff |r| < 1 to a/(1 − r)." },
        { term: "Harmonic series", definition: "Σ 1/n; diverges even though 1/n → 0." },
        { term: "p-series", definition: "Σ 1/nᵖ; converges iff p > 1." },
        { term: "Absolute convergence", definition: "Σ |aₙ| converges; stronger than convergence." },
        { term: "Conditional convergence", definition: "Σ aₙ converges but Σ |aₙ| diverges." },
        { term: "Power series", definition: "Σ aₙ(x − c)ⁿ with centre c." },
        { term: "Radius of convergence", definition: "R such that the power series converges for |x − c| < R and diverges for |x − c| > R." },
        { term: "Ratio test", definition: "L = lim |aₙ₊₁/aₙ|: L < 1 converges, L > 1 diverges, L = 1 inconclusive." },
      ],
      formulas: [
        { label: "Geometric sum", expr: "a/(1 − r), |r| < 1" },
        { label: "Harmonic series", expr: "Σ 1/n diverges" },
        { label: "p-series rule", expr: "converges iff p > 1" },
        { label: "Inverse squares", expr: "Σ 1/n² = π²/6" },
        { label: "Alternating harmonic", expr: "Σ (−1)ⁿ⁺¹/n = ln 2" },
        { label: "Power series", expr: "Σ aₙ(x − c)ⁿ, converges for |x − c| < R" },
      ],
      hintsAr: [
        { title: "اختبار الـ ratio", body: "لو L < 1 تقارب مطلق، لو L > 1 تباعد، ولو L = 1 الاختبار ما بيحسمش — متكتبش تباعد أبدًا عند L = 1." },
        { title: "الحدود بتروح لصفر مش كفاية", body: "الـ harmonic series حدودها بتروح للصفر وبتتباعد. لو الحد ما بيروحش لصفر يبقى تباعد أكيد (n-th term test)." },
        { title: "أطراف الـ radius", body: "عند |x − c| = R لازم تفحص الـ series العددية الناتجة لوحدها؛ الطرف ممكن يبقى جوه أو برا فترة التقارب." },
      ],
      questions: [
        {
          id: 'la-c5-q1',
          type: 'mcq',
          prompt: "A series converges when:",
          options: ["Its terms increase", "The limit of its partial sums is finite", "Its terms tend to infinity", "It has finitely many terms"],
          answer: 1,
          explanation: "Convergence means lim Sₙ exists and is finite.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q2',
          type: 'mcq',
          prompt: "The sum of 1 + 1/2 + 1/4 + 1/8 + … is:",
          options: ["1", "2", "4", "It diverges"],
          answer: 1,
          explanation: "Geometric series with a = 1, r = 1/2: sum = 1/(1 − 1/2) = 2.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q3',
          type: 'mcq',
          prompt: "The harmonic series Σ 1/n:",
          options: ["Converges", "Diverges", "Converges conditionally", "Equals ln 2"],
          answer: 1,
          explanation: "The harmonic series diverges by grouping terms, although 1/n → 0.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q4',
          type: 'mcq',
          prompt: "The p-series Σ 1/nᵖ converges when:",
          options: ["p ≤ 1", "p > 1", "p = 1", "p < 0"],
          answer: 1,
          explanation: "p-series converge exactly for p > 1 (p = 2 gives π²/6).",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q5',
          type: 'mcq',
          prompt: "The series of inverse squares Σ 1/n² converges to:",
          options: ["1", "π²/6", "e", "ln 2"],
          answer: 1,
          explanation: "Euler's result: Σ 1/n² = π²/6 ≈ 1.6449.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q6',
          type: 'mcq',
          prompt: "If lim aₙ ≠ 0, then Σ aₙ:",
          options: ["Converges", "Diverges", "Converges absolutely", "Is geometric"],
          answer: 1,
          explanation: "n-th term test: terms not tending to zero make the series diverge.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q7',
          type: 'mcq',
          prompt: "In the ratio test, L = 1 means:",
          options: ["The series converges", "The series diverges", "The test is inconclusive", "L must be recomputed as 0"],
          answer: 2,
          explanation: "L = 1 gives no conclusion; use another test.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q8',
          type: 'mcq',
          prompt: "The alternating harmonic series Σ (−1)ⁿ⁺¹/n is:",
          options: ["Absolutely convergent", "Conditionally convergent", "Divergent", "Geometric"],
          answer: 1,
          explanation: "It converges by the alternating test, but Σ 1/n diverges.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q9',
          type: 'mcq',
          prompt: "The alternating series test applies when the terms:",
          options: ["Increase to infinity", "Decrease in absolute value to 0", "Are all positive", "Have ratio L < 1"],
          answer: 1,
          explanation: "Alternating signs with sizes decreasing to 0 guarantee convergence.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q10',
          type: 'mcq',
          prompt: "The integral test requires f to be:",
          options: ["Negative and increasing", "Positive, continuous and decreasing", "Periodic", "Oscillating"],
          answer: 1,
          explanation: "For x ≥ 1, f positive, continuous and decreasing makes Σ f(n) and ∫ f equivalent.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q11',
          type: 'mcq',
          prompt: "A power series Σ aₙ(x − c)ⁿ converges absolutely when:",
          options: ["|x − c| < R", "|x − c| > R", "x > c always", "|x − c| = R always"],
          answer: 0,
          explanation: "Inside the radius of convergence it converges absolutely; outside it diverges.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q12',
          type: 'mcq',
          prompt: "The radius of convergence of Σ (x − 2)ⁿ/n! is:",
          options: ["1", "2", "∞", "0"],
          answer: 2,
          explanation: "The term ratio tends to 0 for every x, so R = ∞.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q13',
          type: 'mcq',
          prompt: "The sum of the convergent geometric series a + ar + ar² + … (|r| < 1) is:",
          options: ["a(1 + r)", "a/(1 − r)", "a/(1 + r)", "1/(1 − r)"],
          answer: 1,
          explanation: "Standard geometric sum: a/(1 − r).",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q14',
          type: 'mcq',
          prompt: "Which series converges absolutely?",
          options: ["Σ (−1)ⁿ/n", "Σ 1/n²", "Σ 1/n", "Σ n/2ⁿ with alternating sign removed is covered elsewhere"],
          answer: 1,
          explanation: "Σ 1/n² converges and all its terms are positive, so it also converges absolutely.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q15',
          type: 'tf',
          prompt: "If the terms of a series tend to 0, the series converges.",
          options: ["True", "False"],
          answer: 1,
          explanation: "False: the harmonic series has terms → 0 but diverges.",
          difficulty: 'easy',
          source: 'Chapter 5',
        },
        {
          id: 'la-c5-q16',
          type: 'tf',
          prompt: "A convergent power series cannot converge outside its radius of convergence.",
          options: ["True", "False"],
          answer: 0,
          explanation: "True: for |x − c| > R a power series always diverges.",
          difficulty: 'easy',
          source: 'Chapter 5',
        }
      ],
      flashcards: [
        { id: 'la-c5-f1', front: "When does a series converge?", back: "When the partial sums Sₙ tend to a finite limit." },
        { id: 'la-c5-f2', front: "Geometric series sum?", back: "a/(1 − r) for |r| < 1; diverges for |r| ≥ 1." },
        { id: 'la-c5-f3', front: "Harmonic series?", back: "Σ 1/n diverges (grouping proof)." },
        { id: 'la-c5-f4', front: "p-series rule?", back: "Converges iff p > 1; Σ 1/n² = π²/6." },
        { id: 'la-c5-f5', front: "Ratio test outcomes?", back: "L < 1 converges, L > 1 diverges, L = 1 inconclusive." },
        { id: 'la-c5-f6', front: "n-th term test?", back: "If aₙ does not tend to 0, the series diverges." },
        { id: 'la-c5-f7', front: "Alternating harmonic series?", back: "Converges conditionally to ln 2." },
        { id: 'la-c5-f8', front: "Absolute vs conditional?", back: "Absolute: Σ|aₙ| converges. Conditional: Σaₙ converges, Σ|aₙ| diverges." },
        { id: 'la-c5-f9', front: "Power series form?", back: "Σ aₙ(x − c)ⁿ; c is the centre." },
        { id: 'la-c5-f10', front: "Radius of convergence?", back: "Converges for |x − c| < R, diverges outside; check endpoints separately." },
      ],
    },

    {
      id: 'c6',
      number: 6,
      title: "Fourier Series",
      subtitle: "Coefficients, even/odd functions, sine and cosine series, period 2L and convergence",
      summary: `# Fourier Series

## 1. Trigonometric polynomials

A **trigonometric polynomial** of degree N is a finite sum of sines and cosines up to frequency N:

    P(x) = a₀/2 + Σ (aₙ cos nx + bₙ sin nx),   n = 1 … N

For example, P₂(x) = 1 + 2cos x + 3sin x + 4cos 2x + 5sin 2x is a trigonometric polynomial of degree 2 (writing a₀/2 as 1). It approximates a function of period 2π. A **trigonometric series** is the same sum allowed to run to infinity; a Fourier series is the trigonometric series whose coefficients come from the function itself (Section 2).

## 2. Fourier series of a 2π-periodic function

For f defined on [−π, π] and extended periodically with period 2π, the Fourier series is:

    f(x) ~ a₀/2 + Σ (aₙ cos nx + bₙ sin nx),   n = 1, 2, …

with coefficients (this convention is used throughout the chapter):

    a₀ = (1/π) ∫ f(x) dx,   aₙ = (1/π) ∫ f(x) cos(nx) dx,   bₙ = (1/π) ∫ f(x) sin(nx) dx

where every integral runs from −π to π. Some books absorb the 1/2 into a₀; here a₀/2 is the constant term, so for f(x) = 1 the series is just the constant term 1.

## 3. Even and odd functions

| Function type | Definition | Coefficients |
|---|---|---|
| **Even** | f(−x) = f(x) | bₙ = 0 for all n; only cosine terms (and a₀/2) |
| **Odd** | f(−x) = −f(x) | a₀ = aₙ = 0 for all n; only sine terms |

Checking parity first halves the integration work and removes whole families of terms. A sine-only series means the function is odd; a cosine-only series means it is even.

## 4. Worked example: f(x) = x on [−π, π]

f(x) = x is odd, so a₀ = aₙ = 0. For the sine coefficients:

    bₙ = (1/π) ∫ x sin(nx) dx = 2(−1)ⁿ⁺¹ / n

so

    x ~ Σ 2(−1)ⁿ⁺¹ sin(nx) / n = 2[ sin x − sin(2x)/2 + sin(3x)/3 − … ]

## 5. Worked example: f(x) = x² on [−π, π]

f(x) = x² is even, so every bₙ = 0. Compute a₀ = (1/π) ∫ x² dx = 2π²/3, hence the constant term a₀/2 = π²/3, and:

    aₙ = (1/π) ∫ x² cos(nx) dx = 4(−1)ⁿ / n²

so

    x² ~ π²/3 + Σ 4(−1)ⁿ cos(nx) / n²

Only cosine terms appear, exactly as the parity predicts.

## 6. Sine and cosine series on [0, π]

On [0, π] (or [0, L]) you choose an extension and keep only one family:

| Series | Extension | Form | Coefficient |
|---|---|---|---|
| **Sine series** | odd extension | Σ bₙ sin(nx) | bₙ = (2/π) ∫₀^π f(x) sin(nx) dx |
| **Cosine series** | even extension | a₀/2 + Σ aₙ cos(nx) | aₙ = (2/π) ∫₀^π f(x) cos(nx) dx |

So the sine series is used for the **odd extension** and the cosine series for the **even extension** — the sheet tests exactly this. Example: f(x) = x on [0, π] with the odd extension gives the same sine series as Section 4, because the odd extension of x from [0, π] onto [−π, π] is x itself.

## 7. Period 2L functions, on [−L, L]

For a function of period 2L on [−L, L], replace nx by nπx/L:

    f(x) ~ a₀/2 + Σ [aₙ cos(nπx/L) + bₙ sin(nπx/L)]

    a₀ = (1/L) ∫ f dx,  aₙ = (1/L) ∫ f(x) cos(nπx/L) dx,  bₙ = (1/L) ∫ f(x) sin(nπx/L) dx

integrals from −L to L. Example: f(x) = x on [−L, L] is odd, and bₙ = 2L(−1)ⁿ⁺¹ / (nπ), so:

    x ~ Σ [2L(−1)ⁿ⁺¹ / (nπ)] sin(nπx/L)

Setting L = π recovers Section 4.

## 8. Arbitrary intervals [a, b]

For f on [a, b] of length 2L = b − a, with centre m = (a + b)/2:

1. Shift the variable: set t = x − m, so the interval becomes [−L, L] in t.
2. Rewrite the function in t (for example f(x) = x on [0, 2] becomes t + 1 with t in [−1, 1]).
3. Compute a₀, aₙ, bₙ with the [−L, L] formulas of Section 7, then substitute t back.

Worked sketch: f(x) = x on [0, 2] has L = 1 and t = x − 1, so f = t + 1 on [−1, 1]. The constant part gives 1, and the odd part t gives Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπt). Hence x ~ 1 + Σ [2(−1)ⁿ⁺¹/(nπ)] sin(nπ(x − 1)) on [0, 2].

## 9. Convergence of the Fourier series

A Fourier series can represent **piecewise continuous** (piecewise smooth) functions, not only continuous or differentiable ones — including functions with jump discontinuities.

- At a point where f is continuous, the series converges to f(x).
- At a jump discontinuity, it converges to the **midpoint** of the left and right limits, (f(x⁺) + f(x⁻)) / 2.
- At the endpoints it converges to the midpoint of the periodic extension, which is the same midpoint rule.

So "the Fourier series converges to f everywhere" is false for discontinuous functions, and "it converges to the midpoint at jumps" is the correct statement.

## 10. Exam traps

- Even function → cosine terms only; odd function → sine terms only. Sine series are for odd **extensions**, cosine series for even extensions.
- The constant term here is a₀/2 with a₀ = (1/π) ∫ f — check which convention the question uses before writing coefficients.
- A 2π-periodic function is represented by cos(nx) and sin(nx); a period-2L function needs cos(nπx/L) and sin(nπx/L).
- Fourier series represent piecewise continuous functions; differentiability is not required.
- At jumps the series sums to the midpoint, not to either side's value.
- A trigonometric polynomial is a **finite** sum of sines and cosines; a Fourier series is infinite.
- f(x) = x on [−π, π] has sine terms only; f(x) = x² has cosine terms only (plus π²/3).`,
      keyTerms: [
        { term: "Trigonometric polynomial", definition: "Finite sum a₀/2 + Σ(aₙcos nx + bₙsin nx) up to frequency N." },
        { term: "Fourier series", definition: "The infinite trigonometric series with coefficients from f itself." },
        { term: "Coefficient aₙ", definition: "(1/π)∫ f(x)cos(nx) dx on [−π, π]; cosine coefficient on [−L, L] with 1/L and cos(nπx/L)." },
        { term: "Coefficient bₙ", definition: "(1/π)∫ f(x)sin(nx) dx on [−π, π]; sine coefficient on [−L, L] with 1/L and sin(nπx/L)." },
        { term: "Even function", definition: "f(−x) = f(x): bₙ = 0, cosine terms only." },
        { term: "Odd function", definition: "f(−x) = −f(x): a₀ = aₙ = 0, sine terms only." },
        { term: "Sine series", definition: "Odd-extension expansion on [0, L]: Σ bₙ sin(nπx/L)." },
        { term: "Cosine series", definition: "Even-extension expansion on [0, L]: a₀/2 + Σ aₙ cos(nπx/L)." },
        { term: "Period 2L", definition: "Function repeats every 2L; basis cos(nπx/L), sin(nπx/L)." },
        { term: "Midpoint convergence", definition: "At a jump the series sums to (f(x⁺) + f(x⁻))/2." },
      ],
      formulas: [
        { label: "Fourier series (2π)", expr: "f ~ a₀/2 + Σ(aₙcos nx + bₙsin nx)" },
        { label: "Coefficients (2π)", expr: "aₙ = (1/π)∫f cos(nx), bₙ = (1/π)∫f sin(nx) on [−π, π]" },
        { label: "f(x) = x on [−π, π]", expr: "x ~ Σ 2(−1)ⁿ⁺¹ sin(nx)/n" },
        { label: "f(x) = x² on [−π, π]", expr: "x² ~ π²/3 + Σ 4(−1)ⁿ cos(nx)/n²" },
        { label: "Period 2L basis", expr: "cos(nπx/L), sin(nπx/L)" },
        { label: "Jump convergence", expr: "(f(x⁺) + f(x⁻))/2" },
      ],
      hintsAr: [
        { title: "الـ parity الأول", body: "قبل ما تكامل حدد الدالة even ولا odd: even يعني cosine بس (bₙ = 0) وodd يعني sine بس (a₀ = aₙ = 0). ده بيختصر نص الشغل." },
        { title: "sine ولا cosine على [0, L]", body: "الـ sine series من الـ odd extension والـ cosine series من الـ even extension — متعكسهاش أبدًا." },
        { title: "عند القفزة", body: "الـ series بتتقارب عند نقطة الاستمرار لـ f(x) وعند الـ jump discontinuities للـ midpoint بين الطرفين." },
      ],
      questions: [
        {
          id: 'la-c6-q1',
          type: 'mcq',
          prompt: "The Fourier series of a 2π-periodic even function contains:",
          options: ["Only sine terms", "Only cosine terms", "Both sine and cosine terms", "Neither sine nor cosine"],
          answer: 1,
          explanation: "Even functions have bₙ = 0, leaving only cosine terms.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q2',
          type: 'mcq',
          prompt: "For an odd function, the Fourier series contains:",
          options: ["Only cosine terms", "Only sine terms", "Both sine and cosine terms", "The constant term only"],
          answer: 1,
          explanation: "Odd functions have a₀ = aₙ = 0, leaving only sine terms.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q3',
          type: 'mcq',
          prompt: "In our convention a₀/2 is the constant term. For f(x) = 1 on [−π, π], the Fourier series is:",
          options: ["0", "1", "2π", "sin x"],
          answer: 1,
          explanation: "a₀ = (1/π)∫1 dx = 2, so a₀/2 = 1 and all other coefficients vanish.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q4',
          type: 'mcq',
          prompt: "The Fourier series of f(x) = x on [−π, π] contains:",
          options: ["Only sine terms", "Only cosine terms", "Both sine and cosine terms", "The constant term only"],
          answer: 0,
          explanation: "x is odd, so only sine terms with coefficients 2(−1)ⁿ⁺¹/n appear.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q5',
          type: 'mcq',
          prompt: "For the even function f(x) = x² on [−π, π], the Fourier expansion uses:",
          options: ["Only sine terms", "Only cosine terms", "Both sine and cosine terms", "No terms at all"],
          answer: 1,
          explanation: "x² is even: bₙ = 0, constant term π²/3, cosine terms 4(−1)ⁿ/n².",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q6',
          type: 'mcq',
          prompt: "A Fourier sine series is used for:",
          options: ["An even extension", "An odd extension", "Any function", "A constant function"],
          answer: 1,
          explanation: "Sine series come from the odd extension of the function.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q7',
          type: 'mcq',
          prompt: "A Fourier cosine series is used for:",
          options: ["An odd extension", "An even extension", "Any function", "A discontinuous function only"],
          answer: 1,
          explanation: "Cosine series come from the even extension.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q8',
          type: 'mcq',
          prompt: "At a jump discontinuity, the Fourier series converges to:",
          options: ["The left-hand value", "The right-hand value", "The midpoint of the jump", "Zero"],
          answer: 2,
          explanation: "It converges to (f(x⁺) + f(x⁻))/2 at the jump.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q9',
          type: 'mcq',
          prompt: "A trigonometric polynomial of degree N is:",
          options: ["A finite sum of sines only", "An infinite series", "A finite sum of cosines only", "A finite sum of sines and cosines up to frequency N"],
          answer: 3,
          explanation: "Finite sum a₀/2 + Σ up to n = N of aₙcos nx + bₙsin nx.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q10',
          type: 'mcq',
          prompt: "A function of period 2L is represented using:",
          options: ["cos(nx) and sin(nx) with integer n only", "cos(nπx/L) and sin(nπx/L)", "Polynomials", "Exponential decay terms"],
          answer: 1,
          explanation: "Period 2L replaces nx by nπx/L in the basis functions.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q11',
          type: 'mcq',
          prompt: "Fourier series can represent:",
          options: ["Only continuous functions", "Only differentiable functions", "Piecewise continuous functions", "Only polynomials"],
          answer: 2,
          explanation: "Piecewise continuity (with piecewise smoothness) is enough.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q12',
          type: 'mcq',
          prompt: "For f(x) = x on [0, π], the Fourier sine series has coefficients bₙ =:",
          options: ["2(−1)ⁿ⁺¹/n", "4(−1)ⁿ/n²", "1/n²", "0"],
          answer: 0,
          explanation: "Odd extension gives bₙ = (2/π)∫₀^π x sin(nx) dx = 2(−1)ⁿ⁺¹/n.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q13',
          type: 'mcq',
          prompt: "The Fourier coefficient bₙ on [−π, π] is given by:",
          options: ["(1/π)∫ f(x) dx", "(1/π)∫ f(x) sin(nx) dx", "(1/π)∫ f(x) cos(nx) dx", "∫ f(x) dx without limits"],
          answer: 1,
          explanation: "bₙ uses sin(nx) against f over [−π, π], scaled by 1/π.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q14',
          type: 'mcq',
          prompt: "On [0, L], a Fourier series is computed using:",
          options: ["Only the odd extension", "Only the even extension", "Either extension, depending on the series wanted", "Taylor expansion"],
          answer: 2,
          explanation: "Choose the odd extension for a sine series or the even extension for a cosine series.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q15',
          type: 'tf',
          prompt: "A Fourier sine series is used for even functions.",
          options: ["True", "False"],
          answer: 1,
          explanation: "False: sine series correspond to odd extensions.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'la-c6-q16',
          type: 'tf',
          prompt: "At jump discontinuities the Fourier series converges to the midpoint.",
          options: ["True", "False"],
          answer: 0,
          explanation: "True: it sums to (f(x⁺) + f(x⁻))/2 there.",
          difficulty: 'easy',
          source: 'Chapter 6',
        }
      ],
      flashcards: [
        { id: 'la-c6-f1', front: "Fourier form on [−π, π]?", back: "a₀/2 + Σ(aₙcos nx + bₙsin nx)." },
        { id: 'la-c6-f2', front: "Coefficient formulas (2π)?", back: "a₀,aₙ,bₙ = (1/π)∫ over [−π,π] of f, f·cos(nx), f·sin(nx)." },
        { id: 'la-c6-f3', front: "Even function Fourier?", back: "bₙ = 0: cosine terms only." },
        { id: 'la-c6-f4', front: "Odd function Fourier?", back: "a₀ = aₙ = 0: sine terms only." },
        { id: 'la-c6-f5', front: "Fourier series of x on [−π, π]?", back: "Σ 2(−1)ⁿ⁺¹ sin(nx)/n." },
        { id: 'la-c6-f6', front: "Fourier series of x² on [−π, π]?", back: "π²/3 + Σ 4(−1)ⁿ cos(nx)/n²." },
        { id: 'la-c6-f7', front: "Sine series extension?", back: "Odd extension on [0, L]." },
        { id: 'la-c6-f8', front: "Cosine series extension?", back: "Even extension on [0, L]." },
        { id: 'la-c6-f9', front: "Period 2L basis?", back: "cos(nπx/L) and sin(nπx/L)." },
        { id: 'la-c6-f10', front: "Convergence at a jump?", back: "To the midpoint (f(x⁺) + f(x⁻))/2." },
      ],
    },
  ],
  resources: [
    { label: 'Linear Algebra — Comprehensive Question Bank (Chapters 1–3)', file: 'Linear Algebra/Linear Algebra (BS-201) — Comprehensive Question Bank (Chapters 1–3).pdf', kind: 'pdf' },
    { label: 'Arabic summary — Linear Algebra (BS-201)', file: 'Linear Algebra/ملخص شرح Linear Algebra (BS-201).md', kind: 'pdf' },
  ],
}
