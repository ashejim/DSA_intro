# Branches, loops, and names

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Branches%2C%20loops%2C%20and%20names) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Branches_loops_and_names_worksheet.pdf) · [Answer key (PDF)](../worksheets/Branches_loops_and_names_key.pdf)

**Read code by tracing it.** Make a table with one column per variable and one row per pass through
the loop; fill it in line by line. Most exam code questions are a few lines long and a trace takes
under a minute.

1. **`if` / `elif` / `else`:** Python checks the conditions top to bottom and runs **only the first**
   true branch. `else` gets whatever failed every test above it.
2. **Boundaries:** *inclusive* means the end values count. "Between 5 and 30 inclusive" is
   $5 \le x \le 30$, written `5 <= x <= 30`. `x < 5` is false when `x` is 5.
3. **`for i in range(a, b)`** runs with `i` = `a`, `a + 1`, …, `b - 1`: it stops **before** `b`.
   `range(n)` is 0 to `n - 1`.
4. **`break`** leaves the loop immediately; **`continue`** skips the rest of this pass and goes on to the
   next one.
5. **Accumulators:** a variable that builds a result across passes, such as `total += x` or
   `count += 1`.

**Names (identifiers):** letters, digits and `_` only; must not start with a digit; no spaces or
`-`; not a keyword (`class`, `def`, `for`, `if`, `return`, `True`, …); and case matters (`count` and
`Count` are different names).

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 13.2 Identifiers
- zyBooks 15.3 Detecting ranges using if-elif-else
- zyBooks 17.3 More while loop examples
- zyBooks 17.10 Break and continue
:::

Choose an answer, then open it to check.

(C-CF-01)=
## Problem 1


Which scores reach the `else` branch?

```python
if score < 60:
    grade = "fail"
elif score >= 90:
    grade = "honors"
else:
    grade = "pass"   # score is ___
```

:::{dropdown} A. From 60 to 90, inclusive
✗ Not correct

90 meets `score >= 90`, so it goes to the `elif`.
:::

:::{dropdown} B. Below 60 or at least 90
✗ Not correct

Those are exactly the scores the first two branches catch.
:::

:::{dropdown} C. Above 60 and below 90
✗ Not correct

60 itself fails `score < 60`, so it falls through to `else`: 60 is included.
:::

:::{dropdown} D. At least 60 and below 90: $60 \le$ `score` $< 90$
**✓ Correct**

`else` gets what failed both tests: not below 60 (so at least 60) and not at least 90 (so below 90).
:::


(C-CF-02)=
## Problem 2


Which condition is true **exactly** when `x` is between 10 and 20, **inclusive**?

:::{dropdown} A. `10 <= x <= 20`
**✓ Correct**

Inclusive on both ends. Python reads it as `10 <= x and x <= 20`.
:::

:::{dropdown} B. `x >= 10 or x <= 20`
✗ Not correct

`or` lets almost everything through — 500 is at least 10.
:::

:::{dropdown} C. `10 < x < 20`
✗ Not correct

Exclusive: 10 and 20 themselves fail.
:::

:::{dropdown} D. `x > 10 and x < 21`
✗ Not correct

For whole numbers this drops 10 (and allows 20.5 for decimals).
:::


(C-CF-03)=
## Problem 3


What is printed?

```python
x = 30
if x < 30:
    print("low")
elif x <= 50:
    print("mid")
else:
    print("high")
```

:::{dropdown} A. low
✗ Not correct

`30 < 30` is False — 30 isn't *less than* 30.
:::

:::{dropdown} B. high
✗ Not correct

The `elif` already matched; `else` only runs if every test fails.
:::

:::{dropdown} C. mid
**✓ Correct**

First test fails (30 is not below 30); `30 <= 50` is True, so the `elif` runs.
:::

:::{dropdown} D. low mid
✗ Not correct

Only **one** branch of an `if`/`elif`/`else` chain runs.
:::


(C-CF-04)=
## Problem 4


What is printed?

```python
x = 70
if x > 10:
    print("big")
elif x > 50:
    print("huge")
```

:::{dropdown} A. huge
✗ Not correct

`x > 50` is true, but Python never checks it: the first branch already matched.
:::

:::{dropdown} B. big
**✓ Correct**

The first true condition wins and the rest are skipped. (Put the stricter test first to get "huge".)
:::

:::{dropdown} C. big huge
✗ Not correct

Only one branch of the chain runs.
:::

:::{dropdown} D. Nothing
✗ Not correct

`70 > 10` is True.
:::


(C-CF-05)=
## Problem 5


What is printed?

```python
for i in range(2, 7):
    print(i, end=" ")
```

:::{dropdown} A. 2 3 4 5 6
**✓ Correct**

`range(2, 7)` is 2 up to, but not including, 7.
:::

:::{dropdown} B. 2 3 4 5 6 7
✗ Not correct

`range` stops **before** its end value.
:::

:::{dropdown} C. 3 4 5 6 7
✗ Not correct

`range` starts **at** its first value.
:::

:::{dropdown} D. 0 1 2 3 4 5 6
✗ Not correct

With two arguments, the first is the start.
:::


(C-CF-06)=
## Problem 6

*(Secondary)*


What is printed?

```python
for i in range(10, 0, -3):
    print(i, end=" ")
```

:::{dropdown} A. 10 7 4
✗ Not correct

1 is still above the stop value 0, so it's included.
:::

:::{dropdown} B. 10 7 4 1 0
✗ Not correct

The stop value (0) is never included — counting down too.
:::

:::{dropdown} C. 1 4 7 10
✗ Not correct

A negative step counts **down** from the start.
:::

:::{dropdown} D. 10 7 4 1
**✓ Correct**

Start at 10, step −3, stop before 0: 10, 7, 4, 1.
:::


(C-CF-07)=
## Problem 7


What is the difference between `break` and `continue` inside a loop?

:::{dropdown} A. Both end the program
✗ Not correct

Neither ends the program; they only affect the loop they're in.
:::

:::{dropdown} B. `continue` leaves the loop; `break` skips to the next pass
✗ Not correct

Swapped.
:::

:::{dropdown} C. `break` leaves the loop entirely; `continue` skips to the next pass
**✓ Correct**

After `break`, the loop is over. After `continue`, the loop carries on with its next pass.
:::

:::{dropdown} D. There is no difference
✗ Not correct

They do opposite things to the loop's future passes.
:::


(C-CF-08)=
## Problem 8


What is printed?

```python
n = 0
shown = 0
while n < 10:
    n += 1
    if n % 3 == 0:
        continue
    shown += 1
print(shown)
```

:::{dropdown} A. 10
✗ Not correct

`continue` skips `shown += 1` whenever `n` is a multiple of 3.
:::

:::{dropdown} B. 7
**✓ Correct**

`n` runs 1 to 10; the multiples of 3 (3, 6, 9) skip the count. 10 − 3 = 7.
:::

:::{dropdown} C. 3
✗ Not correct

That's how many are **skipped**.
:::

:::{dropdown} D. It never stops
✗ Not correct

`n += 1` comes **before** the `continue`, so `n` always grows.
:::


(C-CF-09)=
## Problem 9


What happens when this runs?

```python
i = 0
while i < 5:
    if i == 2:
        continue
    i += 1
```

:::{dropdown} A. It runs 5 times and stops
✗ Not correct

Check what happens when `i` reaches 2.
:::

:::{dropdown} B. It stops when `i` is 2
✗ Not correct

`continue` doesn't stop the loop; it jumps back to the `while` test.
:::

:::{dropdown} C. It loops forever
**✓ Correct**

When `i` is 2, `continue` jumps back **before** `i += 1`, so `i` stays 2 and the loop repeats forever.
:::

:::{dropdown} D. It raises an error
✗ Not correct

Nothing here is illegal — it just never finishes.
:::


(C-CF-10)=
## Problem 10


What is printed?

```python
values = [4, 8, 15, 16, 23, 42]
total = 0
count = 0
for v in values:
    if v > 20:
        break
    total += v
    count += 1
print(total / count)
```

:::{dropdown} A. 18.0
✗ Not correct

That averages all six values. The loop stops at 23.
:::

:::{dropdown} B. 10.75
**✓ Correct**

Added: 4, 8, 15, 16 (total 43, count 4); at 23 the loop breaks. $43 / 4 = 10.75$.
:::

:::{dropdown} C. 43
✗ Not correct

That's the total, not the average.
:::

:::{dropdown} D. 8.6
✗ Not correct

That divides by 5. Only 4 values were counted before the `break`.
:::


(C-CF-11)=
## Problem 11


What is printed?

```python
count = 0
for row in range(3):
    for col in range(4):
        count += 1
print(count)
```

:::{dropdown} A. 7
✗ Not correct

Nested loops multiply, they don't add.
:::

:::{dropdown} B. 12
**✓ Correct**

The inner loop runs 4 times for **each** of the 3 outer passes: $3 \times 4$.
:::

:::{dropdown} C. 4
✗ Not correct

That's one pass of the inner loop.
:::

:::{dropdown} D. 20
✗ Not correct

That would be $4 \times 5$; `range(3)` and `range(4)` give 3 and 4 passes.
:::


(C-CF-12)=
## Problem 12


Which is a **valid** Python name?

:::{dropdown} A. `2total`
✗ Not correct

Can't start with a digit.
:::

:::{dropdown} B. `total_2`
**✓ Correct**

Letters, a digit and an underscore, not starting with a digit.
:::

:::{dropdown} C. `total-2`
✗ Not correct

`-` isn't allowed; Python reads it as `total` minus 2.
:::

:::{dropdown} D. `for`
✗ Not correct

A reserved keyword.
:::


(C-CF-13)=
## Problem 13


**Select all** valid Python names.

:::{dropdown} A. `_count`
**✓ True — select it**

Starting with an underscore is allowed.
:::

:::{dropdown} B. `Class`
**✓ True — select it**

Capital C: not the keyword `class` (names are case-sensitive).
:::

:::{dropdown} C. `my value`
✗ False — leave it

Spaces aren't allowed.
:::

:::{dropdown} D. `def`
✗ False — leave it

A reserved keyword.
:::

:::{dropdown} E. `list`
**✓ True — select it**

Legal — `list` is a built-in name, not a keyword — but using it hides the built-in `list()`, so avoid it.
:::


(C-CF-14)=
## Problem 14

*(Secondary)*


In Java or C++, what are **overloaded methods**?

*Overloading is a Java/C++ feature; Python doesn't have it, but the assessments ask about it.*

:::{dropdown} A. A subclass method that replaces a parent's method with the same parameters
✗ Not correct

That's **overriding** — same name *and* same parameters.
:::

:::{dropdown} B. Methods that take too many arguments
✗ Not correct

"Overloaded" isn't about size.
:::

:::{dropdown} C. Methods with different names that do the same thing
✗ Not correct

Overloads share one name.
:::

:::{dropdown} D. Methods with the same name but different parameter lists
**✓ Correct**

The language picks the version whose parameters match the call: `area(w)` vs `area(w, h)`.
:::


(C-CF-15)=
## Problem 15

*(Secondary)*


Python has no overloading. What does this print?

```python
def area(w):
    return w * w

def area(w, h):
    return w * h

print(area(3, 4))
```

:::{dropdown} A. 12
**✓ Correct**

The second `def area` **replaces** the first. `area(3, 4)` = 12, and `area(3)` would now be an error.
:::

:::{dropdown} B. 9
✗ Not correct

The first `area` no longer exists: the second definition replaced it.
:::

:::{dropdown} C. 9 12
✗ Not correct

Only one function named `area` exists after both definitions run.
:::

:::{dropdown} D. An error, because `area` is defined twice
✗ Not correct

Redefining a name is legal in Python; the later definition wins.
:::

