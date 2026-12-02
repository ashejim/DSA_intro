# Terms to know

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue]({{ issues_new_url }}?title=Problem%20on%20page%3A%20Terms%20to%20know) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the {{ repo }}, make the change, and open a pull request ({{ pull_request_help }}). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Download:** [printable PDF](downloads/terms_to_know.pdf) · blank, terms only, to fill in yourself: [Word](downloads/terms_to_know_blank.docx) · [OpenDocument](downloads/terms_to_know_blank.odt)

These are words you'll meet in this course's questions. For most of them you only need to **recognize** the word and say what it means in a sentence. For some, the skill is **telling it apart** from a similar idea (the last column). On the exam, four options can all sound right; knowing the neighbors is how you rule the wrong ones out.

**How to use this page**

1. Cover the middle column. Read each term and say its meaning out loud in one sentence.
2. If there's a "Don't confuse with" entry, say how the two differ.
3. Count a term as done only when you can do both without looking. Come back to the others.

:::{tip} Memorize these
The Big-O facts and Python rules worth knowing cold (every sort, searching, Python operations, ADT costs, heap indices, precedence) are in [Memorize these](#memorize) at the bottom of this page.
:::

## Algorithms and how they're designed

| Term | What it means | Don't confuse with |
|---|---|---|
| **Algorithm** | A finite sequence of precise steps that solves a problem. | Program (an algorithm written in a particular language) |
| **Pseudocode** | An algorithm written as plain-language steps that look like code but aren't a real language. | Source code |
| **Definiteness** | Every step is precisely defined: exactly what to do, in what order. | Unambiguity (each step can be read only one way); the two are very close |
| **Unambiguity** | Each step has only one possible interpretation. | Definiteness |
| **Finiteness** | The algorithm always stops after a finite number of steps. | Efficiency (stopping quickly) |
| **Well-defined inputs and outputs** | It's clear what the algorithm takes in and what it produces. |  |
| **Effectiveness / feasibility** | Every step can actually be carried out with the available resources. |  |
| **Language independence** | The algorithm can be written in any programming language. |  |
| **Correctness, robustness, maintainability, simplicity, modularity** | Qualities of a good algorithm: right answers; copes with bad input; easy to change; easy to follow; built from separate parts. |  |
| **Sequence, selection, iteration** | The three control structures: steps in order; choosing with if/else; repeating with loops. | Recursion (repeating by a function calling itself) |
| **Brute force** | Try every possible answer and keep the one that works. | Greedy (tries only the best-looking choice) |
| **Greedy algorithm** | At each step take the choice that looks best right now, and never go back. Example: making change with the largest coins first. | Brute force; dynamic programming |
| **Divide and conquer (top-down design)** | Split a problem into smaller problems of the same kind, solve them, and combine the results. Example: merge sort, binary search. | Brute force |
| **Backtracking** | Build an answer one choice at a time; when a choice leads to a dead end, undo it and try the next one. | Greedy (never undoes a choice) |
| **Branch and bound** | A search that skips any branch that can't beat the best answer found so far. | Backtracking |
| **Optimization problem** | A problem where you want the best answer (shortest, cheapest, largest), not just any answer. |  |

## Measuring algorithms: Big-O

| Term | What it means | Don't confuse with |
|---|---|---|
| **Runtime (time) complexity** | How the number of operations grows as the input size $N$ grows; written $T(N)$. | Actual time in seconds (depends on the computer) |
| **Space complexity** | How much memory the algorithm uses as $N$ grows. | Auxiliary space |
| **Auxiliary space** | Extra memory beyond the input itself, such as a new list the function builds. | Space complexity (which counts the input too) |
| **Constant-time operation** | A step whose cost doesn't depend on $N$: arithmetic, assignment, comparison, reading `list[i]`. |  |
| **Big-O notation** | An upper bound on how fast the work grows with $N$. Keep the fastest-growing term and drop constant factors: $3N^2 + 5N \to \mathcal{O}(N^2)$. | Exact operation count |
| **Upper bound** | A limit the runtime never grows faster than. Big-O describes an upper bound. |  |
| **Best case / worst case / average case** | The fewest steps for any input of size $N$ / the most steps / the typical number. | Big-O itself (you can give a Big-O for each case) |
| **$\mathcal{O}(1)$, constant** | Same work whatever $N$ is. |  |
| **$\mathcal{O}(\log N)$, logarithmic** | The problem is halved (or the counter doubled) each step. Example: binary search. | $\mathcal{O}(N)$ |
| **$\mathcal{O}(N)$, linear** | Work grows in step with $N$: one pass over the input. |  |
| **$\mathcal{O}(N \log N)$, linearithmic (log-linear)** | $N$ times $\log N$. Example: merge sort; a loop over $N$ with a halving loop inside. | $\mathcal{O}(N^2)$ |
| **$\mathcal{O}(N^2)$, quadratic; $\mathcal{O}(N^3)$, cubic** | Two (or three) nested loops over the input. |  |
| **$\mathcal{O}(2^N)$, exponential; $\mathcal{O}(N!)$, factorial** | Work doubles with each extra item / tries every ordering. Only usable for tiny $N$. |  |
| **Growth order** | $1 < \log N < N < N \log N < N^2 < N^3 < 2^N < N!$ |  |
| **Recurrence relation** | A formula that defines a value using the same formula on a smaller input, such as $T(N) = T(N - 1) + 1$. | An ordinary formula |
| **Recursion tree** | A picture of a recursive algorithm's calls, level by level, used to add up its work. |  |

## Recursion

| Term | What it means | Don't confuse with |
|---|---|---|
| **Recursive function** | A function that calls itself on a smaller version of the problem. | Iterative (uses a loop instead) |
| **Base case** | The case simple enough to answer directly, without another recursive call. Without one, recursion never stops. | Recursive case |
| **Recursive case** | The case that calls the function again on a smaller input. | Base case |
| **Subproblem** | A smaller instance of the same problem. |  |
| **Fibonacci (recursive)** | Each term is the sum of the two before it: $\mathrm{fib}(n) = \mathrm{fib}(n-1) + \mathrm{fib}(n-2)$. |  |

## Python you need to read

| Term | What it means | Don't confuse with |
|---|---|---|
| **Identifier / reserved word (keyword)** | A name you choose (letters, digits, _; can't start with a digit). Keywords like class, def, for, if can't be used as names. |  |
| **if / elif / else** | Checks conditions top to bottom and runs only the first true branch. | Several separate if statements (each is checked) |
| **for … in range(a, b)** | Loops over a, a + 1, …, b − 1: b − a passes. Never includes b. | while (repeats while a condition is true) |
| **break / continue** | break leaves the loop now; continue skips the rest of this pass only. | Each other |
| **% (modulo)** | Remainder after division: 7 % 3 is 1. x % 2 == 0 tests for even. | / (division) |
| **// and **** | Whole-number (floor) division: 7 // 2 is 3. Power: 2 ** 3 is 8. | / and * |
| **= vs ==** | = assigns a value; == compares two values. | Each other |
| **Operator precedence** | Which operator is applied first: ** before * / // % before + −; comparisons after arithmetic. |  |
| **List [ ] vs tuple ( )** | Both ordered and indexed from 0. A list can change (mutable); a tuple can't (immutable). | Set, dict |
| **Set { }** | No duplicates and no order. Adding a value that's already there changes nothing. | List |
| **Dictionary {key: value}** | Stores key–value pairs and looks values up by key. Keys are unique. | List (looked up by position) |
| **Slicing a[start:end]** | A new list of items from start up to, not including, end. | Indexing a[i] (one item) |
| **sorted(x) vs x.sort()** | sorted returns a new sorted list; .sort() sorts the list in place and returns None. | Each other |
| **Aliasing** | Two names for the same list: b = a doesn't copy, so changing b changes a. | Copy (a.copy(), a[:]) |
| **Class, object, __init__, self** | A class is a blueprint; an object is one instance of it; __init__ sets up a new object; self is the object itself. |  |
| **Method overloading** | Several methods with the same name but different parameters. A Java/C++ feature: Python doesn't support it directly. | Overriding (replacing an inherited method) |
| **append / pop() / pop(0)** | Add at the end / remove from the end / remove from the front. | push (the stack ADT's name; Python lists have no push) |

## Abstract data types and basic structures

| Term | What it means | Don't confuse with |
|---|---|---|
| **Abstract data type (ADT)** | Describes what operations a data type supports, not how they're built. Example: a stack has push and pop. | Data structure (how it's built: array, linked list) |
| **Abstraction / information hiding** | Using something through its operations without needing its insides / keeping those insides out of reach. |  |
| **Record** | One item made of several named fields, such as name, ID and GPA. | Array (items by position); dictionary (any keys) |
| **Array** | Items stored side by side and reached by index. | Linked list |
| **Static array vs dynamic array** | Fixed size / grows automatically when full. A Python list is a dynamic array. | Each other |
| **Element / index** | An item / its position, starting at 0. |  |
| **List ADT, bag** | Ordered items / unordered items where duplicates are allowed. | Set (no duplicates) |
| **Graph: vertex, edge** | A vertex is a point (node); an edge connects two vertices. | Tree (a graph with no cycles) |
| **Hierarchical structure** | Data arranged in levels, parent to children, like a tree. | Linear structure (a list) |

## Linked lists

| Term | What it means | Don't confuse with |
|---|---|---|
| **Node** | One item of a linked list: its data plus a reference to the next node. |  |
| **Head / tail** | First node / last node. |  |
| **Singly vs doubly linked list** | Each node points to the next / to both the next and the previous node. | Each other |
| **Circular linked list** | The last node points back to the first, so there is no end. |  |
| **Dummy (sentinel) node** | An extra empty node at the head so the list is never empty, which removes special cases in the code. |  |
| **Positional list** | A list ADT where items are reached by their position (node), so you can insert or remove next to a given item. |  |
| **Random access** | Jumping straight to item i. Arrays have it; linked lists don't (you walk from the head). |  |
| **Interleaved lists** | The lists you get by taking every k-th item. Shell sort sorts these. |  |

## Stacks, queues, and deques

| Term | What it means | Don't confuse with |
|---|---|---|
| **Stack (LIFO)** | Last in, first out: add and remove at the same end, the top. | Queue |
| **Queue (FIFO)** | First in, first out: add at the back, remove from the front. | Stack |
| **push / pop / peek** | Add to the top / remove from the top / look at the top without removing it. |  |
| **enqueue / dequeue** | Add to the back of a queue / remove from the front. | Deque (the structure) |
| **is_empty, size** | Check whether the structure has no items / how many it has. |  |
| **Bounded vs unbounded stack** | Has a fixed maximum size / grows as needed. |  |
| **Undefined behavior** | The ADT doesn't say what happens, such as peek on an empty stack. |  |
| **Deque** | Double-ended queue (said "deck"): add and remove at both ends. | dequeue (the operation) |
| **Priority queue** | Items leave in order of priority, highest first, not arrival order. | Queue |

## Trees, heaps, and hashing

| Term | What it means | Don't confuse with |
|---|---|---|
| **Binary tree** | Each node has at most two children, left and right. | Binary search tree |
| **Binary search tree (BST)** | Left subtree smaller, right subtree larger, at every node, so searching can skip half each step. | Heap |
| **Full / complete / balanced binary tree** | Every node has 0 or 2 children / every level filled except the last, which fills from the left / left and right heights stay close. | Each other |
| **AVL tree** | A BST that rebalances itself after changes. |  |
| **Max-heap / min-heap** | A complete binary tree where every node is ≥ its children (max) / ≤ its children (min). The root holds the largest / smallest. | BST |
| **Hash table** | Stores items in an array of buckets; a hash function turns each key into a bucket index. Average insert and lookup $\mathcal{O}(1)$. |  |
| **Hash function, bucket, key** | Maps a key to an index / one slot of the table / the value you look items up by. |  |
| **Collision; chaining vs open addressing** | Two keys map to the same bucket / keep a list in each bucket vs probe for another empty bucket. |  |
| **Binary space partitioning (BSP)** | Repeatedly splits space into two halves to organize objects, used in graphics and collision detection. | Binary search |

## Searching and sorting

| Term | What it means | Don't confuse with |
|---|---|---|
| **Linear search** | Check items one by one. Works on any list; worst case $N$ comparisons. | Binary search |
| **Binary search** | On a sorted list, check the middle and discard half each step: $\mathcal{O}(\log N)$. | Linear search |
| **Bubble sort** | Repeatedly swap neighbours that are out of order; nested loops. $\mathcal{O}(N^2)$. | Selection, insertion sort |
| **Selection sort** | Repeatedly find the smallest remaining item and put it next. $\mathcal{O}(N^2)$. |  |
| **Insertion sort** | Take the next item and insert it into the sorted part. $\mathcal{O}(N^2)$, fast on nearly sorted lists. |  |
| **Shell sort** | Insertion sort on interleaved lists with shrinking gaps, finishing with gap 1. |  |
| **Merge sort** | Split in half, sort each half, merge. $\mathcal{O}(N \log N)$. | Quicksort |
| **Quicksort: pivot, partition** | Choose a pivot, partition into a low part (≤ pivot) and a high part (≥ pivot), sort each. $\mathcal{O}(N \log N)$ average, $\mathcal{O}(N^2)$ worst. | Merge sort |
| **Quickselect** | Uses quicksort's partition to find the k-th smallest item without sorting everything. | Quicksort |
| **Heapsort** | Build a max-heap, then repeatedly move the largest item to the end. $\mathcal{O}(N \log N)$. |  |
| **Counting sort, bucket sort, radix sort** | Count how often each value occurs (needs the range) / spread values into buckets and sort each / sort digit by digit. These don't compare items with each other. | Comparison sorts |
| **Ascending / descending; sublist** | Smallest to largest / largest to smallest; part of a list. |  |

## Compression and data

| Term | What it means | Don't confuse with |
|---|---|---|
| **Data compression** | Storing data in fewer bits. | Encryption (hiding data) |
| **Huffman coding** | Gives shorter bit codes to more frequent characters. | Fixed-length codes such as ASCII |
| **Dictionary-based compression** | Replaces repeated phrases with short references to a dictionary of phrases. | Huffman coding (codes single characters) |
| **ASCII, hexadecimal** | A standard numeric code for characters / base-16 numbers (0–9, A–F). |  |
| **Metadata** | Data about data, such as a file's size or date. |  |

(memorize)=
## Memorize these

Facts worth knowing cold. Cover the right-hand columns and say each one before you look.

### Growth order, slowest-growing first

- $\mathcal{O}(1) < \mathcal{O}(\log N) < \mathcal{O}(N) < \mathcal{O}(N \log N) < \mathcal{O}(N^2) < \mathcal{O}(N^3) < \mathcal{O}(2^N) < \mathcal{O}(N!)$

### Sorting algorithms

| Algorithm | Best | Average | Worst | Remember |
|---|---|---|---|---|
| Selection sort | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | Finds the smallest remaining item on each pass |
| Bubble sort | $\mathcal{O}(N^2)$; $\mathcal{O}(N)$ with an early-exit check | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | Swaps out-of-order neighbours; with an early exit, a sorted list takes one pass |
| Insertion sort | $\mathcal{O}(N)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | Fast on nearly sorted lists |
| Shell sort | depends on the gaps | depends on the gaps | about $\mathcal{O}(N^{1.5})$ with gaps $2^k - 1$ | Insertion sort on interleaved lists |
| Merge sort | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | Every case; needs $\mathcal{O}(N)$ extra space |
| Heapsort | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | Builds a max-heap first |
| Quicksort | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N^2)$ | Worst case when the pivot splits the list badly every time |
| Counting sort | $\mathcal{O}(N + k)$ | $\mathcal{O}(N + k)$ | $\mathcal{O}(N + k)$ | $k$ = the range of values; needs it in advance |
| Radix sort | $\mathcal{O}(N \cdot d)$ | $\mathcal{O}(N \cdot d)$ | $\mathcal{O}(N \cdot d)$ | $d$ = number of digits; about $\mathcal{O}(N)$ for a fixed number of digits; no comparisons |
| Bucket sort | $\mathcal{O}(N + k)$ | $\mathcal{O}(N + k)$ | $\mathcal{O}(N^2)$ | Average case assumes evenly spread values |

### Searching

| Search | Big-O | Needs |
|---|---|---|
| Linear search | $\mathcal{O}(N)$ | Any list |
| Binary search | $\mathcal{O}(\log N)$ | A sorted list. About $\log_2 N$ comparisons: about 20 for 1,000,000 items |

### Python operations

| Operation | Big-O |
|---|---|
| `a[i]`, `len(a)` | $\mathcal{O}(1)$ |
| `a.append(x)`, `a.pop()` | $\mathcal{O}(1)$ (amortized) |
| `a.insert(i, x)`, `a.pop(0)`, `a.remove(x)`, `x in a` | $\mathcal{O}(N)$ |
| dict or set: `x in d`, insert, remove | $\mathcal{O}(1)$ average; $\mathcal{O}(N)$ worst |
| `collections.deque`: add or remove at either end | $\mathcal{O}(1)$ |

### Abstract data types by implementation

| ADT and implementation | Big-O |
|---|---|
| Stack on a Python list (push = `append`, pop = `pop()`) | $\mathcal{O}(1)$ (amortized) |
| Queue on a linked list or circular array | $\mathcal{O}(1)$ enqueue and dequeue |
| Queue on a Python list using `pop(0)` | $\mathcal{O}(N)$ dequeue |
| Priority queue on a heap | $\mathcal{O}(\log N)$ insert and remove; $\mathcal{O}(1)$ peek |
| Binary search tree | $\mathcal{O}(\log N)$ search and insert if balanced; $\mathcal{O}(N)$ worst |
| Hash table | $\mathcal{O}(1)$ average search, insert, remove; $\mathcal{O}(N)$ worst |

### Rules worth knowing cold

- Heap stored in a list, counting from 0: the children of index `i` are at `2*i + 1` and `2*i + 2`; its parent is at `(i - 1) // 2`.
- Python precedence, highest first: `**`, then unary `-`, then `* / // %`, then `+ -`, then comparisons (`< <= > >= == != in is`), then `not`, then `and`, then `or`.
- `**` groups right to left: `2 ** 3 ** 2` is 512, and `-2 ** 2` is -4.
- Ranges: `range(a, b)` gives `b - a` values, from `a` to `b - 1`; it never includes `b`. `range(n)` gives `n` values, 0 to `n - 1`.
