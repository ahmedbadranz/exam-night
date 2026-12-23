import type { Subject } from '../types'

export const logicalProgramming: Subject = {
  id: 'logical-programming',
  name: 'Logical Programming',
  nameAr: 'البرمجة المنطقية',
  code: 'CS312',
  tagline: 'Prolog, facts, rules, unification, recursion and lists.',
  taglineAr: 'برولوج والحقائق والقواعد والاستدلال والقوائم.',
  description:
    'Everything the exam asks about Logic Programming and Prolog: paradigms, syntax and semantics, unification, the SLD execution model, backtracking, cut, recursion and lists — with solved-style questions and explanations.',
  descriptionAr:
    'كل اللي الامتحان بيسأل عنه في البرمجة المنطقية وProlog: الـ paradigms والـ syntax والـ semantics والـ unification ونموذج تنفيذ SLD والـ backtracking والـ cut والـ recursion والقوائم — مع أسئلة محلولة وشرح.',
  color: '#0f766e',
  soft: '#e3f3ef',
  icon: 'brain',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Introduction to Logic Programming
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Introduction to Logic Programming',
      subtitle: 'Paradigms, declarative thinking, facts, rules and resolution',
      summary: `
# Introduction to Logic Programming

## 1. Programming paradigms

A **paradigm** is a style of thinking about how a program is written.

| Paradigm | Core idea | Typical languages |
|---|---|---|
| **Imperative** | Say **how** to solve the problem: sequence of commands and state changes | C, Pascal |
| **Procedural** | Imperative with procedures/functions | C, Fortran |
| **Object-oriented** | Organise state and behaviour into objects | Java, C++ |
| **Functional** | Computation as evaluation of functions; immutability, recursion | Haskell, Lisp |
| **Declarative** | Say **what** is true / what must be computed, not how | SQL, Prolog |
| **Logic** | Declare facts and rules; the system deduces answers | Prolog |

The **imperative** paradigm mirrors the **Von Neumann architecture** (memory + sequential instructions).

**Functional** programming emphasises first-class functions, immutability and recursion — **not** mutable state.

**Declarative** programming leaves the "how" (search strategy, optimisation) to the language runtime.

## 2. What makes logic programming different?

A logic program is a **set of statements about what is true**, not a sequence of steps. The system uses **logical deduction** to answer questions.

- Theoretical foundation: **first-order predicate logic**.
- Computation = **theorem proving**: the query is a theorem to be proved from the program.
- The programmer supplies **facts** and **rules**; the engine supplies the search.

## 3. Facts, rules and queries

**Fact** — an unconditional truth:

    parent(sarah, emma).

This declares that Sarah is a parent of Emma. Facts need no proof; they are accepted as true.

**Rule** — a conditional truth, a **Horn clause**:

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

Read as: *X is a grandparent of Z **if** X is a parent of Y **and** Y is a parent of Z.*

- **Head** — the conclusion (grandparent(X, Z)).
- **Body** — the conditions (parent(X, Y), parent(Y, Z)).
- **:-** is read as **"if"**.
- **,** between goals means **AND**.
- **;** means **OR**.

**Query** — a question posed to the program:

    ?- grandparent(sarah, Who).

A query looks like a fact or a rule head. It starts a **theorem-proving** process:
1. Unify the query with a fact or rule head.
2. If it is a rule, its body becomes new sub-goals.
3. Continue until all sub-goals are satisfied, or all alternatives are exhausted.

A **yes/no query** has only constants. A **generative query** contains variables and asks Prolog to find all values that make it true.

## 4. Why rules matter

Rules provide **abstraction**. Instead of writing every grandparent fact explicitly, one rule derives all of them from parent facts. This is **knowledge representation + inference**: new knowledge is inferred by **chaining** rules.

## 5. Resolution

- The **Resolution Principle** was introduced by **Alan Robinson** (1965).
- Logic programming uses a restricted, efficient form called **SLD resolution**:
  - **S**elective
  - **L**inear
  - **D**efinite clause resolution
- **SLD** works on **definite clauses** (Horn clauses with exactly one positive literal).
- Prolog was developed by **Alain Colmerauer** and **Philippe Roussel** (Marseille), with contributions from **Robert Kowalski** (logic) and **David Warren** (the Warren Abstract Machine, WAM).

## 6. Declarative vs procedural meaning

A Prolog program has two readings:

| Reading | Question answered |
|---|---|
| **Declarative** | *What is logically true?* — the meaning of facts and rules |
| **Procedural** | *How does Prolog search for a proof?* — clause order, goal order, backtracking |

Ideally both agree. In practice, **clause order** and **goal order** affect whether a logically correct program terminates and how fast it runs. This is why Prolog is described as having a **procedural interpretation of a declarative language**.

## 7. Key vocabulary

- **Horn clause** — a clause with at most one positive literal; a rule or a fact.
- **Predicate** — a named relation, e.g. parent/2 (name and arity).
- **Arity** — the number of arguments of a predicate.
- **Goal** — a predicate call that Prolog tries to satisfy.
- **Knowledge base** — the collection of facts and rules.

## 8. Prolog terms and syntax rules

Everything in Prolog is a **term**. There are four kinds:

| Term | Examples | Rule |
|---|---|---|
| **Atom** | \`sarah\`, \`emma\`, \`likes\` | Starts with a **lowercase** letter, or is quoted: \`'New York'\` |
| **Variable** | \`X\`, \`Who\`, \`_Temp\` | Starts with an **uppercase** letter or \`_\` |
| **Number** | \`42\`, \`3.14\` | Integer or float |
| **Compound term** | \`parent(sarah, emma)\`, \`f(X, g(Y))\` | Functor plus arguments |

A predicate is identified by its **name and arity**, written \`parent/2\`. \`parent/2\` and \`parent/3\` are different predicates.

Syntax facts that exam questions exploit:

- Every clause ends with a **period** \`.\` — forgetting it is a syntax error.
- \`,\` inside a body means **AND**; \`;\` means **OR**; \`->\` is an if-then.
- \`_\` is the **anonymous variable**: each \`_\` is a different variable and is never bound for later use.
- \`%\` starts a line comment; \`/* … */\` is a block comment.
- Atoms with spaces or uppercase letters must be quoted: \`'John'\` is an atom, \`John\` is a variable.

## 9. Unification and a traced query

**Unification** makes two terms identical by finding a **substitution** for their variables. It is the core operation behind every Prolog step.

Program:

    parent(sarah, emma).
    parent(emma, john).
    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

Query:

    ?- grandparent(sarah, Who).

Trace:

1. Unify the query with the rule head \`grandparent(X, Z)\`: \`X = sarah\`, \`Z = Who\`.
2. The body becomes the new goals: \`parent(sarah, Y)\`, \`parent(Y, Who)\`.
3. \`parent(sarah, Y)\` unifies with the first fact: \`Y = emma\`.
4. \`parent(emma, Who)\` unifies with the second fact: \`Who = john\`.
5. No goals remain, so the query succeeds with **\`Who = john\`**.

If the user types \`;\`, Prolog **backtracks** to the most recent choice point and looks for another solution. If none exists, it prints \`false\` (or \`no\`).

**Unification vs comparison.** \`X = Y\` tries to unify; \`X == Y\` tests identity without binding; \`X \= Y\` succeeds when they cannot unify. \`2 = 1 + 1\` fails because \`1 + 1\` is not evaluated by \`=/2\`; \`2 =:= 1 + 1\` succeeds because \`=:=\` evaluates arithmetic.

## 10. Search order and backtracking

Prolog searches **top to bottom** through clauses and **left to right** through goals. Every clause that could match creates a **choice point**.

Given:

    likes(mary, wine).
    likes(john, wine).
    likes(john, beer).

the query \`?- likes(john, X).\` binds \`X = wine\` first. On backtracking it finds \`X = beer\`. The order of answers follows the order of facts in the file — this is the **procedural** side of Prolog.

Two consequences:

- **Clause order changes answers and termination.** A recursive rule placed before its base case can loop forever.
- **A failing goal triggers backtracking** to the previous choice point, undoing the bindings made after it.

A classic infinite loop:

    loop :- loop.

\`?- loop.\` never terminates because each attempt immediately creates the same goal again. Logically the clause is harmless; procedurally it is fatal.

## 11. Recursion with a base case

The ancestor relation is the standard recursive example:

    ancestor(X, Y) :- parent(X, Y).                 % base case
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y). % recursive case

Trace \`?- ancestor(sarah, Who).\` with the parent facts above:

1. Try the base case: \`parent(sarah, Who)\` gives \`Who = emma\`.
2. On backtracking, try the recursive case: \`parent(sarah, Z)\` gives \`Z = emma\`, then \`ancestor(emma, Who)\`.
3. Recursing, \`parent(emma, Who)\` gives \`Who = john\`.
4. Backtracking again may find more descendants.

The **base case must come first** in this formulation. If the recursive clause were first, Prolog would keep recursing before ever trying the direct parent fact, and the query could loop.

## 12. Exam traps

- A **fact** is unconditional; a **rule** has a body. \`parent(sarah, emma).\` is a fact, not a rule.
- \`:-\` means **if**, and the head is the **conclusion**, not the condition.
- \`,\` is **AND**, \`;\` is **OR**, and \`.\` ends a clause.
- **Atoms start lowercase; variables start uppercase.** \`john\` is an atom; \`John\` is a variable.
- \`_\` is anonymous and each occurrence is independent; \`_X\` is a named variable (only a warning if unused).
- Prolog is **declarative in meaning but procedural in execution**; clause and goal order matter.
- Unification **binds** variables; it is not the same as arithmetic equality.
- SLD resolution works on **Horn clauses**; general first-order resolution is more powerful than what Prolog implements.
`,
      keyTerms: [
        { term: 'Paradigm', definition: 'A style or approach to programming, such as imperative, functional, object-oriented or declarative.' },
        { term: 'Declarative programming', definition: 'Describing what should be true or computed, leaving the how to the runtime.' },
        { term: 'Logic programming', definition: 'Declaring facts and rules and using logical deduction to answer queries.' },
        { term: 'Fact', definition: 'An unconditional truth in the knowledge base, e.g. parent(sarah, emma).' },
        { term: 'Rule', definition: 'A conditional truth of the form Head :- Body, meaning Head is true if Body is true.' },
        { term: 'Horn clause', definition: 'A clause with at most one positive literal; the basis of logic programming.' },
        { term: 'Query', definition: 'A question posed to a Prolog program, which starts a proof search.' },
        { term: 'Resolution', definition: 'The inference rule used to derive conclusions; introduced by Alan Robinson.' },
        { term: 'SLD resolution', definition: 'Selective Linear Definite clause resolution — the restricted resolution strategy used by Prolog.' },
        { term: 'Declarative semantics', definition: 'The logical meaning of a program, independent of execution order.' },
        { term: 'Procedural semantics', definition: 'How the interpreter executes the program: search order, clause order and backtracking.' },
      ],
      formulas: [
        { label: 'Rule form', expr: 'Head :- Body.' },
        { label: 'Read :- as', expr: '"if"' },
        { label: 'Comma in a body', expr: 'AND' },
        { label: 'Semicolon in a body', expr: 'OR' },
      ],
      hintsAr: [
        { title: 'الفكرة الأساسية', body: 'في البرمجة المنطقية إنت بتقول للكمبيوتر "إيه اللي صح" مش "إزاي تنفذ". بتكتب facts و rules، والـ Prolog بيعمل استنتاج (inference) عشان يجيب الإجابة.' },
        { title: 'Fact و Rule', body: 'الـ fact حقيقة بدون شرط: parent(sarah, emma). الـ rule شرط: grandparent(X,Z) :- parent(X,Y), parent(Y,Z). يعني X جد لـ Z لو X والد Y و Y والد Z. الفاصلة (,) معناها AND.' },
        { title: 'Resolution', body: 'ألان روبنسون هو صاحب Resolution Principle. برولوج بيستخدم SLD resolution، واللي بتشتغل على Horn clauses. الـ S = Selective، L = Linear، D = Definite.' },
      ],
      questions: [
        {
          id: 'lp-c1-q1',
          type: 'mcq',
          prompt: 'Which paradigm focuses on describing what a program should accomplish rather than how?',
          options: ['Imperative', 'Declarative', 'Procedural', 'Object-oriented'],
          answer: 1,
          explanation: 'Declarative programming specifies the desired result; the runtime decides the execution strategy.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q2',
          type: 'mcq',
          prompt: 'The imperative paradigm most directly mirrors which computer architecture?',
          options: ['Harvard', 'Von Neumann', 'Turing machine', 'RISC pipeline'],
          answer: 1,
          explanation: 'Imperative programs are sequences of instructions operating on stored state, matching the Von Neumann model.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q3',
          type: 'mcq',
          prompt: 'Which is NOT a characteristic of the functional paradigm?',
          options: ['First-class functions', 'Immutability', 'Mutable state manipulation', 'Recursion'],
          answer: 2,
          explanation: 'Functional programming avoids mutable state; it favours pure functions and immutability.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q4',
          type: 'mcq',
          prompt: 'Logic programming is based on which branch of mathematics?',
          options: ['Linear algebra', 'First-order predicate logic', 'Calculus', 'Probability theory'],
          answer: 1,
          explanation: 'Facts, rules and queries are expressions of first-order predicate logic.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q5',
          type: 'mcq',
          prompt: 'A fact such as parent(sarah, emma). is:',
          options: ['A conditional truth', 'An unconditional truth', 'A query', 'A variable binding'],
          answer: 1,
          explanation: 'A fact is accepted as true without conditions or proof.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q6',
          type: 'mcq',
          prompt: 'In the rule Head :- Body., the :- operator is read as:',
          options: ['and', 'or', 'if', 'not'],
          answer: 2,
          explanation: 'Head is true if Body is true. The arrow points from the conclusion to the conditions.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q7',
          type: 'mcq',
          prompt: 'The rule grandparent(X, Z) :- parent(X, Y), parent(Y, Z). is an example of:',
          options: ['A fact', 'A query', 'A Horn clause', 'A goal only'],
          answer: 2,
          explanation: 'A rule with one conclusion and a conjunctive body is a Horn clause.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q8',
          type: 'mcq',
          prompt: 'In a Prolog rule body, the comma (,) represents:',
          options: ['Logical OR', 'Logical AND', 'Logical NOT', 'Implication'],
          answer: 1,
          explanation: 'All goals separated by commas must succeed for the body to succeed.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q9',
          type: 'mcq',
          prompt: 'The Resolution Principle was developed by:',
          options: ['Alain Colmerauer', 'Alan Robinson', 'David Warren', 'Robert Kowalski'],
          answer: 1,
          explanation: 'Alan Robinson introduced resolution in 1965. Colmerauer created Prolog; Kowalski contributed the logic; Warren built the WAM.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q10',
          type: 'mcq',
          prompt: 'SLD resolution stands for:',
          options: [
            'Selective Linear Definite clause resolution',
            'Standard Logical Deduction',
            'Sequential Linear Derivation',
            'Symbolic Logic Design',
          ],
          answer: 0,
          explanation: 'SLD = Selective Linear Definite clause resolution, the strategy Prolog uses.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q11',
          type: 'mcq',
          prompt: 'A query in Prolog most closely resembles:',
          options: ['A fact or the head of a rule', 'A compiler directive', 'A memory address', 'A loop construct'],
          answer: 0,
          explanation: 'A query has the same syntactic form as a fact or rule head; Prolog tries to prove it.',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q12',
          type: 'mcq',
          prompt: 'The query ?- ancestor(X, mary). is best described as:',
          options: [
            'A yes/no query',
            'A generative query that finds all X',
            'A syntax error',
            'A rule definition',
          ],
          answer: 1,
          explanation: 'Because it contains a variable, Prolog can generate every binding of X that satisfies the goal.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q13',
          type: 'mcq',
          prompt: 'Declarative semantics is concerned with:',
          options: [
            'Step-by-step execution',
            'The logical meaning of the program',
            'Memory allocation',
            'Compiler optimisation',
          ],
          answer: 1,
          explanation: 'Declarative semantics asks what is logically true; procedural semantics describes how it is executed.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q14',
          type: 'mcq',
          prompt: 'Rules provide abstraction because they:',
          options: [
            'Must list every fact explicitly',
            'Define general relationships instead of every possible fact',
            'Remove the need for facts',
            'Eliminate variables',
          ],
          answer: 1,
          explanation: 'One recursive or relational rule can derive many conclusions from a small set of facts.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q15',
          type: 'tf',
          prompt: 'In logic programming, the programmer specifies the search strategy step by step.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'The programmer declares facts and rules; the Prolog engine performs the search (depth-first, left-to-right).',
          difficulty: 'easy',
          source: 'Chapter 1',
        },
        {
          id: 'lp-c1-q16',
          type: 'tf',
          prompt: 'A Prolog program can be read both declaratively and procedurally.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'The declarative reading is its logical meaning; the procedural reading is how Prolog searches for a proof.',
          difficulty: 'medium',
          source: 'Chapter 1',
        },
      ],
      flashcards: [
        { id: 'lp-c1-f1', front: 'Declarative vs imperative?', back: 'Declarative says what should be true/computed; imperative says how to do it step by step.' },
        { id: 'lp-c1-f2', front: 'What is a fact?', back: 'An unconditional truth in the knowledge base, e.g. parent(sarah, emma).' },
        { id: 'lp-c1-f3', front: 'What is a rule?', back: 'Head :- Body. — Head is true if Body is true.' },
        { id: 'lp-c1-f4', front: 'What does a comma mean in a rule body?', back: 'Logical AND — every goal must succeed.' },
        { id: 'lp-c1-f5', front: 'What is a Horn clause?', back: 'A clause with at most one positive literal; a fact or a rule.' },
        { id: 'lp-c1-f6', front: 'Who introduced resolution?', back: 'Alan Robinson (1965).' },
        { id: 'lp-c1-f7', front: 'What does SLD stand for?', back: 'Selective Linear Definite clause resolution.' },
        { id: 'lp-c1-f8', front: 'Declarative vs procedural semantics?', back: 'Declarative = logical meaning; procedural = execution order, clause order and backtracking.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — Syntax and Semantics of Prolog
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'Syntax and Semantics of Prolog',
      subtitle: 'Terms, atoms, variables, compound terms, unification, lists and arithmetic',
      summary: `
# Syntax and Semantics of Prolog

## 1. Terms

Everything in Prolog is a **term**. There are four kinds:

| Kind | Examples | Rule |
|---|---|---|
| **Atom** | john, cat, 'CS 312' | Starts with a **lowercase** letter, or is quoted |
| **Number** | 42, 3.14, −7 | Integer or real |
| **Variable** | X, Who, _Temp, _ | Starts with an **uppercase** letter or underscore |
| **Compound term** | parent(ali, omar), book(prolog, 2026) | functor(arg1, …, argn) |

- The **functor** is the name of a compound term: in book(prolog, 2026), the functor is **book**.
- The **arity** is the number of arguments: parent(ali, omar) has arity **2**, written parent/2.
- A compound term can contain compound terms, giving a **tree-like** structure: owns(john, book(prolog, clocksin)).
- An atom containing spaces or special characters must be **quoted**: 'CS 312'.
- The anonymous variable **_** is used when a value is needed syntactically but not used. Each _ is a fresh variable.

## 2. Facts

A fact is a predicate followed by a period:

    cat(tom).
    parent(ali, omar).

It declares an unconditional truth: Tom is a cat; Ali is a parent of Omar.

## 3. Rules

    Head :- Body.

- **:-** means **if**.
- The body may contain several goals separated by commas (**AND**) or semicolons (**OR**).
- A rule expresses a **conditional truth**: the head is true whenever every body goal is true.

    grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

Variables are **local to the clause**. The same variable name within one clause means the same value; the same name in different clauses is unrelated.

## 4. Unification

**Unification** makes two terms identical by **binding variables**. It is the core operation of Prolog.

Rules for unification:

1. Two atoms unify only if they are identical.
2. A variable unifies with anything (it gets bound).
3. Two numbers unify only if they are equal.
4. Two compound terms unify only if their **functors and arities match**, and their arguments unify **recursively**.

Example:

    ?- likes(john, X) = likes(john, pizza).

succeeds with **X = pizza**.

Unification differs from simple equality checking: equality just compares, while unification can **bind variables** and propagate those bindings through the whole query.

If unification fails at any point, Prolog **backtracks** to the most recent choice point.

## 5. The occurs check

By default Prolog omits the **occurs check**, so X = f(X) can succeed and create a cyclic term. The occurs check (unify_with_occurs_check/2) prevents this but costs time.

## 6. Lists

A list is a compound term with the functor **.**/2 (dot) and arity 2, written with square brackets.

    [a, b, c]
    []                 the empty list
    [H | T]            head H and tail T

- **Head** — the first element.
- **Tail** — the remaining list (itself a list).
- [a, b, c] is exactly '.'(a, '.'(b, '.'(c, []))).

Useful built-ins:

- member(X, L) — X is an element of L.
- append(A, B, C) — C is the concatenation of A and B.
- length(L, N) — N is the number of elements.
- reverse(L, R) — R is the reverse of L.

Lists are processed recursively: handle the empty list as the base case, and [H|T] as the recursive case.

## 7. Arithmetic

Prolog distinguishes **terms** from **evaluated expressions**.

- 2 + 3 is a term, not the number 5.
- The **is** operator evaluates the right side and unifies the result with the left side:

    X is 2 + 3.      → X = 5
    X =:= 5.         → numeric equality (evaluates both sides)

Comparison operators (both sides evaluated):

| Operator | Meaning |
|---|---|
| =:= | equal |
| =\= | not equal |
| < | less than |
| > | greater than |
| =< | less than or equal |
| >= | greater than or equal |

**Term comparison** (no evaluation): ==, \==, @<, @>, @=<, @>=.

## 8. Equality operators

| Operator | Meaning |
|---|---|
| **=** | Unification (may bind variables) |
| **\=** | Not unifiable |
| **==** | Identical terms (no binding) |
| **\==** | Not identical terms |
| **is** | Arithmetic evaluation and unification |

> **Exam trap:** X = 2 + 3 binds X to the term 2 + 3; X is 2 + 3 binds X to 5.

## 9. Recursion

Prolog has no loops; repetition is expressed by **recursion**:

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

Every recursive predicate needs a **base case** and a **recursive case**, and the recursive call must move toward the base case.

## 10. List processing, traced

Lists are processed by matching \`[]\` and \`[H|T]\`.

**\`member/2\`:**

    member(X, [X|_]).
    member(X, [_|T]) :- member(X, T).

Trace \`?- member(b, [a, b, c]).\`

1. Clause 1: \`X = b\`, head \`[b|_]\` vs \`[a,b,c]\` → \`b\` ≠ \`a\`, fail.
2. Clause 2: skip \`a\`, recurse on \`[b, c]\`.
3. Clause 1 with \`[b, c]\`: \`X = b\`, head matches → **true**.

**\`append/3\`:**

    append([], L, L).
    append([H|T], L, [H|R]) :- append(T, L, R).

Trace \`?- append([a, b], [c, d], R).\`

1. Recursive clause: \`H = a\`, need \`append([b], [c,d], R1)\`.
2. Recursive clause: \`H = b\`, need \`append([], [c,d], R2)\`.
3. Base case: \`R2 = [c, d]\`.
4. Unwinding gives \`R1 = [b, c, d]\` and \`R = [a, b, c, d]\`.

**\`length/2\`:**

    len([], 0).
    len([_|T], N) :- len(T, N1), N is N1 + 1.

Trace \`?- len([a, b], N).\`

1. \`len([b], N1)\` → \`len([], N2)\` → \`N2 = 0\`.
2. \`N1 is 0 + 1\` → \`N1 = 1\`.
3. \`N is 1 + 1\` → **\`N = 2\`**.

Notice that \`is\` is required for the arithmetic. Writing \`N = N1 + 1\` would bind \`N\` to the **term** \`N1 + 1\`, not to a number.

## 11. Arithmetic recursion: factorial and gcd

**Factorial:**

    fact(0, 1).
    fact(N, F) :- N > 0, N1 is N - 1, fact(N1, F1), F is N * F1.

Trace \`?- fact(3, F).\`

1. \`3 > 0\`, \`N1 = 2\`, recurse \`fact(2, F1)\`.
2. \`2 > 0\`, \`N1 = 1\`, recurse \`fact(1, F2)\`.
3. \`1 > 0\`, \`N1 = 0\`, recurse \`fact(0, F3)\` → base case \`F3 = 1\`.
4. Unwind: \`F2 = 1 × 1 = 1\`, \`F1 = 2 × 1 = 2\`, \`F = 3 × 2 = 6\`.

**Greatest common divisor (Euclid):**

    gcd(X, 0, X).
    gcd(X, Y, G) :- Y > 0, R is X mod Y, gcd(Y, R, G).

Trace \`?- gcd(48, 18, G).\`

1. \`48 mod 18 = 12\` → \`gcd(18, 12, G)\`.
2. \`18 mod 12 = 6\` → \`gcd(12, 6, G)\`.
3. \`12 mod 6 = 0\` → \`gcd(6, 0, G)\`.
4. Base case → **\`G = 6\`**.

The guard \`Y > 0\` prevents the second clause from looping when \`Y\` reaches 0; the base case then handles it. This is the Prolog equivalent of a loop condition plus a termination case.

## 12. Unification in detail

| Goal | Result | Why |
|---|---|---|
| \`f(X, b) = f(a, Y)\` | \`X = a, Y = b\` | Same functor/arity, arguments unify |
| \`f(X, X) = f(a, b)\` | **fails** | \`X\` would have to be both \`a\` and \`b\` |
| \`f(X) = g(X)\` | **fails** | Functors differ |
| \`f(X) = f(a, b)\` | **fails** | Arities differ (1 vs 2) |
| \`X = f(X)\` | succeeds by default | No occurs check → cyclic term |
| \`X = 3, X = 4\` | **fails** | \`X\` cannot be both |

The **occurs check** is the test that a variable does not occur inside the term it is being unified with. Standard Prolog omits it for speed, so \`X = f(X)\` creates an infinite term. \`unify_with_occurs_check(X, f(X))\` fails instead. In theory the occurs check is required for soundness; in practice Prolog trades it for speed.

## 13. Exam traps

- \`X = 2 + 3\` gives the **term** \`2 + 3\`; \`X is 2 + 3\` gives **5**.
- \`=:=\` compares numbers after evaluation; \`==\` compares terms without evaluation.
- \`=<\` is "less than or equal" in Prolog — **not** \`<=\`.
- \`[_|T]\` ignores the head; \`[H|T]\` binds it.
- \`append([], L, L)\` is the base case; without it the recursion never terminates.
- A variable is **local to its clause**; the same name in two clauses is unrelated.
- Unification failure triggers **backtracking**, not an exception.
- A cyclic term from \`X = f(X)\` is legal by default but breaks many predicates that traverse it.
`,
      keyTerms: [
        { term: 'Term', definition: 'Any Prolog data object: atom, number, variable or compound term.' },
        { term: 'Atom', definition: 'A symbolic constant starting with a lowercase letter, or a quoted string.' },
        { term: 'Variable', definition: 'A placeholder starting with an uppercase letter or underscore; it can be bound by unification.' },
        { term: 'Compound term', definition: 'A functor applied to arguments, e.g. parent(ali, omar).' },
        { term: 'Functor', definition: 'The name part of a compound term.' },
        { term: 'Arity', definition: 'The number of arguments of a predicate or compound term.' },
        { term: 'Unification', definition: 'Making two terms identical by binding variables.' },
        { term: 'Occurs check', definition: 'A check that prevents a variable from unifying with a term containing itself.' },
        { term: 'List', definition: 'A recursive structure written [H|T]; [] is the empty list.' },
        { term: 'is', definition: 'The arithmetic evaluation operator; X is 2+3 binds X to 5.' },
        { term: 'Anonymous variable', definition: 'The variable _, used when a value is not needed.' },
      ],
      formulas: [
        { label: 'Rule syntax', expr: 'Head :- Goal1, Goal2.' },
        { label: 'List notation', expr: '[Head | Tail]' },
        { label: 'Arithmetic evaluation', expr: 'X is Expr' },
        { label: 'Numeric equality', expr: 'X =:= Y' },
        { label: 'Unification', expr: 'X = Y' },
        { label: 'Not unifiable', expr: 'X \\= Y' },
      ],
      hintsAr: [
        { title: 'Atoms و Variables', body: 'الـ atom بيبدأ بحرف صغير (john) أو بين علامات تنصيص لو فيه مسافة (\'CS 312\'). الـ variable بيبدأ بحرف كبير (X) أو underscore (_Temp). الـ _ لوحدها معناها متغير مجهول مش محتاج قيمته.' },
        { title: 'الفرق بين = و is', body: 'X = 2 + 3 بيربط X بالـ term نفسه (2 + 3). لكن X is 2 + 3 بيحسب الناتج ويحط X = 5. و =:= بتقارن قيمتين بعد الحساب، مش بتربط.' },
        { title: 'الـ Unification', body: 'لو الـ functor والـ arity متطابقين، برولوج بيحاول يوحّد كل argument. لو لقى variable بيربطها، ولو لقى atomين مختلفين بيفشل ويرجع backtracking.' },
      ],
      questions: [
        {
          id: 'lp-c2-q1',
          type: 'mcq',
          prompt: 'In Prolog, atoms typically start with:',
          options: ['An uppercase letter', 'A lowercase letter', 'A digit', 'An underscore'],
          answer: 1,
          explanation: 'Lowercase identifiers are atoms. Uppercase or underscore starts a variable.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q2',
          type: 'mcq',
          prompt: 'Which of the following is a valid Prolog atom?',
          options: ['John', '_Name', 'john', 'X'],
          answer: 2,
          explanation: 'john starts with a lowercase letter. John, _Name and X are variables.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q3',
          type: 'mcq',
          prompt: 'Variables in Prolog are distinguished by starting with:',
          options: ['A lowercase letter', 'An uppercase letter or underscore', 'A digit', 'A quote'],
          answer: 1,
          explanation: 'Uppercase letters and _ introduce variables; lowercase introduces atoms.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q4',
          type: 'mcq',
          prompt: "The atom 'CS 312' must be quoted because:",
          options: ['It contains a space', 'It is a variable', 'It is a number', 'It is a compound term'],
          answer: 0,
          explanation: 'Spaces are not allowed in unquoted atoms, so quoting is required.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q5',
          type: 'mcq',
          prompt: 'In parent(ali, omar), the arity of the predicate is:',
          options: ['0', '1', '2', '3'],
          answer: 2,
          explanation: 'Arity is the number of arguments: ali and omar, so parent/2.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q6',
          type: 'mcq',
          prompt: 'A compound term book(prolog, 2026) has the functor:',
          options: ['prolog', '2026', 'book', 'the comma'],
          answer: 2,
          explanation: 'The functor is the name outside the parentheses: book. Its arguments are prolog and 2026.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q7',
          type: 'mcq',
          prompt: 'The term owns(john, book(prolog, clocksin)) demonstrates:',
          options: ['Flat data only', 'A hierarchical, tree-like structure', 'A syntax error', 'A variable binding'],
          answer: 1,
          explanation: 'A compound term can contain another compound term as an argument, forming a tree.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q8',
          type: 'mcq',
          prompt: 'The fact cat(tom). declares that:',
          options: ['Tom is a variable', 'Tom is a cat', 'Cat is a tom', 'Tom is a compound term'],
          answer: 1,
          explanation: 'The predicate cat/1 is true of the atom tom.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q9',
          type: 'mcq',
          prompt: 'Rules express:',
          options: [
            'Unconditional truths',
            'Conditional truths in the form of logical implications',
            'Only queries',
            'Only variables',
          ],
          answer: 1,
          explanation: 'A rule says the head is true provided the body goals are true.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q10',
          type: 'mcq',
          prompt: 'The inference mechanism in Prolog is based on:',
          options: ['Loops and conditionals', 'Resolution and backtracking', 'Sorting and searching', 'Compilation and linking'],
          answer: 1,
          explanation: 'Prolog proves goals by resolution and reverses choices with backtracking.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q11',
          type: 'mcq',
          prompt: 'Unification differs from simple equality checking because it:',
          options: [
            'Only compares strings',
            'Makes two terms identical by binding variables',
            'Ignores structure',
            'Always fails',
          ],
          answer: 1,
          explanation: 'Unification can bind variables and propagate values; == only tests identity without binding.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c2-q12',
          type: 'mcq',
          prompt: 'Unifying likes(john, X) with likes(john, pizza) succeeds by binding:',
          options: ['X = john', 'X = pizza', 'X = likes', 'X = likes(john, pizza)'],
          answer: 1,
          explanation: 'The functors and first arguments match, so X unifies with pizza.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c2-q13',
          type: 'mcq',
          prompt: 'For two compound terms to unify, their functors and arity must:',
          options: [
            'Differ',
            'Match, and their arguments must recursively unify',
            'Be ignored',
            'Be variables',
          ],
          answer: 1,
          explanation: 'Unification is recursive: same functor, same arity, then argument by argument.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c2-q14',
          type: 'mcq',
          prompt: 'What does X is 2 + 3 bind X to?',
          options: ['The term 2 + 3', '5', 'The atom is', 'A syntax error'],
          answer: 1,
          explanation: 'is evaluates the arithmetic expression, so X = 5. Using = would bind the term 2 + 3.',
          difficulty: 'medium',
          source: 'Chapter 2',
          hintAr: 'خد بالك: = بيربط بالـ term زي ما هو، لكن is بيحسب القيمة الأول. عشان كده X is 2+3 بتدي 5، و X = 2+3 بتدي الـ term نفسه.',
        },
        {
          id: 'lp-c2-q15',
          type: 'mcq',
          prompt: 'In the list [a, b, c], the head is:',
          options: ['a', 'b', 'c', '[]'],
          answer: 0,
          explanation: 'The head is the first element, a. The tail is [b, c].',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q16',
          type: 'mcq',
          prompt: 'The empty list in Prolog is written:',
          options: ['[]', '()', 'nil', '0'],
          answer: 0,
          explanation: '[] is the empty list and the base case for most list predicates.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q17',
          type: 'mcq',
          prompt: 'Which operator tests numeric equality after evaluating both sides?',
          options: ['=', '==', '=:=', 'is'],
          answer: 2,
          explanation: '=:= evaluates both arithmetic expressions and compares the results. = unifies, == compares terms without evaluation.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q18',
          type: 'mcq',
          prompt: 'The anonymous variable in Prolog is written:',
          options: ['X', '_', '[]', 'anon'],
          answer: 1,
          explanation: 'The single underscore _ is a fresh variable whose binding is not reported.',
          difficulty: 'easy',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q19',
          type: 'tf',
          prompt: 'In Prolog, the same variable name used in two different clauses refers to the same value.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Variables are local to a clause; the same name in different clauses is unrelated.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
        {
          id: 'lp-c2-q20',
          type: 'tf',
          prompt: 'The expression X = 2 + 3 binds X to the number 5.',
          options: ['True', 'False'],
          answer: 1,
          explanation: '= unifies with the term 2 + 3. Only is evaluates it to 5.',
          difficulty: 'medium',
          source: 'Chapter 2',
        },
      ],
      flashcards: [
        { id: 'lp-c2-f1', front: 'Four kinds of Prolog terms?', back: 'Atoms, numbers, variables and compound terms.' },
        { id: 'lp-c2-f2', front: 'Atom vs variable syntax?', back: 'Atoms start lowercase (or are quoted); variables start uppercase or with _.' },
        { id: 'lp-c2-f3', front: 'Functor and arity?', back: 'Functor = name of a compound term; arity = number of arguments. parent(ali, omar) is parent/2.' },
        { id: 'lp-c2-f4', front: 'What is unification?', back: 'Making two terms identical by binding variables, recursively matching functor, arity and arguments.' },
        { id: 'lp-c2-f5', front: 'Difference between = and ==?', back: '= unifies and can bind variables; == tests term identity without binding.' },
        { id: 'lp-c2-f6', front: 'Difference between = and is?', back: '= binds the term; is evaluates arithmetic and binds the result.' },
        { id: 'lp-c2-f7', front: 'List notation?', back: '[H|T] where H is the head and T is the tail; [] is the empty list.' },
        { id: 'lp-c2-f8', front: 'Numeric comparison operators?', back: '=:=, =\\=, <, >, =<, >= (all evaluate both sides).' },
        { id: 'lp-c2-f9', front: 'What does the anonymous variable _ do?', back: 'Acts as a fresh variable whose binding is not reported or reused.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — Prolog Interpreter and Execution Model
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'Prolog Interpreter and Execution Model',
      subtitle: 'SLD resolution, depth-first search, backtracking, cut and recursion',
      summary: `
# Prolog Interpreter and Execution Model

## 1. The interpreter

Prolog is best described as a **theorem prover**, not a conventional executor.

- When you **consult** a file, its facts and rules are loaded into the **internal database** (knowledge base).
- A query becomes a **goal**; the interpreter tries to prove it from the database.
- The result is **success with bindings**, **failure**, or possibly a loop.

## 2. The core operation: unification

Every step of execution depends on **unification**:

1. Take the current goal.
2. Try to unify it with the head of a clause, in the order the clauses appear.
3. If it unifies with a **fact**, the goal succeeds immediately with the bindings.
4. If it unifies with a **rule**, the rule's body goals become new sub-goals.

Without unification, Prolog would lose its **declarative power** and could not propagate bindings.

## 3. Search strategy

Prolog uses **depth-first, left-to-right** search:

- **Left-to-right** — goals in a body are solved in the order written.
- **Depth-first** — after choosing a clause, Prolog commits to its sub-goals before trying the next clause.

Consequences:

- The order of **clauses** matters: the first matching clause is tried first.
- The order of **goals** matters: a badly ordered recursive rule can loop forever.
- The search forms a **tree of potential proof paths**.

## 4. Choice points and backtracking

A **choice point** is created whenever more than one clause (or more than one answer) could satisfy a goal.

When a goal **fails**, Prolog **backtracks**:

1. Return to the most recent choice point.
2. **Release the bindings** made since that point.
3. Try the next alternative.

This is **non-determinism implemented by backtracking**. It lets one query produce several solutions.

Example:

    parent(mary, john).
    parent(mary, anne).

    ?- parent(mary, X).

X = john first; on backtracking, X = anne.

## 5. SLD resolution

Prolog's execution is **SLD resolution**:

- **Selective** — one goal is selected at a time (the leftmost).
- **Linear** — the resolvent is a sequence of goals derived from the previous one.
- **Definite** — clauses are definite (Horn) clauses.

The combination of SLD resolution with depth-first search is **complete for Horn clauses only when the search space is finite**; infinite branches can cause non-termination.

## 6. Recursion and termination

Prolog has no loop constructs; repetition is done with recursion.

    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

- The **base case** must come before (or be distinguishable from) the recursive case.
- Each recursive call must reduce the problem (shorter list, smaller number).
- A recursive rule with the recursive goal **before** the base case can loop.

## 7. The cut operator (!)

The **cut** is a control operator that **commits** to the choices made so far.

- It **discards choice points** created since the parent goal was entered.
- It prevents backtracking into earlier clauses of the predicate.
- It does **not** affect choices made before the predicate was called.

Common uses:

- Make a predicate **deterministic** when only one answer is valid.
- Implement **if-then-else**.
- Prevent unnecessary exploration.

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

Without the cut, the second clause could also succeed on backtracking, giving a wrong second answer.

## 8. Negation as failure

Prolog has no classical negation. It uses **negation as failure**:

    \\+ Goal

succeeds if Goal **fails**, and fails if Goal succeeds. It is sound for ground goals but can give unexpected results when variables are unbound.

## 9. fail and forcing backtracking

The built-in **fail** always fails. It is often combined with a loop to force Prolog to try every alternative:

    print_all :- parent(mary, X), write(X), nl, fail.
    print_all.

The first clause prints one answer and then fails, forcing backtracking; the second clause makes the predicate succeed at the end.

## 10. Tracing

- **trace.** turns on the debugger.
- **notrace.** turns it off.
- The trace shows **Call**, **Exit**, **Redo** and **Fail** ports, which reveal the search and backtracking step by step.

## 11. Built-in collection predicates

- **findall(X, Goal, List)** — collects all solutions, including duplicates.
- **bagof(X, Goal, List)** — collects solutions grouped by free variables; fails if there are none.
- **setof(X, Goal, List)** — like bagof but sorts and removes duplicates.

## 12. Complexity and practical warnings

- Depth-first search can use a lot of stack on deep recursion.
- Left-recursive rules can loop forever; rewrite them to consume input first.
- The order of facts affects which solution is found first, but not the set of solutions (if search terminates).
- Cut changes the **procedural** meaning and can destroy the **declarative** reading if used carelessly.

## 13. The cut, traced

The cut \`!\` always succeeds, but as a **side effect** it throws away the choice points created since the current predicate was entered. After a cut, Prolog cannot backtrack into earlier clauses of that predicate.

**Deterministic maximum:**

    max(X, Y, X) :- X >= Y, !.
    max(_, Y, Y).

- \`?- max(3, 5, M).\` → \`3 >= 5\` fails **before** the cut, so the first clause fails normally and the second gives \`M = 5\`.
- \`?- max(7, 5, M).\` → \`7 >= 5\` succeeds, the cut commits to this clause, and \`M = 7\`. Asking for more solutions returns \`false\`, because the cut removed the alternative clause.

**Dangerous use — "first" child:**

    parent(mary, john).
    parent(mary, anne).

    first_child(P, C) :- parent(P, C), !.

\`?- first_child(mary, C).\` gives \`C = john\`; pressing \`;\` gives \`false\`. The cut discarded the second parent fact, so the predicate can no longer enumerate all children. The cut makes the predicate faster but **less general**.

**If-then-else:**

    classify(N, positive) :- N > 0, !.
    classify(N, zero)     :- N =:= 0, !.
    classify(_, negative).

The cuts make the clauses mutually exclusive. The same logic can be written with the \`-> ;\` construct:

    classify(N, C) :- ( N > 0 -> C = positive ; C = non_positive ).

## 14. findall vs bagof vs setof

Given:

    age(mary, 25).
    age(john, 25).
    age(anne, 30).

| Goal | Result | Notes |
|---|---|---|
| \`findall(X, age(X, _), L)\` | \`L = [mary, john, anne]\` | Never fails; \`[]\` when there are no solutions |
| \`setof(X, age(X, _), L)\` | \`L = [anne, john, mary]\` | Sorts and removes duplicates |
| \`bagof(X, age(X, A), L)\` | \`A = 25, L = [mary, john]\` then \`A = 30, L = [anne]\` | Groups by the free variable \`A\`; **fails** if there are none |

The key difference is the **free variable**. In \`bagof\`, \`A\` is not bound by the template \`X\`, so \`bagof\` produces one solution per value of \`A\`. In \`findall\`, free variables are existentially quantified and all solutions land in one list.

This is why \`bagof\` can fail: with no solutions there is no group to return, whereas \`findall\` happily returns the empty list.

## 15. Reading a trace

Turn the debugger on with \`trace.\` and off with \`notrace.\`. Prolog prints four **ports**:

| Port | Meaning |
|---|---|
| **Call** | The goal is about to be attempted |
| **Exit** | The goal succeeded |
| **Redo** | Backtracking re-enters the goal for another solution |
| **Fail** | The goal failed |

For \`?- max(7, 5, M).\` the simplified trace is:

    Call:  max(7, 5, _)
    Call:  7 >= 5
    Exit:  7 >= 5
    Exit:  max(7, 5, 7)

For a goal with alternatives, an \`Exit\` is followed by \`Redo\` when you ask for more answers, then either another \`Exit\` or a \`Fail\`. Reading the indentation shows the **depth** of the proof tree, which is exactly the depth-first stack.

Trace output is the fastest way to diagnose an unexpected \`false\`: you can see which sub-goal failed and which clause was chosen.

## 16. Exam traps

- The cut **does not undo bindings**; it only removes choice points. Bindings made before the cut stay.
- \`\+ Goal\` is **negation as failure**, not classical negation. \`\+ X = 1\` with \`X\` unbound **fails**, because \`X = 1\` succeeds and binds \`X\`.
- \`findall\` never fails; \`bagof\` fails when there are no solutions; \`setof\` sorts and removes duplicates.
- Prolog searches **depth-first**, not breadth-first, so it is **incomplete** on infinite branches.
- Clause order changes **which** solution appears first, but not the **set** of solutions when the search terminates.
- A **left-recursive** rule such as \`p(X) :- p(X).\` loops before reaching any base case.
- A cut inside a predicate prunes alternatives **of that predicate**, not arbitrary choices in the caller.
- \`fail\` is a built-in that always fails; it is used deliberately to force exhaustive backtracking.
`,
      keyTerms: [
        { term: 'Consult', definition: 'Loading a Prolog file so its facts and rules enter the internal database.' },
        { term: 'Goal', definition: 'A predicate call the interpreter tries to satisfy.' },
        { term: 'Choice point', definition: 'A point where more than one clause or answer is possible, enabling backtracking.' },
        { term: 'Backtracking', definition: 'Releasing recent bindings and trying the next alternative after a failure.' },
        { term: 'Depth-first search', definition: 'Following one branch of the proof tree as far as possible before trying alternatives.' },
        { term: 'SLD resolution', definition: 'Selective Linear Definite clause resolution — Prolog’s inference strategy.' },
        { term: 'Cut (!)', definition: 'A control operator that commits to choices and removes choice points, preventing backtracking.' },
        { term: 'Negation as failure', definition: '\\+ Goal succeeds when Goal fails; Prolog’s approximation of negation.' },
        { term: 'fail', definition: 'A built-in that always fails, used to force backtracking through all alternatives.' },
        { term: 'findall', definition: 'Collects all solutions of a goal into a list, including duplicates.' },
      ],
      formulas: [
        { label: 'Search order', expr: 'depth-first, left-to-right' },
        { label: 'Rule evaluation', expr: 'unify head → solve body goals in order' },
        { label: 'Cut', expr: '! — commit, discard choice points' },
        { label: 'Negation as failure', expr: '\\+ Goal' },
      ],
      hintsAr: [
        { title: 'ترتيب البحث', body: 'برولوج بيدور depth-first و left-to-right. يعني بيجرب أول clause، ولو دخل في rule بيحل أهدافها بالترتيب قبل ما يرجع يجرب clause تانية. عشان كده ترتيب الـ clauses والـ goals بيأثر على النتيجة والـ termination.' },
        { title: 'Backtracking', body: 'لما goal تفشل، برولوج بيرجع لآخر choice point، بيفك الـ bindings اللي اتعملت بعده، ويجرب البديل التالي. ده اللي بيخلي query واحدة تطلع أكتر من حل.' },
        { title: 'الـ Cut', body: 'الـ ! بيمنع الرجوع لبدائل اتاخدت قبل كده في نفس الـ predicate. لو استخدمته غلط ممكن تخسر حلول صحيحة. استخدمه لما تكون متأكد إن مفيش حل تاني.' },
      ],
      questions: [
        {
          id: 'lp-c3-q1',
          type: 'mcq',
          prompt: 'The Prolog interpreter is best described as:',
          options: ['A conventional program executor', 'A sophisticated theorem prover', 'A text editor', 'A compiler only'],
          answer: 1,
          explanation: 'A query is treated as a theorem to be proved from the facts and rules.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q2',
          type: 'mcq',
          prompt: 'When you consult a Prolog program, the interpreter:',
          options: [
            'Deletes the facts',
            'Loads facts and rules into its internal database',
            'Compiles to machine code',
            'Creates a GUI',
          ],
          answer: 1,
          explanation: 'Consulting adds the clauses to the knowledge base used for subsequent queries.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q3',
          type: 'mcq',
          prompt: "The core operation at the heart of Prolog's computation model is:",
          options: ['Sorting', 'Unification', 'Arithmetic', 'File I/O'],
          answer: 1,
          explanation: 'Every resolution step depends on unifying the current goal with a clause head.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q4',
          type: 'mcq',
          prompt: "Prolog's search through the knowledge base is:",
          options: ['Breadth-first, right-to-left', 'Depth-first, left-to-right', 'Random', 'Binary'],
          answer: 1,
          explanation: 'Prolog selects the leftmost goal and follows one branch deeply before backtracking.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q5',
          type: 'mcq',
          prompt: 'When Prolog backtracks, it:',
          options: [
            'Permanently discards bindings',
            'Systematically releases recent bindings and explores alternatives',
            'Compiles the program',
            'Deletes clauses',
          ],
          answer: 1,
          explanation: 'Backtracking undoes bindings made after the most recent choice point and tries the next option.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q6',
          type: 'mcq',
          prompt: 'In SLD-resolution, the S stands for:',
          options: ['Selective', 'Sequential', 'Standard', 'Symbolic'],
          answer: 0,
          explanation: 'SLD = Selective Linear Definite clause resolution.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q7',
          type: 'mcq',
          prompt: 'A choice point in Prolog is:',
          options: [
            'A point where more than one clause or answer is possible',
            'A syntax error',
            'A memory address',
            'A type of fact',
          ],
          answer: 0,
          explanation: 'Choice points record alternatives so Prolog can return to them if a later goal fails.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q8',
          type: 'mcq',
          prompt: 'Which is NOT a characteristic of Prolog evaluation?',
          options: ['Depth-first search', 'Left-to-right execution', 'Non-determinism via backtracking', 'Breadth-first search'],
          answer: 3,
          explanation: 'Prolog is depth-first, not breadth-first. BFS would require a different strategy.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q9',
          type: 'mcq',
          prompt: 'Unifying likes(john, X) with likes(john, pizza) succeeds by binding:',
          options: ['X = john', 'X = pizza', 'X = likes', 'X = likes(john, pizza)'],
          answer: 1,
          explanation: 'The matching arguments bind X to pizza.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q10',
          type: 'mcq',
          prompt: 'If at any point two structures being unified are incompatible, unification:',
          options: ['Succeeds', 'Fails, and Prolog backtracks', 'Creates a new clause', 'Halts the system'],
          answer: 1,
          explanation: 'Failure triggers backtracking to the most recent choice point.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q11',
          type: 'mcq',
          prompt: 'The cut operator ! is used to:',
          options: [
            'Create new facts',
            'Commit to choices and prevent backtracking',
            'Evaluate arithmetic',
            'Print output',
          ],
          answer: 1,
          explanation: 'The cut discards choice points, making the predicate deterministic up to that point.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q12',
          type: 'mcq',
          prompt: 'The goal \\+ Goal succeeds when:',
          options: ['Goal succeeds', 'Goal fails', 'Goal is a variable', 'Always'],
          answer: 1,
          explanation: '\\+ implements negation as failure: it succeeds exactly when the inner goal cannot be proved.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q13',
          type: 'mcq',
          prompt: 'The built-in fail is often used to:',
          options: [
            'Stop the program permanently',
            'Force backtracking so all alternatives are explored',
            'Evaluate arithmetic',
            'Define a fact',
          ],
          answer: 1,
          explanation: 'A goal followed by fail causes Prolog to backtrack and try the next alternative, which is useful for printing all solutions.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q14',
          type: 'mcq',
          prompt: 'Which built-in collects all solutions into a list, including duplicates?',
          options: ['bagof', 'setof', 'findall', 'member'],
          answer: 2,
          explanation: 'findall collects every solution. setof sorts and removes duplicates; bagof groups by free variables.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q15',
          type: 'mcq',
          prompt: 'Why can a left-recursive Prolog rule loop forever?',
          options: [
            'Prolog cannot handle recursion',
            'The recursive goal is tried before any input is consumed',
            'The cut is missing',
            'Lists are not allowed',
          ],
          answer: 1,
          explanation: 'Depth-first search keeps calling the same goal with no progress, so it never reaches the base case.',
          difficulty: 'hard',
          source: 'Chapter 3',
          hintAr: 'في الـ left recursion، الـ recursive call بييجي قبل ما نستهلك أي جزء من الـ input، فبرولوج بيفضل يدخل في نفس الـ goal من غير ما يقرب من الـ base case.',
        },
        {
          id: 'lp-c3-q16',
          type: 'mcq',
          prompt: 'The trace ports shown by the Prolog debugger are:',
          options: ['Start, Stop, Pause, Resume', 'Call, Exit, Redo, Fail', 'Push, Pop, Peek, Empty', 'Read, Write, Open, Close'],
          answer: 1,
          explanation: 'These four ports describe entering, succeeding, retrying and failing a goal.',
          difficulty: 'hard',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q17',
          type: 'tf',
          prompt: 'Prolog tries clauses in the order they appear in the program.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Clause order is significant: the first matching clause is attempted first.',
          difficulty: 'easy',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q18',
          type: 'tf',
          prompt: 'The cut operator can remove solutions that would otherwise be found.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'By discarding choice points, the cut prevents backtracking into alternatives, so some logically valid solutions may be lost.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
        {
          id: 'lp-c3-q19',
          type: 'tf',
          prompt: 'Prolog uses breadth-first search to guarantee finding a solution if one exists.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Prolog uses depth-first search, which can get stuck in an infinite branch and fail to find an existing solution elsewhere.',
          difficulty: 'medium',
          source: 'Chapter 3',
        },
      ],
      flashcards: [
        { id: 'lp-c3-f1', front: 'What is a Prolog interpreter?', back: 'A theorem prover that tries to prove a query from the facts and rules in the database.' },
        { id: 'lp-c3-f2', front: 'Prolog search order?', back: 'Depth-first, left-to-right.' },
        { id: 'lp-c3-f3', front: 'What is a choice point?', back: 'A saved alternative where more than one clause or answer could satisfy a goal.' },
        { id: 'lp-c3-f4', front: 'What happens on backtracking?', back: 'Recent bindings are released and the next alternative at the most recent choice point is tried.' },
        { id: 'lp-c3-f5', front: 'What does the cut ! do?', back: 'Commits to choices made so far and discards choice points, preventing backtracking.' },
        { id: 'lp-c3-f6', front: 'Negation as failure?', back: '\\+ Goal succeeds when Goal fails.' },
        { id: 'lp-c3-f7', front: 'Purpose of fail?', back: 'Always fails, forcing backtracking so all alternatives can be explored.' },
        { id: 'lp-c3-f8', front: 'findall vs setof?', back: 'findall keeps all solutions including duplicates; setof sorts and removes duplicates.' },
        { id: 'lp-c3-f9', front: 'Trace ports?', back: 'Call, Exit, Redo, Fail.' },
      ],
    },
    /* ============================================================
       CHAPTER 4 — Lists, Recursion, and Input/Output in Prolog
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: "Lists, Recursion, and Input/Output in Prolog",
      subtitle: "List processing, recursive predicates, tail recursion, I/O and files",
      summary: `# Lists, Recursion, and Input/Output in Prolog

## 1. From logic to practical programs

Chapters 2–3 introduced list syntax and proof search. This chapter turns those foundations into working Prolog: **lists** for dynamic collections, **recursion** for structures of arbitrary length, and **I/O** for interacting with users and files. Together they underpin symbolic computation, NLP and AI applications.

## 2. Lists in Prolog

A **list** is an ordered collection written between square brackets: \`[apple, banana, cherry]\`. Elements may be atoms, numbers, variables or other lists. The **empty list** \`[]\` is the base case (termination point) of list processing.

The **head–tail notation** \`[Head|Tail]\` decomposes a list: \`Head\` is the first element and \`Tail\` is the remaining list. For \`[a,b,c]\`, \`Head = a\` and \`Tail = [b,c]\`; the tail is itself a list, not the last element.

| Operation | Meaning |
|---|---|
| Head extraction | retrieve the first element |
| Tail extraction | retrieve the list after the first element |
| Membership check | test whether an element occurs in the list |
| Concatenation | join two lists together |
| Length calculation | count the elements of the list |

Classic predicates built with recursion:

    % member/2: X is an element of the list
    member(X, [X|_]).
    member(X, [_|T]) :- member(X, T).

    % append/3: concatenate two lists
    append([], L, L).
    append([H|T], L2, [H|R]) :- append(T, L2, R).

    % length/2: number of elements
    length([], 0).
    length([_|T], N) :- length(T, M), N is M + 1.

Queries: \`?- member(3, [1,2,3,4]).\` → true; \`?- append([1,2],[3,4],X).\` → \`X = [1,2,3,4]\`; \`?- length([a,b,c],N).\` → \`N = 3\`.

### Lists as data representation

| Use | Idea |
|---|---|
| Sets | unordered collections |
| Sequences | ordered lists |
| Stacks / queues | LIFO / FIFO structures |
| Trees | hierarchical data as nested lists |

Example: \`family(john, [mary, tom, alice]).\` is structured, nested data.

## 3. Recursion in Prolog

Prolog has no \`for\` or \`while\` loops. Repetition is expressed by **recursion**: a predicate calls itself on a smaller copy of the same problem.

### Principles of recursion

1. **Base case** — says when recursion stops (for example the empty list). Without it, infinite recursion occurs.
2. **Recursive step** — breaks the problem into smaller parts and calls the predicate on them.

    % Sum of elements in a list
    sum([], 0).
    sum([H|T], S) :- sum(T, S1), S is H + S1.

### Recursive data processing

    % Counting elements
    count([], 0).
    count([_|T], N) :- count(T, N1), N is N1 + 1.

    % Reversing a list
    reverse([], []).
    reverse([H|T], R) :- reverse(T, RT), append(RT, [H], R).

    % Finding the maximum
    max([X], X).
    max([H|T], M) :- max(T, M1), (H > M1 -> M = H ; M = M1).

### Tail recursion and efficiency

A predicate is **tail-recursive** when the recursive call is the last operation in the clause. Prolog can optimize it to run in constant stack space. An **accumulator** carries the intermediate result, and the base case returns it:

    % Tail-recursive factorial with accumulator
    factorial(N, F) :- fact_acc(N, 1, F).
    fact_acc(0, A, A).
    fact_acc(N, A, F) :-
        N > 0,
        A1 is A * N,
        N1 is N - 1,
        fact_acc(N1, A1, F).

### Advanced list manipulation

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

Lists plus recursion form a powerful declarative toolbox for filtering, mapping and sorting.

## 4. Input and output in Prolog

Prolog is declarative at heart, but practical programs must interact with users and the outside world.

### Basic output

| Predicate | Purpose |
|---|---|
| \`write(Term)\` | prints a term without extra formatting |
| \`writeln(Term)\` | prints a term followed by a newline |
| \`nl\` | prints a newline |
| \`tab(N)\` | inserts N spaces |

    display_list([]).
    display_list([H|T]) :- write(H), tab(1), display_list(T).

### Reading input

- \`read(X)\` — reads a Prolog term from standard input.
- \`readln(L)\` or \`read_line_to_codes/2\` — line-based input.

    ask_name :-
        write('Enter your name: '),
        read(Name),
        write('Hello, '), write(Name), nl.

Combining I/O with recursion supports interactive programs such as small expert systems or chat interfaces.

## 5. File handling

Prolog supports file I/O with these built-in predicates:

| Predicate | Purpose |
|---|---|
| \`open(File, Mode, Stream)\` | opens a file (\`read\` or \`write\`) and returns a stream handle |
| \`read(Stream, Term)\` | reads a term from a stream |
| \`write(Stream, Term)\` | writes a term to a stream |
| \`close(Stream)\` | closes the stream |

    save_data(File, Data) :-
        open(File, write, Stream),
        write(Stream, Data), nl(Stream),
        close(Stream).

File handling provides **persistent data**: logs, databases and inference systems can survive after memory is released.

## 6. Combining lists, recursion and I/O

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

This integrates data handling, logic and control in one program.

## 7. Common errors and debugging

| Common error | Result / fix |
|---|---|
| Missing base cases | infinite recursion; always define the stopping case |
| Incorrect unification | unexpected bindings; check argument order |
| Arithmetic confusion | forgetting \`is/2\` for evaluation |
| Improper variable use | wrong reuse of variables across recursive calls |

Use \`trace/0\` and the debugger to inspect goal calls and backtracking. I/O operations are **imperative** (side effects), not declarative.

## 8. Exam traps

- \`[H|T] = [a,b,c]\` gives \`H = a\`, \`T = [b,c]\` — the tail is a list, not the last element.
- \`[]\` is the base case for list recursion; omitting it causes infinite recursion.
- Use \`is/2\` for arithmetic, not \`=\` (which unifies with a term).
- The recursive call must move toward the base case; calling before consuming any input can loop.
- \`write/1\`, \`nl/0\` and \`read/1\` have side effects and are imperative, unlike pure logical clauses.
- \`append([], L, L)\` is the base case; \`append([H|T], L2, [H|R])\` builds the output head.`,
      keyTerms: [
        { term: "List", definition: "An ordered collection written between square brackets, e.g. [apple, banana, cherry]; [] is the empty list." },
        { term: "Head", definition: "The first element of a list, matched by H in [H|T]." },
        { term: "Tail", definition: "The list that remains after removing the head; it is itself a list." },
        { term: "Base case", definition: "The clause that stops recursion, usually for the empty list []." },
        { term: "Recursive step", definition: "The clause that calls the predicate on a smaller copy of the problem." },
        { term: "Tail recursion", definition: "A recursive clause whose recursive call is its last operation, optimizable to constant stack space." },
        { term: "Accumulator", definition: "An extra argument that carries intermediate results in a tail-recursive computation." },
        { term: "write/1, nl/0, tab/1", definition: "Basic output predicates: print a term, a newline, or N spaces." },
        { term: "read/1", definition: "Reads a Prolog term from standard input." },
        { term: "Stream", definition: "A handle returned by open/3 and used by read/2, write/2 and close/1 for file I/O." },
      ],
      hintsAr: [
        { title: "Head و Tail", body: "في [H|T] الـ H هو أول عنصر، والـ T هو باقي القائمة (لستة، مش آخر عنصر). الـ [] هي القائمة الفاضية والـ base case." },
        { title: "member و append", body: "member/2 تدور على عنصر جوه القائمة، وappend/3 بتدمج قائمتين. التنين بيستخدموا recursion مع [] كـ base case." },
        { title: "Tail recursion", body: "لو الـ recursive call هي آخر حاجة في الـ clause، Prolog يقدر يشغلها في constant stack space. الـ accumulator بيحمل الناتج الوسيط." },
        { title: "I/O و Files", body: "write/1 وnl/0 وtab/1 للطباعة، وread/1 للقراءة. الملفات: open/3 → read/2 أو write/2 → close/1. عمليات I/O لها side effects فهي imperative مش declarative." },
      ],
      questions: [
        {
          id: 'lp-c4-q1',
          type: 'mcq',
          prompt: "In [H|T], what does T represent?",
          options: ["The last element", "The remaining list after the first element", "The first element", "The empty list"],
          answer: 1,
          explanation: "T is the tail: the list containing every element except the head.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q2',
          type: 'mcq',
          prompt: "Which built-in predicate concatenates two lists?",
          options: ["member/2", "append/3", "length/2", "reverse/2"],
          answer: 1,
          explanation: "append(A, B, C) succeeds when C is the concatenation of lists A and B.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q3',
          type: 'mcq',
          prompt: "What is the result of ?- reverse([1,2,3], R).?",
          options: ["R = [1,2,3]", "R = [3,2,1]", "R = [1,3,2]", "false"],
          answer: 1,
          explanation: "reverse/2 produces the elements in reverse order.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q4',
          type: 'mcq',
          prompt: "Which sequence correctly opens a file, writes a term and closes it?",
          options: ["open/3 → write/2 → close/1", "read/1 → open/3 → close/1", "write/1 → nl/0 → read/1", "assert/1 → retract/1 → close/1"],
          answer: 0,
          explanation: "open(File, write, Stream) returns a stream, write(Stream, Term) writes to it, and close(Stream) closes it.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q5',
          type: 'tf',
          prompt: "write/1 and read/1 are pure declarative predicates with no side effects.",
          options: ["True", "False"],
          answer: 1,
          explanation: "I/O predicates have side effects and are imperative, not declarative.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q6',
          type: 'tf',
          prompt: "In tail recursion the recursive call is the last operation, so Prolog can reuse stack space.",
          options: ["True", "False"],
          answer: 0,
          explanation: "A tail-recursive clause can run in constant stack space.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q7',
          type: 'tf',
          prompt: "The tail of [a,b,c] is c.",
          options: ["True", "False"],
          answer: 1,
          explanation: "The tail is the list [b,c], not the last element c.",
          difficulty: 'easy',
          source: 'Chapter 4',
        },
        {
          id: 'lp-c4-q8',
          type: 'tf',
          prompt: "An accumulator carries intermediate results and helps avoid large intermediate structures.",
          options: ["True", "False"],
          answer: 0,
          explanation: "Accumulators pass results forward and are typically used with tail recursion.",
          difficulty: 'medium',
          source: 'Chapter 4',
        },
      ],
      flashcards: [
        { id: 'lp-c4-f1', front: "How is a list written?", back: "Between square brackets: [a, b, c]; the empty list is []." },
        { id: 'lp-c4-f2', front: "What is [H|T]?", back: "H is the head (first element); T is the tail (the remaining list)." },
        { id: 'lp-c4-f3', front: "Tail of [x,y,z]?", back: "[y,z] — a list, not the last element z." },
        { id: 'lp-c4-f4', front: "Base case of list recursion?", back: "The clause handling [] (empty list)." },
        { id: 'lp-c4-f5', front: "What does member(X, L) mean?", back: "X occurs as an element of list L." },
        { id: 'lp-c4-f6', front: "What does append/3 do?", back: "Concatenates two lists: append([1,2],[3,4],X) gives X = [1,2,3,4]." },
        { id: 'lp-c4-f7', front: "What does length/2 do?", back: "Unifies the second argument with the number of elements in the list." },
        { id: 'lp-c4-f8', front: "What is tail recursion?", back: "The recursive call is the last operation in the clause, allowing constant stack space." },
        { id: 'lp-c4-f9', front: "Purpose of an accumulator?", back: "Carry intermediate results forward in a tail-recursive computation." },
        { id: 'lp-c4-f10', front: "How do you open, use and close a file?", back: "open(File, Mode, Stream), then read/2 or write/2, then close(Stream)." },
      ],
    },

    /* ============================================================
       CHAPTER 5 — Arithmetic, Control Structures, and Data Handling in Prolog
       ============================================================ */
    {
      id: 'c5',
      number: 5,
      title: "Arithmetic, Control Structures, and Data Handling in Prolog",
      subtitle: "is/2, numeric comparisons, if-then-else, negation, cut, dynamic database and trees",
      summary: `# Arithmetic, Control Structures, and Data Handling in Prolog

## 1. Logic and control

Prolog is declarative in meaning, but practical programs also need **numeric computation**, **control of execution** and **structured data management**. The language exposes these through built-in predicates, operators and conditional constructs, so you combine logical inference with algorithmic computation.

## 2. Arithmetic in Prolog

Prolog supports **integers** and **real (floating-point)** numbers, but arithmetic expressions are not evaluated automatically. You must force evaluation with the **\`is/2\`** operator.

    X is 3 + 4.        % X = 7   (arithmetic evaluation)
    X = 3 + 4.         % X = 3 + 4   (term +(3,4), NOT 7) -- structural unification

> **Exam trap:** \`=\` performs structural **unification** only; \`is\` performs **arithmetic evaluation**.

| Operation | Symbol | Example | Result |
|---|---|---|---|
| Addition | \`+\` | \`X is 2 + 3.\` | \`X = 5\` |
| Subtraction | \`-\` | \`X is 7 - 4.\` | \`X = 3\` |
| Multiplication | \`*\` | \`X is 6 * 5.\` | \`X = 30\` |
| Division | \`/\` | \`X is 10 / 4.\` | \`X = 2.5\` |
| Integer division | \`//\` | \`X is 10 // 4.\` | \`X = 2\` |
| Modulus | \`mod\` | \`X is 10 mod 4.\` | \`X = 2\` |
| Power | \`**\` | \`X is 2 ** 3.\` | \`X = 8\` |

| Comparison | Meaning | Note |
|---|---|---|
| \`=:=\` | equal numerically | evaluates both sides; does not unify |
| \`=\\=\` | not equal numerically | opposite of \`=:=\` |
| \`<\`, \`>\`, \`=<\`, \`>=\` | numeric comparisons | less-than-or-equal is written \`=<\`, not \`<=\` |

    ?- X is 10 / 2, X > 3.
    X = 5.

### Arithmetic in recursive predicates

    % Factorial
    fact(0, 1).
    fact(N, F) :-
        N > 0,
        N1 is N - 1,
        fact(N1, F1),
        F is N * F1.

The base case stops recursion at \`N = 0\` (\`0! = 1\`); the recursive step computes smaller factorials and multiplies. The definition is declarative, while \`is\` forces procedural evaluation.

### Accumulator-based computations

    % Sum of a list using an accumulator
    sum_list(L, S) :- sum_acc(L, 0, S).
    sum_acc([], A, A).
    sum_acc([H|T], A, S) :-
        A1 is A + H,
        sum_acc(T, A1, S).

An **accumulator** passes intermediate results forward and is typically used with **tail recursion**, allowing Prolog to run in constant stack space — important for large data.

## 3. Control structures

### Conditional control — if-then-else

    max(X, Y, M) :-
        (X >= Y -> M = X ; M = Y).

\`Condition -> Then ; Else\`: if \`Condition\` succeeds, Prolog executes \`ThenPart\`; otherwise it executes \`ElsePart\`. It commits to the chosen branch, preventing unnecessary backtracking and improving clarity and efficiency. **Exam trap:** \`->\` separates the condition from the *then* branch, while \`;\` separates the *then* branch from the *else* branch.

### Conjunction and disjunction

| Connector | Meaning | Example |
|---|---|---|
| \`,\` (conjunction) | AND — all subgoals must succeed | \`good_student(X) :- hardworking(X), attends_class(X).\` |
| \`;\` (disjunction) | OR — at least one subgoal succeeds | \`weekend(today) :- saturday(today) ; sunday(today).\` |

The interpreter tries conjunction goals in sequence and disjunction alternatives one by one, backtracking when needed.

### Negation as failure

Prolog's negation is **negation as failure**, written \`\\+ Goal\`. It succeeds when Prolog **cannot prove** \`Goal\`, relying on the **Closed-World Assumption**: anything not known to be true is considered false.

    not_rich(X) :- \\+ rich(X).

This is not classical logical negation. It is **non-monotonic** (adding facts can change the result) and must be used carefully with uninstantiated variables (ambiguous results).

### The cut operator (!) and control pruning

The cut \`!\` commits to choices made so far and prevents backtracking past that point:

    grade(Mark, pass) :- Mark >= 50, !.
    grade(_, fail).

When \`Mark >= 50\` succeeds, the cut prevents Prolog from trying the second clause. **Green cuts** improve efficiency without changing the logical meaning; **red cuts** change the logical meaning and must be used carefully.

### The fail predicate

\`fail/0\` always fails intentionally. It is used to force backtracking and generate all solutions — a **failure-driven loop**:

    print_all :-
        fact(X),
        write(X), nl,
        fail.
    print_all.

The first clause prints every \`fact(X)\` via backtracking; the second clause quietly succeeds to end the loop.

## 4. Data handling and structures

### Compound terms

Compound terms represent objects, records and trees in symbolic form:

    person(name(john, smith), age(30), address(Cairo)).

### Lists and trees

Lists are the most common data structure, while **trees** provide hierarchical representation for AI reasoning, parsing and symbolic computation:

    % Binary tree inorder traversal
    inorder(nil, []).
    inorder(tree(L, X, R), List) :-
        inorder(L, LL),
        inorder(R, RL),
        append(LL, [X|RL], List).

### Dynamic data management

| Predicate | Purpose |
|---|---|
| \`assert(Fact)\` | add a new fact or rule to the database |
| \`retract(Fact)\` | remove a matching fact or rule |
| \`retractall(Predicate)\` | remove all matching clauses |

    ?- assert(parent(john, mary)).
    ?- retract(parent(john, mary)).

These commands let a program update its knowledge base at **runtime** — fundamental for expert systems and adaptive systems.

### File I/O and persistence

    % Save all facts to a file
    save_facts(File) :-
        open(File, write, Stream),
        fact(X),
        write(Stream, X), nl(Stream),
        fail.
    save_facts(File) :-
        close(File).

This iterates over every \`fact\` with backtracking and writes it to a file, illustrating **persistent data** after memory is released.

## 5. Practical examples and common mistakes

| Example | Role |
|---|---|
| Grading system | rule-based evaluation with conditional control and cut |
| Recursive search | \`member/2\` traversal using unification and recursion |
| Knowledge-base update | dynamic modification with \`retract\` and \`assert\` |
| Interactive menu | choice handling that combines recursion, I/O and control |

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

| Common mistake | Consequence |
|---|---|
| Using \`=\` instead of \`is\` for arithmetic | symbolic unification instead of numeric evaluation |
| Missing cut when needed | extra results and unnecessary backtracking |
| Missing base case | infinite recursion / non-termination |
| Negation with uninstantiated variables | unexpected results from the CWA |
| Forgetting to close file streams | I/O problems |

## 6. Exam traps

- \`X = 3 + 4\` binds the term \`3 + 4\`; \`X is 3 + 4\` binds \`7\`.
- Numeric comparison operators (\`=:=\`, \`=\\=\`, \`<\`, \`=<\`) evaluate; \`=\` unifies.
- \`=<\` means less than or equal — \`<=\` is not Prolog's operator.
- \`(Cond -> Then ; Else)\` commits to one branch; \`,\` is AND and \`;\` is OR.
- \`\\+ Goal\` is negation as failure based on the closed-world assumption.
- \`assert/1\` adds clauses, \`retract/1\` removes a matching clause, \`retractall/1\` removes all matches; these changes are not undone by backtracking.
- \`fail/0\` always fails and is used in failure-driven loops.`,
      keyTerms: [
        { term: "is/2", definition: "Evaluates the arithmetic expression on the right and unifies the result with the left side." },
        { term: "=:= and =\\=", definition: "Numeric equality and inequality after evaluating both sides; they do not bind variables." },
        { term: "if-then-else", definition: "The construct (Condition -> Then ; Else) that commits to one branch." },
        { term: "Negation as failure", definition: "\\+ Goal succeeds when Goal cannot be proved, relying on the closed-world assumption." },
        { term: "Cut (!)", definition: "Commits to choices made so far and prunes alternative branches; green cuts affect efficiency, red cuts affect meaning." },
        { term: "fail/0", definition: "Always fails intentionally; used in failure-driven loops to force backtracking." },
        { term: "Compound term", definition: "A functor with arguments, used to represent objects, records and trees." },
        { term: "assert/1", definition: "Adds a fact or rule to the database at runtime." },
        { term: "retract/1", definition: "Removes a matching fact or rule from the database." },
        { term: "retractall/1", definition: "Removes every clause whose head matches the given predicate." },
      ],
      hintsAr: [
        { title: "= ضد is", body: "X = 3 + 4 بتربط X بالـ term 3+4، إنما X is 3 + 4 بتحسب وتدّي 7. للمقارنة الرقمية استخدم =:= و=\\= و< و=< (مش <=)." },
        { title: "if-then-else و cut", body: "(Condition -> Then ; Else) بتختار فرع واحد وتمنع backtracking. الـ cut ! بيلتزم بالاختيارات اللي حصلت؛ green cut للكفاءة بدون تغيير المعنى، وred cut بيغيّر المنطق." },
        { title: "assert و retract", body: "assert/1 بتضيف fact أو rule، retract/1 بتحذف أول matching، retractall/1 بتحذف كل المطابق. التغييرات وقت التشغيل وما بترجعش بالـ backtracking." },
        { title: "fail و compact terms", body: "fail/0 بتفشل عن قصد لإجبار backtracking (failure-driven loop). الـ compound terms زي person(name(john), age(30)) بتمثّل السجلات، والـ trees بتتمشى بالـ recursion زي inorder." },
      ],
      questions: [
        {
          id: 'lp-c5-q1',
          type: 'mcq',
          prompt: "Which goal succeeds when executed as ?- 7 =:= 3 + 4.?",
          options: ["7 = 3 + 4", "7 == 3 + 4", "7 =:= 3 + 4", "7 < 3 + 4"],
          answer: 2,
          explanation: "=:= evaluates both sides and compares the numeric values (7 = 7). == compares terms structurally without evaluation, so 7 == 3 + 4 fails.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q2',
          type: 'mcq',
          prompt: "Which operator evaluates an arithmetic expression and unifies the result?",
          options: ["=", "==", "is", "=:="],
          answer: 2,
          explanation: "is/2 evaluates the right-hand expression and unifies the value with the left side.",
          difficulty: 'easy',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q3',
          type: 'mcq',
          prompt: "What does the construct (Condition -> Then ; Else) do?",
          options: ["Tries Then and Else as independent clauses", "If Condition succeeds, executes Then; otherwise executes Else, committing to that branch", "Defines a recursive rule", "Unifies Condition with Then and Else"],
          answer: 1,
          explanation: "-> introduces the then-branch and ; separates it from the else-branch; Prolog commits to the chosen branch.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q4',
          type: 'mcq',
          prompt: "Which predicate removes all matching clauses from the database?",
          options: ["assert/1", "retract/1", "retractall/1", "listing/0"],
          answer: 2,
          explanation: "retractall/1 removes every clause matching the given head, while retract/1 removes only a matching clause.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q5',
          type: 'tf',
          prompt: "\\+ Goal succeeds when Goal cannot be proved.",
          options: ["True", "False"],
          answer: 0,
          explanation: "That is negation as failure, based on the closed-world assumption.",
          difficulty: 'easy',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q6',
          type: 'tf',
          prompt: "In Prolog, =< means \"less than or equal\".",
          options: ["True", "False"],
          answer: 0,
          explanation: "Prolog writes less-than-or-equal as =< (not <=).",
          difficulty: 'easy',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q7',
          type: 'tf',
          prompt: "Inorder traversal of a binary tree visits the left subtree, then the node, then the right subtree.",
          options: ["True", "False"],
          answer: 0,
          explanation: "That is the standard inorder order.",
          difficulty: 'medium',
          source: 'Chapter 5',
        },
        {
          id: 'lp-c5-q8',
          type: 'tf',
          prompt: "assert/1 and retract/1 change the knowledge base at runtime.",
          options: ["True", "False"],
          answer: 0,
          explanation: "They dynamically add and remove clauses while the program runs.",
          difficulty: 'easy',
          source: 'Chapter 5',
        },
      ],
      flashcards: [
        { id: 'lp-c5-f1', front: "Difference between = and is?", back: "= unifies with a term; is evaluates arithmetic: X = 3+4 gives the term, X is 3+4 gives 7." },
        { id: 'lp-c5-f2', front: "Prolog operator for \"less than or equal\"?", back: "=< (not <=)." },
        { id: 'lp-c5-f3', front: "What does (Cond -> Then ; Else) do?", back: "If Cond succeeds, execute Then; otherwise execute Else; commits to the chosen branch." },
        { id: 'lp-c5-f4', front: "Comma and semicolon?", back: "Comma (,) is AND; semicolon (;) is OR." },
        { id: 'lp-c5-f5', front: "What is negation as failure?", back: "\\+ Goal succeeds if Goal cannot be proved; based on the closed-world assumption." },
        { id: 'lp-c5-f6', front: "Green cut vs red cut?", back: "Green cut only improves efficiency; red cut changes the logical meaning of the program." },
        { id: 'lp-c5-f7', front: "Purpose of fail/0?", back: "Always fails, forcing backtracking — used in failure-driven loops." },
        { id: 'lp-c5-f8', front: "What does retractall/1 do?", back: "Removes all clauses matching the given predicate/head." },
        { id: 'lp-c5-f9', front: "What is an accumulator used for?", back: "Carrying intermediate results in tail-recursive computations." },
        { id: 'lp-c5-f10', front: "How is a binary tree traversed inorder?", back: "Traverse left subtree, visit node, traverse right subtree, appending results with append/3." },
      ],
    },

    /* ============================================================
       CHAPTER 6 — Knowledge Representation, Expert Systems, and Applications of Logic Programming
       ============================================================ */
    {
      id: 'c6',
      number: 6,
      title: "Knowledge Representation, Expert Systems, and Applications of Logic Programming",
      subtitle: "Facts and rules as knowledge, semantic networks, frames, chaining, expert systems, DCGs and AI",
      summary: `# Knowledge Representation, Expert Systems, and Applications of Logic Programming

## 1. Knowledge representation in Prolog

**Knowledge Representation (KR)** is the way real-world information is encoded so that a computer can reason about it. In Prolog, knowledge is expressed as **facts**, **rules** and **relationships**, allowing the system to infer properties of entities and classes.

    bird(sparrow).
    bird(eagle).
    penguin(polly).
    flies(X) :- bird(X), \\+ penguin(X).

Prolog derives that \`sparrow\` and \`eagle\` fly, while \`polly\` does not. The knowledge is stored **declaratively**, without procedural code.

## 2. Knowledge structures

| Structure | Idea in Prolog |
|---|---|
| **Semantic networks** | a graph of concepts (nodes) and relations (edges) such as \`is-a\` and \`part-of\`; inference follows the hierarchy (inheritance) |
| **Frames** | structured templates describing objects and their attributes |
| **Production rules** | \`if–then\` rules controlling expert systems |

    isa(canary, bird).
    isa(bird, animal).
    color(canary, yellow).

    frame(car, [type:vehicle, wheels:4, engine:yes]).

    diagnosis(flu) :- symptom(fever), symptom(cough).

## 3. Reasoning mechanisms

| Mechanism | Starts from | How it works | Typical use |
|---|---|---|---|
| **Backward chaining** | the goal (query) | searches facts/rules to prove it | Prolog's standard mechanism; goal-driven; query answering and diagnosis |
| **Forward chaining** | known facts | applies rules to derive new facts | data-driven; automatic knowledge expansion |

Inference in Prolog uses **unification** and **resolution**:

1. Select a goal.
2. Find a clause whose head unifies with it.
3. Replace the goal with the clause body's subgoals.
4. Repeat until all subgoals are solved or failure occurs.

This is **logical deduction** turned into executable computation.

### Dealing with uncertainty

Classical logic is binary (\`true\`/\`false\`), but real-world knowledge is uncertain. Prolog can approximate uncertainty with:

- meta-predicates such as \`maybe/1\` and **confidence factors**;
- probabilistic extensions such as **ProbLog**;
- fuzzy logic systems such as **fuzzy-Prolog**.

    risk(high, fever, 0.8).

These representations allow approximate reasoning instead of exact binary proof.

## 4. Expert systems

An **expert system** mimics human decision-making in a narrow domain. Its components are:

| Component | Role |
|---|---|
| **Knowledge base** | facts and rules describing the domain |
| **Inference engine** | applies rules to derive conclusions |
| **User interface** | communicates queries and explanations |

In Prolog the knowledge base is the program itself, and the built-in inference mechanism acts as the inference engine.

### Medical diagnosis example

    symptom(john, fever).
    symptom(john, cough).
    disease(john, flu) :-
        symptom(john, fever),
        symptom(john, cough).

    ?- disease(john, What).
    What = flu.

The same rule-based pattern extends to finance, maintenance and legal reasoning.

### Knowledge acquisition and explanation

Dynamic updates through \`assert/1\` and \`retract/1\` let expert systems **learn** new rules at runtime. Predicates such as \`trace/0\` and user-defined \`why/how\` predicates provide **explanation facilities**:

    why(Goal) :-
        write('Because the system tries to prove '), write(Goal), nl.

Prolog can justify conclusions, unlike black-box algorithms.

## 5. Applications of logic programming

| Area | Use |
|---|---|
| **Artificial intelligence** | theorem proving, planning, games, knowledge-based reasoning |
| **Natural-language processing** | **Definite Clause Grammars (DCGs)** describe grammar rules for parsing and generation |
| **Databases** | deductive databases and recursive queries |
| **Decision support** | medical diagnosis, fault detection, financial risk analysis, legal reasoning, tutoring |
| **Robotics** | world models, planning and intelligent agents |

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

Prolog's logical transparency and explainability are valuable in all these domains.

## 6. Advantages and challenges

| Advantages | Challenges |
|---|---|
| declarative clarity — facts and rules mirror human thinking | backtracking may be slow on very large databases |
| flexibility — the knowledge base grows without redesigning code | scalability requires modular architectures |
| transparency — proof steps are easy to follow | uncertainty needs probabilistic extensions |
| strong AI integration for symbolic problem solving | rule bases must be curated to avoid contradictions |

Research in constraint logic programming and probabilistic Prolog continues to address these challenges.

## 7. Exam traps

- **KR** in Prolog = facts + rules; the goal is encoding the world for reasoning.
- \`bird(sparrow).\` means *sparrow is an instance of bird* — it is a **fact**, not a rule.
- A **semantic network** is concepts plus relations; a **frame** is a structured template with attributes.
- \`flies(X) :- bird(X), \\+ penguin(X).\` reads: *X flies if X is a bird and not a penguin*.
- **Backward chaining** is goal-driven; **forward chaining** is data-driven.
- Prolog's main mechanism is backward chaining with unification.
- In an expert system, the knowledge base stores facts and rules; the inference engine derives conclusions.
- \`assert/1\` adds facts dynamically; explanation facilities justify conclusions.
- DCGs are used for natural-language processing; \`-->\` is the DCG rule symbol.`,
      keyTerms: [
        { term: "Knowledge representation", definition: "Encoding real-world information as facts, rules and relationships so a computer can reason with it." },
        { term: "Semantic network", definition: "A graph of concepts (nodes) connected by relations such as is-a and part-of." },
        { term: "Frame", definition: "A structured template describing an object and its attributes." },
        { term: "Production rule", definition: "An if–then rule used to represent knowledge in expert systems." },
        { term: "Backward chaining", definition: "Goal-driven reasoning: start from the query and search for a proof." },
        { term: "Forward chaining", definition: "Data-driven reasoning: start from known facts and apply rules to derive new facts." },
        { term: "Expert system", definition: "A system that mimics expert decision-making using a knowledge base and an inference engine." },
        { term: "Inference engine", definition: "The component that applies rules to derive conclusions." },
        { term: "Explanation facility", definition: "The component that justifies conclusions (why/how)." },
        { term: "DCG", definition: "Definite Clause Grammar: Prolog syntax for grammar rules used in natural-language processing." },
      ],
      hintsAr: [
        { title: "KR = facts + rules", body: "تمثيل المعرفة في Prolog معناه facts وrules بتمثّل العالم. bird(sparrow). fact معناها sparrow instance of bird، مش rule." },
        { title: "Semantic networks و Frames", body: "الـ semantic network مفاهيم (nodes) وعلاقات (edges) زي is-a؛ والـ frame قالب منظم للكائن وخصائصه (attributes)." },
        { title: "Backward ضد Forward", body: "Backward chaining = goal-driven وتبدأ من السؤال (Prolog بتستخدمها مع unification). Forward chaining = data-driven وتبدأ من الـ facts لتوليد facts جديدة." },
        { title: "Expert systems", body: "المكونات: Knowledge base (facts + rules) + Inference engine + User interface. assert/1 بيضيف facts وقت التشغيل، وexplanation facility بتبرّر النتايج. DCGs للـ NLP." },
      ],
      questions: [
        {
          id: 'lp-c6-q1',
          type: 'mcq',
          prompt: "A semantic network represents knowledge as:",
          options: ["A sequence of commands", "Concepts (nodes) connected by relations (edges)", "A sorted array", "A single compound term"],
          answer: 1,
          explanation: "Semantic networks are graphs of concepts and relations such as is-a and part-of.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q2',
          type: 'mcq',
          prompt: "In rule-based knowledge representation, an if–then rule is called a:",
          options: ["Production rule", "Semantic edge", "Frame slot", "Query goal"],
          answer: 0,
          explanation: "Production rules are if–then rules used to represent knowledge and control reasoning in expert systems.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q3',
          type: 'mcq',
          prompt: "Which chaining strategy starts from the goal or query?",
          options: ["Forward chaining", "Backward chaining", "Production chaining", "Data chaining"],
          answer: 1,
          explanation: "Backward chaining is goal-driven and works backward from the query; Prolog uses it.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q4',
          type: 'mcq',
          prompt: "In an expert system, which component applies rules to derive conclusions?",
          options: ["Knowledge base", "Inference engine", "User interface", "File store"],
          answer: 1,
          explanation: "The inference engine applies rules to the facts to derive conclusions.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q5',
          type: 'tf',
          prompt: "assert/1 allows an expert system to add facts dynamically at runtime.",
          options: ["True", "False"],
          answer: 0,
          explanation: "assert/1 adds facts or rules to the database while the program runs.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q6',
          type: 'tf',
          prompt: "Forward chaining is data-driven reasoning.",
          options: ["True", "False"],
          answer: 0,
          explanation: "Forward chaining starts from known facts and derives new facts.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q7',
          type: 'tf',
          prompt: "DCGs are used for natural-language parsing and generation.",
          options: ["True", "False"],
          answer: 0,
          explanation: "Definite Clause Grammars describe grammar rules for NLP.",
          difficulty: 'easy',
          source: 'Chapter 6',
        },
        {
          id: 'lp-c6-q8',
          type: 'tf',
          prompt: "Prolog expert systems are less explainable than black-box algorithms because their rules are hidden.",
          options: ["True", "False"],
          answer: 1,
          explanation: "Prolog rules are explicit and transparent, supporting explanation facilities such as why/how.",
          difficulty: 'medium',
          source: 'Chapter 6',
        },
      ],
      flashcards: [
        { id: 'lp-c6-f1', front: "How is knowledge represented in Prolog?", back: "As facts, rules and relationships." },
        { id: 'lp-c6-f2', front: "Semantic network?", back: "A graph of concepts (nodes) and relations (edges) such as is-a and part-of." },
        { id: 'lp-c6-f3', front: "What is a frame?", back: "A structured template of an object and its attributes." },
        { id: 'lp-c6-f4', front: "Backward chaining?", back: "Goal-driven reasoning from the query to facts; Prolog uses it with unification." },
        { id: 'lp-c6-f5', front: "Forward chaining?", back: "Data-driven reasoning from known facts to new facts by applying rules." },
        { id: 'lp-c6-f6', front: "Expert system components?", back: "Knowledge base, inference engine and user interface." },
        { id: 'lp-c6-f7', front: "What does assert/1 let an expert system do?", back: "Add new facts or rules dynamically at runtime." },
        { id: 'lp-c6-f8', front: "Purpose of explanation facility?", back: "Justify conclusions (e.g. why/how questions)." },
        { id: 'lp-c6-f9', front: "What are DCGs used for?", back: "Natural-language parsing and generation." },
        { id: 'lp-c6-f10', front: "What is inference?", back: "Deriving new facts or conclusions from existing knowledge." },
      ],
    },

    /* ============================================================
       CHAPTER 7 — Advanced Features and Applications of Logic Programming
       ============================================================ */
    {
      id: 'c7',
      number: 7,
      title: "Applications and Advanced Features of Logic Programming",
      subtitle: "CLP, meta-programming, knowledge engineering, DCGs, deductive databases, paradigm integration and research trends",
      summary: `# Applications and Advanced Features of Logic Programming

## 1. Introduction: extensibility and practicality

Modern logic programming is not limited to symbolic inference or academic puzzles. Its declarative foundation (\`facts + rules + inference\`) extends to **constraint solving**, **meta-programming**, **web intelligence**, **databases**, **NLP**, **robotics** and hybrid systems. Two ideas drive this chapter: **extensibility** — interacting with other paradigms such as procedural, functional and object-oriented programming — and **practicality** — serving as the inference core of industrial systems.

## 2. Constraint Logic Programming (CLP)

Ordinary Prolog relies on unification and backtracking, but problems with **arithmetic constraints**, scheduling or optimization can make exhaustive search inefficient. **Constraint Logic Programming (CLP)** combines logical inference with **constraint satisfaction**. Instead of binding a variable immediately, Prolog records constraints such as \`X #> 5\`, \`Y #< 10\`, \`X + Y #= 15\` and invokes a constraint solver to find consistent assignments.

| Version | Domain | Example uses |
|---|---|---|
| **CLP(FD)** | finite domains (integer values) | scheduling, timetables |
| **CLP(R)** | real numbers | optimization, geometry |
| **CLP(B)** | Boolean values | hardware verification |

    :- use_module(library(clpfd)).
    schedule(X, Y) :-
        X #< Y,
        X #>= 1,
        Y #=< 5,
        label([X, Y]).

\`#<\`, \`#>=\` and \`#=<\` are **constraint operators**, not ordinary comparison. \`label/1\` enumerates valid solutions. The main advantage of CLP is **reduced search space through constraint propagation**; it enables declarative modelling of numeric and combinatorial problems, resource allocation, circuit design and route planning.

## 3. Meta-programming and self-interpretation

**Meta-programming** means writing programs that **reason about** or manipulate other programs. Because Prolog code is itself represented as terms and facts, programs can inspect, transform or generate rules.

    clause_count(P, N) :-
        findall(P, clause(P, _), L),
        length(L, N).

This meta-predicate counts the clauses defined for \`P\`. Applications include program analysis and debugging, automatic explanation systems (\`why/how\` answers), knowledge transformation and expert-system shells. A **meta-interpreter** can simulate Prolog's own execution model, illustrating the reflective nature of Prolog: it can perform inference about itself.

## 4. Knowledge engineering and rule-based systems

**Knowledge engineering** is the process of **capturing**, validating and managing expert knowledge from a domain. Typical components are:

| Component | Role |
|---|---|
| Knowledge base | facts and rules, written declaratively |
| Inference engine | a rule interpreter using backward or forward chaining |
| Explanation and learning modules | justify conclusions and update knowledge |

    fault(engine, overheat) :-
        sensor(temp, high),
        \\+ coolant_flow(normal).

Advanced systems add certainty factors, temporal reasoning, or integration with databases and sensors.

## 5. Natural-language processing with DCGs

**Definite Clause Grammars (DCGs)** provide special syntax for grammar rules in Prolog. They define syntactic structures and are automatically translated into ordinary Prolog clauses with list arguments. DCGs parse or generate natural-language sentences:

    sentence --> noun_phrase, verb_phrase.
    noun_phrase --> determiner, noun.
    determiner --> [the].
    noun --> [cat].
    verb_phrase --> verb, noun_phrase.
    verb --> [chased].

The query \`?- phrase(sentence, [the,cat,chased,the,mouse]).\` succeeds if the sentence matches the grammar. Because DCGs are **executable grammars**, they unify linguistic description with computation and are used in **parsing**, **translation systems**, **chatbots**, **question-answering agents**, semantic extraction and information retrieval.

## 6. Logic programming and databases

Logic programming is the foundation of **deductive databases**: data and inference rules coexist, rules act as **views**, and recursive queries that are impossible in ordinary SQL become natural.

    ancestor(X, Y) :- parent(X, Y).
    ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

Such rules support data reasoning, semantic querying and integration of knowledge across sources. **Datalog** is a simplified Prolog-like language for database reasoning; **OWL** (ontological web languages) evolved from these foundations.

## 7. Integration with other paradigms

| Technology | Contribution |
|---|---|
| **Logtalk** | object-oriented extensions for Prolog — encapsulation and inheritance |
| **F-Prolog / λ-Prolog** | combine logical inference with functional abstraction |
| **C / Python / Java interfaces** | performance, GUI interaction and integration with external systems |

These hybrids allow modular, maintainable applications in which logic programming acts as an **inference component** inside larger systems such as intelligent assistants, web servers or simulation environments.

## 8. AI, robotics and the Semantic Web

In AI and robotics, logic programming provides symbolic reasoning for planning, perception reasoning (spatial relations such as \`left-of\` or \`inside\`), cognitive modeling (beliefs and intentions) and reactive systems.

    goal(clean).
    action(sweep) :- dirty.
    action(stop) :- clean.

The agent evaluates current facts and selects an appropriate action. On the **Semantic Web**, RDF and OWL ontologies use rule-based inference; tools such as the **SWI-Prolog Semantic Web Library** and **RDF store** make Prolog a reasoning backend for knowledge-based web applications.

## 9. Limitations and research trends

| Limitations | Explanation |
|---|---|
| Slower execution | compared with compiled imperative languages |
| Large-scale data handling | no built-in support for massive data |
| Uncertainty and probabilistic reasoning | requires extensions |
| Debugging | large rule bases can be complex |

| Research trend | Idea |
|---|---|
| **ProbLog** | adds probabilities to logic programming |
| **Constraint Handling Rules (CHR)** | rule-based system for constraints |
| **Neuro-symbolic AI** | combines neural networks with logical inference |
| **Distributed / parallel Prolog** | scalability on multi-core and cloud environments |

The main advantage of logic programming in modern systems remains **declarative reasoning and explainability** compared with black-box approaches.

## 10. Exam traps

- CLP combines logic programming with **constraint solving**; CLP(FD) handles **finite integer domains**.
- The library command is \`:- use_module(library(clpfd)).\` and \`label/1\` enumerates solutions.
- In DCG rules the connector is \`-->\`, not \`:-\`; DCGs are used for NLP.
- **Meta-programming** treats code as data; \`findall/3\` collects all solutions.
- **Logtalk** adds object-oriented features (encapsulation, inheritance) to Prolog.
- **Datalog** is used for database reasoning; **RDF/OWL** support Semantic Web reasoning.
- **ProbLog** handles reasoning under uncertainty; **neuro-symbolic AI** combines neural networks with symbolic logic.
- Standard Prolog's main limitation in large systems is **slow execution and scalability**.`,
      keyTerms: [
        { term: "Constraint Logic Programming (CLP)", definition: "Combines logic programming with constraint satisfaction to prune the search space." },
        { term: "CLP(FD)", definition: "Constraint logic programming over finite integer domains, used for scheduling and timetabling." },
        { term: "label/1", definition: "Enumerates concrete values for constrained finite-domain variables." },
        { term: "Meta-programming", definition: "Writing programs that reason about, generate or modify other programs." },
        { term: "Meta-interpreter", definition: "A program that simulates Prolog's execution model; used for explanation and program analysis." },
        { term: "Knowledge engineering", definition: "Capturing, validating and organizing expert knowledge into a rule-based system." },
        { term: "Deductive database", definition: "A database whose rules and facts support logical inference and recursive queries." },
        { term: "Datalog", definition: "A simplified Prolog-like language used for database reasoning." },
        { term: "Logtalk", definition: "An object-oriented extension of Prolog adding encapsulation and inheritance." },
        { term: "Neuro-symbolic AI", definition: "Combining neural networks with symbolic logical reasoning." },
      ],
      hintsAr: [
        { title: "CLP(FD)", body: "CLP = constraint solving + logic programming؛ CLP(FD) للأعداد الصحيحة المحدودة. المكتبة :- use_module(library(clpfd)). والقيود #< و#>= و#=<، وlabel/1 بيعدّد الحلول." },
        { title: "Meta-programming", body: "الكود في Prolog بيانات (terms). findall/3 وclause/2 وlength/2 بيستخدموا لتحليل البرامج، والـ meta-interpreter بيحاكي التشغيل. var/1 وnonvar/1 وcall/1 من meta-predicates." },
        { title: "DCGs و Databases", body: "قواعد الـ DCG بتستخدم --> مش :-، وبتتحول تلقائيًا لـ clauses بمعاملات list. Datalog للاستدلال على قواعد البيانات، وRDF/OWL للـ Semantic Web." },
        { title: "Integration و Trends", body: "Logtalk = object-oriented لـ Prolog؛ F-Prolog/λ-Prolog = functional. برامج C/Python/Java للـ performance والتكامل. ProbLog للاحتمالات، CHR للقيود، Neuro-symbolic AI، Distributed/Parallel Prolog." },
      ],
      questions: [
        {
          id: 'lp-c7-q1',
          type: 'mcq',
          prompt: "Which library module is loaded to use CLP(FD)?",
          options: ["library(lists)", "library(clpfd)", "library(fd)", "library(apply)"],
          answer: 1,
          explanation: ":- use_module(library(clpfd)). loads finite-domain constraint programming.",
          difficulty: 'easy',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q2',
          type: 'mcq',
          prompt: "What does label/1 do in CLP(FD)?",
          options: ["Prints a variable", "Enumerates concrete values that satisfy the constraints", "Removes all constraints", "Closes a file stream"],
          answer: 1,
          explanation: "label/1 searches for and enumerates valid assignments for constrained variables.",
          difficulty: 'medium',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q3',
          type: 'mcq',
          prompt: "Which language adds object-oriented features such as encapsulation and inheritance to Prolog?",
          options: ["Datalog", "Logtalk", "CHR", "ProbLog"],
          answer: 1,
          explanation: "Logtalk is an object-oriented extension layer for Prolog.",
          difficulty: 'medium',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q4',
          type: 'mcq',
          prompt: "Which built-in predicate checks whether a token list matches a DCG nonterminal?",
          options: ["findall/3", "phrase/2", "clause/2", "length/2"],
          answer: 1,
          explanation: "phrase(Nonterminal, List) succeeds when List can be parsed by the grammar rule for Nonterminal.",
          difficulty: 'medium',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q5',
          type: 'tf',
          prompt: "CLP(FD) handles constraints over finite integer domains.",
          options: ["True", "False"],
          answer: 0,
          explanation: "CLP(FD) is constraint logic programming over finite domains (integers).",
          difficulty: 'easy',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q6',
          type: 'tf',
          prompt: "In Prolog, program code is data, which makes meta-programming natural.",
          options: ["True", "False"],
          answer: 0,
          explanation: "Terms can represent clauses and goals, enabling meta-predicates and meta-interpreters.",
          difficulty: 'easy',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q7',
          type: 'tf',
          prompt: "DCG rules use :- as their main connector.",
          options: ["True", "False"],
          answer: 1,
          explanation: "DCG rules use -->, e.g. sentence --> noun_phrase, verb_phrase.",
          difficulty: 'easy',
          source: 'Chapter 7',
        },
        {
          id: 'lp-c7-q8',
          type: 'tf',
          prompt: "ProbLog extends Prolog for probabilistic reasoning under uncertainty.",
          options: ["True", "False"],
          answer: 0,
          explanation: "ProbLog adds probabilities to logic programming for reasoning under uncertainty.",
          difficulty: 'easy',
          source: 'Chapter 7',
        },
      ],
      flashcards: [
        { id: 'lp-c7-f1', front: "What does CLP combine?", back: "Logic programming with constraint solving; constraints reduce the search space." },
        { id: 'lp-c7-f2', front: "What does CLP(FD) handle?", back: "Finite integer domains (scheduling, timetables)." },
        { id: 'lp-c7-f3', front: "How do you load CLP(FD)?", back: ":- use_module(library(clpfd))." },
        { id: 'lp-c7-f4', front: "What does label/1 do?", back: "Enumerates valid concrete assignments for finite-domain variables." },
        { id: 'lp-c7-f5', front: "What is meta-programming?", back: "Writing programs that treat other programs as data — inspecting, generating or modifying them." },
        { id: 'lp-c7-f6', front: "What predicate counts clauses of P?", back: "clause_count(P, N) :- findall(P, clause(P, _), L), length(L, N)." },
        { id: 'lp-c7-f7', front: "What is a meta-interpreter?", back: "A program that simulates Prolog's own execution model." },
        { id: 'lp-c7-f8', front: "What does Logtalk add?", back: "Object-oriented extensions for Prolog: encapsulation and inheritance." },
        { id: 'lp-c7-f9', front: "What is Datalog?", back: "A simplified Prolog-like language used for database reasoning." },
        { id: 'lp-c7-f10', front: "What is ProbLog?", back: "A probabilistic extension of Prolog for reasoning under uncertainty." },
      ],
    },
  ],
  resources: [
    { label: 'Logic Programming — full question bank with answers', file: 'Logical Programming/Logic programming.pdf', kind: 'pdf' },
    { label: 'Prolog summary (Arabic)', file: 'Logical Programming/Prolog_Summary.pdf', kind: 'pdf' },
    { label: 'Prolog practice questions', file: 'Logical Programming/Prolog_Practice_Questions.pdf', kind: 'pdf' },
  ],
}
