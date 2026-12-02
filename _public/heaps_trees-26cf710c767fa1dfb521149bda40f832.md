# Heaps, trees, and priority queues

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Heaps%2C%20trees%2C%20and%20priority%20queues) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Heaps_trees_and_priority_queues_worksheet.pdf) · [Answer key (PDF)](../worksheets/Heaps_trees_and_priority_queues_key.pdf)

**Binary trees.** Each node has at most two children. A tree is **complete** if every level is full
except possibly the last, which fills from the left. It is **full** if every node has 0 or 2 children.

| Structure | Ordering rule | Good for |
|---|---|---|
| **Max-heap** | complete tree; every node ≥ its children | finding the maximum fast |
| **Min-heap** | complete tree; every node ≤ its children | finding the minimum fast |
| **Binary search tree (BST)** | left subtree < node < right subtree | searching for any value |
| **AVL tree** | a BST that rebalances itself after inserts and removals | searching in $\mathcal{O}(\log N)$ guaranteed |

**A heap is stored in an array**, level by level, left to right. For the item at index `i`
(counting from 0): children at `2*i + 1` and `2*i + 2`, parent at `(i - 1) // 2`.

**Priority queue:** `dequeue` removes the highest-priority item; `peek` returns it without removing it.
A heap is the usual implementation: both `enqueue` and `dequeue` take $\mathcal{O}(\log N)$.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 5.1–5.2 Binary trees
- zyBooks 5.3 Binary search trees
- zyBooks 7.1 Max-heap
- zyBooks 7.2 Heaps using arrays
- zyBooks 7.4 Priority queue ADT
:::

Choose an answer, then open it to check.

(D-HT-01)=
## Problem 1


What is a **max-heap**?

:::{dropdown} A. A binary tree with left < node < right
✗ Not correct

That's a binary search tree.
:::

:::{dropdown} B. A complete binary tree in which every node is greater than or equal to its children
**✓ Correct**

Both parts matter: the **shape** (complete) and the **order** (parent ≥ children). The maximum is always at the root.
:::

:::{dropdown} C. Any balanced binary tree
✗ Not correct

Balance alone says nothing about order.
:::

:::{dropdown} D. A sorted array
✗ Not correct

A sorted array (descending) happens to be a max-heap, but most max-heaps aren't sorted.
:::


(D-HT-02)=
## Problem 2


Which structure keeps every node's key **less than or equal to its children's** keys?

:::{dropdown} A. AVL tree
✗ Not correct

An AVL tree is a self-balancing BST.
:::

:::{dropdown} B. Max-heap
✗ Not correct

That's the opposite rule: parent ≥ children.
:::

:::{dropdown} C. Binary search tree
✗ Not correct

A BST compares a node with its whole left and right subtrees, not just its children.
:::

:::{dropdown} D. Min-heap
**✓ Correct**

The smallest key is always at the root.
:::


(D-HT-03)=
## Problem 3


What is the difference between a **binary search tree** and a **heap**?

:::{dropdown} A. A BST orders left < node < right, for searching; a heap only orders each parent against its children
**✓ Correct**

That's why a heap finds its max (or min) instantly but can't search for an arbitrary value quickly, while a BST can.
:::

:::{dropdown} B. A BST is stored in an array; a heap is not
✗ Not correct

It's usually the other way around: heaps are stored in arrays.
:::

:::{dropdown} C. A heap can have more than two children per node
✗ Not correct

Both are binary trees here.
:::

:::{dropdown} D. There is no difference
✗ Not correct

Their ordering rules differ.
:::


(D-HT-04)=
## Problem 4


A max-heap is stored in an array (index 0 is the root). What are the indexes of the **children** of the item at index 2?

:::{dropdown} A. 3 and 4
✗ Not correct

Those are the children of index 1.
:::

:::{dropdown} B. 4 and 5
✗ Not correct

Off by one: use `2*i + 1` and `2*i + 2`.
:::

:::{dropdown} C. 5 and 6
**✓ Correct**

Children of `i` are at `2*i + 1` and `2*i + 2`: 5 and 6.
:::

:::{dropdown} D. 0 and 1
✗ Not correct

Index 0 is the root, the ancestor of every item.
:::


(D-HT-05)=
## Problem 5


Which array is a valid **max-heap**?

:::{dropdown} A. [9, 7, 8, 3, 5, 10]
✗ Not correct

10 is a child of 8 (index 5's parent is index 2), and 10 > 8.
:::

:::{dropdown} B. [9, 7, 8, 3, 5, 6]
**✓ Correct**

Check each parent against its children: 9 ≥ 7, 8; 7 ≥ 3, 5; 8 ≥ 6. Every rule holds.
:::

:::{dropdown} C. [3, 5, 6, 7, 8, 9]
✗ Not correct

That's a min-heap (sorted ascending): the root must be the **largest**.
:::

:::{dropdown} D. [9, 3, 8, 7, 5, 6]
✗ Not correct

Index 1 (3) has children 7 and 5, both larger than 3.
:::


(D-HT-06)=
## Problem 6


A min-heap has root 4; its children are 6 and 9; 6's children are 11 and 15; 9's left child is 12. Which array stores it?

*Store the tree level by level, left to right.*

:::{dropdown} A. [4, 6, 9, 11, 12, 15]
✗ Not correct

That's sorted order, which puts 12 as a child of 6. Sorting isn't how the tree is stored.
:::

:::{dropdown} B. [4, 6, 11, 15, 9, 12]
✗ Not correct

That lists 6's whole subtree first (depth-first). Arrays store heaps level by level.
:::

:::{dropdown} C. [4, 6, 9, 11, 15, 12]
**✓ Correct**

Level 0: 4. Level 1: 6, 9. Level 2: 11, 15 (children of 6), then 12 (child of 9).
:::

:::{dropdown} D. [15, 12, 11, 9, 6, 4]
✗ Not correct

Reversed: the root comes first.
:::


(D-HT-07)=
## Problem 7


Which priority-queue operation **removes and returns** the highest-priority item?

:::{dropdown} A. `is_empty`
✗ Not correct

Returns `True` or `False` only.
:::

:::{dropdown} B. `peek`
✗ Not correct

Returns it **without** removing it.
:::

:::{dropdown} C. `enqueue`
✗ Not correct

Adds an item.
:::

:::{dropdown} D. `dequeue`
**✓ Correct**

Removes the highest-priority item and returns it.
:::


(D-HT-08)=
## Problem 8


Python's `heapq` keeps the **smallest** tuple first, so priority 1 is the most urgent. What is printed?

```python
import heapq
pq = []
heapq.heappush(pq, (3, "write report"))
heapq.heappush(pq, (1, "fix outage"))
heapq.heappush(pq, (2, "answer email"))
print(heapq.heappop(pq)[1])
```

:::{dropdown} A. fix outage
**✓ Correct**

Priority 1 is the smallest, so it's removed first.
:::

:::{dropdown} B. write report
✗ Not correct

That was added first, but a priority queue goes by priority, not arrival.
:::

:::{dropdown} C. answer email
✗ Not correct

Priority 2 comes after priority 1.
:::

:::{dropdown} D. (1, 'fix outage')
✗ Not correct

`[1]` selects just the task text from the tuple.
:::


(D-HT-09)=
## Problem 9

*(Secondary)*


With a heap behind it, how long do a priority queue's `enqueue` and `dequeue` take?

:::{dropdown} A. $\mathcal{O}(1)$ each
✗ Not correct

Only `peek` is constant time.
:::

:::{dropdown} B. $\mathcal{O}(\log N)$ each
**✓ Correct**

Each sifts one item up or down a tree of height $\log N$.
:::

:::{dropdown} C. $\mathcal{O}(N)$ each
✗ Not correct

That's an unsorted list's `dequeue` (it must search for the max).
:::

:::{dropdown} D. $\mathcal{O}(N\log N)$ each
✗ Not correct

That's the cost of sorting everything, not of one operation.
:::


(D-HT-10)=
## Problem 10

*(Secondary)*


Which tree is **complete** but **not full**?

*Complete: every level full except possibly the last, filled from the left. Full: every node has 0 or 2 children.*

:::{dropdown} A. A root with two children, where the left child has one (left) child
**✓ Correct**

Levels fill from the left, so it's complete; but the left child has exactly one child, so it isn't full.
:::

:::{dropdown} B. A root with two children, both leaves
✗ Not correct

That's both complete and full.
:::

:::{dropdown} C. A root with only a right child
✗ Not correct

Not complete: the last level must fill from the **left**.
:::

:::{dropdown} D. A single node
✗ Not correct

A single node is both complete and full.
:::


(D-HT-11)=
## Problem 11

*(Secondary)*


What makes an **AVL tree** different from a plain binary search tree?

:::{dropdown} A. It doesn't need keys to be compared
✗ Not correct

It compares keys like any BST.
:::

:::{dropdown} B. It is a kind of heap
✗ Not correct

An AVL tree is a BST; heaps follow a different rule.
:::

:::{dropdown} C. It allows three children per node
✗ Not correct

It is still a binary tree.
:::

:::{dropdown} D. It rebalances itself after inserts and removals, keeping its height about $\log N$
**✓ Correct**

A plain BST can degrade into a long chain ($\mathcal{O}(N)$ search) if keys arrive in sorted order; an AVL tree can't.
:::


(D-HT-12)=
## Problem 12


Which technique **repeatedly splits a region of space into two parts** and records which objects lie in each part (used in graphics and games)?

*The correct name is binary *space* partitioning; you may also see it misnamed.*

:::{dropdown} A. Hashing
✗ Not correct

Hashing maps keys to buckets; it doesn't split space.
:::

:::{dropdown} B. Binary search
✗ Not correct

Binary search halves a **sorted list** to find one value; it doesn't partition space.
:::

:::{dropdown} C. Binary space partitioning (BSP)
**✓ Correct**

Each split divides a region in two; the result is a tree of regions, used to decide quickly what is in view or what might collide.
:::

:::{dropdown} D. Merge sort
✗ Not correct

Merge sort splits a list, not a region of space.
:::

