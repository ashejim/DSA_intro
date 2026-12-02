# Lists, tuples, sets, and dicts: what happens?

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Lists%2C%20tuples%2C%20sets%2C%20and%20dicts%3A%20what%20happens%3F) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Lists_tuples_sets_and_dicts_what_happens_worksheet.pdf) · [Answer key (PDF)](../worksheets/Lists_tuples_sets_and_dicts_what_happens_key.pdf)

**One operation, four collections.** Most questions about Python's collections ask what a single line
does. The wrong answers are usually what a *different* collection would do, so learn the differences.

| | list `[1, 2]` | tuple `(1, 2)` | set `{1, 2}` | dict `{"a": 1}` |
|---|---|---|---|---|
| Change it? | yes | **no**: changing raises an error | yes | yes |
| Duplicates? | kept | kept | **dropped**, silently | keys unique: a repeated key **replaces** the value |
| Position `x[0]`? | yes, from 0 | yes, from 0 | **no**: unordered | no: `d[key]` looks up a key |
| Add | `append(x)` (end), `insert(i, x)` | can't | `add(x)` | `d[key] = value` |
| Remove | `pop()` (end), `pop(i)`, `remove(x)` | can't | `remove(x)`, `discard(x)` | `pop(key)`, `del d[key]` |
| Missing item | `IndexError` | `IndexError` | `remove`: `KeyError` | `d[key]`: `KeyError`; `d.get(key)`: `None` |

**Errors are answers too.** If the operation isn't allowed, Python raises an error and nothing changes:
`TypeError` (wrong kind of operation, such as changing a tuple or indexing a set), `AttributeError` (no
such method, such as `append` on a tuple), `IndexError` (position out of range) or `KeyError` (missing
key).

**Looping:** `for x in a_list` gives the items; `for k in a_dict` gives the **keys**;
`a_dict.items()` gives `(key, value)` pairs.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 14.5 Set basics
- zyBooks 14.6 Dictionary basics
- zyBooks 3.8 Using a Python list as a stack
:::

Choose an answer, then open it to check.

(D-CR-01)=
## Problem 1


What is printed?

```python
nums = [3, 1, 2]
nums.append(5)
print(nums)
```

:::{dropdown} A. `[3, 1, 2, 5]`
**✓ Correct**

`append` adds one item at the end and keeps the existing order.
:::

:::{dropdown} B. `[1, 2, 3, 5]`
✗ Not correct

Lists keep the order you gave them; nothing sorts them automatically.
:::

:::{dropdown} C. `[5, 3, 1, 2]`
✗ Not correct

`append` adds to the **end**, not the front.
:::

:::{dropdown} D. `[3, 1, 2]`
✗ Not correct

`append` changes the list in place.
:::


(D-CR-02)=
## Problem 2


What is printed?

```python
nums = [4, 8, 6]
nums.insert(1, 9)
print(nums)
```

:::{dropdown} A. `[9, 4, 8, 6]`
✗ Not correct

Positions start at 0: position 1 is the **second** slot.
:::

:::{dropdown} B. `[4, 9, 8, 6]`
**✓ Correct**

9 goes into index 1, and 8 and 6 each shift one place right.
:::

:::{dropdown} C. `[4, 9, 6]`
✗ Not correct

`insert` doesn't replace; the item at index 1 moves right.
:::

:::{dropdown} D. `[4, 8, 6, 9]`
✗ Not correct

That's `append`. `insert(1, 9)` puts 9 at index 1.
:::


(D-CR-03)=
## Problem 3


What is printed?

```python
stack = [5, 7, 9]
top = stack.pop()
print(top, stack)
```

:::{dropdown} A. `5 [7, 9]`
✗ Not correct

That's a queue removing from the front. `pop()` with no index removes the **last** item.
:::

:::{dropdown} B. `7 [5, 9]`
✗ Not correct

`pop()` takes the end of the list, not the middle.
:::

:::{dropdown} C. `9 [5, 7, 9]`
✗ Not correct

That's *peek* (`stack[-1]`): `pop` also removes the item.
:::

:::{dropdown} D. `9 [5, 7]`
**✓ Correct**

`pop()` removes and returns the last item: a stack's top.
:::


(D-CR-04)=
## Problem 4


What is printed?

```python
nums = [1, 2, 3, 4]
nums.pop(1)
print(nums)
```

:::{dropdown} A. `[2, 3, 4]`
✗ Not correct

`pop(1)` uses a **position**, not a value, and position 1 is the second item. (`remove(1)` would remove the value 1.)
:::

:::{dropdown} B. `[1, 3, 4]`
**✓ Correct**

Index 1 holds 2; it is removed and the later items shift left.
:::

:::{dropdown} C. `[1, 2, 3]`
✗ Not correct

That's `pop()` with no argument, which removes the last item.
:::

:::{dropdown} D. `[1, 2, 4]`
✗ Not correct

That removes index 2. Count from 0: index 1 is the value 2.
:::


(D-CR-05)=
## Problem 5


What is printed?

```python
nums = [1, 2, 2, 3]
nums.append(2)
print(len(nums))
```

:::{dropdown} A. `3`
✗ Not correct

That's how many **different** values there are. A set would drop the copies; a list keeps them.
:::

:::{dropdown} B. `4`
✗ Not correct

`append` always adds an item to a list, even a repeat.
:::

:::{dropdown} C. `5`
**✓ Correct**

Lists keep duplicates: `[1, 2, 2, 3, 2]` has 5 items.
:::

:::{dropdown} D. An error
✗ Not correct

Lists allow duplicate values.
:::


(D-CR-06)=
## Problem 6


What is printed?

```python
nums = [10, 20, 30]
print(nums[-1], nums[0])
```

:::{dropdown} A. `30 10`
**✓ Correct**

Index `-1` counts from the end (the last item); index 0 is the first.
:::

:::{dropdown} B. `10 20`
✗ Not correct

`-1` doesn't mean "one before 0" in order; it means the last item.
:::

:::{dropdown} C. `20 10`
✗ Not correct

`-1` is the last item; `-2` would be 20.
:::

:::{dropdown} D. An IndexError
✗ Not correct

Negative indexes are allowed in Python: they count from the end.
:::


(D-CR-07)=
## Problem 7


What happens?

```python
nums = [10, 20, 30]
print(nums[3])
```

:::{dropdown} A. It prints 30
✗ Not correct

30 is at index 2. Three items have indexes 0, 1, 2.
:::

:::{dropdown} B. It prints `None`
✗ Not correct

Lists don't return `None` for a missing position; they raise an error.
:::

:::{dropdown} C. Python raises an `IndexError`
**✓ Correct**

There is no index 3 in a 3-item list: the last index is `len(nums) - 1`.
:::

:::{dropdown} D. It prints `[]`
✗ Not correct

Indexing returns one item or raises an error; it never returns an empty list.
:::


(D-CR-08)=
## Problem 8


What happens?

```python
point = (1, 2, 3)
point.append(4)
```

:::{dropdown} A. `point` becomes `(1, 2, 3, 4)`
✗ Not correct

That would work for a list. Tuples can't change.
:::

:::{dropdown} B. `point` becomes `[1, 2, 3, 4]`
✗ Not correct

Python never turns a tuple into a list on its own.
:::

:::{dropdown} C. Python raises an `AttributeError`
**✓ Correct**

Tuples are immutable, so they have no `append` method at all.
:::

:::{dropdown} D. Nothing changes and no error
✗ Not correct

Python reports the error rather than silently ignoring it.
:::


(D-CR-09)=
## Problem 9

*(Secondary)*


What is printed?

```python
t = (1, 2)
u = t + (3,)
print(t, u)
```

:::{dropdown} A. `(1, 2, 3) (1, 2, 3)`
✗ Not correct

`t` can't change; `+` builds a **new** tuple and leaves `t` alone.
:::

:::{dropdown} B. `(1, 2) (1, 2, 3)`
**✓ Correct**

`t + (3,)` makes a new tuple. `t` is unchanged; that's immutability.
:::

:::{dropdown} C. An error
✗ Not correct

Tuples can't be changed, but you can build a new one from them.
:::

:::{dropdown} D. `(1, 2) (1, 2, (3,))`
✗ Not correct

`+` joins the items; it doesn't nest one tuple inside the other.
:::


(D-CR-10)=
## Problem 10


What is printed?

```python
s = {4, 7}
s.add(7)
s.add(9)
print(len(s))
```

:::{dropdown} A. `2`
✗ Not correct

9 is new, so it is added.
:::

:::{dropdown} B. `3`
**✓ Correct**

7 is already there, so `add(7)` changes nothing (no error). 9 is new: `{4, 7, 9}`.
:::

:::{dropdown} C. `4`
✗ Not correct

A set never holds two copies of 7.
:::

:::{dropdown} D. An error
✗ Not correct

Adding a value that's already there is silently ignored.
:::


(D-CR-11)=
## Problem 11


What is printed?

```python
ids = [3, 1, 3, 2, 1]
print(len(set(ids)))
```

:::{dropdown} A. `5`
✗ Not correct

That's the list's length. `set()` drops the duplicates.
:::

:::{dropdown} B. `3`
**✓ Correct**

The distinct values are 1, 2 and 3. Turning a list into a set is the quick way to remove duplicates.
:::

:::{dropdown} C. `2`
✗ Not correct

Each value is kept once: 1, 2 and 3 all appear.
:::

:::{dropdown} D. `1`
✗ Not correct

`set()` keeps one copy of **each** value, not one value in total.
:::


(D-CR-12)=
## Problem 12


What is printed?

```python
print([1, 2, 3] == [3, 2, 1], {1, 2, 3} == {3, 2, 1})
```

:::{dropdown} A. `True True`
✗ Not correct

Lists are ordered, so different orders make different lists.
:::

:::{dropdown} B. `True False`
✗ Not correct

It's the other way round: order matters for lists, not for sets.
:::

:::{dropdown} C. `False False`
✗ Not correct

Sets are unordered, so `{1, 2, 3}` and `{3, 2, 1}` are the same set.
:::

:::{dropdown} D. `False True`
**✓ Correct**

Lists compare item by item in order. Sets have no order: same members means equal.
:::


(D-CR-13)=
## Problem 13


What happens?

```python
s = {5, 6, 7}
print(s[0])
```

:::{dropdown} A. It prints 5
✗ Not correct

Sets have no positions, so there is no "first" item to fetch.
:::

:::{dropdown} B. It prints `{5}`
✗ Not correct

Indexing never returns a set.
:::

:::{dropdown} C. Python raises an `IndexError`
✗ Not correct

`IndexError` means a position is out of range. Here, sets don't have positions at all.
:::

:::{dropdown} D. Python raises a `TypeError`
**✓ Correct**

Sets are unordered: they support `in`, `add` and `remove`, but not indexing.
:::


(D-CR-14)=
## Problem 14

*(Secondary)*


What happens?

```python
s = {1, 2, 3}
s.remove(5)
```

:::{dropdown} A. Nothing changes and no error
✗ Not correct

That's `discard(5)`. `remove` insists the value is there.
:::

:::{dropdown} B. `s` becomes `{1, 2}`
✗ Not correct

`remove` doesn't take away some other value when the one you asked for is missing.
:::

:::{dropdown} C. Python raises an `IndexError`
✗ Not correct

Sets have no positions; the missing thing is a member.
:::

:::{dropdown} D. Python raises a `KeyError`
**✓ Correct**

`remove` of a missing value raises `KeyError`. (Adding a value that's already there is the case that's silently ignored.)
:::


(D-CR-15)=
## Problem 15


What is printed?

```python
d = {"a": 1}
d["b"] = 2
d["a"] = 5
print(d)
```

:::{dropdown} A. `{'a': 1, 'b': 2, 'a': 5}`
✗ Not correct

Keys are unique: a dictionary can't hold `'a'` twice.
:::

:::{dropdown} B. `{'a': 1, 'b': 2}`
✗ Not correct

`d["a"] = 5` does change the value: assigning to an existing key replaces it.
:::

:::{dropdown} C. `{'a': 5, 'b': 2}`
**✓ Correct**

New key `'b'` is added; existing key `'a'` gets the new value 5 and keeps its place.
:::

:::{dropdown} D. An error
✗ Not correct

Assigning to an existing key is allowed; it updates the value.
:::


(D-CR-16)=
## Problem 16


What happens?

```python
d = {"x": 3, "y": 4}
print(d["z"])
```

:::{dropdown} A. It prints `None`
✗ Not correct

That's `d.get("z")`. Square brackets raise an error for a missing key.
:::

:::{dropdown} B. It prints 0
✗ Not correct

Dictionaries have no default value unless you ask for one, as in `d.get("z", 0)`.
:::

:::{dropdown} C. Python raises a `KeyError`
**✓ Correct**

`"z"` isn't a key. Use `"z" in d` or `d.get("z")` to check safely.
:::

:::{dropdown} D. Python raises an `IndexError`
✗ Not correct

Dictionaries are looked up by key, not position; the error is `KeyError`.
:::


(D-CR-17)=
## Problem 17


What is printed?

```python
d = {"a": 1, "b": 2}
for k in d:
    print(k)
```

:::{dropdown} A. `a b`
**✓ Correct**

Looping over a dictionary gives its **keys**, in insertion order.
:::

:::{dropdown} B. `1 2`
✗ Not correct

Those are the values. Use `d.values()` to loop over them.
:::

:::{dropdown} C. `a 1 b 2`
✗ Not correct

Use `for k, v in d.items()` to get keys and values together.
:::

:::{dropdown} D. `('a', 1) ('b', 2)`
✗ Not correct

That's `d.items()`. A plain loop gives the keys only.
:::


(D-CR-18)=
## Problem 18


What is printed?

```python
d = {"a": 1, "b": 2}
print(list(d.items()))
```

:::{dropdown} A. `['a', 'b']`
✗ Not correct

That's `list(d)` or `list(d.keys())`.
:::

:::{dropdown} B. `[1, 2]`
✗ Not correct

That's `list(d.values())`.
:::

:::{dropdown} C. `{'a': 1, 'b': 2}`
✗ Not correct

`list(...)` makes a list, not a dictionary.
:::

:::{dropdown} D. `[('a', 1), ('b', 2)]`
**✓ Correct**

`items()` gives each entry as a `(key, value)` tuple: the two parts every dictionary entry stores.
:::


(D-CR-19)=
## Problem 19


A program receives student IDs, some repeated, and only needs to know **which** IDs appeared. Which collection fits best?

:::{dropdown} A. A list
✗ Not correct

A list keeps every repeat, and `in` has to scan it: $O(N)$.
:::

:::{dropdown} B. A tuple
✗ Not correct

A tuple can't grow as IDs arrive, and it keeps repeats too.
:::

:::{dropdown} C. A set
**✓ Correct**

A set keeps each ID once, ignores repeats automatically, and `in` checks are $O(1)$ on average.
:::

:::{dropdown} D. A dict with every value set to `None`
✗ Not correct

That works, but a set does the same job directly.
:::


(D-CR-20)=
## Problem 20

*(Secondary)*


What happens?

```python
places = {}
places[(40, -74)] = "NYC"
places[[51, 0]] = "London"
```

:::{dropdown} A. The second assignment raises a `TypeError`
**✓ Correct**

Dictionary keys must be unchangeable (hashable). A tuple is; a list isn't: `unhashable type: 'list'`.
:::

:::{dropdown} B. The first line with a key fails
✗ Not correct

A tuple can be a key because it can't change.
:::

:::{dropdown} C. Both entries are stored
✗ Not correct

The tuple key works; the list key doesn't.
:::

:::{dropdown} D. The list key is turned into a tuple
✗ Not correct

Python doesn't convert it; it raises an error.
:::

