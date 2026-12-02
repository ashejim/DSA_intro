# Recurrences and recursion trees

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Recurrences%20and%20recursion%20trees) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Recurrences_and_recursion_trees_worksheet.pdf) · [Answer key (PDF)](../worksheets/Recurrences_and_recursion_trees_key.pdf)

**A recurrence relation** describes a function's runtime in terms of its runtime on a **smaller**
input: $T(N) = c + T(N - 1)$ says "a constant amount of work, plus the work for an input one smaller."

**A recursion tree** draws one level per round of calls. Total work = (work per level) summed over
all levels:

| Recurrence | Levels | Work per level | Big-O |
|---|---|---|---|
| $T(N) = c + T(N - 1)$ | $N$ | constant | $\mathcal{O}(N)$ |
| $T(N) = c + T(N/2)$ | $\log_2 N$ | constant | $\mathcal{O}(\log N)$ |
| $T(N) = N + T(N - 1)$ | $N$ | up to $N$ | $\mathcal{O}(N^2)$ |
| $T(N) = N + 2T(N/2)$ | $\log_2 N$ | $N$ in total | $\mathcal{O}(N\log N)$ |

**Subtracting $k$ each time** gives about $N/k$ levels: still $\mathcal{O}(N)$ levels, because $1/k$ is a
constant. **Halving** gives about $\log_2 N$ levels.

Useful sum: $N + (N - 1) + \dots + 2 + 1 = \dfrac{N(N + 1)}{2}$, which is $\mathcal{O}(N^2)$.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 11.11 PA 11.11.2 — recurrence relations
- zyBooks 11.11 PA 11.11.4 — matching recursion trees
- zyBooks 11.11 PA 11.11.5 — recursion trees, constant work
- zyBooks 11.11 PA 11.11.6 — recursion trees, N work
:::

Choose an answer, then open it to check.

(F-RR-01)=
## Problem 1


Which of these is a **recurrence relation**?

:::{dropdown} A. $T(N) = 3 + T(N - 1)$
**✓ Correct**

$T(N)$ is defined using $T$ at a **smaller** input, $N - 1$.
:::

:::{dropdown} B. $T(N) = 3N + 1$
✗ Not correct

A plain formula: $T$ doesn't appear on the right-hand side.
:::

:::{dropdown} C. $T(N) = T(N) + 3$
✗ Not correct

Defines $T(N)$ in terms of **itself at the same size** — circular. It never reaches a base case (and $T(N) = T(N) + 3$ has no solution).
:::

:::{dropdown} D. $T(N) = N^2$
✗ Not correct

A plain formula, with no $T$ on the right.
:::


(F-RR-02)=
## Problem 2


**Select all** that are recurrence relations.

:::{dropdown} A. $T(N) = T(N/2) + 1$
**✓ True — select it**

$T$ at half the size.
:::

:::{dropdown} B. $T(N) = 2T(N - 1)$
**✓ True — select it**

$T$ at a size one smaller (twice).
:::

:::{dropdown} C. $T(N) = N\log N$
✗ False — leave it

A closed formula — no $T$ on the right.
:::

:::{dropdown} D. $T(N) = T(N) + N$
✗ False — leave it

Same size on both sides: circular, not a recurrence.
:::


(F-RR-03)=
## Problem 3


Which recurrence describes the runtime of `list_sum(values, 0)` for a list of $N$ items?

```python
def list_sum(values, i):
    if i == len(values):
        return 0
    return values[i] + list_sum(values, i + 1)
```

:::{dropdown} A. $T(N) = T(N/2) + c$
✗ Not correct

That would be one call on **half** the list, like binary search.
:::

:::{dropdown} B. $T(N) = 2T(N/2) + c$
✗ Not correct

That would be two calls on halves, like merge sort.
:::

:::{dropdown} C. $T(N) = T(N - 1) + c$
**✓ Correct**

One recursive call on the rest of the list (one item fewer), plus a constant amount of work (one addition).
:::

:::{dropdown} D. $T(N) = T(N - 1) + cN$
✗ Not correct

That would mean $N$ work per call — here each call does one addition.
:::


(F-RR-04)=
## Problem 4


This is recursive binary search on a sorted list. Which recurrence describes its worst-case runtime?

```python
def search(items, target, lo, hi):
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return search(items, target, mid + 1, hi)
    return search(items, target, lo, mid - 1)
```

:::{dropdown} A. $T(N) = T(N - 1) + c$
✗ Not correct

That would discard only **one** item per call.
:::

:::{dropdown} B. $T(N) = T(N/2) + c$
**✓ Correct**

One call on half the range, plus constant work (one comparison): $\mathcal{O}(\log N)$.
:::

:::{dropdown} C. $T(N) = 2T(N/2) + c$
✗ Not correct

Only **one** of the two branches runs per call.
:::

:::{dropdown} D. $T(N) = T(N/2) + cN$
✗ Not correct

No call does $N$ work — it just compares one middle item.
:::


(F-RR-17)=
## Problem 5


This recursive binary search prints the middle item it checks on each call. What does it print when searching for 70 (which isn't in the list)?

```python
def search(items, target, lo, hi):
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    print(items[mid], end=" ")
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return search(items, target, mid + 1, hi)
    return search(items, target, lo, mid - 1)

values = [12, 25, 31, 47, 58, 66, 73, 89]
search(values, 70, 0, len(values) - 1)
```

:::{dropdown} A. 12 25 31 47 58 66 73
✗ Not correct

That's a linear search, checking every item in order.
:::

:::{dropdown} B. 58 73 66
✗ Not correct

With `(lo + hi) // 2`, the first middle of positions 0–7 is position 3 (47), not 4.
:::

:::{dropdown} C. 47 66 73 89
✗ Not correct

After 73 the range is empty (`lo` = 6, `hi` = 5), so 89 is never checked.
:::

:::{dropdown} D. 47 66 73
**✓ Correct**

Middle of positions 0–7 is 3 (47 < 70, go right); middle of 4–7 is 5 (66 < 70, go right); middle of 6–7 is 6 (73 > 70, go left); then `lo` > `hi`, so it stops. Three checks for 8 items: about $\log_2 8 = 3$.
:::


(F-RR-05)=
## Problem 6


A function's runtime is $T(N) = 5 + T(N - 1)$. How many **levels** does its recursion tree have?

:::{dropdown} A. $5$
✗ Not correct

5 is the work per level, not the number of levels.
:::

:::{dropdown} B. $\log_2 N$
✗ Not correct

That's for **halving**. Here the input shrinks by one each time.
:::

:::{dropdown} C. $N/5$
✗ Not correct

The 5 is added work, not the step size; the input drops by 1.
:::

:::{dropdown} D. $N$
**✓ Correct**

$N, N - 1, N - 2, \dots, 1$: one level per value.
:::


(F-RR-06)=
## Problem 7


$T(N) = 5 + T(N - 1)$. What is its Big-O?

:::{dropdown} A. $\mathcal{O}(1)$
✗ Not correct

Each level is constant, but there are $N$ levels.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
✗ Not correct

That needs $N$ work *per level*; here it's 5.
:::

:::{dropdown} C. $\mathcal{O}(N)$
**✓ Correct**

$N$ levels × constant work = $5N$ → $\mathcal{O}(N)$.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

Nothing halves.
:::


(F-RR-07)=
## Problem 8


$T(N) = N + T(N - 1)$. What is its Big-O?

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

There are $N$ levels, but each does up to $N$ work, not a constant.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
**✓ Correct**

Total work $N + (N - 1) + \dots + 1 = \frac{N(N+1)}{2}$ → $\mathcal{O}(N^2)$.
:::

:::{dropdown} C. $\mathcal{O}(N\log N)$
✗ Not correct

That needs only $\log N$ levels; shrinking by one gives $N$.
:::

:::{dropdown} D. $\mathcal{O}(2^N)$
✗ Not correct

Only one recursive call per level, so there's no doubling.
:::


(F-RR-08)=
## Problem 9


Which expression equals $N + (N - 1) + (N - 2) + \dots + 2 + 1$?

:::{dropdown} A. $\dfrac{N(N + 1)}{2}$
**✓ Correct**

Pair the first and last terms: $N + 1$, $(N - 1) + 2 = N + 1$, … — $N/2$ pairs of $N + 1$.
:::

:::{dropdown} B. $N^2$
✗ Not correct

Close in growth, but the exact sum is about half of $N^2$.
:::

:::{dropdown} C. $N\log_2 N$
✗ Not correct

That's the total for $\log N$ levels of $N$ work each, not this sum.
:::

:::{dropdown} D. $2N$
✗ Not correct

There are $N$ terms, most of them large — far more than $2N$.
:::


(F-RR-09)=
## Problem 10


A function's runtime is $T(N) = c + T(N - 5)$. About how many levels does its recursion tree have?

:::{dropdown} A. $N - 5$
✗ Not correct

That's the input size after **one** call.
:::

:::{dropdown} B. $5$
✗ Not correct

5 is how much the input shrinks per call, not the number of calls.
:::

:::{dropdown} C. About $N/5$
**✓ Correct**

Each level takes 5 off the input, so it reaches the base case after about $N/5$ calls — still $\mathcal{O}(N)$.
:::

:::{dropdown} D. $\log_5 N$
✗ Not correct

That would be for **dividing** by 5 each time, not subtracting 5.
:::


(F-RR-10)=
## Problem 11


This function's runtime is $T(N) = c + T(N - 5)$, with a base case when $n \le 5$. It counts its own levels (calls). What does it print?

```python
def levels(n):
    if n <= 5:
        return 1
    return 1 + levels(n - 5)

print(levels(23))
```

:::{dropdown} A. 4.6
✗ Not correct

$23/5 = 4.6$ is the approximation — but you can't make 0.6 of a call. Count the actual sizes.
:::

:::{dropdown} B. 5
**✓ Correct**

Sizes 23 → 18 → 13 → 8 → 3; 3 is a base case. That's 5 calls, so 5 levels.
:::

:::{dropdown} C. 18
✗ Not correct

That's $23 - 5$, the size after one call.
:::

:::{dropdown} D. 4
✗ Not correct

Count the base-case call too: 23, 18, 13, 8, **3**.
:::


(F-RR-11)=
## Problem 12


$T(N) = c + T(N/2)$. For $N = 256$, about how many levels does the recursion tree have?

:::{dropdown} A. About 16
✗ Not correct

That's $\sqrt{256}$, not $\log_2 256$.
:::

:::{dropdown} B. About 128
✗ Not correct

That's $N$ after **one** halving.
:::

:::{dropdown} C. About 256
✗ Not correct

That would be for shrinking by one each time.
:::

:::{dropdown} D. About 8
**✓ Correct**

Halving 256 reaches 1 after 8 steps: $2^8 = 256$, so $\log_2 256 = 8$.
:::


(F-RR-12)=
## Problem 13


$T(N) = c + T(N/2)$. What is its Big-O?

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

The input halves each time, so there are far fewer than $N$ levels.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$
**✓ Correct**

$\log_2 N$ levels, constant work each.
:::

:::{dropdown} C. $\mathcal{O}(N/2)$
✗ Not correct

It's halved **again and again**, not just once.
:::

:::{dropdown} D. $\mathcal{O}(1)$
✗ Not correct

Bigger $N$ needs more halvings.
:::


(F-RR-13)=
## Problem 14

*(Secondary)*


A recursion tree has $\log_2 N$ levels, and the calls on each level do $N$ work **in total**. Which recurrence produces it?

:::{dropdown} A. $T(N) = N + 2T(N/2)$
**✓ Correct**

Two halves per call; each level's pieces add up to $N$. Total $N\log N$ — merge sort.
:::

:::{dropdown} B. $T(N) = c + T(N/2)$
✗ Not correct

Right number of levels, but only constant work per level.
:::

:::{dropdown} C. $T(N) = N + T(N - 1)$
✗ Not correct

That tree has $N$ levels, not $\log N$.
:::

:::{dropdown} D. $T(N) = c + 2T(N/2)$
✗ Not correct

Constant work per call: the levels' work doubles going down, totalling $\mathcal{O}(N)$.
:::


(F-RR-14)=
## Problem 15

*(Secondary)*


$T(N) = N + T(N - 3)$. What is its Big-O?

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

About $N/3$ levels — still proportional to $N$ — and each does up to $N$ work.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
**✓ Correct**

About $N/3$ levels × up to $N$ work each ≈ $N^2/6$ → $\mathcal{O}(N^2)$. Subtracting a bigger constant shortens the tree but doesn't change the class.
:::

:::{dropdown} C. $\mathcal{O}(N/3)$
✗ Not correct

That's roughly the number of **levels**, not the total work (and not simplest form).
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
✗ Not correct

That needs halving; here the input shrinks by a constant.
:::


(F-RR-15)=
## Problem 16

*(Secondary)*


The naive recursive Fibonacci function has runtime $T(N) = T(N - 1) + T(N - 2) + c$. How does it grow?

:::{dropdown} A. Exponentially — roughly multiplying by a constant each time $N$ goes up by 1
**✓ Correct**

The number of calls grows by about 1.6 times for each +1 in $N$: fib(30) makes about 2.7 million calls.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
✗ Not correct

It grows much faster than any polynomial.
:::

:::{dropdown} C. $\mathcal{O}(N)$ — one call per value of $N$
✗ Not correct

Each call makes **two** more, and the same values are recomputed many times.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

Nothing halves; the input shrinks by only 1 or 2.
:::


(F-RR-16)=
## Problem 17

*(Secondary)*


This version slices the list (`values[1:]`) instead of passing an index. What is its runtime for $N$ items?

```python
def list_sum2(values):
    if not values:
        return 0
    return values[0] + list_sum2(values[1:])
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

There are $N$ calls — but each one also copies the rest of the list.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$
✗ Not correct

The list shrinks by one item per call, not by half.
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
**✓ Correct**

`values[1:]` copies $N - 1$ items, so $T(N) = T(N - 1) + cN$ → $\mathcal{O}(N^2)$. The index version on this page is $\mathcal{O}(N)$.
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
✗ Not correct

No halving here.
:::

