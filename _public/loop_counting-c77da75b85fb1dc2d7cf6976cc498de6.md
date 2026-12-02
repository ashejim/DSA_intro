# Counting loop passes

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Counting%20loop%20passes) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Counting_loop_passes_worksheet.pdf) · [Answer key (PDF)](../worksheets/Counting_loop_passes_key.pdf)

**These questions are easy to get almost right.** The wrong choices are usually off by one pass, so
don't count in your head: keep a trace table.

| Pass | `i` | condition true? | printed |
|---|---|---|---|
| 1 | 0 | yes | X |
| 2 | 1 | yes | X |
| … | … | … | … |

1. **Ranges.** `range(a, b)` gives `a`, `a + 1`, …, `b - 1`: that's `b - a` values. It never includes `b`.
   `range(n)` gives `n` values, 0 to `n - 1`.
2. **While loops: check three things.** The starting value, the condition (checked before every pass,
   including the first), and the update. Then check the last pass: does the condition use `<` or `<=`?
3. **Where is the print?** Before or after the update, before or after a `break`: it changes the count
   by one.
4. **Break and continue.** `break` ends the loop now; `continue` skips the rest of this pass only.
5. **Nested loops multiply:** 3 outer passes × 4 inner passes = 12. If the inner loop depends on the
   outer variable, add the passes up row by row.
6. **Doubling or halving** reaches its target in very few passes: this is where $O(\log N)$ comes from.

**Check yourself with first, last, count:** write the first value, the last value, and how many there
are. If those three agree, the answer is right.

**Problems 23–27 are a step up:** two variables changing at once, `break` inside a nested loop,
`continue` and `break` together, and a function that calls itself twice. If you can trace these, the
exam's loop questions will feel easy.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 17.3 More while loop examples
- zyBooks 17.10 Break and continue
:::

Choose an answer, then open it to check.

(C-LC-01)=
## Problem 1


How many times is X printed?

```python
for i in range(5):
    print("X")
```

:::{dropdown} A. 4
✗ Not correct

`range(5)` stops *before* 5, but it starts at 0: 0, 1, 2, 3, 4 is five values.
:::

:::{dropdown} B. 5
**✓ Correct**

`range(5)` is 0, 1, 2, 3, 4: five passes.
:::

:::{dropdown} C. 6
✗ Not correct

That would count both 0 and 5; `range(5)` never reaches 5.
:::

:::{dropdown} D. 0
✗ Not correct

The loop body runs once for each value in the range.
:::


(C-LC-02)=
## Problem 2


How many times is X printed?

```python
for i in range(1, 5):
    print("X")
```

:::{dropdown} A. 3
✗ Not correct

Counts 2, 3, 4 only: `range(1, 5)` starts at 1, inclusive.
:::

:::{dropdown} B. 4
**✓ Correct**

1, 2, 3, 4: `b - a` = 5 − 1 = 4 values.
:::

:::{dropdown} C. 5
✗ Not correct

That would include 5; the end of a range is excluded.
:::

:::{dropdown} D. 6
✗ Not correct

Off by two: the range has 1, 2, 3, 4.
:::


(C-LC-03)=
## Problem 3


How many times is X printed?

```python
for i in range(3, 11):
    print("X")
```

:::{dropdown} A. 7
✗ Not correct

Count again: 3, 4, 5, 6, 7, 8, 9, 10.
:::

:::{dropdown} B. 8
**✓ Correct**

`b - a` = 11 − 3 = 8: the values 3 through 10.
:::

:::{dropdown} C. 9
✗ Not correct

That treats 11 as included (3 through 11).
:::

:::{dropdown} D. 11
✗ Not correct

That's the end value, not the number of passes.
:::


(C-LC-04)=
## Problem 4

*(Secondary)*


How many times is X printed?

```python
for i in range(2, 10, 2):
    print("X")
```

:::{dropdown} A. 3
✗ Not correct

Lists 4, 6, 8 but misses the start: 2 is included.
:::

:::{dropdown} B. 4
**✓ Correct**

2, 4, 6, 8. The next value, 10, is not below 10, so the loop stops.
:::

:::{dropdown} C. 5
✗ Not correct

That includes 10; the end value is never included.
:::

:::{dropdown} D. 8
✗ Not correct

That counts every number from 2 to 9; the step of 2 skips half of them.
:::


(C-LC-05)=
## Problem 5

*(Secondary)*


How many times is X printed?

```python
for i in range(10, 0, -2):
    print("X")
```

:::{dropdown} A. 4
✗ Not correct

Misses the start: 10 is included. The values are 10, 8, 6, 4, 2.
:::

:::{dropdown} B. 5
**✓ Correct**

10, 8, 6, 4, 2. Counting down, the loop stops before reaching 0.
:::

:::{dropdown} C. 6
✗ Not correct

That includes 0; the end value is excluded counting down too.
:::

:::{dropdown} D. 10
✗ Not correct

That counts every number from 10 down to 1; the step is −2.
:::


(C-LC-06)=
## Problem 6


What is printed?

```python
items = ["a", "b", "c", "d"]
for i in range(len(items) - 1):
    print(items[i])
```

:::{dropdown} A. `a b c d`
✗ Not correct

`len(items) - 1` is 3, so `i` runs 0, 1, 2: the last item is skipped.
:::

:::{dropdown} B. `a b c`
**✓ Correct**

`range(3)` is 0, 1, 2, which prints items 0 to 2.
:::

:::{dropdown} C. `b c d`
✗ Not correct

Indexes start at 0, so `items[0]` is "a".
:::

:::{dropdown} D. `a b`
✗ Not correct

`range(3)` has three values, not two.
:::


(C-LC-07)=
## Problem 7


How many times is X printed?

```python
i = 0
while i <= 5:
    print("X")
    i += 1
```

:::{dropdown} A. 4
✗ Not correct

Trace it: `i` is 0, 1, 2, 3, 4, 5 on the passes that print.
:::

:::{dropdown} B. 5
✗ Not correct

`<=` lets the loop run when `i` is 5 too, so 0 through 5 is six passes.
:::

:::{dropdown} C. 6
**✓ Correct**

`i` = 0, 1, 2, 3, 4, 5 all pass `i <= 5`: six passes. It stops when `i` is 6.
:::

:::{dropdown} D. 7
✗ Not correct

When `i` reaches 6 the condition is false and nothing is printed.
:::


(C-LC-08)=
## Problem 8


What is printed?

```python
i = 1
while i < 5:
    i += 1
    print(i)
```

:::{dropdown} A. `1 2 3 4`
✗ Not correct

`i` is increased **before** the print, so the first value printed is 2.
:::

:::{dropdown} B. `2 3 4 5`
**✓ Correct**

The condition sees 1, 2, 3, 4; each pass adds 1 and then prints: 2, 3, 4, 5.
:::

:::{dropdown} C. `2 3 4`
✗ Not correct

When `i` is 4, `4 < 5` is still true: it becomes 5 and 5 is printed.
:::

:::{dropdown} D. `1 2 3 4 5`
✗ Not correct

The print comes after the update, so 1 is never printed.
:::


(C-LC-09)=
## Problem 9


How many times is X printed?

```python
i = 10
while i < 5:
    print("X")
    i += 1
```

:::{dropdown} A. 0
**✓ Correct**

The condition is checked **before** the first pass: `10 < 5` is false, so the body never runs.
:::

:::{dropdown} B. 1
✗ Not correct

A `while` loop doesn't run once automatically; the test comes first.
:::

:::{dropdown} C. 5
✗ Not correct

The loop body never starts, so nothing counts up to 5.
:::

:::{dropdown} D. It never stops
✗ Not correct

It never *starts*: `i` begins above 5.
:::


(C-LC-10)=
## Problem 10


How many times is X printed?

```python
i = 1
while i < 20:
    print("X")
    i = i * 2
```

:::{dropdown} A. 4
✗ Not correct

Trace `i`: 1, 2, 4, 8, 16. All five are below 20.
:::

:::{dropdown} B. 5
**✓ Correct**

`i` = 1, 2, 4, 8, 16 print; next `i` is 32, which fails `i < 20`.
:::

:::{dropdown} C. 10
✗ Not correct

Doubling grows fast; that's about half of 20, as if `i` went up by 2 each pass.
:::

:::{dropdown} D. 19
✗ Not correct

That would be `i += 1`. Doubling needs only a handful of passes.
:::


(C-LC-11)=
## Problem 11


What is printed?

```python
n = 40
while n > 1:
    n = n // 2
    print(n)
```

:::{dropdown} A. `40 20 10 5 2`
✗ Not correct

The halving happens **before** the print, so 40 is never printed.
:::

:::{dropdown} B. `20 10 5 2 1`
**✓ Correct**

40 → 20 → 10 → 5 → 2 → 1. `//` drops the remainder (5 // 2 is 2). Then `1 > 1` is false.
:::

:::{dropdown} C. `20 10 5 2`
✗ Not correct

When `n` is 2, `2 > 1` is true: it halves to 1 and prints 1.
:::

:::{dropdown} D. `20 10 5 2.5 1.25`
✗ Not correct

`//` is whole-number division; `/` would give decimals.
:::


(C-LC-12)=
## Problem 12


How many times is X printed?

```python
for i in range(10):
    if i == 4:
        break
    print("X")
```

:::{dropdown} A. 3
✗ Not correct

`i` starts at 0: 0, 1, 2, 3 all print before `i` reaches 4.
:::

:::{dropdown} B. 4
**✓ Correct**

Prints for `i` = 0, 1, 2, 3. When `i` is 4 the `break` runs **before** the print.
:::

:::{dropdown} C. 5
✗ Not correct

The `break` comes before the print, so the pass with `i` = 4 prints nothing.
:::

:::{dropdown} D. 10
✗ Not correct

`break` ends the whole loop early.
:::


(C-LC-13)=
## Problem 13


How many times is X printed?

```python
for i in range(10):
    print("X")
    if i == 4:
        break
```

:::{dropdown} A. 3
✗ Not correct

Count the values 0 to 4: that's five.
:::

:::{dropdown} B. 4
✗ Not correct

Here the print comes **before** the `break`, so the pass with `i` = 4 prints too.
:::

:::{dropdown} C. 5
**✓ Correct**

Prints for `i` = 0, 1, 2, 3, 4, then breaks. Compare with the previous problem: only the order changed.
:::

:::{dropdown} D. 10
✗ Not correct

`break` stops the loop when `i` is 4.
:::


(C-LC-14)=
## Problem 14


How many times is X printed?

```python
for i in range(6):
    if i % 3 == 0:
        continue
    print("X")
```

:::{dropdown} A. 2
✗ Not correct

`continue` skips only multiples of 3; the loop keeps going afterwards.
:::

:::{dropdown} B. 4
**✓ Correct**

`i` = 0 and 3 are multiples of 3 and skip the print; 1, 2, 4, 5 print.
:::

:::{dropdown} C. 5
✗ Not correct

0 is a multiple of 3 too (0 % 3 is 0), so `i` = 0 is skipped.
:::

:::{dropdown} D. 6
✗ Not correct

`continue` skips the print on two of the six passes.
:::


(C-LC-15)=
## Problem 15


How many times is X printed?

```python
count = 0
while count < 7:
    count += 1
    if count % 3 == 0:
        continue
    print("X")
```

:::{dropdown} A. 4
✗ Not correct

`count` reaches 7 inside the loop: the pass where `count` becomes 7 prints.
:::

:::{dropdown} B. 5
**✓ Correct**

`count` becomes 1, 2, 3, 4, 5, 6, 7. It skips 3 and 6, so five passes print.
:::

:::{dropdown} C. 6
✗ Not correct

Both 3 and 6 are multiples of 3 and are skipped.
:::

:::{dropdown} D. 7
✗ Not correct

`continue` skips the print when `count` is 3 or 6.
:::


(C-LC-16)=
## Problem 16


How many times is X printed?

```python
for i in range(3):
    for j in range(4):
        print("X")
```

:::{dropdown} A. 7
✗ Not correct

Nested loops multiply, they don't add: the inner loop runs fully on **every** outer pass.
:::

:::{dropdown} B. 9
✗ Not correct

That's 3 × 3; the inner loop has 4 passes.
:::

:::{dropdown} C. 12
**✓ Correct**

3 outer passes × 4 inner passes = 12. With N for both, that's N × N: the source of $O(N^2)$.
:::

:::{dropdown} D. 16
✗ Not correct

That's 4 × 4; the outer loop has 3 passes.
:::


(C-LC-17)=
## Problem 17


How many times is X printed?

```python
for i in range(4):
    for j in range(i):
        print("X")
```

:::{dropdown} A. 4
✗ Not correct

The inner loop length changes: add the passes row by row.
:::

:::{dropdown} B. 6
**✓ Correct**

Row by row: `i` = 0 → 0, 1 → 1, 2 → 2, 3 → 3. Total 0 + 1 + 2 + 3 = 6.
:::

:::{dropdown} C. 10
✗ Not correct

That's 1 + 2 + 3 + 4; `range(i)` gives 0 passes when `i` is 0 and 3 passes when `i` is 3.
:::

:::{dropdown} D. 16
✗ Not correct

That's 4 × 4, but the inner loop is shorter than 4 on every pass.
:::


(C-LC-18)=
## Problem 18


What is printed?

```python
total = 0
for i in range(1, 5):
    total += i
print(total)
```

:::{dropdown} A. `6`
✗ Not correct

That's 1 + 2 + 3; 4 is in `range(1, 5)` too.
:::

:::{dropdown} B. `10`
**✓ Correct**

1 + 2 + 3 + 4 = 10. A trace table of `i` and `total` makes this quick.
:::

:::{dropdown} C. `15`
✗ Not correct

That adds 5 as well; `range(1, 5)` stops at 4.
:::

:::{dropdown} D. `4`
✗ Not correct

`total +=` adds each `i`; it doesn't just keep the last one.
:::


(C-LC-19)=
## Problem 19


What is printed?

```python
x = 1
for i in range(3):
    x = x * 2 + 1
print(x)
```

:::{dropdown} A. `7`
✗ Not correct

That's two passes (1 → 3 → 7); `range(3)` runs three times.
:::

:::{dropdown} B. `15`
**✓ Correct**

1 → 3 → 7 → 15: three passes of `x * 2 + 1`.
:::

:::{dropdown} C. `31`
✗ Not correct

That's four passes.
:::

:::{dropdown} D. `9`
✗ Not correct

Each pass uses the **new** `x`: trace it as 1, 3, 7, 15.
:::


(C-LC-20)=
## Problem 20


How many times is X printed?

```python
values = [3, 8, 5, 8, 1]
for v in values:
    print("X")
    if v == 8:
        break
```

:::{dropdown} A. 1
✗ Not correct

The first value is 3, which isn't 8, so the loop goes on to the next value.
:::

:::{dropdown} B. 2
**✓ Correct**

Prints for 3, then for 8, and then the `break` stops the loop at the **first** 8.
:::

:::{dropdown} C. 4
✗ Not correct

The loop stops at the first 8; it never reaches the second one.
:::

:::{dropdown} D. 5
✗ Not correct

That's the whole list: the search stops as soon as it finds a match.
:::


(C-LC-21)=
## Problem 21


How many times is the comparison `v == key` evaluated?

```python
def contains(items, key):
    for v in items:
        if v == key:
            return True
    return False

contains([4, 9, 2, 7, 5, 1], 6)
```

:::{dropdown} A. 1
✗ Not correct

The function only stops early when it **finds** the key, and 6 isn't in the list.
:::

:::{dropdown} B. 5
✗ Not correct

Every element is compared, including the last one.
:::

:::{dropdown} C. 6
**✓ Correct**

6 is not in the list, so every one of the 6 elements is compared: the worst case, N comparisons.
:::

:::{dropdown} D. 7
✗ Not correct

`return False` runs after the loop without another comparison.
:::


(C-LC-22)=
## Problem 22


How many times is X printed?

```python
def f(n):
    if n == 0:
        return
    print("X")
    f(n - 1)

f(3)
```

:::{dropdown} A. 2
✗ Not correct

Trace the calls: f(3), f(2) and f(1) all print.
:::

:::{dropdown} B. 3
**✓ Correct**

f(3), f(2) and f(1) each print once; f(0) is the base case and returns without printing.
:::

:::{dropdown} C. 4
✗ Not correct

f(0) returns **before** the print: the base case prints nothing.
:::

:::{dropdown} D. It never stops
✗ Not correct

`n` drops by 1 each call and reaches the base case, 0.
:::


(C-LC-23)=
## Problem 23


How many times is X printed?

```python
for i in range(3):
    for j in range(5):
        if j == i:
            break
        print("X")
```

:::{dropdown} A. 0
✗ Not correct

`break` leaves only the **inner** loop; the outer loop carries on with the next `i`.
:::

:::{dropdown} B. 3
**✓ Correct**

Row by row: `i` = 0 breaks at once (0), `i` = 1 prints for `j` = 0 (1), `i` = 2 prints for `j` = 0, 1 (2). Total 3.
:::

:::{dropdown} C. 6
✗ Not correct

The pass where `j == i` breaks **before** the print, so it doesn't count.
:::

:::{dropdown} D. 15
✗ Not correct

That's 3 × 5 with no `break` at all.
:::


(C-LC-24)=
## Problem 24


What is printed?

```python
lo, hi = 0, 9
count = 0
while lo < hi:
    lo += 2
    hi -= 1
    count += 1
print(count, lo, hi)
```

:::{dropdown} A. `2 4 7`
✗ Not correct

One pass short: after (4, 7), `4 < 7` is still true.
:::

:::{dropdown} B. `3 6 6`
**✓ Correct**

Trace (lo, hi): (0, 9) → (2, 8) → (4, 7) → (6, 6). Then `6 < 6` is false. Three passes.
:::

:::{dropdown} C. `3 6 7`
✗ Not correct

Both variables change on every pass: `hi` drops to 6 on the third.
:::

:::{dropdown} D. `4 8 5`
✗ Not correct

One pass too many: when both are 6, `lo < hi` is false and the loop stops.
:::


(C-LC-25)=
## Problem 25


What is printed?

```python
total = 0
for i in range(1, 10):
    if i % 2 == 0:
        continue
    if i > 6:
        break
    total += i
print(total)
```

:::{dropdown} A. `4`
✗ Not correct

That's 1 + 3; 5 is odd and not above 6, so it's added too.
:::

:::{dropdown} B. `9`
**✓ Correct**

Even `i` skip. Odd 1, 3, 5 are added; at 7 the `break` runs before the add. 1 + 3 + 5 = 9.
:::

:::{dropdown} C. `16`
✗ Not correct

That adds 7 as well, but the `break` comes **before** `total += i`.
:::

:::{dropdown} D. `25`
✗ Not correct

That's every odd number to 9, ignoring the `break`.
:::


(C-LC-26)=
## Problem 26


What is printed?

```python
n = 0
total = 0
while total < 20:
    n += 1
    total += n
print(n, total)
```

:::{dropdown} A. `5 15`
✗ Not correct

15 is still below 20, so the loop runs once more.
:::

:::{dropdown} B. `6 15`
✗ Not correct

`n` and `total` change on the same pass: when `n` becomes 6, `total` becomes 21.
:::

:::{dropdown} C. `6 21`
**✓ Correct**

`total` goes 1, 3, 6, 10, 15, 21 as `n` goes 1 to 6. The test sees 21 and stops.
:::

:::{dropdown} D. `7 28`
✗ Not correct

The condition is checked before each pass: at 21 the loop stops.
:::


(C-LC-27)=
## Problem 27


How many times is X printed?

```python
def f(n):
    if n <= 1:
        return
    print("X")
    f(n - 1)
    f(n - 1)

f(4)
```

:::{dropdown} A. 3
✗ Not correct

That counts one call per level; each call makes **two** calls.
:::

:::{dropdown} B. 4
✗ Not correct

f(1) is a base case and prints nothing.
:::

:::{dropdown} C. 7
**✓ Correct**

Level by level: f(4) prints 1, two f(3) print 2, four f(2) print 4; the f(1) calls print nothing. 1 + 2 + 4 = 7.
:::

:::{dropdown} D. 8
✗ Not correct

That's 2³: close, but the levels add up 1 + 2 + 4.
:::

