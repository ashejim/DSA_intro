# Arrays and linked lists

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Arrays%20and%20linked%20lists) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Arrays_and_linked_lists_worksheet.pdf) · [Answer key (PDF)](../worksheets/Arrays_and_linked_lists_key.pdf)

**Array-based list** (Python's `list`): items sit side by side in numbered slots.

- reading `items[i]` is $\mathcal{O}(1)$;
- inserting or removing in the **middle** shifts every later item: $\mathcal{O}(N)$;
- a **static** array has a fixed size; a **dynamic** array grows when it's full by allocating a bigger
  array (often double the size) and copying the items over. Most appends need no copying, so appending
  is $\mathcal{O}(1)$ on average.

**Linked list**: each **node** holds data and a reference to the next node (`next`); a **doubly**
linked list also links back (`prev`). A **circular** list's last node points back to the first.

- reaching position `i` means following `i` links: $\mathcal{O}(N)$;
- inserting or removing **at a known node** only changes a few links: $\mathcal{O}(1)$;
- removing the first node: `head = head.next`.

A **positional list** lets you insert, remove or replace items **relative to a position** (a node you
already hold), rather than by index number.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 2.2–2.4 Singly-linked lists
- zyBooks 2.5–2.7 Doubly-linked lists
- zyBooks 2.8 Circular lists
- zyBooks 2.13 Array-based lists
:::

Choose an answer, then open it to check.

(P-LI-01)=
## Problem 1


What is printed?

```python
roll = ["Ana", "Ben", "Cy", "Dee"]
roll.insert(2, "Eve")
print(roll)
```

:::{dropdown} A. ['Ana', 'Ben', 'Cy', 'Dee', 'Eve']
✗ Not correct

That's `append`.
:::

:::{dropdown} B. ['Ana', 'Eve', 'Ben', 'Cy', 'Dee']
✗ Not correct

Positions count from 0, so position 2 is the third slot.
:::

:::{dropdown} C. ['Ana', 'Ben', 'Eve', 'Dee']
✗ Not correct

Insert doesn't replace: Cy moves over, it isn't lost.
:::

:::{dropdown} D. ['Ana', 'Ben', 'Eve', 'Cy', 'Dee']
**✓ Correct**

`insert(2, …)` puts Eve at position 2; Cy and Dee each shift one slot right.
:::


(P-LI-02)=
## Problem 2


Inserting a new item at position 2 of an array-based list with $N$ items. What must happen to the items after position 2?

:::{dropdown} A. Each moves one slot to the right, to open a gap
**✓ Correct**

That shifting is why inserting in the middle is $\mathcal{O}(N)$.
:::

:::{dropdown} B. They are deleted
✗ Not correct

Nothing is lost; they move.
:::

:::{dropdown} C. They are copied into a stack and put back
✗ Not correct

An unnecessary detour; they simply shift.
:::

:::{dropdown} D. Nothing; the new item replaces the one at position 2
✗ Not correct

That's assignment (`items[2] = x`), not insertion.
:::


(P-LI-03)=
## Problem 3


Why is a **dynamic** array more practical than a **static** array when new items keep arriving?

:::{dropdown} A. It never needs to copy items
✗ Not correct

It does copy — just rarely.
:::

:::{dropdown} B. It grows automatically when full, so adding never fails, and most appends are still constant time
**✓ Correct**

When full, it allocates a bigger array (often double) and copies the items. That's rare, so appends average $\mathcal{O}(1)$.
:::

:::{dropdown} C. It uses less memory
✗ Not correct

It often holds spare capacity, so it may use more.
:::

:::{dropdown} D. It keeps items sorted
✗ Not correct

Growing doesn't change order.
:::


(P-LI-04)=
## Problem 4


A dynamic array of capacity 4 doubles when it is full. How many times does it **grow** while 10 items are appended?

:::{dropdown} A. 2
**✓ Correct**

Capacity 4 → 8 (at item 5) → 16 (at item 9). Two growths for 10 items.
:::

:::{dropdown} B. 10
✗ Not correct

It grows only when it's full, not on every append.
:::

:::{dropdown} C. 6
✗ Not correct

Doubling means far fewer growths than items.
:::

:::{dropdown} D. 1
✗ Not correct

After growing to 8, the 9th item needs more room again.
:::


(P-LI-05)=
## Problem 5


What is printed?

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

a = Node("A"); b = Node("B"); c = Node("C")
a.next = b; b.next = c
head = a

head = head.next          # remove the first node

node = head
while node:
    print(node.data, end=" ")
    node = node.next
```

:::{dropdown} A. A C
✗ Not correct

That would remove the **middle** node.
:::

:::{dropdown} B. A B C
✗ Not correct

The head moved past A.
:::

:::{dropdown} C. B C
**✓ Correct**

`head = head.next` makes the second node the new head; the old first node is no longer reachable.
:::

:::{dropdown} D. C
✗ Not correct

Only one link was followed.
:::


(P-LI-06)=
## Problem 6


To insert `new` **after** node `cur` in a singly linked list, which order of steps is correct?

:::{dropdown} A. `cur = new`
✗ Not correct

That only changes a local variable; the list is untouched.
:::

:::{dropdown} B. `cur.next = new`, then `new.next = cur.next`
✗ Not correct

After the first step, `cur.next` **is** `new`, so the second makes `new` point to itself and the rest of the list is lost.
:::

:::{dropdown} C. `new.next = cur`, then `cur.next = new`
✗ Not correct

That creates a two-node loop.
:::

:::{dropdown} D. `new.next = cur.next`, then `cur.next = new`
**✓ Correct**

Point the new node at the rest of the list first; then link it in. Done the other way round, the rest of the list is lost.
:::


(P-LI-07)=
## Problem 7


How long does it take to reach the item at position $i$ of a linked list?

:::{dropdown} A. $\mathcal{O}(1)$, like an array
✗ Not correct

Arrays compute an address from the index; linked lists can't.
:::

:::{dropdown} B. $\mathcal{O}(i)$ — follow $i$ `next` links from the head (up to $\mathcal{O}(N)$)
**✓ Correct**

Linked lists have no index arithmetic; you walk to the position.
:::

:::{dropdown} C. $\mathcal{O}(\log N)$
✗ Not correct

Nothing halves the search.
:::

:::{dropdown} D. It depends on the size of the data
✗ Not correct

It depends on the position, not the size of each item.
:::


(P-LI-08)=
## Problem 8


After removing the middle node, what is printed?

```python
class DNode:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

n10, n20, n30 = DNode(10), DNode(20), DNode(30)
n10.next, n20.prev = n20, n10
n20.next, n30.prev = n30, n20

# remove n20
n10.next = n30
n30.prev = n10

print(n10.next.data, n30.prev.data)
```

:::{dropdown} A. 30 20
✗ Not correct

`n30.prev` was updated too.
:::

:::{dropdown} B. 20 20
✗ Not correct

Both links were redirected past 20.
:::

:::{dropdown} C. 30 10
**✓ Correct**

Removing a node from a doubly linked list links its neighbours to each other in **both** directions.
:::

:::{dropdown} D. None None
✗ Not correct

The neighbours now point to each other, not to nothing.
:::


(P-LI-09)=
## Problem 9


A doubly linked list is 10 ⇄ 20 ⇄ 30 ⇄ 40. After removing 30, what are the **next** of 20 and the **prev** of 40?

:::{dropdown} A. 20's next is 40; 40's prev is 20
**✓ Correct**

The neighbours of the removed node are linked to each other both ways.
:::

:::{dropdown} B. 20's next is 30; 40's prev is 30
✗ Not correct

30 has been removed; nothing should point to it.
:::

:::{dropdown} C. 20's next is None; 40's prev is None
✗ Not correct

That would cut the list in two.
:::

:::{dropdown} D. 20's next is 40; 40's prev is 30
✗ Not correct

Only half the fix: the backward link must be updated too.
:::


(P-LI-10)=
## Problem 10


A turn-based game passes the turn around players in a circle, like a circular list. What is printed?

```python
players = ["Ana", "Ben", "Cy"]
turn = 0
for _ in range(5):
    print(players[turn], end=" ")
    turn = (turn + 1) % len(players)
```

:::{dropdown} A. Ana Ben Cy Cy Cy
✗ Not correct

`% len(players)` wraps the index back to 0.
:::

:::{dropdown} B. Ana Ben Cy
✗ Not correct

The loop runs 5 times and wraps around.
:::

:::{dropdown} C. Ana Ben Cy Ana Ben
**✓ Correct**

After the last player, the turn wraps back to the first — the same idea as a circular list's last node pointing to the head.
:::

:::{dropdown} D. An IndexError
✗ Not correct

The `%` keeps the index in range.
:::


(P-LI-11)=
## Problem 11


Why is a **circular** linked list a natural fit for a repeating process, such as giving each running program a turn on the CPU?

:::{dropdown} A. After the last item it continues with the first, with no special case for wrapping around
**✓ Correct**

The last node's `next` is the head, so the cycle repeats naturally.
:::

:::{dropdown} B. It sorts the items automatically
✗ Not correct

Circularity doesn't sort anything.
:::

:::{dropdown} C. It uses less memory than an ordinary linked list
✗ Not correct

It's the same nodes with one extra link.
:::

:::{dropdown} D. It allows access by index in constant time
✗ Not correct

It's still walked node by node.
:::


(P-LI-12)=
## Problem 12


How does a **positional list** insert a new element?

:::{dropdown} A. By index number, shifting later items
✗ Not correct

That's an array-based list.
:::

:::{dropdown} B. Relative to a position (a node) you already hold: before or after it
**✓ Correct**

That's what makes it fast — no searching or shifting, just relinking around that node.
:::

:::{dropdown} C. By sorting the list after each insert
✗ Not correct

Positional lists don't sort.
:::

:::{dropdown} D. Only at the end
✗ Not correct

That's `append`; a positional list can insert anywhere it holds a position.
:::


(P-LI-13)=
## Problem 13


Print jobs must be handled in the order they arrive, and new jobs are added at the end. Which structure fits best?

:::{dropdown} A. A stack
✗ Not correct

A stack would print the newest job first.
:::

:::{dropdown} B. A static array that fixes the number of jobs
✗ Not correct

A fixed size caps the queue; arrival order also needs shifting or wraparound.
:::

:::{dropdown} C. A hash table
✗ Not correct

Fast lookup by key, but no arrival order.
:::

:::{dropdown} D. A singly linked list with head and tail references, used as a queue
**✓ Correct**

Add at the tail, remove at the head — both $\mathcal{O}(1)$, first in, first out.
:::

