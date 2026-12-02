# Python symbols and operators

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Python%20symbols%20and%20operators) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Python_symbols_and_operators_worksheet.pdf) · [Answer key (PDF)](../worksheets/Python_symbols_and_operators_key.pdf)

**Symbols you need to read exam code.** Most are familiar from math; a few mean something different
in Python.

| Symbol | Meaning | Example → result |
|---|---|---|
| `=` | **assign**: store a value in a variable | `x = 5` stores 5 in `x` |
| `==` | **equal?** (compare; gives `True`/`False`) | `5 == 5` → `True` |
| `!=` | **not equal?** | `5 != 3` → `True` |
| `<`  `<=`  `>`  `>=` | less than, at most, greater than, at least | `5 <= 5` → `True` |
| `/` | division, always gives a decimal (float) | `7 / 2` → `3.5`; `6 / 3` → `2.0` |
| `//` | **floor division**: divide and drop the remainder | `7 // 2` → `3` |
| `%` | **remainder** (modulo) | `7 % 2` → `1`; `17 % 5` → `2` |
| `**` | **power** (not `^`) | `2 ** 3` → `8` |
| `+=`  `-=` | add to / subtract from a variable | `x += 3` means `x = x + 3` |
| `and`  `or`  `not` | combine conditions | `x > 0 and x < 10` |
| `in` | is it somewhere in this collection? | `3 in [1, 2, 3]` → `True` |
| `[i]` | item at position `i`, counting from **0** | `[10, 20, 30][0]` → `10` |
| `#` | comment: Python ignores the rest of the line | `# this is a note` |

**Two idioms worth memorising:** `x % 2 == 0` means *x is even*; `x % 2 == 1` means *x is odd*.

**Order of operations** (first to last): parentheses `( )` → power `**` → negation `-x` →
`*`  `/`  `//`  `%` → `+`  `-` → comparisons (`<`, `==`, …) → `not` → `and` → `or`.
Two traps: `-3 ** 2` is $-9$ (the power happens before the minus), and `**` groups from the
right: `2 ** 3 ** 2` is `2 ** 9`.

**Math written as plain text** (assessments sometimes print it this way): `N^2` means $N^2$,
`O(N^2)` means $\mathcal{O}(N^2)$, `log(n)` means $\log n$, and `855 * N` means $855 \cdot N$. In Python
itself, `^` is *not* a power — use `**`.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 13.5 Arithmetic expressions
- zyBooks 13.7 Division and modulo
- zyBooks 15.4 Detecting ranges with branches
:::

Choose an answer, then open it to check.

(C-SY-01)=
## Problem 1


What is printed?

```python
print(17 // 5)
```

:::{dropdown} A. 3.4
✗ Not correct

That's `17 / 5`. Floor division `//` drops the remainder.
:::

:::{dropdown} B. 3
**✓ Correct**

5 goes into 17 three whole times (15), remainder 2.
:::

:::{dropdown} C. 2
✗ Not correct

That's the remainder, `17 % 5`.
:::

:::{dropdown} D. 4
✗ Not correct

Floor division rounds **down**, not to the nearest whole number.
:::


(C-SY-02)=
## Problem 2


What is printed?

```python
print(17 % 5)
```

:::{dropdown} A. 3
✗ Not correct

That's the quotient, `17 // 5`.
:::

:::{dropdown} B. 3.4
✗ Not correct

That's `17 / 5`.
:::

:::{dropdown} C. 2
**✓ Correct**

`%` gives the remainder: $17 = 3 \cdot 5 + 2$.
:::

:::{dropdown} D. 0.4
✗ Not correct

`%` gives a whole-number remainder, not the fractional part.
:::


(C-SY-03)=
## Problem 3


In Python, what does the condition `n % 2 == 0` test?

:::{dropdown} A. Whether `n` is 2
✗ Not correct

`%` is the remainder, not equality: 4, 6, 100 all pass.
:::

:::{dropdown} B. Whether `n` is even
**✓ Correct**

An even number leaves remainder 0 when divided by 2.
:::

:::{dropdown} C. Whether `n` is half of something
✗ Not correct

It's about the remainder after dividing by 2.
:::

:::{dropdown} D. Whether `n` is zero
✗ Not correct

0 passes (0 is even), but so do 2, 4, 6, …
:::


(C-SY-04)=
## Problem 4


What is printed?

```python
print(7 / 2, 8 / 2)
```

:::{dropdown} A. 3 4
✗ Not correct

That's floor division (`//`).
:::

:::{dropdown} B. 3.5 4
✗ Not correct

`/` **always** gives a float in Python — even when it divides evenly.
:::

:::{dropdown} C. 3.5 4.00
✗ Not correct

Python prints `4.0`, with one decimal place.
:::

:::{dropdown} D. 3.5 4.0
**✓ Correct**

`/` is true division and always returns a float: `8 / 2` is `4.0`.
:::


(C-SY-05)=
## Problem 5


What is printed?

```python
print(2 + 3 * 4 ** 2)
```

:::{dropdown} A. 400
✗ Not correct

That works left to right: $((2 + 3) \cdot 4)^2$. Python does the power first.
:::

:::{dropdown} B. 50
**✓ Correct**

`4 ** 2` = 16, then `3 * 16` = 48, then `2 + 48` = 50.
:::

:::{dropdown} C. 146
✗ Not correct

That multiplies before the power: $2 + (3 \cdot 4)^2 = 2 + 144$. The power comes first.
:::

:::{dropdown} D. 80
✗ Not correct

That adds before multiplying: $(2 + 3) \cdot 16$. Multiplication comes before addition.
:::


(C-SY-06)=
## Problem 6


In `p * 3 - q ** 2 > 5`, which operation does Python perform **first**?

:::{dropdown} A. `p * 3`
✗ Not correct

Multiplication comes after power.
:::

:::{dropdown} B. the subtraction `-`
✗ Not correct

Subtraction comes after both `*` and `**`.
:::

:::{dropdown} C. `q ** 2`
**✓ Correct**

Power `**` has the highest precedence here (no parentheses).
:::

:::{dropdown} D. `> 5`
✗ Not correct

Comparisons come after all arithmetic.
:::


(C-SY-07)=
## Problem 7


Which list gives Python's order of operations, **first to last**?

:::{dropdown} A. `**`, `*`, `+`, `==`
**✓ Correct**

Power, then multiplication/division, then addition/subtraction, then comparison.
:::

:::{dropdown} B. `+`, `*`, `**`, `==`
✗ Not correct

That's backwards for the arithmetic.
:::

:::{dropdown} C. `*`, `**`, `+`, `==`
✗ Not correct

Power comes before multiplication.
:::

:::{dropdown} D. `==`, `**`, `*`, `+`
✗ Not correct

Comparisons come **last**, after all arithmetic.
:::


(C-SY-08)=
## Problem 8


Which line **compares** `x` with 10 (rather than changing `x`)?

:::{dropdown} A. `x == 10`
**✓ Correct**

`==` asks "is `x` equal to 10?" and gives `True` or `False`.
:::

:::{dropdown} B. `x = 10`
✗ Not correct

A single `=` **assigns**: it stores 10 in `x`.
:::

:::{dropdown} C. `x += 10`
✗ Not correct

Adds 10 to `x`.
:::

:::{dropdown} D. `x := 10`
✗ Not correct

An assignment form (the "walrus" operator), not a comparison.
:::


(C-SY-09)=
## Problem 9


What is printed?

```python
count = 4
count += 3
print(count)
```

:::{dropdown} A. 3
✗ Not correct

`+=` adds to the current value; it doesn't replace it.
:::

:::{dropdown} B. 7
**✓ Correct**

`count += 3` means `count = count + 3`: 4 + 3 = 7.
:::

:::{dropdown} C. 43
✗ Not correct

These are numbers, not strings — no joining.
:::

:::{dropdown} D. 4
✗ Not correct

The value changes on the second line.
:::


(C-SY-10)=
## Problem 10


What is printed?

```python
print(5 < 3 or 2 < 4, 5 < 3 and 2 < 4)
```

:::{dropdown} A. False False
✗ Not correct

`2 < 4` is True, which is enough for `or`.
:::

:::{dropdown} B. False True
✗ Not correct

Swapped: `or` is the lenient one.
:::

:::{dropdown} C. True True
✗ Not correct

`and` fails because `5 < 3` is False.
:::

:::{dropdown} D. True False
**✓ Correct**

`or` needs **one** side true (2 < 4 is); `and` needs **both** (5 < 3 isn't).
:::


(C-SY-11)=
## Problem 11


An exam prints `O(N^2)`. What does it mean?

:::{dropdown} A. $\mathcal{O}(2N)$
✗ Not correct

`^` means *to the power*, not *times*.
:::

:::{dropdown} B. $\mathcal{O}(N^2)$ — quadratic growth
**✓ Correct**

`^2` is plain-text math for "squared".
:::

:::{dropdown} C. Python's `N ^ 2` (bitwise XOR)
✗ Not correct

In Python code `^` is XOR, but in written math on an exam `N^2` means $N^2$. Python's power is `**`.
:::

:::{dropdown} D. $\mathcal{O}(N + 2)$
✗ Not correct

`^` isn't addition.
:::


(C-SY-12)=
## Problem 12


What is printed?

```python
values = [10, 20, 30, 40]
print(values[0], values[2])
```

:::{dropdown} A. 10 20
✗ Not correct

`values[2]` is the **third** item.
:::

:::{dropdown} B. 20 40
✗ Not correct

That counts from 1. Python counts from 0.
:::

:::{dropdown} C. 10 30
**✓ Correct**

Positions count from 0: `values[0]` is 10, `values[2]` is 30.
:::

:::{dropdown} D. 0 2
✗ Not correct

That prints the positions, not the items.
:::


(C-SY-13)=
## Problem 13

*(Secondary)*


What is printed?

```python
print(-3 ** 2)
```

:::{dropdown} A. 9
✗ Not correct

That's `(-3) ** 2`. Without parentheses, the power happens first.
:::

:::{dropdown} B. -9
**✓ Correct**

`**` binds tighter than the minus sign: `-(3 ** 2)` = −9.
:::

:::{dropdown} C. -6
✗ Not correct

`**` is a power, not multiplication.
:::

:::{dropdown} D. 6
✗ Not correct

`**` is a power, not multiplication.
:::


(C-SY-14)=
## Problem 14

*(Secondary)*


What is printed?

```python
print(2 ** 3 ** 2)
```

:::{dropdown} A. 64
✗ Not correct

That's `(2 ** 3) ** 2`. Powers group from the **right**.
:::

:::{dropdown} B. 512
**✓ Correct**

`3 ** 2` = 9 first, then `2 ** 9` = 512.
:::

:::{dropdown} C. 36
✗ Not correct

That's $(2 \cdot 3)^2$.
:::

:::{dropdown} D. 12
✗ Not correct

`**` is a power, not multiplication.
:::


(C-SY-15)=
## Problem 15

*(Secondary)*


What is printed?

```python
values = [10, 20, 30, 40]
print(values[1:3])
```

:::{dropdown} A. [1, 2]
✗ Not correct

A slice returns the items, not their positions.
:::

:::{dropdown} B. [20, 30, 40]
✗ Not correct

The slice stops before position 3.
:::

:::{dropdown} C. [10, 20, 30]
✗ Not correct

Positions count from 0; position 1 is 20.
:::

:::{dropdown} D. [20, 30]
**✓ Correct**

A slice `[a:b]` includes position `a` but stops **before** `b`: positions 1 and 2.
:::

