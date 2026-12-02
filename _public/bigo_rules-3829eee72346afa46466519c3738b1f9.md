# Big-O: rules and bounds

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Big-O%3A%20rules%20and%20bounds) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Big_O_rules_and_bounds_worksheet.pdf) · [Answer key (PDF)](../worksheets/Big_O_rules_and_bounds_key.pdf)

**The rules you need** — for large $N$, only the fastest-growing part matters:

1. **Drop constant factors:** $855N$, $7N$ and $N$ are all $\mathcal{O}(N)$.
2. **Keep only the fastest-growing term:** $3N^2 + 4N + 7$ is $\mathcal{O}(N^2)$.
3. **Growth order** (slowest to fastest):
   $1 \;<\; \log N \;<\; N \;<\; N\log N \;<\; N^2 \;<\; N^3 \;<\; 2^N$.
4. **Log bases don't matter:** $\log_2 N$ and $\log_{10} N$ differ only by a constant factor.

**Big-O is a ceiling, not an exact size.** $\mathcal{O}(N^2)$ is the *set* of all functions that grow
no faster than (a constant times) $N^2$ — so $3N + 5$ is in $\mathcal{O}(N)$, and also in
$\mathcal{O}(N^2)$. When a question asks for "*the* Big-O" or "*the* upper bound," give the
**tightest, simplest** one.

```{figure} img/growth_order.svg
:width: 100%
:align: center

Growth order: as $N$ grows, each curve eventually passes every curve below it.
```

```{figure} img/families.svg
:width: 100%
:align: center

Big-O is a ceiling for a whole family of functions. Each dashed curve is a constant times the class function; from the dotted line on ($N \ge N_0$) it stays above every curve in its family.
```

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 11.5 PA 11.5.2 — upper and lower bounds
- zyBooks 11.6 PA — equivalent Big-O notations
- zyBooks 11.6 PA 11.6.3 — simplified Big-O
- zyBooks 11.6 PA — naming runtime complexities
- zyBooks 11.7 PA — runtime function to Big-O
:::

Choose an answer, then open it to check.

(F-BO-01)=
## Problem 1


Which function grows **fastest** as $N$ gets large?

:::{dropdown} A. $10^N$
**✓ Correct**

Exponential: each +1 to $N$ multiplies the value by 10. It eventually outgrows any power of $N$, even $N^{10}$.
:::

:::{dropdown} B. $N\log N$
✗ Not correct

Linearithmic — barely faster than linear.
:::

:::{dropdown} C. $N^{10}$
✗ Not correct

A polynomial. Large, but every exponential eventually passes it.
:::

:::{dropdown} D. $10N$
✗ Not correct

Linear; the 10 is just a constant factor.
:::


(F-BO-02)=
## Problem 2


Which list is ordered from **slowest-growing to fastest-growing**?

:::{dropdown} A. $N$, $\log N$, $N^2$, $N\log N$
✗ Not correct

$\log N$ grows more slowly than $N$, and $N\log N$ more slowly than $N^2$ — both pairs are swapped.
:::

:::{dropdown} B. $\log N$, $N\log N$, $N$, $N^2$
✗ Not correct

$N\log N$ is $N$ times a growing factor, so it outgrows $N$.
:::

:::{dropdown} C. $\log N$, $N$, $N\log N$, $N^2$
**✓ Correct**

Logarithmic < linear < linearithmic < quadratic.
:::

:::{dropdown} D. $N^2$, $N\log N$, $N$, $\log N$
✗ Not correct

This is the right order, but reversed: fastest-growing first.
:::


(F-BO-03)=
## Problem 3


What is the Big-O of $100N^2 + 0.0002N^3 + 10{,}000$, in simplest form?

:::{dropdown} A. $\mathcal{O}(N^2)$
✗ Not correct

The 100 makes $N^2$ the biggest term for small $N$, but coefficients don't matter: $N^3$ eventually wins.
:::

:::{dropdown} B. $\mathcal{O}(N^3)$
**✓ Correct**

Keep the fastest-growing term ($N^3$) and drop its tiny coefficient. Past $N = 500{,}000$, $0.0002N^3$ is the largest term.
:::

:::{dropdown} C. $\mathcal{O}(1)$
✗ Not correct

10,000 is the largest number only for small $N$; it never grows.
:::

:::{dropdown} D. $\mathcal{O}(N^5)$
✗ Not correct

Terms that are *added* don't combine their exponents — keep the largest one.
:::


(F-BO-04)=
## Problem 4


What is the Big-O of $20N + 2N\log_{10} N + 30$, in simplest form?

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

$20N$ has the bigger coefficient, but $N\log N$ grows faster than $N$.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$
✗ Not correct

$\log N$ alone is slower than every other term here.
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
✗ Not correct

A true upper bound, but not the tightest: $N\log N$ grows more slowly than $N^2$.
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
**✓ Correct**

The fastest-growing term is $2N\log_{10}N$. Drop the 2, and drop the log base (it's only a constant factor).
:::


(F-BO-05)=
## Problem 5


Which Big-O notation is **equivalent to** $\mathcal{O}(7N + 5000)$?

:::{dropdown} A. $\mathcal{O}(N)$
**✓ Correct**

Drop the constant term (5000) and the constant factor (7). They describe the same set of functions.
:::

:::{dropdown} B. $\mathcal{O}(1)$
✗ Not correct

That would mean the work never grows; $7N$ grows with $N$.
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
✗ Not correct

A bigger set: $\mathcal{O}(N) \subset \mathcal{O}(N^2)$, so not *equivalent*.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

Too small: $N$ outgrows $\log N$.
:::


(F-BO-06)=
## Problem 6


An algorithm always performs exactly 250 steps, whatever the input size $N$. What is its Big-O, in simplest form?

:::{dropdown} A. $\mathcal{O}(250)$
✗ Not correct

Describes the same set as $\mathcal{O}(1)$ — but simplest form drops the constant.
:::

:::{dropdown} B. $\mathcal{O}(250N)$
✗ Not correct

That would be 250 steps *per item*; here it's 250 in total.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

The work doesn't depend on $N$ at all.
:::

:::{dropdown} D. $\mathcal{O}(1)$
**✓ Correct**

A fixed amount of work is **constant time**, written $\mathcal{O}(1)$.
:::


(F-BO-07)=
## Problem 7


What is the Big-O of $\log_{10} 5 + \log_2 7$?

:::{dropdown} A. $\mathcal{O}(\log N)$
✗ Not correct

There is no $N$ here: $\log_{10}5$ and $\log_2 7$ are just numbers.
:::

:::{dropdown} B. $\mathcal{O}(1)$
**✓ Correct**

Both terms are constants (about 0.70 and 2.81), so the sum is constant.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

Nothing in the expression grows with $N$.
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
✗ Not correct

Nothing in the expression grows with $N$.
:::


(F-BO-08)=
## Problem 8


What is the Big-O of $5N + \sqrt{N}$, in simplest form?

:::{dropdown} A. $\mathcal{O}(\sqrt{N})$
✗ Not correct

$\sqrt{N} = N^{1/2}$ grows more slowly than $N$, so it isn't the term that matters.
:::

:::{dropdown} B. $\mathcal{O}(N\sqrt{N})$
✗ Not correct

Added terms aren't multiplied.
:::

:::{dropdown} C. $\mathcal{O}(N)$
**✓ Correct**

$N = N^{1}$ outgrows $N^{1/2}$; keep $5N$ and drop the 5.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
✗ Not correct

A true upper bound, but not the tightest.
:::


(F-BO-09)=
## Problem 9


Simplify, as written on an exam: `O(3*N^2 + 4*N + 7)`

*Plain text, the way some assessments print it: `N^2` means $N^2$, `*` means times.*

:::{dropdown} A. `O(N^3)`
✗ Not correct

The highest power here is 2.
:::

:::{dropdown} B. `O(N^2)`
**✓ Correct**

Keep the fastest-growing term (`3*N^2`) and drop its coefficient.
:::

:::{dropdown} C. `O(N)`
✗ Not correct

`4*N` is outgrown by `3*N^2`.
:::

:::{dropdown} D. `O(3*N^2)`
✗ Not correct

The same set as `O(N^2)`, but not simplified — drop the 3.
:::


(F-BO-10)=
## Problem 10


A search takes **1 step at best** (the item is first) and **$N$ steps at worst** (it's last or missing). What is the tightest Big-O upper bound on its runtime for all inputs?

:::{dropdown} A. $\mathcal{O}(1)$
✗ Not correct

That's the best case only. Some inputs take $N$ steps, so $\mathcal{O}(1)$ can't bound them all.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
✗ Not correct

True as a ceiling, but not the tightest.
:::

:::{dropdown} C. $\mathcal{O}(N)$
**✓ Correct**

The worst case is the most it ever takes, so its class bounds every input — and nothing smaller does.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

Smaller than the worst case, so it can't bound every input.
:::


(F-BO-11)=
## Problem 11


For all $N \ge 1$, an algorithm's runtime is $T(N) = 2N^2 + 8N + 5$, which is at most $15N^2$. Which statement is correct?

:::{dropdown} A. $15N^2$ is an upper bound on $T(N)$, and $T(N)$ is $\mathcal{O}(N^2)$
**✓ Correct**

$15N^2$ sits above $T(N)$ for all $N \ge 1$ (since $2N^2 + 8N + 5 \le 2N^2 + 8N^2 + 5N^2$). Big-O names the class without the constant: the 15 is the "$c$" in the definition.
:::

:::{dropdown} B. $N^2$ itself is an upper bound on $T(N)$ for all $N \ge 1$
✗ Not correct

At $N = 1$: $T(1) = 15$ but $N^2 = 1$. An upper bound must sit *above* $T(N)$; plain $N^2$ doesn't.
:::

:::{dropdown} C. The Big-O of $T(N)$ is $\mathcal{O}(15N^2)$, not $\mathcal{O}(N^2)$
✗ Not correct

Same set — Big-O ignores constant factors — so the simplest form is $\mathcal{O}(N^2)$.
:::

:::{dropdown} D. $T(N)$ is $\mathcal{O}(N)$, because $8N$ is the largest term when $N$ is small
✗ Not correct

Big-O is about large $N$, where $2N^2$ dominates.
:::


(F-BO-12)=
## Problem 12


An algorithm whose runtime is $\mathcal{O}(N\log N)$ is described as:

:::{dropdown} A. Logarithmic
✗ Not correct

That's $\mathcal{O}(\log N)$.
:::

:::{dropdown} B. Linear
✗ Not correct

That's $\mathcal{O}(N)$.
:::

:::{dropdown} C. Quadratic
✗ Not correct

That's $\mathcal{O}(N^2)$.
:::

:::{dropdown} D. Linearithmic (also: log-linear)
**✓ Correct**

**Linear** times **logarithmic** — the runtime of merge sort, heapsort, and quicksort on average.
:::


(F-BO-13)=
## Problem 13


Why can the base of a logarithm be left out inside Big-O, as in $\mathcal{O}(\log N)$?

:::{dropdown} A. Computers always use base 2
✗ Not correct

True of binary search's halving, but not the reason: any base gives the same Big-O.
:::

:::{dropdown} B. All logarithms are equal
✗ Not correct

$\log_2 8 = 3$ but $\log_{10} 8 \approx 0.90$. They differ — by a constant factor.
:::

:::{dropdown} C. Changing the base only multiplies the log by a constant
**✓ Correct**

$\log_2 N = \dfrac{\log_{10} N}{\log_{10} 2} \approx 3.32\,\log_{10} N$ — and Big-O ignores constant factors.
:::

:::{dropdown} D. Logarithms grow so slowly that they don't count
✗ Not correct

$\log N$ does count: $\mathcal{O}(N\log N)$ is a different class from $\mathcal{O}(N)$.
:::


(F-BO-19)=
## Problem 14


An algorithm's best case is $T(N) = 2N + 4$ and its worst case is $T(N) = 4N^2 + 6N$. Starting from $N_0 = 1$, which function is an **upper bound** on its runtime?

:::{dropdown} A. $4N^2$
✗ Not correct

Sits *below* the worst case: $4N^2 < 4N^2 + 6N$ for every $N \ge 1$.
:::

:::{dropdown} B. $6N$
✗ Not correct

Below the worst case for every $N \ge 1$ — it misses the $4N^2$ part entirely.
:::

:::{dropdown} C. $2N + 4$
✗ Not correct

That's the best case. It is a *lower* bound: the runtime never drops below it.
:::

:::{dropdown} D. $10N^2$
**✓ Correct**

$10N^2 \ge 4N^2 + 6N$ whenever $6N^2 \ge 6N$, i.e. for all $N \ge 1$ — so it sits above the worst case, and therefore above every case.
:::


(F-BO-20)=
## Problem 15


How many **upper bounds** does an algorithm's runtime have?

:::{dropdown} A. Exactly one
✗ Not correct

If $10N^2$ is an upper bound, so are $11N^2$, $100N^2$, $N^3$, … — anything at or above it.
:::

:::{dropdown} B. Infinitely many
**✓ Correct**

Any function at or above an upper bound is also one. That's why "*the* upper bound" on an exam means the **tightest** one.
:::

:::{dropdown} C. One for each case — best, average, and worst
✗ Not correct

Each case has infinitely many upper bounds too.
:::

:::{dropdown} D. None — only Big-O classes have bounds
✗ Not correct

An upper bound is a concrete function, like $10N^2$; Big-O names its class, $\mathcal{O}(N^2)$.
:::


(F-BO-23)=
## Problem 16


Which Big-O notation is **equivalent to** $\mathcal{O}(9N + 4N^2 + 300)$?

:::{dropdown} A. $\mathcal{O}(N^2)$
**✓ Correct**

The fastest-growing term is $4N^2$; drop the 4 and the slower terms.
:::

:::{dropdown} B. $\mathcal{O}(300)$
✗ Not correct

Constant — but the expression grows with $N$.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

$9N$ comes first in the expression, but $4N^2$ grows faster.
:::

:::{dropdown} D. $\mathcal{O}(N^3)$
✗ Not correct

A bigger set, so not *equivalent* — nothing here grows like $N^3$.
:::


(F-BO-24)=
## Problem 17


Simplify: $4 \cdot \mathcal{O}(N^3)$

:::{dropdown} A. $\mathcal{O}(4N^3)$
✗ Not correct

The same set, but not simplified — constant factors are dropped.
:::

:::{dropdown} B. $\mathcal{O}(N^3)$
**✓ Correct**

Multiplying by a constant doesn't change the class.
:::

:::{dropdown} C. $\mathcal{O}(4)$
✗ Not correct

The 4 is the part that *disappears*; the $N^3$ stays.
:::

:::{dropdown} D. $\mathcal{O}(N^{12})$
✗ Not correct

Multiplying by 4 doesn't multiply the exponent.
:::


(F-BO-25)=
## Problem 18


Simplify: $N \cdot \mathcal{O}(N)$  *(for example, a loop that runs $N$ times, doing $\mathcal{O}(N)$ work each time)*

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

That's the work of **one** pass; there are $N$ passes.
:::

:::{dropdown} B. $\mathcal{O}(2N)$
✗ Not correct

That would be *adding* $N + N$. Here the factors multiply.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

Nothing here halves the problem.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
**✓ Correct**

$N$ times $N$: work inside a loop multiplies.
:::


(F-BO-26)=
## Problem 19


Simplify: $N^2 + \mathcal{O}(N^3)$  *(for example, an $N^2$ step followed by an $\mathcal{O}(N^3)$ step)*

:::{dropdown} A. $\mathcal{O}(N^2)$
✗ Not correct

$N^2$ comes first, but the $\mathcal{O}(N^3)$ part grows faster.
:::

:::{dropdown} B. $\mathcal{O}(N^5)$
✗ Not correct

Steps one after another **add**; only steps inside a loop multiply.
:::

:::{dropdown} C. $\mathcal{O}(N^3)$
**✓ Correct**

Sequential steps add, and in a sum only the fastest-growing part matters.
:::

:::{dropdown} D. $\mathcal{O}(N^2 + N^3)$
✗ Not correct

The same set, but not simplified — keep only the fastest-growing term.
:::


(F-BO-27)=
## Problem 20


$\mathcal{O}(N + N^2)$ describes a runtime that is:

:::{dropdown} A. Quadratic
**✓ Correct**

Simplifies to $\mathcal{O}(N^2)$ — quadratic.
:::

:::{dropdown} B. Linear
✗ Not correct

The $N$ term is outgrown by $N^2$.
:::

:::{dropdown} C. Linear-quadratic
✗ Not correct

Not a standard term: the expression simplifies to a single class.
:::

:::{dropdown} D. Exponential
✗ Not correct

Exponential means $N$ in the exponent, like $2^N$.
:::


(F-BO-28)=
## Problem 21

*(Secondary)*


Which list orders these from **slowest-growing to fastest-growing**: $N^2$, $\sqrt{N}$, $N\log N$, $N^{1.5}$, $N$?

*$\sqrt{N} = N^{0.5}$ and $N^{1.5} = N\sqrt{N}$: compare the powers of $N$.*

:::{dropdown} A. $N$, $\sqrt{N}$, $N\log N$, $N^{1.5}$, $N^2$
✗ Not correct

$\sqrt{N}$ grows more slowly than $N$ (at $N = 100$: 10 vs 100).
:::

:::{dropdown} B. $\sqrt{N}$, $N$, $N\log N$, $N^{1.5}$, $N^2$
**✓ Correct**

Powers $0.5 < 1 < 1.5 < 2$, and $N\log N$ sits between $N$ and $N^{1.5}$: $\log N$ grows more slowly than any power of $N$, including $N^{0.5}$.
:::

:::{dropdown} C. $\sqrt{N}$, $N$, $N^{1.5}$, $N\log N$, $N^2$
✗ Not correct

$N^{1.5} = N \cdot \sqrt{N}$, and $\sqrt{N}$ eventually outgrows $\log N$, so $N^{1.5}$ outgrows $N\log N$.
:::

:::{dropdown} D. $\sqrt{N}$, $N\log N$, $N$, $N^{1.5}$, $N^2$
✗ Not correct

$N\log N$ is $N$ times a growing factor, so it outgrows $N$.
:::


(F-BO-14)=
## Problem 22

*(Secondary)*


$f(N) = 6N\log_4 N$. **Select all that apply:** $f(N)$ is in …

*Big-O as a set: a function belongs to its tightest class *and every bigger one*.*

:::{dropdown} A. $\mathcal{O}(\log N)$
✗ False — leave it

Too small: the factor $6N$ grows.
:::

:::{dropdown} B. $\mathcal{O}(N\log N)$
**✓ True — select it**

Its tightest class (drop the 6 and the log base).
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
**✓ True — select it**

A bigger ceiling: $N\log N$ grows more slowly than $N^2$.
:::

:::{dropdown} D. $\mathcal{O}(2^N)$
**✓ True — select it**

An even bigger ceiling — true, though not useful.
:::


(F-BO-15)=
## Problem 23

*(Secondary)*


$h(N) = 6N^4 + 2N^3 + N + 100$. **Select all that are true.**

*$\mathcal{O}$ is a ceiling (upper bound), $\Omega$ a floor (lower bound), $\Theta$ both (tight bound).*

:::{dropdown} A. $h(N) \in \mathcal{O}(N^4)$
**✓ True — select it**

$h$ grows no faster than $N^4$.
:::

:::{dropdown} B. $h(N) \in \Omega(N^4)$
**✓ True — select it**

$h$ grows no slower than $N^4$.
:::

:::{dropdown} C. $h(N) \in \Theta(N^4)$
**✓ True — select it**

Both of the above, so $N^4$ is a tight bound.
:::

:::{dropdown} D. $h(N) \in \mathcal{O}(N^3)$
✗ False — leave it

$6N^4$ outgrows any constant times $N^3$.
:::


(F-BO-16)=
## Problem 24

*(Secondary)*


$h(N) = 6\log_2 N$. **Select all that are true.**

:::{dropdown} A. $h(N) \in \mathcal{O}(N^2)$
**✓ True — select it**

$\log N$ grows far more slowly than $N^2$, so $N^2$ is a (loose) ceiling.
:::

:::{dropdown} B. $h(N) \in \Omega(N^2)$
✗ False — leave it

$N^2$ is not a floor: $h$ grows much more slowly.
:::

:::{dropdown} C. $h(N) \in \Theta(N^2)$
✗ False — leave it

Needs both $\mathcal{O}$ and $\Omega$; $\Omega$ fails.
:::

:::{dropdown} D. $h(N) \in \mathcal{O}(\log N)$
**✓ True — select it**

Its tightest class.
:::


(F-BO-21)=
## Problem 25

*(Secondary)*


The same algorithm: best case $2N + 4$, worst case $4N^2 + 6N$. Starting from $N_0 = 1$, the function $5N^2$ is …

:::{dropdown} A. neither an upper bound nor a lower bound
**✓ Correct**

It fails both tests (see A and B). It *would* be an upper bound starting from $N_0 = 6$, since $5N^2 \ge 4N^2 + 6N$ once $N \ge 6$ — the starting point matters.
:::

:::{dropdown} B. a lower bound
✗ Not correct

At $N = 2$, $5N^2 = 20$ but the best case takes only $2 \cdot 2 + 4 = 8$. A lower bound must be at or below the runtime.
:::

:::{dropdown} C. an upper bound
✗ Not correct

At $N = 1$, $5N^2 = 5$ but the worst case takes $4 + 6 = 10$. An upper bound must be at or above the runtime from $N_0$ on.
:::

:::{dropdown} D. both an upper bound and a lower bound
✗ Not correct

Then the runtime would equal $5N^2$ (up to the bounds); here it fails both.
:::


(F-BO-22)=
## Problem 26

*(Secondary)*


The same algorithm: best case $2N + 4$, worst case $4N^2 + 6N$. Starting from $N_0 = 1$, which function is a **lower bound** on its runtime?

:::{dropdown} A. $4N^2$
✗ Not correct

Above the best case for $N \ge 2$ — some inputs take less.
:::

:::{dropdown} B. $3N$
✗ Not correct

$3N \le 2N + 4$ only while $N \le 4$; after that the best case drops below it.
:::

:::{dropdown} C. $2N$
**✓ Correct**

$2N \le 2N + 4$ for every $N$: the runtime never drops below it.
:::

:::{dropdown} D. $N^2 + 6$
✗ Not correct

Already at $N = 1$, $N^2 + 6 = 7$ is above the best case ($6$).
:::


(F-BO-17)=
## Problem 27

*(Extra — optional)*


What is the Big-O of $0.01 \cdot 2^N + N^5 + \ln N$, in simplest form?

:::{dropdown} A. $\mathcal{O}(N^5)$
✗ Not correct

$N^5$ is larger for small $N$, but any exponential eventually outgrows any polynomial (here, from $N = 32$ on).
:::

:::{dropdown} B. $\mathcal{O}(N^5 \cdot 2^N)$
✗ Not correct

Added terms aren't multiplied.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

The slowest term, not the fastest.
:::

:::{dropdown} D. $\mathcal{O}(2^N)$
**✓ Correct**

Exponential > polynomial > logarithmic. Drop the 0.01.
:::


(F-BO-18)=
## Problem 28

*(Extra — optional)*


What is the Big-O of $100 \cdot 4^N + 200 \cdot 3^N$, in simplest form?

:::{dropdown} A. $\mathcal{O}(3^N)$
✗ Not correct

The larger coefficient doesn't matter; the larger *base* does.
:::

:::{dropdown} B. $\mathcal{O}(2^N)$
✗ Not correct

Unlike log bases, **exponential bases matter**: $4^N / 2^N = 2^N$ grows without bound, so no constant fixes the gap.
:::

:::{dropdown} C. $\mathcal{O}(4^N)$
**✓ Correct**

$4^N$ outgrows $3^N$ (their ratio $(4/3)^N$ grows without bound). Drop the 100.
:::

:::{dropdown} D. $\mathcal{O}(12^N)$
✗ Not correct

Added terms aren't multiplied.
:::

