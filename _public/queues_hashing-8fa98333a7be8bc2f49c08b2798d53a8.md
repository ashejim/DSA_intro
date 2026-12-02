# Queues in code and hash-table costs

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Queues%20in%20code%20and%20hash-table%20costs) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Queues_in_code_and_hash_table_costs_worksheet.pdf) · [Answer key (PDF)](../worksheets/Queues_in_code_and_hash_table_costs_key.pdf)

**ADT vs implementation.** An *abstract data type* (ADT) says **what** operations do: a queue adds at
the back (`enqueue`) and removes from the front (`dequeue`), first in, first out. An *implementation*
is code that does it **some particular way**: with a Python list, a linked list, or a fixed-size array.
Assessment questions sometimes call a class "a queue ADT"; strictly, the class is an implementation of
the queue ADT.

**Array-based queue.** A fixed-size array holds the items; `front_index` is where the front item sits
and `length` is how many items there are:

- front item: position `front_index`
- back item: position `front_index + length - 1`
- *(secondary)* when the queue **wraps around** the end of the array, positions are taken
  `% capacity`: the back is at `(front_index + length - 1) % capacity`.

**Hash tables** (Python's `dict` and `set` are hash tables). A hash function turns a key into a bucket
number, often `key % table_size`. Two keys landing in the same bucket is a **collision**.

| Operation | Average case | Worst case |
|---|---|---|
| Insert, look up, or remove a key | $\mathcal{O}(1)$ | $\mathcal{O}(N)$, when many keys collide in one bucket |

On the assessments, "the" runtime of a hash-table insert means the **average** case, $\mathcal{O}(1)$.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 3.5 Queue ADT
- zyBooks 3.6 Array-based queues
- zyBooks 4.2 Hash tables
- zyBooks 4.3 Chaining
:::

Choose an answer, then open it to check.

(L-QH-01)=
## Problem 1


What is printed?

```python
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        return self.items.pop(0)

    def is_empty(self):
        return len(self.items) == 0

q = Queue()
q.enqueue(5)
q.enqueue(8)
q.enqueue(2)
print(q.dequeue(), q.dequeue())
```

:::{dropdown} A. 2 8
✗ Not correct

That's last in, first out — a stack. A queue removes from the **front**.
:::

:::{dropdown} B. 8 2
✗ Not correct

`pop(0)` removes position 0, the front: 5.
:::

:::{dropdown} C. 5 2
✗ Not correct

After 5 leaves, 8 is at the front.
:::

:::{dropdown} D. 5 8
**✓ Correct**

First in, first out: 5 was added first, so it leaves first, then 8.
:::


(L-QH-02)=
## Problem 2


In this class, which line removes the **front** item?

```python
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        return self.items.pop(0)

    def is_empty(self):
        return len(self.items) == 0
```

:::{dropdown} A. `self.items.append(item)`
✗ Not correct

That adds at the back: `enqueue`.
:::

:::{dropdown} B. `self.items = []`
✗ Not correct

That creates the empty list when the queue is made.
:::

:::{dropdown} C. `return self.items.pop(0)`
**✓ Correct**

`pop(0)` removes and returns position 0, the front of the queue.
:::

:::{dropdown} D. `return len(self.items) == 0`
✗ Not correct

That checks whether the queue is empty.
:::


(L-QH-03)=
## Problem 3


Which description of this class is most accurate?

```python
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        return self.items.pop(0)

    def is_empty(self):
        return len(self.items) == 0
```

:::{dropdown} A. It is an implementation of the queue ADT, using a Python list
**✓ Correct**

The ADT is the idea (enqueue at the back, dequeue from the front); this class is one way to build it.
:::

:::{dropdown} B. It is the queue ADT itself
✗ Not correct

An ADT is the specification of the operations; any class with code is an implementation of it. (Assessments sometimes blur the two.)
:::

:::{dropdown} C. It is a stack, because it uses a list
✗ Not correct

A list can implement either; this one removes from the front, so it behaves as a queue.
:::

:::{dropdown} D. It is a hash table
✗ Not correct

Items are kept in order in a list; nothing is hashed.
:::


(L-QH-04)=
## Problem 4

*(Secondary)*


Why can this `dequeue` become slow for a very long queue, and what is the usual fix?

```python
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        return self.items.pop(0)

    def is_empty(self):
        return len(self.items) == 0
```

:::{dropdown} A. `append` is slow; use `insert(0, item)` instead
✗ Not correct

`append` is fast (constant time on average); `insert(0, …)` would be the slow one.
:::

:::{dropdown} B. `pop(0)` shifts every remaining item left, $\mathcal{O}(N)$; use `collections.deque` and `popleft()`, which is $\mathcal{O}(1)$
**✓ Correct**

A `deque` is built to add and remove at both ends in constant time.
:::

:::{dropdown} C. Lists can't hold more than 1,000 items
✗ Not correct

There's no such limit.
:::

:::{dropdown} D. `len()` is $\mathcal{O}(N)$
✗ Not correct

`len()` of a list is constant time.
:::


(L-QH-05)=
## Problem 5


An array-based queue uses the array `[8, 3, 6, 9, 4]` with `front_index` = 1 and `length` = 3. Which item is at the **back**?

:::{dropdown} A. 4
✗ Not correct

That's the last position of the **array**, but the queue holds only 3 items.
:::

:::{dropdown} B. 9
**✓ Correct**

The queue holds positions 1, 2, 3 (items 3, 6, 9). The back is at `front_index + length - 1` = 3: item 9.
:::

:::{dropdown} C. 6
✗ Not correct

That's the middle item of the queue.
:::

:::{dropdown} D. 3
✗ Not correct

That's the **front** item, at `front_index`.
:::


(L-QH-06)=
## Problem 6


Same queue: array `[8, 3, 6, 9, 4]`, `front_index` = 1, `length` = 3. Which item is **dequeued** next?

:::{dropdown} A. 8
✗ Not correct

Position 0 isn't part of the queue: the front is at position 1.
:::

:::{dropdown} B. 3
**✓ Correct**

Dequeue removes the front item, at `front_index` = 1.
:::

:::{dropdown} C. 9
✗ Not correct

That's the back; it leaves last.
:::

:::{dropdown} D. 4
✗ Not correct

Position 4 isn't part of the queue.
:::


(L-QH-07)=
## Problem 7

*(Secondary)*


An array-based queue with capacity 5 has `front_index` = 3 and `length` = 4, so it **wraps around** the end of the array. At which array position is the **back** item?

:::{dropdown} A. 6
✗ Not correct

There's no position 6 in a 5-slot array; positions wrap around with `% 5`.
:::

:::{dropdown} B. 1
**✓ Correct**

The items sit at positions 3, 4, 0, 1. Back = `(3 + 4 - 1) % 5` = 1.
:::

:::{dropdown} C. 4
✗ Not correct

The queue continues past the end of the array, back to the start.
:::

:::{dropdown} D. 2
✗ Not correct

That would be one past the back — where the next item would be enqueued.
:::


(L-QH-08)=
## Problem 8

*(Secondary)*


Capacity 5, `front_index` = 1, `length` = 3. At which position does the next **enqueued** item go?

:::{dropdown} A. 3
✗ Not correct

Position 3 already holds the back item.
:::

:::{dropdown} B. 4
**✓ Correct**

The next free spot is right after the back: `(front_index + length) % capacity` = 4.
:::

:::{dropdown} C. 0
✗ Not correct

That would be the case only if position 4 were already used.
:::

:::{dropdown} D. 1
✗ Not correct

That's the front.
:::


(L-QH-09)=
## Problem 9


A hash table has 10 buckets and uses `key % 10`. Which bucket does the key 47 go into?

:::{dropdown} A. 4
✗ Not correct

That's `47 // 10`, the tens digit.
:::

:::{dropdown} B. 7
**✓ Correct**

47 divided by 10 leaves remainder 7.
:::

:::{dropdown} C. 47
✗ Not correct

There are only 10 buckets, numbered 0–9.
:::

:::{dropdown} D. 0
✗ Not correct

Only keys ending in 0 go to bucket 0.
:::


(L-QH-10)=
## Problem 10


Same table (10 buckets, `key % 10`). Which pair of keys **collides**?

:::{dropdown} A. 32 and 72
**✓ Correct**

Both leave remainder 2, so both map to bucket 2: a collision.
:::

:::{dropdown} B. 32 and 33
✗ Not correct

Buckets 2 and 3 — different.
:::

:::{dropdown} C. 32 and 23
✗ Not correct

Buckets 2 and 3 — different (same digits, different order).
:::

:::{dropdown} D. 10 and 11
✗ Not correct

Buckets 0 and 1 — different.
:::


(L-QH-11)=
## Problem 11


What is the **average-case** runtime of inserting a new key into a hash table (such as a Python `dict`)?

:::{dropdown} A. $\mathcal{O}(N^2)$
✗ Not correct

No hash-table operation is quadratic.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$
✗ Not correct

That's a balanced search tree or binary search.
:::

:::{dropdown} C. $\mathcal{O}(N)$
✗ Not correct

That's the **worst** case, when most keys collide in one bucket.
:::

:::{dropdown} D. $\mathcal{O}(1)$
**✓ Correct**

The hash function jumps straight to a bucket that usually holds very few keys.
:::


(L-QH-12)=
## Problem 12


When does a hash-table lookup take $\mathcal{O}(N)$ time?

:::{dropdown} A. Whenever the table has more than 100 keys
✗ Not correct

Size alone doesn't matter; tables grow to keep buckets short.
:::

:::{dropdown} B. When the key is a string
✗ Not correct

Strings hash fine; the cost depends on collisions, not the key type.
:::

:::{dropdown} C. When many keys collide in the same bucket, so that bucket must be searched item by item
**✓ Correct**

A bad hash function (or bad luck) can put most keys in one bucket — then a lookup is a linear search.
:::

:::{dropdown} D. Never; hash tables are always $\mathcal{O}(1)$
✗ Not correct

That's the average case, not a guarantee.
:::


(L-QH-13)=
## Problem 13


With $N$ names, how do the average costs of `"Cy" in names_list` and `"Cy" in names_set` compare?

```python
names_list = ["Ana", "Ben", "Cy"]
names_set = {"Ana", "Ben", "Cy"}
```

:::{dropdown} A. Both $\mathcal{O}(1)$
✗ Not correct

`in` on a **list** checks items one by one.
:::

:::{dropdown} B. List $\mathcal{O}(N)$, set $\mathcal{O}(1)$
**✓ Correct**

A list is scanned; a set is a hash table, so `in` jumps to the right bucket.
:::

:::{dropdown} C. List $\mathcal{O}(1)$, set $\mathcal{O}(N)$
✗ Not correct

Swapped.
:::

:::{dropdown} D. Both $\mathcal{O}(\log N)$
✗ Not correct

Neither halves the search.
:::


(L-QH-14)=
## Problem 14

*(Secondary)*


With **chaining**, keys 12, 22 and 32 are inserted into a 10-bucket table using `key % 10`. What does bucket 2 hold?

:::{dropdown} A. [32]
✗ Not correct

Chaining keeps **every** key that lands in the bucket; nothing is overwritten.
:::

:::{dropdown} B. []
✗ Not correct

All three keys map to bucket 2.
:::

:::{dropdown} C. [12]
✗ Not correct

The later keys aren't dropped; they're added to the chain.
:::

:::{dropdown} D. [12, 22, 32]
**✓ Correct**

All three leave remainder 2; chaining stores them in a list in that bucket.
:::

