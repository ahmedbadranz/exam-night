import type { Difficulty, Question } from '../types'

function mcq(
  id: string,
  source: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): Question {
  return { id, type: 'mcq', prompt, options, answer, explanation, difficulty, source }
}

function tf(
  id: string,
  source: string,
  difficulty: Difficulty,
  prompt: string,
  answer: number,
  explanation: string,
): Question {
  return { id, type: 'tf', prompt, options: ['True', 'False'], answer, explanation, difficulty, source }
}

function essay(
  id: string,
  source: string,
  difficulty: Difficulty,
  prompt: string,
  explanation: string,
): Question {
  return { id, type: 'essay', prompt, options: [], answer: -1, explanation, difficulty, source }
}

/**
 * Extra Linear Algebra questions and worked problems from the Sections folder:
 * Sec1 sheet with answer, Sec2 sheet with answer, Dr. Abeer Zidan's sheet.pdf
 * (Chapters 1-4 only), Matrial 1-3, Matrial 4-5 and Matrial 6.
 * Martina Safwat's revision PPTX repeats sheet.pdf questions and added no
 * unique items. Questions already covered in linear-algebra.ts, sheet 3 or
 * the banks are not repeated.
 */
export const linearAlgebraSectionQuestions: Record<string, Question[]> = {
  'linear-algebra/c1': [
    /* ---------- Sec1 sheet (worked problems) ---------- */
    essay(
      'la-c1-sec1-p1',
      'Sec1 sheet',
      'medium',
      'Solve the system: 3x₃ = 9; x₁ + 5x₂ − 2x₃ = 2; (1/3)x₁ + 2x₂ = 3.',
      `Augmented matrix:
[0 0 3 | 9]
[1 5 -2 | 2]
[1/3 2 0 | 3]

From the first equation, x₃ = 3.
The third equation gives (1/3)x₁ + 2x₂ = 3, so x₁ + 6x₂ = 9.
The second equation becomes x₁ + 5x₂ − 6 = 2, i.e. x₁ + 5x₂ = 8.
Subtracting the two equations gives x₂ = 1, hence x₁ = 3.

Solution: (x₁, x₂, x₃) = (3, 1, 3).`,
    ),
    essay(
      'la-c1-sec1-p2',
      'Sec1 sheet',
      'medium',
      'Classify each equation as linear or non-linear: (a) 2x − 3y + 4z = −10; (b) 2.123x₁ + 5.541x₂ − 9.101x₃ = 11.012; (c) x² + y² + z² = 1; (d) √2 x + (4/3)y = sin(π/3); (e) x + yz = 3.',
      `Linear equations have variables only to the first power, with no products, roots, or other non-linear functions of variables.

(a) Linear.
(b) Linear.
(c) Non-linear (squares: x², y², z²).
(d) Linear (√2 and sin(π/3) are constants; x and y appear to the first power).
(e) Non-linear (the product yz).

Answer: all of them except (c) and (e).`,
    ),
    essay(
      'la-c1-sec1-p3',
      'Sec1 sheet',
      'medium',
      'Solve the system: x + 3y + 6z = 25; 2x + 7y + 14z = 58; 2y + 5z = 19.',
      `Augmented matrix:
[1 3 6 | 25]
[2 7 14 | 58]
[0 2 5 | 19]

R₂ ← R₂ − 2R₁:
[1 3 6 | 25]
[0 1 2 | 8]
[0 2 5 | 19]

R₃ ← R₃ − 2R₂:
[1 3 6 | 25]
[0 1 2 | 8]
[0 0 1 | 3]

Back-substitution: z = 3; y + 2(3) = 8 → y = 2; x + 3(2) + 6(3) = 25 → x = 1.

Solution: (x, y, z) = (1, 2, 3).`,
    ),
    essay(
      'la-c1-sec1-p4',
      'Sec1 sheet',
      'medium',
      'Do the planes x + y − 3z = 2, 2x + y + z = 1 and 3x + 2y − 2z = 0 have a common point of intersection? If not, explain why.',
      `Form the augmented matrix and row reduce:
[1 1 -3 | 2]
[2 1 1 | 1]
[3 2 -2 | 0]

R₂ ← R₂ − 2R₁ gives [0 -1 7 | -3].
R₃ ← R₃ − 3R₁ gives [0 -1 7 | -6].

Replacing R₂ by −R₂ and eliminating:
RREF is
[1 0 4 | 0]
[0 1 -7 | 0]
[0 0 0 | 1]

The last row represents 0 = 1, a contradiction. Therefore the system is inconsistent: the three planes have no common point.`,
    ),
    essay(
      'la-c1-sec1-p5',
      'Sec1 sheet',
      'easy',
      'Solve the system by back-substitution: x + 3y − 2z = 5; y + 3z = 4; z = 1.',
      `Start from z = 1.
Then y + 3(1) = 4 → y = 1.
Finally x + 3(1) − 2(1) = 5 → x + 1 = 5 → x = 4.

Solution: (x, y, z) = (4, 1, 1).`,
    ),
    essay(
      'la-c1-mat13-bonus',
      'Matrial 1-3',
      'easy',
      'Solve the system: x + y = 27; 2x − y = 0.',
      `From 2x − y = 0 we get y = 2x.
Substitute into x + y = 27: x + 2x = 27 → 3x = 27 → x = 9.
Then y = 2(9) = 18.

Solution: (x, y) = (9, 18).`,
    ),
    essay(
      'la-c1-mat13-4x4-unique',
      'Matrial 1-3',
      'medium',
      'Solve the system: x₂ + x₃ − 2x₄ = −3; x₁ + 2x₂ − x₃ = 2; 2x₁ + 4x₂ + x₃ − 3x₄ = −2; x₁ − 4x₂ − 7x₃ − x₄ = −19.',
      `The augmented matrix row-reduces to
[1 0 0 0 | -1]
[0 1 0 0 | 2]
[0 0 1 0 | 1]
[0 0 0 1 | 3]

Check: 2 + 1 − 2(3) = −3; −1 + 4 − 1 = 2; −2 + 8 + 1 − 9 = −2; −1 − 8 − 7 − 3 = −19.

Solution: (x₁, x₂, x₃, x₄) = (−1, 2, 1, 3).`,
    ),
    essay(
      'la-c1-mat13-4x4-infinite',
      'Matrial 1-3',
      'medium',
      'Solve the system: x + y + 2z − 5w = 3; 2x + 5y − z − 9w = −3; 2x + y − z + 3w = −11; x − 3y + 2z + 7w = −5.',
      `The augmented matrix row-reduces to
[1 0 0 2 | -5]
[0 1 0 -3 | 2]
[0 0 1 -2 | 3]
[0 0 0 0 | 0]

The pivot variables are x, y, z and w is free:
x = −5 − 2w
y = 2 + 3w
z = 3 + 2w
w = w

General solution:
(x, y, z, w) = (−5, 2, 3, 0) + w(−2, 3, 2, 1), w ∈ ℝ.

For example, w = 1 gives (−7, 5, 5, 1).`,
    ),
    essay(
      'la-c1-mat13-homogeneous',
      'Matrial 1-3',
      'medium',
      'Solve the homogeneous system Ax = 0 for A = [1 1 1 1; 1 0 0 1; 1 2 2 0] and give a nonzero solution.',
      `Row reduce the augmented matrix:
[1 1 1 1 | 0]
[1 0 0 1 | 0]
[1 2 2 0 | 0]

R₂ ← R₂ − R₁: [0 −1 −1 0 | 0]
R₃ ← R₃ − R₁: [0 1 1 −1 | 0]

R₂ ← −R₂: [0 1 1 0 | 0]
R₃ ← R₃ − R₂: [0 0 0 −1 | 0] → w = 0.
Then y + z = 0 → y = −z.
Finally, x + y + z + w = 0 → x = 0.

Let z = t (free):
(x, y, z, w) = t(0, −1, 1, 0), t ∈ ℝ.

For example, t = 1 gives (0, −1, 1, 0).

(Note: the lecture notes end with (−t, t, −t, t), but substituting that into the third equation gives −t, not 0; row reduction forces w = 0. The verified solution is the one above.)`,
    ),
    essay(
      'la-c1-mat45-lc1',
      'Matrial 4-5',
      'easy',
      'Show that x = (−5, −2, −2) is a linear combination of u = (0, 1, 4), v = (1, 1, 2) and w = (3, 1, 2).',
      `Compute u − 2v − w:
(0, 1, 4) − 2(1, 1, 2) − (3, 1, 2)
= (0 − 2 − 3, 1 − 2 − 1, 4 − 4 − 2)
= (−5, −2, −2).

So x = u − 2v − w, which is a linear combination of u, v and w.`,
    ),
    essay(
      'la-c1-mat45-lc2',
      'Matrial 4-5',
      'easy',
      'Determine whether X = [5; 0] is a linear combination of X₁ = [1; 2] and X₂ = [3; −4].',
      `Solve aX₁ + bX₂ = X, i.e.
a + 3b = 5
2a − 4b = 0

The second equation gives a = 2b.
Then 2b + 3b = 5 → 5b = 5 → b = 1, and a = 2.

So X = 2X₁ + X₂; it is a linear combination of X₁ and X₂.`,
    ),
    essay(
      'la-c1-mat45-lc3',
      'Matrial 4-5',
      'medium',
      'Determine whether V = [10; 1; 4] is a linear combination of U₁ = [2; 3; 5], U₂ = [1; 2; 4] and U₃ = [−2; 2; 3].',
      `Solve aU₁ + bU₂ + cU₃ = V:
2a + b − 2c = 10
3a + 2b + 2c = 1
5a + 4b + 3c = 4

The augmented matrix reduces to
[1 0 0 | 1]
[0 1 0 | 2]
[0 0 1 | -3]

So a = 1, b = 2, c = −3, and
V = U₁ + 2U₂ − 3U₃.

Check: (2, 3, 5) + (2, 4, 8) + (6, −6, −9) = (10, 1, 4).`,
    ),
    essay(
      'la-c1-mat45-lc4',
      'Matrial 4-5',
      'medium',
      'Determine whether V = [−5; 11; 7] is a linear combination of U₁ = [1; −2; 2], U₂ = [0; 5; 5] and U₃ = [2; 0; 8].',
      `Solve aU₁ + bU₂ + cU₃ = V:
a + 2c = −5
−2a + 5b = 11
2a + 5b + 8c = 7

The augmented matrix row-reduces to
[1 0 2 | 0]
[0 1 4/5 | 0]
[0 0 0 | 1]

The last row gives 0 = 1, so the system is inconsistent.
Therefore V is not a linear combination of U₁, U₂ and U₃.`,
    ),
    essay(
      'la-c1-mat45-lc5',
      'Matrial 4-5',
      'medium',
      'Find m such that (m, 7, −4) is a linear combination of (−2, 2, 1) and (2, 1, −2).',
      `Solve a(−2, 2, 1) + b(2, 1, −2) = (m, 7, −4):
−2a + 2b = m
2a + b = 7
a − 2b = −4

From the last two equations: b = 7 − 2a, so a − 2(7 − 2a) = −4 → 5a = 10 → a = 2, b = 3.
Then m = −2(2) + 2(3) = 2.

So m = 2.`,
    ),
    /* ---------- Dr. Abeer sheet: worked problems ---------- */
    essay(
      'la-c1-sheet-p1',
      'Dr. Abeer sheet',
      'medium',
      'Solve by Gaussian elimination: x₁ + 2x₂ + x₃ = 6; 2x₁ − x₂ + 3x₃ = 14; 3x₁ + x₂ + 2x₃ = 13.',
      `Augmented matrix:
[1 2 1 | 6]
[2 -1 3 | 14]
[3 1 2 | 13]

R₂ ← R₂ − 2R₁ = [0, −5, 1 | 2]
R₃ ← R₃ − 3R₁ = [0, −5, −1 | −5]

R₃ ← R₃ − R₂ = [0, 0, −2 | −7] → x₃ = 7/2.
Then −5x₂ + 7/2 = 2 → −5x₂ = −3/2 → x₂ = 3/10.
Finally x₁ + 2(3/10) + 7/2 = 6 → x₁ + 3/5 + 35/10 = 6 → x₁ = 19/10.

Solution: (x₁, x₂, x₃) = (19/10, 3/10, 7/2) = (1.9, 0.3, 3.5).

Check: 1.9 + 2(0.3) + 3.5 = 6; 2(1.9) − 0.3 + 3(3.5) = 14; 3(1.9) + 0.3 + 2(3.5) = 13.

(Note: the printed sheet writes x₁ = 2/5, but 2/5 + 2(3/10) + 7/2 = 4.5 ≠ 6; the corrected value is 19/10.)`,
    ),
    essay(
      'la-c1-sheet-p3',
      'Dr. Abeer sheet',
      'easy',
      'Solve: 2x₁ + 3x₂ = 7; 4x₁ − x₂ = 1.',
      `From 4x₁ − x₂ = 1 we get x₂ = 4x₁ − 1.
Substitute into 2x₁ + 3x₂ = 7:
2x₁ + 3(4x₁ − 1) = 7 → 14x₁ − 3 = 7 → x₁ = 10/14 = 5/7.
Then x₂ = 4(5/7) − 1 = 20/7 − 7/7 = 13/7.

Solution: (x₁, x₂) = (5/7, 13/7).`,
    ),
    essay(
      'la-c1-sheet-p6',
      'Dr. Abeer sheet',
      'medium',
      'Solve the system and describe the solution set: x + y + z = 4; 2x + 2y + 2z = 8; x − y + z = 0.',
      `The second equation is 2 times the first, so it gives no new information.
Use x + y + z = 4 and x − y + z = 0.
Subtracting gives 2y = 4 → y = 2.
Then x + 2 + z = 4 → x = 2 − z. Let z = t.

General solution:
(x, y, z) = (2 − t, 2, t), t ∈ ℝ.

There are infinitely many solutions (one free variable).`,
    ),
    essay(
      'la-c1-sheet-p7',
      'Dr. Abeer sheet',
      'medium',
      'Solve the system using an inverse matrix or Gaussian elimination: x + 2y + z = 4; y − z = 1; 2x − y + 3z = 10.',
      `Augmented matrix:
[1 2 1 | 4]
[0 1 -1 | 1]
[2 -1 3 | 10]

R₃ ← R₃ − 2R₁ gives [0, −5, 1 | 2].
Then R₃ ← R₃ + 5R₂ gives [0, 0, −4 | 7], so z = −7/4.
From y − z = 1: y − (−7/4) = 1 → y = −3/4.
From x + 2y + z = 4: x + 2(−3/4) + (−7/4) = 4 → x − 13/4 = 4 → x = 29/4.

Solution: (x, y, z) = (29/4, −3/4, −7/4).

Note: the printed sheet writes x = 5, but substituting x = 5 gives 5 − 3/2 − 7/4 = 7/4, not 4; the correct value is 29/4.`,
    ),
    essay(
      'la-c1-sheet-p8',
      'Dr. Abeer sheet',
      'medium',
      'Determine whether b = [7; 5; 2] is in the column space of A = [1 2 1; 0 1 1; 2 5 3].',
      `Solve Ax = b using the augmented matrix
[1 2 1 | 7]
[0 1 1 | 5]
[2 5 3 | 2]

R₃ ← R₃ − 2R₁ gives [0, 1, 1 | −12].
R₃ ← R₃ − R₂ gives [0, 0, 0 | −17], i.e. 0 = −17.

The system is inconsistent, so b is not in Col(A).`,
    ),
    essay(
      'la-c1-sheet-p13',
      'Dr. Abeer sheet',
      'medium',
      'Solve the homogeneous system Ax = 0 for A = [1 2 1; 2 4 2]. Write the general solution in vector form.',
      `The second row is 2 times the first, so the system reduces to
x₁ + 2x₂ + x₃ = 0 → x₁ = −2x₂ − x₃.

Let x₂ = s and x₃ = t:
(x₁, x₂, x₃) = s(−2, 1, 0) + t(−1, 0, 1), s, t ∈ ℝ.

General solution:
x = s[−2; 1; 0] + t[−1; 0; 1], s, t ∈ ℝ.`,
    ),
    essay(
      'la-c1-sheet-p2-linear-independence',
      'Dr. Abeer sheet',
      'medium',
      'Determine whether v₁ = [1; 2; 3], v₂ = [2; 5; 3] and v₃ = [3; 8; 6] are linearly independent.',
      `Form A = [v₁ v₂ v₃] =
[1 2 3]
[2 5 8]
[3 3 6]

Compute det(A):
1(5·6 − 8·3) − 2(2·6 − 8·3) + 3(2·3 − 5·3)
= 1(30 − 24) − 2(12 − 24) + 3(6 − 15)
= 6 + 24 − 27 = 3.

Since det(A) = 3 ≠ 0, the columns are linearly independent. The only solution of c₁v₁ + c₂v₂ + c₃v₃ = 0 is c₁ = c₂ = c₃ = 0.

(Note: the printed sheet concludes "dependent", but its determinant/rank calculation is incorrect; the matrix has rank 3.)`,
    ),
    essay(
      'la-c1-p35-q1',
      'Dr. Abeer sheet',
      'medium',
      'Solve the linear system: x₂ − 4x₃ = 8; 2x₁ − 3x₂ + 2x₃ = 1; 4x₁ − 8x₂ + 12x₃ = 1.',
      `Eliminate x₁ using the second and third equations:
R₃ ← R₃ − 2R₂:
(4x₁ − 8x₂ + 12x₃) − 2(2x₁ − 3x₂ + 2x₃) = 1 − 2
−2x₂ + 8x₃ = −1.

But the first equation says x₂ − 4x₃ = 8, so −2x₂ + 8x₃ = −16.
This contradicts −2x₂ + 8x₃ = −1 (equivalently 0 = 15).

The system is inconsistent and has no solution.`,
    ),
    essay(
      'la-c1-p35-q6',
      'Dr. Abeer sheet',
      'medium',
      'Solve the system by elimination: x + y + z = 6; 2x − y + 3z = 14; x + 2y − z = 2.',
      `Augmented matrix:
[1 1 1 | 6]
[2 -1 3 | 14]
[1 2 -1 | 2]

R₂ ← R₂ − 2R₁: [0, −3, 1 | 2]
R₃ ← R₃ − R₁: [0, 1, −2 | −4]

Swap R₂ and R₃:
[1 1 1 | 6]
[0 1 -2 | -4]
[0 -3 1 | 2]

R₃ ← R₃ + 3R₂: [0, 0, −5 | −10] → z = 2.
Then y − 2(2) = −4 → y = 0.
Then x + 0 + 2 = 6 → x = 4.

Solution: (x, y, z) = (4, 0, 2).`,
    ),
    /* ---------- Sec2 sheet (systems / REF) ---------- */
    essay(
      'la-c1-sec2-p1',
      'Sec2 sheet',
      'medium',
      'Classify each matrix as REF only, RREF, or neither: M₁ = [0 0 0 0; 1 0 0 0; 0 1 0 0; 0 0 1 0]; M₂ = [1 1 0 1; 0 0 1 0; 0 0 0 1]; M₃ = [1 3 5; 2 3 0; 1 0 0]; M₄ = [1 0 2 3; 0 1 0 1; 0 1 2 0].',
      `M₁: Neither. A zero row appears above nonzero rows, so it is not in echelon form.
M₂: REF only. Pivots move right and zeros appear below them, but entries above the pivots are nonzero, so it is not reduced.
M₃: Neither. There is a nonzero entry below the first pivot (R₂ starts with 2), so it is not in echelon form.
M₄: Neither. Rows 2 and 3 both have a leading entry in column 2, so leading entries do not move strictly to the right.`,
    ),
    essay(
      'la-c1-sec2-p2',
      'Sec2 sheet',
      'medium',
      'Solve the system: x₂ + 5x₃ = −4; x₁ + 4x₂ + 3x₃ = −2; 2x₁ + 7x₂ + x₃ = −2.',
      `Augmented matrix:
[0 1 5 | -4]
[1 4 3 | -2]
[2 7 1 | -2]

Row reduction gives the RREF
[1 0 -17 | 0]
[0 1 5 | 0]
[0 0 0 | 1]

The last row represents 0 = 1, so the system is inconsistent and has no solution.`,
    ),
    essay(
      'la-c1-sec2-p3',
      'Sec2 sheet',
      'medium',
      'Solve the system: 2x₁ − 6x₃ = −8; x₂ + 2x₃ = 3; 3x₁ + 6x₂ − 2x₃ = −4.',
      `Augmented matrix:
[2 0 -6 | -8]
[0 1 2 | 3]
[3 6 -2 | -4]

Divide R₁ by 2: [1 0 −3 | −4].
R₃ ← R₃ − 3R₁: [0, 6, 7 | 8].
R₃ ← R₃ − 6R₂: [0, 0, −5 | −10] → x₃ = 2.
Then x₂ + 2(2) = 3 → x₂ = −1.
Then x₁ − 3(2) = −4 → x₁ = 2.

Solution: (x₁, x₂, x₃) = (2, −1, 2).`,
    ),
    /* ---------- Sec1 sheet MCQs ---------- */
    mcq(
      'la-c1-sec1-q6',
      'Sec1 sheet',
      'easy',
      'A linear equation in variables (x₁, x₂, …, xₙ) has the general form:',
      ['x₁x₂ + x₃ = b', 'a₁x₁ + a₂x₂ + … + aₙxₙ = b', 'a₁x₁² + a₂x₂ = b', 'a₁/x₁ + a₂x₂ = b'],
      1,
      'A linear equation is a sum of constants times first-power variables, with no variable products, powers other than 1, or variables in denominators.',
    ),
    mcq(
      'la-c1-sec1-q8',
      'Sec1 sheet',
      'easy',
      'A system of linear equations means:',
      ['One equation in many variables', 'Several equations sharing the same variables', 'Equations where coefficients vary', 'Quadratic equations only'],
      1,
      'A system is a collection of two or more linear equations that involve the same set of variables and must be solved together.',
    ),
    mcq(
      'la-c1-sec1-q9',
      'Sec1 sheet',
      'easy',
      'In two variables, a linear system can have:',
      ['Exactly one, infinitely many, or no solution', 'Only one solution', 'Two solutions maximum', 'Always infinitely many solutions'],
      0,
      'Two lines in the plane can intersect once (unique solution), coincide (infinitely many), or be parallel and distinct (no solution); there are no other cases.',
    ),
    mcq(
      'la-c1-sec1-q10',
      'Sec1 sheet',
      'easy',
      'The coefficient matrix of a system is formed by:',
      ['Only constants b', 'Random numbers', 'The coefficients of the variables arranged in columns', 'The variables themselves'],
      2,
      'Each column of the coefficient matrix holds the coefficients of one variable, in the order the equations are written.',
    ),
    mcq(
      'la-c1-sec1-q11',
      'Sec1 sheet',
      'easy',
      'Eliminating 5x₁ from the third equation by multiplying the first equation by −5 and adding it to the third is which row operation?',
      ['Scaling', 'Replacement', 'Interchange', 'None'],
      1,
      'Replacing one row by itself plus a multiple of another row is a row replacement. Interchange swaps rows, and scaling multiplies one row by a nonzero scalar.',
    ),
    mcq(
      'la-c1-sec1-q13',
      'Sec1 sheet',
      'easy',
      'Two linear systems are equivalent if:',
      ['They look the same', 'Their augmented matrices are identical', 'They have the same solution set', 'They have equal number of equations'],
      2,
      'Equivalence of systems means exactly that every solution of one system is a solution of the other: the solution sets are equal.',
    ),
    mcq(
      'la-c1-sec1-q14',
      'Sec1 sheet',
      'easy',
      'A system with no solution is called:',
      ['Consistent', 'Dependent', 'Independent', 'Inconsistent'],
      3,
      'A consistent system has at least one solution; a system with no solution is inconsistent.',
    ),
    mcq(
      'la-c1-sec1-q16',
      'Sec1 sheet',
      'easy',
      'Solve by elementary operations: 3x + y = 3; x + 2y = 1.',
      ['(x, y) = (1, 0)', '(x, y) = (0, 1)', '(x, y) = (2, 0)', '(x, y) = (1, 2)'],
      0,
      'From x + 2y = 1, x = 1 − 2y. Substitute: 3(1 − 2y) + y = 3 → 3 − 5y = 3 → y = 0, so x = 1.',
    ),
    /* ---------- Dr. Abeer sheet: chapter-1 MCQs ---------- */
    mcq(
      'la-c1-sheet-mcq2',
      'Dr. Abeer sheet',
      'easy',
      'The equation Ax = b has a solution if and only if:',
      ['b is in the row space of A', 'b is in the column space of A', 'b is zero', 'A is invertible'],
      1,
      'Ax is a linear combination of the columns of A, so Ax = b is solvable exactly when b lies in Col(A).',
    ),
    mcq(
      'la-c1-sheet-mcq3',
      'Dr. Abeer sheet',
      'easy',
      'In a consistent system, the number of pivots equals:',
      ['The number of variables', 'The number of equations', 'The rank of the matrix', 'Zero'],
      2,
      'The rank of a matrix is the number of pivot positions in its echelon form; the number of variables may include free variables as well.',
    ),
    mcq(
      'la-c1-sheet-mcq4',
      'Dr. Abeer sheet',
      'easy',
      'The operation R₂ ↔ R₃ is:',
      ['Row replacement', 'Row scaling', 'Row interchange', 'None'],
      2,
      'R₂ ↔ R₃ swaps the second and third rows, so it is a row interchange.',
    ),
    mcq(
      'la-c1-sheet-mcq7',
      'Dr. Abeer sheet',
      'easy',
      'The columns of an invertible matrix are:',
      ['Linearly dependent', 'Zero vectors', 'Equal', 'Linearly independent'],
      3,
      'An n × n matrix is invertible exactly when Ax = 0 has only x = 0, which means its columns are linearly independent.',
    ),
    mcq(
      'la-c1-sheet-mcq9',
      'Dr. Abeer sheet',
      'easy',
      'The equation Ax = 0 is called:',
      ['Homogeneous system', 'Inconsistent system', 'Nonhomogeneous system', 'None'],
      0,
      'A homogeneous system has zero on every right-hand side. Its solution set is Nul(A).',
    ),
    mcq(
      'la-c1-sheet-mcq10',
      'Dr. Abeer sheet',
      'easy',
      'A linear transformation always maps:',
      ['Lines to curves', 'Lines to lines', 'Lines to circles', 'Lines to parabolas'],
      1,
      'Intended answer: lines to lines. More precisely, T(p + tv) = T(p) + tT(v): the image is a line if T(v) ≠ 0, or a single point if T(v) = 0, but never a curve.',
    ),
    mcq(
      'la-c1-sheet-ex-q2',
      'Dr. Abeer sheet',
      'medium',
      'The homogeneous system [3 0 2; 6 1 1; 2 8 9] x = 0 has:',
      ['x₁ = 1, x₂ = 1, x₃ = 2', 'x₁ = 0, x₂ = 0, x₃ = 0', 'x₁ = 3, x₂ = −1, x₃ = −1', 'x₁ = 0, x₂ = −2, x₃ = 4'],
      1,
      'The coefficient matrix has det = 3(9 − 8) + 2(48 − 2) = 3 + 92 = 95 ≠ 0, so it is invertible. Therefore Ax = 0 has only the trivial solution (0, 0, 0).',
    ),
    /* ---------- Sec2 sheet: consistency MCQs ---------- */
    mcq(
      'la-c1-sec2-q5',
      'Sec2 sheet',
      'medium',
      'Test for consistency: 5x + 3y + 7z = 4; 3x + 26y + 2z = 9; 7x + 2y + 10z = 5.',
      ['Consistent, x = 1', 'Consistent, x = −1', 'Inconsistent system, solution does not exist', 'Consistent, infinite number of solutions possible'],
      3,
      'Row reduction gives x + (16/11)z = 7/11 and y − (1/11)z = 3/11, with z free. The system is consistent and has infinitely many solutions.',
    ),
    mcq(
      'la-c1-sec2-q6',
      'Sec2 sheet',
      'medium',
      'Test for consistency: 2x − 3y + 7z = 5; 3x + y − 3z = 13; 2x + 19y − 47z = 32.',
      ['Consistent, z = −1', 'Consistent, z = 0', 'Inconsistent', 'Consistent, z = 5'],
      2,
      'Row reduction gives a pivot in the augmented column (the last row becomes 0 = k with k ≠ 0), so the system is inconsistent.',
    ),
    /* ---------- Dr. Abeer sheet: chapter-1 True / False ---------- */
    tf(
      'la-c1-sheet-tf1',
      'Dr. Abeer sheet',
      'easy',
      'Every linear transformation can be represented by a matrix.',
      0,
      'True for finite-dimensional spaces with chosen bases: T(x) = Ax, where the columns of A are T(e₁), …, T(eₙ).',
    ),
    tf(
      'la-c1-sheet-tf3',
      'Dr. Abeer sheet',
      'easy',
      'A system with more equations than variables can still be consistent.',
      0,
      'True. For example, x = 1, y = 2, x + y = 3 has three equations in two variables and is consistent.',
    ),
    tf(
      'la-c1-sheet-tf4',
      'Dr. Abeer sheet',
      'easy',
      'The trivial solution means all variables are zero.',
      0,
      'True. The trivial solution is x = 0, i.e. x₁ = x₂ = ⋯ = xₙ = 0.',
    ),
    tf(
      'la-c1-sheet-tf5',
      'Dr. Abeer sheet',
      'easy',
      'Two parallel lines always have infinitely many solutions.',
      1,
      'False. Distinct parallel lines have no intersection (no solution); only coincident lines have infinitely many solutions.',
    ),
    tf(
      'la-c1-sheet-tf7',
      'Dr. Abeer sheet',
      'easy',
      'If one vector is a multiple of another, they are dependent.',
      0,
      'True. If v = cu, then cu − v = 0 is a nontrivial relation, so {u, v} is linearly dependent.',
    ),
    tf(
      'la-c1-sheet-tf8',
      'Dr. Abeer sheet',
      'easy',
      'Gaussian elimination uses column operations.',
      1,
      'False. Gaussian elimination uses elementary row operations on the augmented matrix; column operations can change the solution set.',
    ),
  ],

  'linear-algebra/c2': [
    /* ---------- Sec2 sheet: linear-transformation matrix ---------- */
    mcq(
      'la-c2-sec2-q4',
      'Sec2 sheet',
      'medium',
      'Write the matrix corresponding to the linear transformation y₁ = 2x₁ − x₂ − x₃; y₂ = 3x₃; y₃ = x₁ + x₂.',
      ['[2 −1 −1; 0 0 3; 1 1 0]', '[2 −1 −1; 0 0 3; 1 0 0]', '[2 −1 −1; 0 0 3; 1 1 1]', '[2 −1 −1; 0 1 3; 1 1 0]'],
      0,
      'Read the coefficients of x₁, x₂, x₃ in each output row: row 1 is (2, −1, −1), row 2 is (0, 0, 3), row 3 is (1, 1, 0).',
    ),
    /* ---------- Dr. Abeer sheet: chapter-2 MCQs ---------- */
    mcq(
      'la-c2-sheet-mcq3',
      'Dr. Abeer sheet',
      'easy',
      'What is the rank of a zero matrix?',
      ['0', '1', 'Number of rows', 'Number of columns'],
      0,
      'A zero matrix has no nonzero entries, hence no pivot positions, so its rank is 0.',
    ),
    mcq(
      'la-c2-sheet-mcq5',
      'Dr. Abeer sheet',
      'easy',
      'For matrices A and B of the same size, (A + B)ᵀ =',
      ['Aᵀ + Bᵀ', 'AᵀBᵀ', 'Bᵀ − Aᵀ', 'AB'],
      0,
      'Transpose acts entrywise under addition: the (i, j) entry of (A + B)ᵀ is a_{ji} + b_{ji}, which is the (i, j) entry of Aᵀ + Bᵀ.',
    ),
    mcq(
      'la-c2-sheet-mcq6',
      'Dr. Abeer sheet',
      'easy',
      'Which of the following is not a subspace of ℝⁿ?',
      ['Null space of a matrix', 'Column space of a matrix', 'Set of vectors in ℝⁿ with sum of entries = 1', 'ℝⁿ itself'],
      2,
      'The set {x : x₁ + ⋯ + xₙ = 1} does not contain the zero vector (sum 0) and is not closed under scalar multiplication, so it is not a subspace.',
    ),
    mcq(
      'la-c2-sheet-mcq7',
      'Dr. Abeer sheet',
      'easy',
      'If A is 3 × 3 and rank(A) = 3, then A is:',
      ['Invertible', 'Singular', 'Zero matrix', 'Non-square'],
      0,
      'Full rank 3 gives three pivots, so det(A) ≠ 0 and A is invertible.',
    ),
    /* ---------- Dr. Abeer sheet: exercises MCQs ---------- */
    mcq(
      'la-c2-sheet-ex-q13',
      'Dr. Abeer sheet',
      'easy',
      'If A is a square matrix, then (Aᵀ)ᵀ =',
      ['A⁻¹', 'A', 'Aᵀ', 'I'],
      1,
      'Transposing twice returns every entry to its original position, so (Aᵀ)ᵀ = A.',
    ),
    mcq(
      'la-c2-sheet-ex-q14',
      'Dr. Abeer sheet',
      'easy',
      'Which of the following operations is not valid for all matrices?',
      ['Matrix addition', 'Scalar multiplication', 'Matrix division', 'Transpose'],
      2,
      'There is no general matrix division operation for arbitrary matrices; division is replaced by multiplication by an inverse when the matrix is invertible.',
    ),
    mcq(
      'la-c2-sheet-ex-q15',
      'Dr. Abeer sheet',
      'easy',
      'The identity matrix is always:',
      ['Singular', 'Invertible', 'Zero matrix', 'Non-square'],
      1,
      'Iₙ is square and satisfies Iₙ·Iₙ = Iₙ, so it is invertible with Iₙ⁻¹ = Iₙ and det(Iₙ) = 1.',
    ),
    mcq(
      'la-c2-sheet-ex-q22',
      'Dr. Abeer sheet',
      'easy',
      'If A has a zero row, then its rank is:',
      ['Equal to the number of rows', 'Less than the number of rows', 'Equal to the number of columns', 'Always 0'],
      1,
      'A zero row contains no pivot, so there are fewer than m pivots in an m-row matrix; hence rank(A) < number of rows. (It need not be 0.)',
    ),
    /* ---------- Dr. Abeer sheet: chapter-2 True / False ---------- */
    tf(
      'la-c2-sheet-ex-q7',
      'Dr. Abeer sheet',
      'easy',
      'If A is an m × n matrix and B is an n × p matrix, then AB is of size p × m.',
      1,
      'False. AB has size m × p (rows of A by columns of B), not p × m.',
    ),
    tf(
      'la-c2-sheet-ex-q17',
      'Dr. Abeer sheet',
      'easy',
      'If A is invertible, the only solution of Ax = 0 is the trivial solution.',
      0,
      'True. Multiply Ax = 0 by A⁻¹: x = A⁻¹0 = 0.',
    ),
    tf(
      'la-c2-sheet-ex-q21',
      'Dr. Abeer sheet',
      'medium',
      'The sum of two invertible matrices is always invertible.',
      1,
      'False. For example, I and −I are invertible, but I + (−I) = 0 is not invertible.',
    ),
    tf(
      'la-c2-sheet-tf15',
      'Dr. Abeer sheet',
      'easy',
      'The null space of a matrix always contains the zero vector.',
      0,
      'True. A·0 = 0 for every matrix A, so 0 ∈ Nul(A).',
    ),
    /* ---------- Dr. Abeer sheet: chapter-2 worked problems ---------- */
    essay(
      'la-c2-sheet-p4',
      'Dr. Abeer sheet',
      'easy',
      'Find the inverse of A = [1 2; 3 4] and use it to solve Ax = [5; 11].',
      `det(A) = (1)(4) − (2)(3) = 4 − 6 = −2 ≠ 0, so A is invertible.

A⁻¹ = (1/−2)[4 −2; −3 1] = [−2 1; 3/2 −1/2].

x = A⁻¹b = [−2 1; 3/2 −1/2][5; 11] = [−10 + 11; 15/2 − 11/2] = [1; 2].

Solution: x = [1; 2].`,
    ),
    essay(
      'la-c2-sheet-p5',
      'Dr. Abeer sheet',
      'easy',
      'For T(x, y) = (3x + 2y, x − y), find the standard matrix of T and compute T(2, −1).',
      `The columns of the standard matrix are T(e₁) and T(e₂):
T(1, 0) = (3, 1), T(0, 1) = (2, −1).
So A = [3 2; 1 −1].

T(2, -1) = [3 2; 1 −1][2; −1] = [6 − 2; 2 + 1] = [4; 3].`,
    ),
    essay(
      'la-c2-sheet-p10',
      'Dr. Abeer sheet',
      'easy',
      'Determine the rank of A = [1 2 3; 2 4 6; 1 1 1].',
      `Row reduce:
R₂ ← R₂ − 2R₁ gives [0, 0, 0].
R₃ ← R₃ − R₁ gives [0, −1, −2].

There are pivots in columns 1 and 2 only, so rank(A) = 2.`,
    ),
    essay(
      'la-c2-sheet-p11',
      'Dr. Abeer sheet',
      'medium',
      'Find a basis for the column space of A = [1 0 2; 2 1 5; 3 1 8].',
      `Row reduce A:
[1 0 2]
[2 1 5]
[3 1 8]

R₂ ← R₂ − 2R₁: [0, 1, 1]
R₃ ← R₃ − 3R₁: [0, 1, 2]
R₃ ← R₃ − R₂: [0, 0, 1].

There are pivots in columns 1, 2 and 3, so rank(A) = 3 (also det A = 1). Therefore all three columns of A are pivot columns and form a basis of Col(A):
{[1; 2; 3], [0; 1; 1], [2; 5; 8]}.

(Note: the printed sheet lists only the first two columns, which would give a 2-dimensional space; that is incorrect because A is invertible.)`,
    ),
    essay(
      'la-c2-sheet-p12',
      'Dr. Abeer sheet',
      'medium',
      'Determine whether A = [2 3; 1 4] is invertible and solve Ax = b for b = [5; 6].',
      `det(A) = (2)(4) − (3)(1) = 8 − 3 = 5 ≠ 0, so A is invertible.

A⁻¹ = (1/5)[4 −3; −1 2] = [4/5 −3/5; −1/5 2/5].

x = A⁻¹b = (1/5)[4 −3; −1 2][5; 6] = (1/5)[20 − 18; −5 + 12] = (1/5)[2; 7] = [2/5; 7/5].

Solution: x = 2/5, y = 7/5 (x = 0.4, y = 1.4).

(Note: the printed sheet lists x = −0.6 because of an arithmetic slip in the first component; substituting (0.4, 1.4) gives A x = [2(0.4) + 3(1.4); 1(0.4) + 4(1.4)] = [5; 6], while (−0.6, 1.4) does not.)`,
    ),
    /* ---------- Matrial 6: subspaces, bases and rank ---------- */
    essay(
      'la-c2-mat6-subspace1',
      'Matrial 6',
      'medium',
      'Show that W = {[x; x] : x ∈ ℝ} is a subspace of ℝ².',
      `Use the subspace test.
1. Zero vector: x = 0 gives [0; 0] ∈ W.
2. Addition: [a; a] + [b; b] = [a + b; a + b] ∈ W.
3. Scalar multiplication: c[a; a] = [ca; ca] ∈ W.

W is nonempty and closed under addition and scalar multiplication, so W is a subspace of ℝ². (Geometrically it is the line y = x through the origin.)`,
    ),
    essay(
      'la-c2-mat6-subspace2',
      'Matrial 6',
      'easy',
      'Show that W = {(x₁, 1, x₃) : x₁, x₃ ∈ ℝ} is not a subspace of ℝ³.',
      `The zero vector (0, 0, 0) is not in W because its second coordinate is 0, not 1.

Also, closure fails: (a, 1, b) + (c, 1, d) = (a + c, 2, b + d), whose second coordinate is 2, so the sum is not in W.

Therefore W is not a subspace of ℝ³.`,
    ),
    essay(
      'la-c2-mat6-subspace3',
      'Matrial 6',
      'medium',
      'Let W = {[a + b; a − 2b; 2a + 3b] : a, b ∈ ℝ}. Show that W is a subspace and find a basis for it.',
      `Write
[a + b; a − 2b; 2a + 3b] = a[1; 1; 2] + b[1; −2; 3],
so W = span{[1; 1; 2], [1; −2; 3]}. A span of vectors is always a subspace.

The two vectors are not scalar multiples of each other, so they are linearly independent and span W. Therefore
{[1; 1; 2], [1; −2; 3]}
is a basis of W, and dim W = 2.`,
    ),
    essay(
      'la-c2-mat6-nullbasis',
      'Matrial 6',
      'hard',
      'Find a basis for the null space of A = [−3 6 −1 1 −7; 1 −2 2 3 −1; 2 −4 5 8 −4].',
      `Row reduction gives the equations
x₁ − 2x₂ − x₄ + 3x₅ = 0
x₃ + 2x₄ − 2x₅ = 0

So
x₁ = 2x₂ + x₄ − 3x₅
x₃ = −2x₄ + 2x₅
with x₂, x₄, x₅ free.

Taking (x₂, x₄, x₅) = (1, 0, 0), (0, 1, 0), (0, 0, 1) gives the basis vectors:
u = [2; 1; 0; 0; 0]
v = [1; 0; −2; 1; 0]
w = [−3; 0; 2; 0; 1]

The null space has dimension 3 (rank A = 2).`,
    ),
    essay(
      'la-c2-mat6-rankB',
      'Matrial 6',
      'medium',
      'Find the rank of B = [1 0 2 1; 0 1 3 −1; 1 1 5 0] and the dimension of its span.',
      `Notice R₃ = R₁ + R₂:
[1, 1, 5, 0] = [1, 0, 2, 1] + [0, 1, 3, −1].

So R₃ is redundant. R₁ and R₂ are nonzero with pivots in different columns, so row reduction gives two pivots:
rank(B) = 2.
The dimension of the span of its rows (or columns) is also 2.`,
    ),
    essay(
      'la-c2-mat6-dep',
      'Matrial 6',
      'easy',
      'Are v₁ = (1, 2, 3) and v₂ = (2, 4, 6) linearly independent? What is the dimension of their span?',
      `v₂ = 2v₁, so v₂ − 2v₁ = 0 is a nontrivial dependence relation. The vectors are linearly dependent.

Since v₂ is a multiple of v₁, span{v₁, v₂} = span{v₁}, and the single nonzero vector v₁ forms a basis. Thus dim(span{v₁, v₂}) = 1.`,
    ),
    /* ---------- Dr. Abeer sheet: chapter-2 problems (p.35) ---------- */
    essay(
      'la-c2-p35-q2',
      'Dr. Abeer sheet',
      'easy',
      'Let A = [1 2; 3 4] and B = [2 0; 1 3]. Find AB + 2A.',
      `AB = [1·2 + 2·1, 1·0 + 2·3; 3·2 + 4·1, 3·0 + 4·3] = [4 6; 10 12].
2A = [2 4; 6 8].

AB + 2A = [4 + 2, 6 + 4; 10 + 6, 12 + 8] = [6 10; 16 20].`,
    ),
    essay(
      'la-c2-p35-q3',
      'Dr. Abeer sheet',
      'easy',
      'Compute AB for A = [1 2; 3 4] and B = [0 1; 1 0].',
      `AB = [1·0 + 2·1, 1·1 + 2·0; 3·0 + 4·1, 3·1 + 4·0]
= [2 1; 4 3].`,
    ),
    essay(
      'la-c2-p35-q4',
      'Dr. Abeer sheet',
      'medium',
      'Determine if b = [4; 2; 9] is in the column space of A = [1 2 1; 0 1 1; 2 5 3].',
      `Solve Ax = b. The augmented matrix is
[1 2 1 | 4]
[0 1 1 | 2]
[2 5 3 | 9]

R₃ ← R₃ − 2R₁ gives [0, 1, 1 | 1].
R₃ ← R₃ − R₂ gives [0, 0, 0 | −1], i.e. 0 = −1.

The system is inconsistent, so b is not in Col(A).`,
    ),
    essay(
      'la-c2-p35-q5',
      'Dr. Abeer sheet',
      'medium',
      'Find a basis for the null space of A = [1 2 3; 2 4 6].',
      `R₂ = 2R₁, so the system reduces to the single equation
x₁ + 2x₂ + 3x₃ = 0 → x₁ = −2x₂ − 3x₃.

Let x₂ = s and x₃ = t:
(x₁, x₂, x₃) = s(−2, 1, 0) + t(−3, 0, 1).

Basis: {[−2; 1; 0], [−3; 0; 1]}. The nullity is 2.`,
    ),
    /* ---------- Matrial 1-3: matrix arithmetic ---------- */
    essay(
      'la-c2-mat13-mult1',
      'Matrial 1-3',
      'easy',
      'Compute AB for A = [−1 3; 4 −2; 5 0] and B = [−3 2; −4 1].',
      `A is 3 × 2 and B is 2 × 2, so AB is 3 × 2.

AB = [
(−1)(−3) + (3)(−4), (−1)(2) + (3)(1);
(4)(−3) + (−2)(−4), (4)(2) + (−2)(1);
(5)(−3) + (0)(−4), (5)(2) + (0)(1)
]
= [−9 1; −4 6; −15 10].`,
    ),
    essay(
      'la-c2-mat13-mult2',
      'Matrial 1-3',
      'easy',
      'Compute AB for A = [2 1; 3 0] and B = [4 6; 2 −1].',
      `AB = [2·4 + 1·2, 2·6 + 1·(−1); 3·4 + 0·2, 3·6 + 0·(−1)]
= [10 11; 12 18].`,
    ),
    essay(
      'la-c2-mat13-arith',
      'Matrial 1-3',
      'medium',
      'For A = [−1 2; 0 1] and B = [1 3; −1 2], compute A + B. Also, for A = [1 2 4; −3 0 −1; 2 1 2] and B = [2 0 0; 1 −4 3; −1 3 2], compute 3A − B.',
      `First:
A + B = [−1 + 1, 2 + 3; 0 + (−1), 1 + 2] = [0 5; −1 3].

Second:
3A = [3 6 12; −9 0 −3; 6 3 6]
3A − B = [3 − 2, 6 − 0, 12 − 0; −9 − 1, 0 − (−4), −3 − 3; 6 − (−1), 3 − 3, 6 − 2]
= [1 6 12; −10 4 −6; 7 0 4].`,
    ),
    essay(
      'la-c2-mat13-transpose',
      'Matrial 1-3',
      'easy',
      'Find the transpose of A = [3 4; −2 5] and B = [3 2 5]. Also verify that C = [2 −1; −1 3] is symmetric.',
      `Aᵀ = [3 −2; 4 5] (swap rows and columns).
B is 1 × 3, so Bᵀ is 3 × 1: Bᵀ = [3; 2; 5].
Cᵀ = [2 −1; −1 3] = C, so C is symmetric.`,
    ),
    /* ---------- Matrial 4-5: inverses and a singular matrix ---------- */
    essay(
      'la-c2-mat45-noinv',
      'Matrial 4-5',
      'medium',
      'Show that A = [1 2 0; 3 −1 2; −2 3 −2] has no inverse.',
      `Compute the determinant:
det(A) = 1[(−1)(−2) − (2)(3)] − 2[(3)(−2) − (2)(−2)] + 0
= 1(2 − 6) − 2(−6 + 4)
= −4 − 2(−2) = −4 + 4 = 0.

Since det(A) = 0, A is singular (non-invertible). Equivalently, row reduction of [A | I] produces a zero row on the left, so the identity cannot appear and A⁻¹ does not exist.`,
    ),
    essay(
      'la-c2-mat45-inv1',
      'Matrial 4-5',
      'easy',
      'Find the inverse of A = [3 −1; −2 2].',
      `det(A) = (3)(2) − (−1)(−2) = 6 − 2 = 4.

A⁻¹ = (1/4)[2 1; 2 3] = [1/2 1/4; 1/2 3/4].

Check: A·A⁻¹ = I.`,
    ),
    essay(
      'la-c2-mat45-inv2',
      'Matrial 4-5',
      'easy',
      'Find the inverse of A = [5 3; 2 1].',
      `det(A) = (5)(1) − (3)(2) = 5 − 6 = −1.

A⁻¹ = (1/−1)[1 −3; −2 5] = [−1 3; 2 −5].

Check: [5 3; 2 1][−1 3; 2 −5] = [−5 + 6, 15 − 15; −2 + 2, 6 − 5] = I.`,
    ),
    essay(
      'la-c2-mat45-inv3',
      'Matrial 4-5',
      'hard',
      'Find the inverse of A = [1 −1 0; 1 0 −1; −6 2 3] using Gauss-Jordan elimination on [A | I].',
      `Row reduce [A | I]:
[1 −1 0 | 1 0 0]
[1 0 −1 | 0 1 0]
[−6 2 3 | 0 0 1]

R₂ ← R₂ − R₁; R₃ ← R₃ + 6R₁:
[1 −1 0 | 1 0 0]
[0 1 −1 | −1 1 0]
[0 −4 3 | 6 0 1]

R₃ ← R₃ + 4R₂:
[1 −1 0 | 1 0 0]
[0 1 −1 | −1 1 0]
[0 0 −1 | 2 4 1]

R₃ ← −R₃:
[1 −1 0 | 1 0 0]
[0 1 −1 | −1 1 0]
[0 0 1 | −2 −4 −1]

R₂ ← R₂ + R₃:
[1 −1 0 | 1 0 0]
[0 1 0 | −3 −3 −1]
[0 0 1 | −2 −4 −1]

R₁ ← R₁ + R₂:
[1 0 0 | −2 −3 −1]
[0 1 0 | −3 −3 −1]
[0 0 1 | −2 −4 −1]

Hence A⁻¹ = [−2 −3 −1; −3 −3 −1; −2 −4 −1].

Check: A·A⁻¹ = I₃.`,
    ),
  ],

  'linear-algebra/c3': [
    /* ---------- Dr. Abeer sheet: chapter-3 MCQs ---------- */
    mcq(
      'la-c3-sheet-mcq2',
      'Dr. Abeer sheet',
      'easy',
      'The determinant of [2 3; 4 5] is:',
      ['2 × 5 − 3 × 4 = −2', '2 × 4 − 3 × 5 = −7', '3 × 5 − 4 × 2 = 7', '2 × 3 + 4 × 5 = 26'],
      0,
      'For [a b; c d], det = ad − bc. Here det = (2)(5) − (3)(4) = 10 − 12 = −2.',
    ),
    mcq(
      'la-c3-sheet-mcq4',
      'Dr. Abeer sheet',
      'easy',
      'The determinant of an identity matrix of any order is:',
      ['0', '1', '−1', 'Depends on the order'],
      1,
      'Iₙ is diagonal with every diagonal entry equal to 1, so det(Iₙ) = 1·1···1 = 1.',
    ),
    mcq(
      'la-c3-sheet-mcq8',
      'Dr. Abeer sheet',
      'easy',
      'If a row of a matrix is multiplied by 3, the determinant becomes:',
      ['Multiplied by 3', 'Divided by 3', 'Multiplied by 9', 'Unchanged'],
      0,
      'The determinant is linear in each row separately. Scaling one row by 3 multiplies the determinant by 3 (scaling all rows of an n × n matrix gives 3ⁿ).',
    ),
    /* ---------- Dr. Abeer sheet: exercises MCQs ---------- */
    mcq(
      'la-c3-sheet-ex-q26',
      'Dr. Abeer sheet',
      'easy',
      'The determinant of a 1 × 1 matrix [a] equals:',
      ['a', '0', '1', 'Undefined'],
      0,
      'For a 1 × 1 matrix, det([a]) = a (the single entry itself).',
    ),
    mcq(
      'la-c3-sheet-ex-q32',
      'Dr. Abeer sheet',
      'medium',
      'For invertible matrices A and B of the same size, det(AB⁻¹) =',
      ['det(A)/det(B)', 'det(A)det(B)', 'det(A) − det(B)', 'None'],
      0,
      'det(AB⁻¹) = det(A)det(B⁻¹) = det(A)·(1/det(B)) = det(A)/det(B).',
    ),
    mcq(
      'la-c3-sheet-ex-q34',
      'Dr. Abeer sheet',
      'easy',
      'A determinant value of −5 indicates that:',
      ['The transformation reverses orientation', 'The matrix is singular', 'The matrix is diagonal', 'The matrix has no inverse'],
      0,
      'A negative determinant means orientation is reversed (a reflection-type reversal); a magnitude of 5 gives area/volume scale factor 5. det ≠ 0, so the matrix is invertible.',
    ),
    tf(
      'la-c3-sheet-tf19',
      'Dr. Abeer sheet',
      'easy',
      'The determinant of a (square) zero matrix is always zero.',
      0,
      'True. A square zero matrix is triangular with all diagonal entries 0, so its determinant is 0 (for order n ≥ 1).',
    ),
    /* ---------- Dr. Abeer sheet: worked determinant problems ---------- */
    essay(
      'la-c3-sheet-p14',
      'Dr. Abeer sheet',
      'easy',
      'If A = [1 2; 3 4] and B = [2 0; 1 2], find det(AB).',
      `det(A) = (1)(4) − (2)(3) = 4 − 6 = −2.
det(B) = (2)(2) − (0)(1) = 4.
det(AB) = det(A)det(B) = (−2)(4) = −8.`,
    ),
    essay(
      'la-c3-sheet-p15',
      'Dr. Abeer sheet',
      'medium',
      'Find det(A) for A = [1 0 2; −1 3 1; 0 2 4].',
      `Expand along the first row:
det(A) = 1·det[3 1; 2 4] − 0·det[−1 1; 0 4] + 2·det[−1 3; 0 2]
= 1(12 − 2) + 2(−2 − 0)
= 10 − 4 = 6.`,
    ),
    essay(
      'la-c3-p35-q7',
      'Dr. Abeer sheet',
      'easy',
      'Find the determinant of A = [4 3; 2 1].',
      `det(A) = (4)(1) − (3)(2) = 4 − 6 = −2.`,
    ),
    essay(
      'la-c3-p35-q8',
      'Dr. Abeer sheet',
      'medium',
      'Find det(A) for A = [1 2 3; 0 1 4; 5 6 0].',
      `Expand along the first row:
det(A) = 1·det[1 4; 6 0] − 2·det[0 4; 5 0] + 3·det[0 1; 5 6]
= 1(0 − 24) − 2(0 − 20) + 3(0 − 5)
= −24 + 40 − 15 = 1.`,
    ),
    essay(
      'la-c3-p35-q9',
      'Dr. Abeer sheet',
      'medium',
      'Compute the determinant by cofactor expansion along the second row: A = [2 0 1; 3 1 −1; 1 2 1].',
      `The second-row cofactors are:
C₂₁ = −det[0 1; 2 1] = −(0 − 2) = 2
C₂₂ = +det[2 1; 1 1] = 2 − 1 = 1
C₂₃ = −det[2 0; 1 2] = −4.

Expanding along row 2:
det(A) = 3C₂₁ + 1C₂₂ + (−1)C₂₃
= 3(2) + 1(1) + (−1)(−4)
= 6 + 1 + 4 = 11.`,
    ),
    essay(
      'la-c3-p35-q10',
      'Dr. Abeer sheet',
      'easy',
      'Let A be a 3 × 3 matrix with det(A) = 5. Find det(2A).',
      `Multiplying an n × n matrix by a scalar k multiplies each of its n rows by k, so
det(kA) = kⁿ det(A).

Here n = 3 and k = 2:
det(2A) = 2³ det(A) = 8 × 5 = 40.`,
    ),
    essay(
      'la-c3-p35-q11',
      'Dr. Abeer sheet',
      'easy',
      'Find the determinant of A = [2 0 0; 0 3 0; 0 0 4].',
      `A is diagonal (hence triangular). The determinant of a triangular matrix is the product of its diagonal entries:
det(A) = 2 × 3 × 4 = 24.`,
    ),
    essay(
      'la-c3-p35-q14',
      'Dr. Abeer sheet',
      'easy',
      'Find det(A) for A = [2 1 0; 0 3 4; 0 0 5].',
      `A is upper triangular, so its determinant is the product of the diagonal entries:
det(A) = 2 × 3 × 5 = 30.`,
    ),
    essay(
      'la-c3-p35-q13',
      'Dr. Abeer sheet',
      'medium',
      'Find the determinant of A = [1 1 1; 1 2 3; 1 3 6].',
      `Subtract R₁ from R₂ and R₃:
[1 1 1; 0 1 2; 0 2 5].

Expanding along the first column:
det(A) = 1·det[1 2; 2 5] = (1)(5) − (2)(2) = 5 − 4 = 1.`,
    ),
  ],

  'linear-algebra/c4': [
    /* ---------- Dr. Abeer sheet: chapter-4 MCQs ---------- */
    mcq(
      'la-c4-sheet-mcq4',
      'Dr. Abeer sheet',
      'medium',
      'The characteristic equation of A = [a b; c d] is:',
      [
        'λ² + (a + d)λ + (ad − bc) = 0',
        'λ² − (a + d)λ + (ad − bc) = 0',
        'λ² − (a − d)λ + bc = 0',
        'None',
      ],
      1,
      'det(A − λI) = (a − λ)(d − λ) − bc = λ² − (a + d)λ + ad − bc = 0. Here a + d is the trace and ad − bc is the determinant.',
    ),
    mcq(
      'la-c4-sheet-mcq6',
      'Dr. Abeer sheet',
      'easy',
      'The determinant of a matrix is equal to:',
      ['Sum of eigenvalues', 'Product of eigenvalues', 'Difference of eigenvalues', 'Zero'],
      1,
      'For eigenvalues λ₁, …, λₙ (counted with multiplicity), det(A) = λ₁λ₂⋯λₙ. The sum of eigenvalues equals the trace.',
    ),
    mcq(
      'la-c4-sheet-mcq10',
      'Dr. Abeer sheet',
      'easy',
      'The matrix A = [0 −1; 1 0] represents:',
      ['Reflection', 'Rotation', 'Scaling', 'Translation'],
      1,
      'This is the standard counterclockwise rotation by 90°: [cos 90° −sin 90°; sin 90° cos 90°] = [0 −1; 1 0].',
    ),
    /* ---------- Dr. Abeer sheet: chapter-4 problems (p.35) ---------- */
    tf(
      'la-c4-p35-q18',
      'Dr. Abeer sheet',
      'easy',
      'The vectors v₁ = [1, 0, 1] and v₂ = [1, 1, 0] are orthogonal.',
      1,
      'False. v₁ · v₂ = (1)(1) + (0)(1) + (1)(0) = 1 ≠ 0, so they are not orthogonal.',
    ),
    tf(
      'la-c4-p35-q22',
      'Dr. Abeer sheet',
      'easy',
      'The vectors v₁ = [1, 0, 0], v₂ = [0, 1, 0], v₃ = [0, 0, 1] form an orthonormal set.',
      0,
      'True. Each vector has length 1, and the dot product of any two distinct vectors is 0, so the standard basis is orthonormal.',
    ),
    essay(
      'la-c4-p35-q16',
      'Dr. Abeer sheet',
      'medium',
      'Determine if A = [1 2; 2 1] is diagonalizable.',
      `The characteristic polynomial is
det(A − λI) = (1 − λ)² − 4 = λ² − 2λ − 3 = (λ − 3)(λ + 1).

The eigenvalues are λ = 3 and λ = −1, which are distinct. A 2 × 2 matrix with two distinct eigenvalues has two linearly independent eigenvectors and is diagonalizable.

Eigenvectors: for λ = 3, [1; 1]; for λ = −1, [1; −1].
So A = PDP⁻¹ with P = [1 1; 1 −1] and D = [3 0; 0 −1].`,
    ),
    essay(
      'la-c4-p35-q17',
      'Dr. Abeer sheet',
      'easy',
      'Compute the projection of u = [3, 4] onto v = [1, 2].',
      `proj_v(u) = ((u · v)/(v · v)) v
u · v = (3)(1) + (4)(2) = 3 + 8 = 11
v · v = 1² + 2² = 5

proj_v(u) = (11/5)[1, 2] = [11/5, 22/5] = [2.2, 4.4].`,
    ),
    essay(
      'la-c4-p35-q19',
      'Dr. Abeer sheet',
      'easy',
      'Find the length of u = [2, −3, 6].',
      `‖u‖ = √(2² + (−3)² + 6²) = √(4 + 9 + 36) = √49 = 7.`,
    ),
    essay(
      'la-c4-p35-q20',
      'Dr. Abeer sheet',
      'medium',
      'Apply the Gram-Schmidt process to orthogonalize v₁ = [1, 1, 0] and v₂ = [1, 0, 1].',
      `Set u₁ = v₁ = [1, 1, 0].
Then
u₂ = v₂ − proj_{u₁}(v₂) = v₂ − ((v₂ · u₁)/(u₁ · u₁))u₁.

v₂ · u₁ = 1 + 0 + 0 = 1, u₁ · u₁ = 2, so
u₂ = [1, 0, 1] − (1/2)[1, 1, 0] = [1/2, −1/2, 1].

Multiplying by 2 gives the orthogonal set
{[1, 1, 0], [1, −1, 2]}.
Check: 1·1 + 1·(−1) + 0·2 = 0.`,
    ),
    essay(
      'la-c4-p35-q21',
      'Dr. Abeer sheet',
      'medium',
      'Find the eigenvalues of A = [0 1; −2 −3].',
      `Characteristic equation:
det(A − λI) = det[−λ 1; −2 −3 − λ]
= (−λ)(−3 − λ) − (1)(−2)
= λ² + 3λ + 2 = (λ + 1)(λ + 2) = 0.

Eigenvalues: λ = −1 and λ = −2.`,
    ),
    essay(
      'la-c4-p35-q23',
      'Dr. Abeer sheet',
      'medium',
      'Compute the eigenvectors for A = [3 1 0; 0 2 0; 0 0 4].',
      `A is upper triangular, so its eigenvalues are the diagonal entries: λ = 3, 2, 4.

For λ = 3: A − 3I = [0 1 0; 0 −1 0; 0 0 1] gives x₂ = 0, x₃ = 0, x₁ free → v₁ = [1; 0; 0].
For λ = 2: A − 2I = [1 1 0; 0 0 0; 0 0 2] gives x₁ + x₂ = 0, x₃ = 0 → v₂ = [−1; 1; 0].
For λ = 4: A − 4I = [−1 1 0; 0 −2 0; 0 0 0] gives x₂ = 0, x₁ = 0 → v₃ = [0; 0; 1].`,
    ),
  ],
}
