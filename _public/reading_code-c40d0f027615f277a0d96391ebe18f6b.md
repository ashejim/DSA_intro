# Reading code: Big-O and space

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Reading%20code%3A%20Big-O%20and%20space) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Reading_code_Big_O_and_space_worksheet.pdf) · [Answer key (PDF)](../worksheets/Reading_code_Big_O_and_space_key.pdf)

**How to read code for Big-O** — find what repeats, and how many times:

1. **A loop over the input** runs $N$ times: $\mathcal{O}(N)$ — *if* each pass does a fixed amount of work.
2. **A loop with a fixed count** (`range(24)`, `range(7)`) is $\mathcal{O}(1)$: it doesn't grow with $N$.
3. **Nested loops multiply:** $N$ passes × $N$ passes = $\mathcal{O}(N^2)$.
   Steps one *after* another **add** — keep the biggest.
4. **Halving or doubling** a counter each pass gives $\mathcal{O}(\log N)$.
5. **Watch for hidden loops:** `x in some_list` scans the list ($\mathcal{O}(N)$); `some_list.pop(0)`
   shifts every remaining item ($\mathcal{O}(N)$). On a `set` or `dict`, `in` is $\mathcal{O}(1)$ on average.

**Space:** *auxiliary space* is the extra memory a function uses **beyond its input** — a few
variables is $\mathcal{O}(1)$; a new list that can grow to $N$ items is $\mathcal{O}(N)$.
*Space complexity* counts the input too.

**Unless a problem says otherwise, give the worst case**, in simplest form.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 11.7 PA 11.7.2 — worst-case runtime analysis
- zyBooks 11.7 PA 11.7.4 — constant time operations
- zyBooks 11.7 PA 11.7.6 — nested loops
- zyBooks 11.8 PA 11.8.5 — best and worst case
- zyBooks 11.8 PA 11.8.7 — space complexity
:::

Choose an answer, then open it to check.

(F-RC-01)=
## Problem 1


`items` has $N$ elements. In the **worst case**, how many times is `item == target` evaluated?

```python
def contains(items, target):
    for item in items:
        if item == target:
            return True
    return False
```

:::{dropdown} A. $1$
✗ Not correct

That's the best case — the target is the first item.
:::

:::{dropdown} B. $N/2$
✗ Not correct

The *average* when the target is present at a random position — not the worst case.
:::

:::{dropdown} C. $N^2$
✗ Not correct

There's only one loop; each item is compared once.
:::

:::{dropdown} D. $N$
**✓ Correct**

Worst case: the target is last or missing, so every item is compared once.
:::


(F-RC-02)=
## Problem 2


Same function. Which input gives the **best case** for a list of $N$ items?

```python
def contains(items, target):
    for item in items:
        if item == target:
            return True
    return False
```

:::{dropdown} A. An empty list
✗ Not correct

Best and worst case compare inputs **of the same size $N$**. An empty list is a different size.
:::

:::{dropdown} B. `target` is the last item
✗ Not correct

It must check all $N$ items first — that's a worst case.
:::

:::{dropdown} C. `target` is the first item
**✓ Correct**

One comparison and it returns — constant time, whatever $N$ is.
:::

:::{dropdown} D. `target` is not in the list
✗ Not correct

Every item is checked and none match — also a worst case.
:::


(F-RC-03)=
## Problem 3


For a list of $N$ numbers, which input makes `first_negative` do the **most** work?

```python
def first_negative(values):
    for i in range(len(values)):
        if values[i] < 0:
            return i
    return -1
```

:::{dropdown} A. A list with no negative numbers
**✓ Correct**

It must check all $N$ numbers before returning `-1`.
:::

:::{dropdown} B. A list whose first number is negative
✗ Not correct

Returns after one check — the best case.
:::

:::{dropdown} C. A list of all negative numbers
✗ Not correct

The very first number is negative, so it stops at once.
:::

:::{dropdown} D. A very short list
✗ Not correct

Best and worst case compare inputs of the **same size**; shortening the list isn't a worst case.
:::


(F-RC-04)=
## Problem 4


What is the worst-case runtime of `total`, in simplest form? ($N$ = `len(values)`)

```python
def total(values):
    i = 0
    s = 0
    while i < len(values):
        s += values[i]
        i += 1
    return s
```

:::{dropdown} A. $\mathcal{O}(1)$
✗ Not correct

The loop runs once per item, so the work grows with $N$.
:::

:::{dropdown} B. $\mathcal{O}(N)$
**✓ Correct**

One pass over the list with constant work per pass.
:::

:::{dropdown} C. $\mathcal{O}(3N + 2)$
✗ Not correct

A fair operation count, but not simplest form: drop constants.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
✗ Not correct

There is no loop inside the loop.
:::


(F-RC-05)=
## Problem 5


What is the worst-case runtime of `thirds`, in simplest form? ($N$ = `len(values)`)

```python
def thirds(values):
    count = 0
    for i in range(len(values)):
        if i % 3 == 0:
            count += values[i]
    return count
```

:::{dropdown} A. $\mathcal{O}(N/3)$
✗ Not correct

Only every third item is *added*, but the loop still visits all $N$. And $N/3$ isn't simplest form anyway.
:::

:::{dropdown} B. $\mathcal{O}(1)$
✗ Not correct

The loop runs $N$ times.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

Nothing halves; `i % 3` only skips the addition.
:::

:::{dropdown} D. $\mathcal{O}(N)$
**✓ Correct**

$N$ passes, each with a constant amount of work (the `if` and maybe an addition).
:::


(F-RC-06)=
## Problem 6


`sales` can be a list of any length $N \ge 7$. What is the runtime of `weekly_report`?

```python
def weekly_report(sales):
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    for d in range(7):
        print(days[d], sales[d])
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

The loop runs 7 times no matter how long `sales` is.
:::

:::{dropdown} B. $\mathcal{O}(7)$
✗ Not correct

The same class as $\mathcal{O}(1)$, but not simplest form.
:::

:::{dropdown} C. $\mathcal{O}(1)$
**✓ Correct**

A **fixed** number of passes (7) doing constant work: constant time.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

The work doesn't depend on $N$ at all.
:::


(F-RC-07)=
## Problem 7


What does this print?

```python
n = 10
count = 0
for i in range(2, n):
    count += 1
print(count)
```

:::{dropdown} A. 10
✗ Not correct

`range(2, n)` starts at 2, not 0.
:::

:::{dropdown} B. 9
✗ Not correct

Off by one: `range` stops *before* `n`.
:::

:::{dropdown} C. 8
**✓ Correct**

`range(2, 10)` is 2, 3, …, 9 — that's $10 - 2 = 8$ numbers. In general the loop runs $n - 2$ times: still $\mathcal{O}(N)$.
:::

:::{dropdown} D. 12
✗ Not correct

Counting both ends and more — `range(a, b)` has $b - a$ numbers.
:::


(F-RC-08)=
## Problem 8


What is the worst-case runtime of `count_pairs`? ($N$ = `len(values)`)

```python
def count_pairs(values):
    pairs = 0
    for a in values:
        for b in values:
            if a + b == 0:
                pairs += 1
    return pairs
```

:::{dropdown} A. $\mathcal{O}(N^2)$
**✓ Correct**

$N$ outer passes × $N$ inner passes.
:::

:::{dropdown} B. $\mathcal{O}(2N)$
✗ Not correct

That would be two loops one *after* the other. These are nested, so they multiply.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

The inner loop runs $N$ times *for each* outer pass.
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
✗ Not correct

Neither loop halves anything.
:::


(F-RC-09)=
## Problem 9


What does this print?

```python
n = 8
count = 0
for i in range(n):
    for j in range(i + 1, n):
        count += 1
print(count)
```

:::{dropdown} A. 64
✗ Not correct

That's $8 \times 8$ — but the inner loop shrinks: it starts at `i + 1`.
:::

:::{dropdown} B. 28
**✓ Correct**

Inner passes: 7, 6, 5, …, 1, 0. Sum: $7 + 6 + \dots + 1 = 28 = \frac{8 \cdot 7}{2}$ — every pair counted once.
:::

:::{dropdown} C. 36
✗ Not correct

That's $8 + 7 + \dots + 1$; the inner loop for `i = 0` runs 7 times, not 8.
:::

:::{dropdown} D. 8
✗ Not correct

That's only the outer loop.
:::


(F-RC-10)=
## Problem 10


This version checks each pair only once — about $N^2/2$ checks. What is its runtime?

```python
def count_pairs_once(values):
    n = len(values)
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            if values[i] + values[j] == 0:
                pairs += 1
    return pairs
```

:::{dropdown} A. $\mathcal{O}(N^2/2)$
✗ Not correct

The same class as $\mathcal{O}(N^2)$, but not simplest form: the $\frac12$ is a constant.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
**✓ Correct**

$\frac{N(N-1)}{2}$ checks — quadratic. Drop the $\frac12$.
:::

:::{dropdown} C. $\mathcal{O}(N\log N)$
✗ Not correct

The inner loop shrinks by one each time, not by half.
:::

:::{dropdown} D. $\mathcal{O}(N)$
✗ Not correct

Halving the work doesn't change the growth: double $N$ and the work still quadruples.
:::


(F-RC-11)=
## Problem 11


What is the runtime of `label`? ($N$ = `len(values)`)

```python
def label(values):
    for v in values:
        for k in range(3):
            print(v, k)
```

:::{dropdown} A. $\mathcal{O}(N^2)$
✗ Not correct

Nested, but the inner loop runs a **fixed** 3 times, not $N$ times.
:::

:::{dropdown} B. $\mathcal{O}(3N)$
✗ Not correct

Right count ($3N$ prints), but not simplest form.
:::

:::{dropdown} C. $\mathcal{O}(1)$
✗ Not correct

The outer loop grows with $N$.
:::

:::{dropdown} D. $\mathcal{O}(N)$
**✓ Correct**

$N$ × 3 = $3N$ → $\mathcal{O}(N)$. A nested loop is only $N^2$ when *both* loops grow with $N$.
:::


(F-RC-12)=
## Problem 12


What is the runtime of `summary`? ($N$ = `len(values)`)

```python
def summary(values):
    total = 0
    for v in values:
        total += v
    matches = 0
    for a in values:
        for b in values:
            if a == b:
                matches += 1
    return total, matches
```

:::{dropdown} A. $\mathcal{O}(N^2)$
**✓ Correct**

$N + N^2$: steps in sequence add, and the biggest term wins.
:::

:::{dropdown} B. $\mathcal{O}(N + N^2)$
✗ Not correct

The right total, but not simplest form.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

The first loop is $\mathcal{O}(N)$, but the nested loops that follow are $\mathcal{O}(N^2)$.
:::

:::{dropdown} D. $\mathcal{O}(N^3)$
✗ Not correct

The single loop and the nested loops run one **after** the other — their costs add, they don't multiply.
:::


(F-RC-13)=
## Problem 13


What is the runtime of `spaced(n)`?  *(From a pseudocode worksheet problem, rewritten in Python.)*

```python
def spaced(n):
    count = 0
    for i in range(n):
        j = 0
        while j < n:
            j = j + 2
            count += 1
    return count
```

:::{dropdown} A. $\mathcal{O}(N\log N)$
✗ Not correct

`j` goes up by **adding** 2, not by doubling — so the inner loop runs about $n/2$ times, not $\log n$.
:::

:::{dropdown} B. $\mathcal{O}(N)$
✗ Not correct

The inner loop runs about $n/2$ times for *each* of the $n$ outer passes.
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
**✓ Correct**

$n \times \frac{n}{2}$ — the $\frac12$ is a constant, so $\mathcal{O}(N^2)$.
:::

:::{dropdown} D. $\mathcal{O}(\log N)$
✗ Not correct

Nothing is halved or doubled.
:::


(F-RC-14)=
## Problem 14


What does this print?

```python
n = 100
steps = 0
while n > 1:
    n = n // 2
    steps += 1
print(steps)
```

:::{dropdown} A. 50
✗ Not correct

That's $n$ after **one** pass.
:::

:::{dropdown} B. 6
**✓ Correct**

100 → 50 → 25 → 12 → 6 → 3 → 1: six halvings. About $\log_2 100 \approx 6.6$, rounded down.
:::

:::{dropdown} C. 7
✗ Not correct

Count the arrows: the loop stops as soon as $n$ reaches 1.
:::

:::{dropdown} D. 100
✗ Not correct

Each pass halves $n$, so far fewer than 100 passes.
:::


(F-RC-15)=
## Problem 15


What is the runtime of `halvings(n)`?

```python
def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

It doesn't take one step per unit of $n$ — each step halves what's left.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$
**✓ Correct**

The number of times you can halve $n$ before reaching 1 is about $\log_2 n$.
:::

:::{dropdown} C. $\mathcal{O}(1)$
✗ Not correct

Bigger $n$ needs more halvings (doubling $n$ adds one step).
:::

:::{dropdown} D. $\mathcal{O}(N/2)$
✗ Not correct

After the first pass $n$ is halved again and again — not just once.
:::


(F-RC-16)=
## Problem 16


What is the runtime of `doublings(n)`?

```python
def doublings(n):
    i = 1
    steps = 0
    while i < n:
        i = i * 2
        steps += 1
    return steps
```

:::{dropdown} A. $\mathcal{O}(\log N)$
**✓ Correct**

`i` doubles each pass (1, 2, 4, 8, …), reaching $n$ after about $\log_2 n$ passes — halving in reverse.
:::

:::{dropdown} B. $\mathcal{O}(N)$
✗ Not correct

`i` doesn't go up by 1; it doubles.
:::

:::{dropdown} C. $\mathcal{O}(N^2)$
✗ Not correct

There's a single loop.
:::

:::{dropdown} D. $\mathcal{O}(2^N)$
✗ Not correct

The *value* of `i` grows exponentially — which is exactly why the *number of passes* is only logarithmic.
:::


(F-RC-17)=
## Problem 17

*(Secondary)*


What is the runtime of `all_halvings`? ($N$ = `len(values)`)

```python
def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps

def all_halvings(values):
    total = 0
    for v in values:
        total += halvings(len(values))
    return total
```

:::{dropdown} A. $\mathcal{O}(N + \log N)$
✗ Not correct

The call happens **inside** the loop, once per pass — so the costs multiply, not add.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
✗ Not correct

Each call is only $\mathcal{O}(\log N)$, not $\mathcal{O}(N)$.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

That's one call; there are $N$ of them.
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$
**✓ Correct**

$N$ passes, each calling an $\mathcal{O}(\log N)$ function: $N \times \log N$.
:::


(F-RC-18)=
## Problem 18


`a` and `b` are both **lists** of $N$ numbers. What is the worst-case runtime of `common`?

```python
def common(a, b):
    result = []
    for x in a:
        if x in b:
            result.append(x)
    return result
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

There's one visible loop — but `x in b` is a hidden second one.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
**✓ Correct**

`x in b` scans list `b`: $\mathcal{O}(N)$ each time, done $N$ times.
:::

:::{dropdown} C. $\mathcal{O}(N\log N)$
✗ Not correct

`in` on a list checks items one by one; it doesn't halve.
:::

:::{dropdown} D. $\mathcal{O}(1)$
✗ Not correct

Both the loop and the `in` grow with $N$.
:::


(F-RC-19)=
## Problem 19

*(Secondary)*


Same idea, but `b` is first turned into a **set**. What is the runtime now, on average?

```python
def common_fast(a, b):
    b_set = set(b)
    result = []
    for x in a:
        if x in b_set:
            result.append(x)
    return result
```

:::{dropdown} A. $\mathcal{O}(N^2)$
✗ Not correct

`in` on a set doesn't scan — it jumps to the right bucket by hash.
:::

:::{dropdown} B. $\mathcal{O}(N\log N)$
✗ Not correct

Sets are hash tables, not sorted structures.
:::

:::{dropdown} C. $\mathcal{O}(N)$
**✓ Correct**

Building the set is $\mathcal{O}(N)$; each `in` is $\mathcal{O}(1)$ on average, done $N$ times.
:::

:::{dropdown} D. $\mathcal{O}(1)$
✗ Not correct

The loop still visits all $N$ items of `a`.
:::


(F-RC-20)=
## Problem 20

*(Secondary)*


What is the runtime of `drain` for a list of $N$ items?

```python
def drain(items):
    while items:
        first = items.pop(0)
        print(first)
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

The loop runs $N$ times — but each `pop(0)` is not constant time.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$
**✓ Correct**

`pop(0)` removes the **first** item, so every remaining item shifts left: $\mathcal{O}(N)$ each time, $N$ times. (`pop()` from the end would be $\mathcal{O}(1)$.)
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

The list shrinks by one item per pass, not by half.
:::

:::{dropdown} D. $\mathcal{O}(1)$
✗ Not correct

It removes all $N$ items.
:::


(F-RC-21)=
## Problem 21


What is the worst-case **auxiliary space** of `multiples_of_three`? ($N$ = `len(numbers)`)

```python
def multiples_of_three(numbers):
    result = []
    for x in numbers:
        if x % 3 == 0:
            result.append(x)
    return result
```

:::{dropdown} A. $\mathcal{O}(1)$
✗ Not correct

`result` is a new list that grows with the input.
:::

:::{dropdown} B. $\mathcal{O}(N/3)$
✗ Not correct

On *typical* input about a third are kept — but worst case is all of them, and $N/3$ isn't simplest form.
:::

:::{dropdown} C. $\mathcal{O}(N)$
**✓ Correct**

Worst case, every number is a multiple of 3, so `result` holds all $N$.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
✗ Not correct

Each item is stored at most once.
:::


(F-RC-22)=
## Problem 22


What is the **auxiliary space** of `count_multiples_of_three`? ($N$ = `len(numbers)`)

```python
def count_multiples_of_three(numbers):
    count = 0
    for x in numbers:
        if x % 3 == 0:
            count += 1
    return count
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

The input list doesn't count as *auxiliary* space, and nothing new grows.
:::

:::{dropdown} B. $\mathcal{O}(2)$
✗ Not correct

Two variables, yes — but simplest form is $\mathcal{O}(1)$.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

Nothing here grows with $N$.
:::

:::{dropdown} D. $\mathcal{O}(1)$
**✓ Correct**

Only `count` and `x` — a fixed number of variables, whatever $N$ is.
:::


(F-RC-23)=
## Problem 23


Counting the input list too, what is the **space complexity** of `smallest`? ($N$ = `len(values)`)

```python
def smallest(values):
    low = values[0]
    for v in values:
        if v < low:
            low = v
    return low
```

:::{dropdown} A. $\mathcal{O}(N)$
**✓ Correct**

Input ($N$ items) plus two variables: $N + 2$ → $\mathcal{O}(N)$.
:::

:::{dropdown} B. $\mathcal{O}(1)$
✗ Not correct

That's the **auxiliary** space (just `low` and `v`). Space complexity includes the input.
:::

:::{dropdown} C. $\mathcal{O}(N + 2)$
✗ Not correct

The right count, but not simplest form.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
✗ Not correct

Nothing stores $N$ items $N$ times.
:::


(F-RC-24)=
## Problem 24

*(Secondary)*


What is the auxiliary space of `distance_table`? ($N$ = `len(points)`)

```python
def distance_table(points):
    n = len(points)
    table = []
    for i in range(n):
        row = []
        for j in range(n):
            row.append(abs(points[i] - points[j]))
        table.append(row)
    return table
```

:::{dropdown} A. $\mathcal{O}(N)$
✗ Not correct

Each row has $N$ entries — and there are $N$ rows.
:::

:::{dropdown} B. $\mathcal{O}(1)$
✗ Not correct

The table grows with $N$.
:::

:::{dropdown} C. $\mathcal{O}(2N)$
✗ Not correct

Rows and columns multiply; they don't add.
:::

:::{dropdown} D. $\mathcal{O}(N^2)$
**✓ Correct**

It stores an $N \times N$ table.
:::

