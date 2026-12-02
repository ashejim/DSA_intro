# Python collections and ADTs

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Python%20collections%20and%20ADTs) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Python_collections_and_ADTs_worksheet.pdf) · [Answer key (PDF)](../worksheets/Python_collections_and_ADTs_key.pdf)

| Python type | Written | Ordered? | Changeable? | Duplicates? | Look up by |
|---|---|---|---|---|---|
| **list** | `[1, 2, 3]` | yes | yes (*mutable*) | yes | position |
| **tuple** | `(1, 2, 3)` | yes | **no** (*immutable*) | yes | position |
| **set** | `{1, 2, 3}` | no | yes | **no** | membership (`in`) |
| **dict** | `{"a": 1}` | keeps insertion order | yes | keys unique | **key** |

**Names, not copies.** `b = a` makes `b` a second name for the **same** list: changing it through
either name changes it for both. `a.copy()`, `list(a)` and slicing `a[:]` make a **new** list.

**Records.** A *record* (a struct, or a class with fixed fields such as `name`, `id`, `gpa`) stores
several named sub-items about one thing. A *dictionary* also maps names to values, but its keys can be
anything and can change at run time.

**Abstract data types.** An ADT describes **what** operations do, not **how** they're implemented.
That lets programmers use a structure without knowing its insides (*abstraction*); keeping those
insides out of reach is *information hiding* (or *encapsulation*).

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 1.5 Abstract data types
- zyBooks 8.3 Python sets
- zyBooks 14.5 Sets
- zyBooks 14.6 Dictionaries
- zyBooks 19.6 List slicing
:::

Choose an answer, then open it to check.

(D-PC-01)=
## Problem 1


What is printed?

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

:::{dropdown} A. [1, 2, 3]
✗ Not correct

`b = a` doesn't copy the list; both names refer to the same list.
:::

:::{dropdown} B. [1, 2, 3, 4]
**✓ Correct**

`a` and `b` are two names for **one** list, so the change shows through both.
:::

:::{dropdown} C. [4]
✗ Not correct

`append` adds to the existing items.
:::

:::{dropdown} D. An error
✗ Not correct

Changing a list through a second name is allowed.
:::


(D-PC-02)=
## Problem 2


What is printed?

```python
a = [1, 2, 3]
b = a.copy()
c = a[:]
b.append(4)
c.append(5)
print(a)
```

:::{dropdown} A. [1, 2, 3, 4]
✗ Not correct

`b` is a copy, not an alias.
:::

:::{dropdown} B. [1, 2, 3, 4, 5]
✗ Not correct

That would be true if `b` and `c` were just other names for `a`.
:::

:::{dropdown} C. [1, 2, 3]
**✓ Correct**

`a.copy()` and `a[:]` both make **new** lists; changing them leaves `a` alone.
:::

:::{dropdown} D. [1, 2, 3, 5]
✗ Not correct

A slice `a[:]` makes a new list too.
:::


(D-PC-03)=
## Problem 3


Which operation creates a **new list** holding some of another list's items?

:::{dropdown} A. `my_list.sort()`
✗ Not correct

That rearranges the existing list in place and returns `None`.
:::

:::{dropdown} B. `my_list[2]`
✗ Not correct

That returns **one item**, not a list.
:::

:::{dropdown} C. `my_list.pop()`
✗ Not correct

That removes an item from the existing list.
:::

:::{dropdown} D. `my_list[2:5]`
**✓ Correct**

A slice copies the chosen items into a new list; the original is unchanged.
:::


(D-PC-04)=
## Problem 4


What is printed?

```python
s = {3, 5, 7}
s.add(5)
print(len(s))
```

:::{dropdown} A. 3
**✓ Correct**

A set holds each value once. 5 is already there, so `add(5)` changes nothing.
:::

:::{dropdown} B. 4
✗ Not correct

Sets ignore duplicates.
:::

:::{dropdown} C. An error, because 5 is already in the set
✗ Not correct

`add` never raises an error for a duplicate; it just does nothing.
:::

:::{dropdown} D. 2
✗ Not correct

Nothing is removed.
:::


(D-PC-05)=
## Problem 5


What is printed?

```python
print({1, 2, 3} == {3, 2, 1}, {1, 1, 2} == {1, 2})
```

:::{dropdown} A. False True
✗ Not correct

Order doesn't matter for sets.
:::

:::{dropdown} B. True True
**✓ Correct**

Sets have no order, so `{1, 2, 3}` and `{3, 2, 1}` are equal; and `{1, 1, 2}` is just `{1, 2}` (duplicates dropped).
:::

:::{dropdown} C. True False
✗ Not correct

The duplicate 1 disappears when the set is built.
:::

:::{dropdown} D. False False
✗ Not correct

Both comparisons are equal sets.
:::


(D-PC-06)=
## Problem 6


What happens?

```python
point = (3, 4)
point[0] = 10
```

:::{dropdown} A. Python raises a `TypeError`
**✓ Correct**

Tuples are **immutable**: their items can't be reassigned. Use a list if it needs to change.
:::

:::{dropdown} B. `point` becomes `(10, 4)`
✗ Not correct

That would work for a **list**. Tuples can't be changed.
:::

:::{dropdown} C. `point` becomes `(10, 3, 4)`
✗ Not correct

Assignment doesn't insert, and tuples can't change anyway.
:::

:::{dropdown} D. Nothing happens
✗ Not correct

Python reports the error.
:::


(D-PC-07)=
## Problem 7


How does a **list** differ from a **tuple** in Python?

:::{dropdown} A. A tuple can hold duplicates; a list can't
✗ Not correct

Both can hold duplicates.
:::

:::{dropdown} B. A list is ordered; a tuple is not
✗ Not correct

Both keep their order.
:::

:::{dropdown} C. A list is mutable (can change after it's made); a tuple is immutable
**✓ Correct**

Both are ordered and allow duplicates; only lists can be changed.
:::

:::{dropdown} D. A list can only hold numbers
✗ Not correct

Both can hold any type, even mixed.
:::


(D-PC-08)=
## Problem 8


What two things does each entry in a **dictionary** store?

:::{dropdown} A. A value and a count
✗ Not correct

A counter dictionary may store counts as values, but in general it's key → value.
:::

:::{dropdown} B. A value and its position
✗ Not correct

That describes a list.
:::

:::{dropdown} C. Two values of the same type
✗ Not correct

Keys and values can be different types.
:::

:::{dropdown} D. A key and its value
**✓ Correct**

You look up a value by its key: `ages["Ana"]`.
:::


(D-PC-09)=
## Problem 9


What is printed?

```python
ages = {"Ana": 31, "Ben": 27}
print(ages.get("Cy"), "Ben" in ages)
```

:::{dropdown} A. None False
✗ Not correct

"Ben" is a key.
:::

:::{dropdown} B. KeyError
✗ Not correct

`get` doesn't raise; square brackets would.
:::

:::{dropdown} C. 0 True
✗ Not correct

`get` returns `None` unless you give a default, like `get("Cy", 0)`.
:::

:::{dropdown} D. None True
**✓ Correct**

`get` returns `None` for a missing key (where `ages["Cy"]` would raise `KeyError`); `in` checks the **keys**.
:::


(D-PC-10)=
## Problem 10


A program stores, for each student, a **fixed set of named fields**: name, ID, and GPA. Which data structure is designed for this?

*A dictionary could also do it; the question is which structure is *designed* for a fixed set of named fields.*

:::{dropdown} A. An array
✗ Not correct

Array items are found by position, not by name.
:::

:::{dropdown} B. A record (struct, or a class with those fields)
**✓ Correct**

A record bundles a fixed set of named sub-items about one thing.
:::

:::{dropdown} C. A linked list
✗ Not correct

A linked list holds a sequence of items, not named fields.
:::

:::{dropdown} D. A stack
✗ Not correct

A stack controls the order of removal; its items aren't named.
:::


(D-PC-11)=
## Problem 11


What do abstract data types let programmers do?

:::{dropdown} A. Make every operation run in constant time
✗ Not correct

ADTs say what operations do, not how fast.
:::

:::{dropdown} B. Write programs that depend on a structure's internal details
✗ Not correct

That's exactly what ADTs help you avoid.
:::

:::{dropdown} C. Use a data structure through its operations without knowing how it is implemented
**✓ Correct**

You can use a queue's `enqueue` and `dequeue` whether it's built on a list, a linked list, or an array — and the implementation can change without breaking your code.
:::

:::{dropdown} D. Avoid using data structures at all
✗ Not correct

ADTs describe data structures; they don't replace them.
:::


(D-PC-12)=
## Problem 12


Which idea means describing a data type by **what its operations do**, leaving out **how** they're done?

*Hiding the "how" from other code is called information hiding (or encapsulation).*

:::{dropdown} A. Abstraction
**✓ Correct**

An ADT is an abstraction: operations and their behaviour, with no commitment to an implementation.
:::

:::{dropdown} B. Robustness
✗ Not correct

Robustness means handling bad input gracefully.
:::

:::{dropdown} C. Efficiency
✗ Not correct

Efficiency is about time and memory — something abstraction deliberately leaves out.
:::

:::{dropdown} D. Removal
✗ Not correct

Removal is an operation, not a principle.
:::


(D-PC-13)=
## Problem 13

*(Secondary)*


What is the difference between **abstraction** and **information hiding**?

:::{dropdown} A. Abstraction describes what something does; information hiding keeps the how out of reach of other code
**✓ Correct**

Two sides of one design: decide what to expose (abstraction), then prevent outside code from depending on the rest (information hiding).
:::

:::{dropdown} B. They are unrelated
✗ Not correct

They work together.
:::

:::{dropdown} C. Information hiding means encrypting the data
✗ Not correct

It's about code structure, not encryption.
:::

:::{dropdown} D. Abstraction means hiding variable names
✗ Not correct

It's about describing behaviour, not renaming things.
:::

