# Recursion: base cases and tracing

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Recursion%3A%20base%20cases%20and%20tracing) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Recursion_base_cases_and_tracing_worksheet.pdf) · [Answer key (PDF)](../worksheets/Recursion_base_cases_and_tracing_key.pdf)

**A recursive function solves a problem by calling itself on a smaller version of the same problem**,
until it reaches a case small enough to answer directly.

1. **Base case:** an input the function answers *without* calling itself (`if n == 0: return 0`).
   It is what makes the recursion stop.
2. **Recursive case:** the function calls itself on a **smaller** input, moving toward the base case
   (`n - 1`, `n // 2`, a shorter list).
3. **One call or several:** factorial and list sums make **one** smaller call; Fibonacci and merge
   sort make **two**. Dividing into several subproblems is *one kind* of recursion
   (divide-and-conquer), not a requirement.
4. **Tracing:** write each call on its own line, go down until the base case, then come back up,
   combining results on the way.

Recursion and loops are equally powerful: anything one can do, the other can too. Each recursive call
uses a little memory on the call stack, so very deep recursion can fail.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 11.9 PA 11.9.2 — recursive algorithms
- zyBooks 11.9 PA 11.9.3 — base cases and call counts
- zyBooks 11.10 PA 11.10.1 — Fibonacci
- zyBooks 21.1 Recursive functions
:::

Choose an answer, then open it to check.

(F-RE-01)=
## Problem 1


What is the **base case** of a recursive function?

:::{dropdown} A. The first line of the function
✗ Not correct

Position doesn't matter; the base case is defined by what it *does*.
:::

:::{dropdown} B. The largest input the function can handle
✗ Not correct

The base case is usually the *smallest* input (0, 1, an empty list).
:::

:::{dropdown} C. An input the function answers directly, without calling itself
**✓ Correct**

Every chain of recursive calls must end at a base case — that's what stops the recursion.
:::

:::{dropdown} D. The recursive call that does the most work
✗ Not correct

The base case makes *no* recursive call.
:::


(F-RE-02)=
## Problem 2


What guarantees that a recursive function eventually **stops**?

:::{dropdown} A. The function contains a loop
✗ Not correct

Recursive functions don't need loops; the self-calls do the repeating.
:::

:::{dropdown} B. Each call works on a smaller input, so the calls eventually reach a base case
**✓ Correct**

Both parts matter: a base case **and** recursive calls that move toward it.
:::

:::{dropdown} C. Every function ends with a `return` statement
✗ Not correct

A function can `return` a recursive call forever — `return f(n - 1)` with no base case never stops.
:::

:::{dropdown} D. Python stops after a fixed number of calls
✗ Not correct

Python does have a recursion limit, but hitting it is an **error** (`RecursionError`), not a normal stop.
:::


(F-RE-03)=
## Problem 3


**Select all that apply.** A recursive function must …

:::{dropdown} A. call itself on a smaller version of the problem
**✓ True — select it**

That's what makes it recursive.
:::

:::{dropdown} B. have at least one base case
**✓ True — select it**

Otherwise it never stops.
:::

:::{dropdown} C. split the problem into two or more subproblems
✗ False — leave it

Many recursive functions make just **one** smaller call — factorial, summing a list, counting down. Splitting into several is divide-and-conquer, one kind of recursion.
:::

:::{dropdown} D. contain a loop
✗ False — leave it

The repeated self-calls replace the loop.
:::


(F-RE-04)=
## Problem 4


Which statement about recursion is **true**?

:::{dropdown} A. Anything written with recursion can also be written with loops
**✓ Correct**

Recursion and iteration are equally powerful; the choice is about clarity.
:::

:::{dropdown} B. Recursive solutions always run faster than loops
✗ Not correct

Often they're slower: each call has overhead and uses stack memory.
:::

:::{dropdown} C. A recursive function uses no extra memory
✗ Not correct

Each pending call sits on the call stack until it returns.
:::

:::{dropdown} D. A recursive function can only call itself once
✗ Not correct

Fibonacci calls itself twice; merge sort twice; some functions more.
:::


(F-RE-05)=
## Problem 5


What happens when this runs?

```python
def countdown(n):
    print(n)
    return countdown(n - 1)

countdown(3)
```

:::{dropdown} A. It prints 3, 2, 1 and stops
✗ Not correct

Nothing tells it to stop at 1 — there's no base case.
:::

:::{dropdown} B. It prints 3 and stops
✗ Not correct

It calls `countdown(2)` right after printing 3, and so on.
:::

:::{dropdown} C. It prints nothing
✗ Not correct

`print(n)` runs before the recursive call, so values are printed.
:::

:::{dropdown} D. It keeps calling itself until Python raises a `RecursionError`
**✓ Correct**

No base case: 3, 2, 1, 0, −1, … until Python's recursion limit is exceeded.
:::


(F-RE-06)=
## Problem 6


What is printed?

```python
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

print(total(5))
```

:::{dropdown} A. 5
✗ Not correct

That's only the first `n`; the calls add every number down to 0.
:::

:::{dropdown} B. 15
**✓ Correct**

$5 + 4 + 3 + 2 + 1 + 0 = 15$.
:::

:::{dropdown} C. 120
✗ Not correct

That's $5!$ — this function **adds**, not multiplies.
:::

:::{dropdown} D. 0
✗ Not correct

0 is only the base case's return value; each level adds its `n`.
:::


(F-RE-07)=
## Problem 7


What is printed?

```python
def h(n):
    if n <= 1:
        return 1
    return n * h(n - 2)

print(h(6))
```

:::{dropdown} A. 720
✗ Not correct

That's $6!$ — but this steps down by **2**, not 1.
:::

:::{dropdown} B. 48
**✓ Correct**

$h(6) = 6 \cdot h(4) = 6 \cdot 4 \cdot h(2) = 6 \cdot 4 \cdot 2 \cdot h(0) = 48$.
:::

:::{dropdown} C. 12
✗ Not correct

It keeps going past 4: $6 \cdot 4 \cdot 2 \cdot 1$.
:::

:::{dropdown} D. 1
✗ Not correct

1 is only the base case's value.
:::


(F-RE-08)=
## Problem 8


What is printed?

```python
def flip(s):
    if len(s) <= 1:
        return s
    return flip(s[1:]) + s[0]

print(flip("stop"))
```

:::{dropdown} A. pots
**✓ Correct**

It reverses the string: flip("stop") = flip("top") + "s" = (flip("op") + "t") + "s" = "po" + "t" + "s".
:::

:::{dropdown} B. stop
✗ Not correct

Each call moves the first character to the **end**.
:::

:::{dropdown} C. tops
✗ Not correct

Only the first letter would move if there were one call; the recursion repeats it all the way down.
:::

:::{dropdown} D. spot
✗ Not correct

Not a rotation — every character's position is reversed.
:::


(F-RE-09)=
## Problem 9


What is printed, in order?

```python
def show(n):
    if n > 0:
        show(n - 1)
        print(n)

show(3)
```

:::{dropdown} A. 3 2 1
✗ Not correct

That would happen if `print(n)` came **before** the recursive call.
:::

:::{dropdown} B. 0 1 2 3
✗ Not correct

`show(0)` prints nothing: the `if n > 0` fails.
:::

:::{dropdown} C. 3
✗ Not correct

Every level with $n > 0$ prints its own `n`.
:::

:::{dropdown} D. 1 2 3
**✓ Correct**

`show(3)` first calls `show(2)`, which calls `show(1)`, which calls `show(0)` (does nothing). The prints happen on the way back up: 1, then 2, then 3.
:::


(F-RE-10)=
## Problem 10


How many times is `factorial` called **in total** (including the first call, `factorial(5)`)?

```python
def factorial(n):
    if n == 1:
        return 1
    return n * factorial(n - 1)

factorial(5)
```

:::{dropdown} A. 1
✗ Not correct

The first call makes another, and so on down to the base case.
:::

:::{dropdown} B. 4
✗ Not correct

That's the number of *additional* calls; the question includes the first.
:::

:::{dropdown} C. 5
**✓ Correct**

factorial(5), (4), (3), (2), (1) — the last is the base case.
:::

:::{dropdown} D. 120
✗ Not correct

That's the *value* $5!$, not the number of calls.
:::


(F-RE-11)=
## Problem 11


`power(x, n)` should return $x^n$ for $n \ge 0$. Which line completes the recursive case?

```python
def power(x, n):
    if n == 0:
        return 1
    # recursive case goes here
```

:::{dropdown} A. `return power(x, n)`
✗ Not correct

Calls itself on the **same** input — it never gets closer to the base case.
:::

:::{dropdown} B. `return power(x, n - 1)`
✗ Not correct

Shrinks toward the base case, but never multiplies by $x$ — it always returns 1.
:::

:::{dropdown} C. `return x * power(x, n - 1)`
**✓ Correct**

$x^n = x \cdot x^{n-1}$, and $n - 1$ moves toward the base case $n = 0$.
:::

:::{dropdown} D. `return n * power(x - 1, n)`
✗ Not correct

Changes the wrong argument: $n$ never reaches 0.
:::


(F-RE-12)=
## Problem 12


Fibonacci numbers: 0, 1, 1, 2, 3, 5, 8, … — each is the sum of the two before it. Which line completes `fib`?

```python
def fib(n):
    if n <= 1:
        return n
    # recursive case goes here
```

:::{dropdown} A. `return n * fib(n - 1)`
✗ Not correct

That's factorial: it multiplies instead of adding the two previous values.
:::

:::{dropdown} B. `return fib(n - 1) + fib(n - 2)`
**✓ Correct**

Each number is the sum of the **two previous** ones, and both calls move toward the base cases 0 and 1.
:::

:::{dropdown} C. `return fib(n - 1) + 1`
✗ Not correct

Adds 1 each time, giving 0, 1, 2, 3, … — not Fibonacci.
:::

:::{dropdown} D. `return fib(n + 1) + fib(n + 2)`
✗ Not correct

Calls **bigger** inputs — it moves away from the base cases and never stops.
:::


(F-RE-13)=
## Problem 13


What is printed?

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(6))
```

:::{dropdown} A. 6
✗ Not correct

Fibonacci values aren't the input itself.
:::

:::{dropdown} B. 8
**✓ Correct**

fib(0) … fib(6): 0, 1, 1, 2, 3, 5, **8**.
:::

:::{dropdown} C. 13
✗ Not correct

That's fib(7) — count from fib(0) = 0.
:::

:::{dropdown} D. 5
✗ Not correct

That's fib(5).
:::


(F-RE-14)=
## Problem 14

*(Secondary)*


How many calls to `fib` does `fib(5)` make in total, including the first?

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

fib(5)
```

:::{dropdown} A. 5
✗ Not correct

That would be one call per value of $n$ — but the same values are computed again and again.
:::

:::{dropdown} B. 6
✗ Not correct

Still one per value; the two-way branching makes many more.
:::

:::{dropdown} C. 15
**✓ Correct**

Each call (above the base cases) makes **two** more: 1 + 2 + 4 + … with repeats — fib(3) is computed twice, fib(2) three times. This waste is why naive recursive Fibonacci is exponential.
:::

:::{dropdown} D. 32
✗ Not correct

That's $2^5$ — a rough ceiling. The branches end early at the base cases, so the true count is smaller.
:::


(F-RE-15)=
## Problem 15

*(Secondary)*


Why can a recursive function fail on a very large input even though its logic is correct?

:::{dropdown} A. Recursive functions return wrong answers for big numbers
✗ Not correct

Python integers have no size limit; correct logic gives correct answers if it finishes.
:::

:::{dropdown} B. Recursion can only handle inputs below 100
✗ Not correct

There's no such limit on input *values* — only on how many calls are pending at once.
:::

:::{dropdown} C. Every pending call uses call-stack memory, and Python limits how deep the stack can go
**✓ Correct**

Python raises `RecursionError` past about 1,000 nested calls by default. A loop doesn't have this limit.
:::

:::{dropdown} D. The base case runs out
✗ Not correct

The base case is just a condition; it can't be "used up".
:::

