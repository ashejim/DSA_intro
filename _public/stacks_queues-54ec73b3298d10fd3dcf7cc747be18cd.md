# Stacks, queues, and deques

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Stacks%2C%20queues%2C%20and%20deques) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Stacks_queues_and_deques_worksheet.pdf) · [Answer key (PDF)](../worksheets/Stacks_queues_and_deques_key.pdf)

| ADT | Rule | Add | Remove | Look without removing |
|---|---|---|---|---|
| **Stack** | Last in, first out (**LIFO**) | `push` (top) | `pop` (top) | `peek` (top) |
| **Queue** | First in, first out (**FIFO**) | `enqueue` (back) | `dequeue` (front) | `peek` (front) |
| **Deque** | Both ends | at front or back | at front or back | either end |
| **Priority queue** | Highest priority first | `enqueue` (by priority) | `dequeue` (highest) | `peek` |

**In Python:** a list works as a stack: `append(x)` pushes, `pop()` pops, `items[-1]` peeks.
For a queue, `collections.deque` with `append` and `popleft` is the efficient choice.

**Empty structures:** popping or peeking an empty stack or queue has nothing to return. The ADT
leaves it undefined; Python raises an error (`IndexError` for a list).

**Linked implementations:** a **node** holds the data and a reference (`next`) to the following
node. A **dummy (sentinel) node** is an extra node at the head that holds no real data, so code never
has to special-case an empty list or the first item.

**Unbounded vs bounded:** an array-based stack that may grow is *unbounded*; when its array is full it
allocates a bigger array and copies the items over. A bounded stack has a fixed capacity.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 3.1–3.3 Stack ADT and implementations
- zyBooks 3.4–3.6 Queue ADT and implementations
- zyBooks 3.7 Deque ADT
- zyBooks 3.8 Python list as a stack
- zyBooks 2.11 Dummy nodes
- zyBooks 7.3 Heapsort
:::

Choose an answer, then open it to check.

(A-SQ-01)=
## Problem 1


Why is a stack called a **last-in, first-out** (LIFO) structure?

:::{dropdown} A. The item added most recently is the first one removed
**✓ Correct**

Push and pop both happen at the top, so the newest item leaves first.
:::

:::{dropdown} B. The item added first is the first one removed
✗ Not correct

That's first-in, first-out: a queue.
:::

:::{dropdown} C. Items are removed in sorted order
✗ Not correct

Stacks ignore values; only the order of arrival matters.
:::

:::{dropdown} D. Items can be removed from either end
✗ Not correct

That's a deque.
:::


(A-SQ-02)=
## Problem 2


What is printed?

```python
stack = []
stack.append("A")
stack.append("B")
stack.append("C")
stack.pop()
stack.append("D")
print(stack)
```

:::{dropdown} A. ['A', 'B', 'C', 'D']
✗ Not correct

C was popped before D was pushed.
:::

:::{dropdown} B. ['B', 'C', 'D']
✗ Not correct

`pop()` with no argument removes the **last** item (the top), not the first.
:::

:::{dropdown} C. ['A', 'B', 'D']
**✓ Correct**

`pop()` removes the top item, C; then D is pushed on top.
:::

:::{dropdown} D. ['D', 'A', 'B']
✗ Not correct

`append` adds at the end (the top), not the front.
:::


(A-SQ-03)=
## Problem 3


Which Python list method **pushes** an item onto a stack stored in a list?

:::{dropdown} A. `push(item)`
✗ Not correct

Python lists have no `push` method; that's the ADT's name for the operation.
:::

:::{dropdown} B. `append(item)`
**✓ Correct**

The end of the list is the top of the stack; `append` adds there in constant time.
:::

:::{dropdown} C. `insert(0, item)`
✗ Not correct

That adds at the front, shifting every item: slow, and it makes the front the top.
:::

:::{dropdown} D. `add(item)`
✗ Not correct

`add` is a **set** method.
:::


(A-SQ-04)=
## Problem 4


Items are pushed onto an empty stack in this order: 4, 7, 1, 9. Two `pop` operations follow. Which item is now on **top**?

:::{dropdown} A. 9
✗ Not correct

9 was the first item popped.
:::

:::{dropdown} B. 1
✗ Not correct

1 was the second item popped.
:::

:::{dropdown} C. 4
✗ Not correct

4 is at the bottom; it would leave last.
:::

:::{dropdown} D. 7
**✓ Correct**

The pops remove 9, then 1. The top is now 7.
:::


(A-SQ-05)=
## Problem 5


What happens when code calls `peek` on an **empty** stack or queue?

:::{dropdown} A. It adds an item
✗ Not correct

`peek` never changes the structure.
:::

:::{dropdown} B. It returns 0
✗ Not correct

A stack of strings has no reason to return 0; there's simply nothing there.
:::

:::{dropdown} C. There's nothing to return: the ADT leaves it undefined, and implementations raise an error or return a special value
**✓ Correct**

That's why code checks `is_empty()` first. In Python, `[][-1]` raises `IndexError`.
:::

:::{dropdown} D. It returns the last item that was removed
✗ Not correct

Removed items are gone.
:::


(A-SQ-06)=
## Problem 6


Why does an **unbounded** array-based stack let its array grow when it's full?

:::{dropdown} A. So `push` can always succeed: it allocates a bigger array and copies the items over
**✓ Correct**

A bounded stack would reject the push instead. Growing (often doubling) keeps pushes fast on average.
:::

:::{dropdown} B. To save memory
✗ Not correct

Growing uses **more** memory; the point is never refusing a push.
:::

:::{dropdown} C. To sort the items
✗ Not correct

Growing doesn't reorder anything.
:::

:::{dropdown} D. Because arrays can't hold duplicates
✗ Not correct

Arrays can hold duplicates.
:::


(A-SQ-07)=
## Problem 7


Items are enqueued in this order: 4, 7, 1, 9. Two `dequeue` operations follow. Which item is now at the **front**?

:::{dropdown} A. 4
✗ Not correct

4 was the first item dequeued.
:::

:::{dropdown} B. 7
✗ Not correct

7 was the second item dequeued.
:::

:::{dropdown} C. 9
✗ Not correct

9 is at the back.
:::

:::{dropdown} D. 1
**✓ Correct**

Dequeue removes from the front: 4, then 7. The front is now 1.
:::


(A-SQ-08)=
## Problem 8


What is a **deque**?

:::{dropdown} A. A queue that removes the highest-priority item first
✗ Not correct

That's a priority queue.
:::

:::{dropdown} B. A double-ended queue: items can be added and removed at both the front and the back
**✓ Correct**

Pronounced "deck". It can act as a stack or a queue.
:::

:::{dropdown} C. A queue that can only be removed from
✗ Not correct

No such ADT; a deque supports adding too.
:::

:::{dropdown} D. Another name for "dequeue"
✗ Not correct

Dequeue is an **operation**; a deque is a **structure**.
:::


(A-SQ-09)=
## Problem 9


What is printed?

```python
from collections import deque
d = deque()
d.append(1)
d.appendleft(2)
d.append(3)
d.popleft()
print(list(d))
```

:::{dropdown} A. [1, 2, 3]
✗ Not correct

`appendleft(2)` put 2 at the front, and then it was removed.
:::

:::{dropdown} B. [2, 1]
✗ Not correct

`popleft` removes from the left (front), not the right.
:::

:::{dropdown} C. [1, 3]
**✓ Correct**

After the adds: [2, 1, 3]. `popleft` removes 2 from the front.
:::

:::{dropdown} D. [2, 3]
✗ Not correct

1 is still there; only the front item was removed.
:::


(A-SQ-10)=
## Problem 10


In a **linked-list implementation of a queue**, what does each node hold?

:::{dropdown} A. The data item and its index in an array
✗ Not correct

Linked nodes don't use array positions.
:::

:::{dropdown} B. The whole queue
✗ Not correct

Each node holds one item; the nodes together form the queue.
:::

:::{dropdown} C. Only a reference, no data
✗ Not correct

Then the queue would hold nothing.
:::

:::{dropdown} D. One data item and a reference to the next node
**✓ Correct**

Following the `next` references from the head visits the queue front to back.
:::


(A-SQ-11)=
## Problem 11


Why does a **dummy node** at the head of a linked list simplify its code?

:::{dropdown} A. The list is never truly empty, so inserting or removing the first real item needs no special case
**✓ Correct**

Without it, code must check "is the head `None`?" and update `head` separately.
:::

:::{dropdown} B. It gives direct access to the last node
✗ Not correct

That comes from keeping a `tail` reference.
:::

:::{dropdown} C. It reduces memory use
✗ Not correct

It's an **extra** node, so it uses slightly more.
:::

:::{dropdown} D. It allows random access by index
✗ Not correct

Linked lists are still walked node by node.
:::


(A-SQ-12)=
## Problem 12


What does the **first phase** of heapsort do?

:::{dropdown} A. Splits the array in half
✗ Not correct

That's merge sort.
:::

:::{dropdown} B. Rearranges the array into a max-heap
**✓ Correct**

Phase 1 (heapify) builds a max-heap, so the largest item is at the root. Phase 2 then repeatedly swaps the root to the end and repairs the heap.
:::

:::{dropdown} C. Picks a pivot
✗ Not correct

That's quicksort.
:::

:::{dropdown} D. Sorts the array with insertion sort
✗ Not correct

Heapsort doesn't use insertion sort.
:::


(A-SQ-13)=
## Problem 13

*(Secondary)*


During heapsort's **second phase**, where does the current maximum go each time?

:::{dropdown} A. It stays at the root
✗ Not correct

It's swapped out so the next maximum can rise.
:::

:::{dropdown} B. To the front of the array
✗ Not correct

Heapsort builds the sorted part at the **end**.
:::

:::{dropdown} C. Into a separate output list
✗ Not correct

Heapsort works in place.
:::

:::{dropdown} D. To the end of the unsorted part, which then shrinks by one
**✓ Correct**

Swap the root (max) with the last heap item, shrink the heap, and sift the new root down. The sorted part grows from the right.
:::


(A-SQ-14)=
## Problem 14


Which ADT best fits each task? **Undo** in a text editor, and **print jobs** waiting for a printer.

:::{dropdown} A. Both: stack
✗ Not correct

A stack would make the first print job wait the longest.
:::

:::{dropdown} B. Undo: queue. Print jobs: stack
✗ Not correct

Swapped: a stack would print the newest job first.
:::

:::{dropdown} C. Undo: stack. Print jobs: queue
**✓ Correct**

Undo reverses the **most recent** action first (LIFO); print jobs are served in **arrival** order (FIFO).
:::

:::{dropdown} D. Both: queue
✗ Not correct

A queue would undo your **oldest** action first.
:::


(A-SQ-15)=
## Problem 15

*(Secondary)*


Which operation is **common** to stacks, queues, and deques?

:::{dropdown} A. `push`
✗ Not correct

Stack only.
:::

:::{dropdown} B. Checking whether it is empty
**✓ Correct**

Every container ADT offers an `is_empty` (or length) check; the add/remove operations are named differently for each.
:::

:::{dropdown} C. `dequeue`
✗ Not correct

Queue only.
:::

:::{dropdown} D. `popleft`
✗ Not correct

Python deque only.
:::

