# Sorting: recognise each algorithm

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Sorting%3A%20recognise%20each%20algorithm) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Sorting_recognise_each_algorithm_worksheet.pdf) · [Answer key (PDF)](../worksheets/Sorting_recognise_each_algorithm_key.pdf)

**The assessments ask about each sorting algorithm's signature feature**, the one thing that
identifies it. Learn that first:

| Algorithm | Signature feature | One pass looks like |
|---|---|---|
| **Bubble sort** | Nested loops compare **adjacent** items and swap them | The largest item "bubbles" to the end |
| **Selection sort** | Find the **smallest** remaining item, swap it to the front | The front grows by one sorted item |
| **Insertion sort** | Take the next item and **slide it back** into the sorted part | The sorted part on the left grows by one |
| **Shell sort** | Insertion sort on **interleaved lists** (items a *gap* apart), then smaller gaps | Gap 3: positions 0, 3, 6, … sorted together |
| **Merge sort** | **Split in half** recursively, then **merge** sorted halves | Two sorted lists → one, using an index into each |
| **Quicksort** | Pick a **pivot**; partition into **low** (≤ pivot) and **high** (≥ pivot) | Pivot ends up between the two parts |
| **Quickselect** | Quicksort's partition, but recurse into **one side only** to find the k-th smallest | No full sort needed |
| **Heapsort** | Build a **max-heap**, then repeatedly move the max to the end | — |
| **Radix sort** | Sort by **one digit at a time** (ones, tens, …) into buckets; **no comparisons** | Grouped by the current digit |
| **Bucket sort** | **Distribute** values into buckets by range, sort each bucket, concatenate | Best for evenly spread values |
| **Counting sort** | **Count** each value; needs the **range of values** in advance | — |

*Secondary — runtimes (average case):* bubble, selection and insertion $\mathcal{O}(N^2)$; merge and
heapsort $\mathcal{O}(N\log N)$; quicksort $\mathcal{O}(N\log N)$ on average but $\mathcal{O}(N^2)$ in the
worst case; radix about $\mathcal{O}(N)$ for a fixed number of digits.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 11.12 Overview of fast sorting algorithms
- zyBooks 11.14–11.15 Selection and insertion sort
- zyBooks 11.16 Shell sort
- zyBooks 11.17–11.18 Quicksort and merge sort
- zyBooks 11.20 Radix sort
- zyBooks 11.22–11.24 Bubble sort, quickselect, bucket sort
:::

Choose an answer, then open it to check.

(E-SO-01)=
## Problem 1


Starting from `[5, 1, 4, 2, 8]`, what does the list look like after **one pass** of bubble sort (ascending)?

:::{dropdown} A. [1, 4, 2, 5, 8]
**✓ Correct**

5↔1, 5↔4, 5↔2, then 5 < 8 stays. The largest of the unsorted items has bubbled to the end.
:::

:::{dropdown} B. [1, 5, 4, 2, 8]
✗ Not correct

That's only the first comparison. A pass walks the whole list, swapping each out-of-order neighbour pair.
:::

:::{dropdown} C. [1, 2, 4, 5, 8]
✗ Not correct

That's fully sorted — it takes another pass to move 2 past 4.
:::

:::{dropdown} D. [1, 4, 5, 2, 8]
✗ Not correct

That stops partway: 5 still has to swap past 2 before the pass ends.
:::


(E-SO-02)=
## Problem 2


Why does bubble sort use **nested loops**?

:::{dropdown} A. The inner loop picks a pivot
✗ Not correct

That's quicksort.
:::

:::{dropdown} B. The outer loop splits the list in half
✗ Not correct

That's merge sort.
:::

:::{dropdown} C. The inner loop compares and swaps adjacent items; the outer loop repeats passes until the list is sorted
**✓ Correct**

Each inner pass moves one more large item into place; up to $N - 1$ passes are needed — hence $\mathcal{O}(N^2)$.
:::

:::{dropdown} D. One loop sorts the left half, the other the right half
✗ Not correct

Bubble sort works on the whole list each pass.
:::


(E-SO-03)=
## Problem 3


Starting from `[42, 17, 58, 9, 30]`, what does **selection sort** produce after its first pass?

:::{dropdown} A. [17, 42, 58, 9, 30]
✗ Not correct

That's insertion sort's first pass (17 slid in front of 42).
:::

:::{dropdown} B. [9, 17, 58, 42, 30]
**✓ Correct**

Find the smallest (9) and swap it with the first item (42).
:::

:::{dropdown} C. [9, 42, 17, 58, 30]
✗ Not correct

Selection sort **swaps** two items; it doesn't shift everything over.
:::

:::{dropdown} D. [17, 42, 9, 30, 58]
✗ Not correct

That's bubble sort's first pass.
:::


(E-SO-04)=
## Problem 4


Starting from `[42, 17, 58, 9, 30]`, what does **insertion sort** produce after its outer loop has run **3** times?

:::{dropdown} A. [17, 42, 58, 9, 30]
✗ Not correct

That's after 1 (or 2) passes: 58 needed no move, but 9 still has to slide in.
:::

:::{dropdown} B. [9, 17, 58, 42, 30]
✗ Not correct

That's a selection-sort step (swap), not insertion.
:::

:::{dropdown} C. [9, 17, 30, 42, 58]
✗ Not correct

Fully sorted — that needs a 4th pass for 30.
:::

:::{dropdown} D. [9, 17, 42, 58, 30]
**✓ Correct**

Pass 1: 17 slides before 42. Pass 2: 58 stays. Pass 3: 9 slides all the way to the front. 30 isn't handled yet.
:::


(E-SO-05)=
## Problem 5


Shell sort with a **gap of 3** on a list of 9 items. Which positions form one **interleaved list**?

:::{dropdown} A. 0, 1, 2
✗ Not correct

Those are neighbours; with gap 3 the items in one list are 3 apart.
:::

:::{dropdown} B. 0, 3, 6
**✓ Correct**

An interleaved list takes every 3rd item: positions 0, 3, 6 (and likewise 1, 4, 7 and 2, 5, 8).
:::

:::{dropdown} C. 0, 2, 4, 6, 8
✗ Not correct

That's a gap of 2.
:::

:::{dropdown} D. 3, 4, 5
✗ Not correct

Consecutive positions aren't interleaved.
:::


(E-SO-06)=
## Problem 6


How does shell sort finish?

:::{dropdown} A. By sorting digit by digit
✗ Not correct

That's radix sort.
:::

:::{dropdown} B. By merging the interleaved lists
✗ Not correct

The interleaved lists are sorted in place; nothing is merged.
:::

:::{dropdown} C. By picking a pivot
✗ Not correct

That's quicksort.
:::

:::{dropdown} D. With a gap of 1, which is an ordinary insertion sort on an almost-sorted list
**✓ Correct**

The larger gaps move items close to their places cheaply, so the final insertion sort has little left to do.
:::


(E-SO-07)=
## Problem 7


Merge sort merges the sorted lists `[2, 9, 14]` and `[5, 6, 20]`. What is the merged result?

:::{dropdown} A. [2, 9, 14, 5, 6, 20]
✗ Not correct

That just joins them. Merging repeatedly takes the smaller front item.
:::

:::{dropdown} B. [2, 5, 9, 6, 14, 20]
✗ Not correct

It alternates lists — but merging always takes the **smaller** front item.
:::

:::{dropdown} C. [2, 5, 6, 9, 14, 20]
**✓ Correct**

Compare the front items, take the smaller, advance that list's index: 2, 5, 6, 9, 14, then 20.
:::

:::{dropdown} D. [20, 14, 9, 6, 5, 2]
✗ Not correct

That's descending order.
:::


(E-SO-08)=
## Problem 8


While merging two sorted halves, what do merge sort's **index variables** keep track of?

*Implementations differ in how many they use; the zyBook's uses three.*

:::{dropdown} A. The current position in each half (and, in some versions, in the merged list)
**✓ Correct**

One index per half says which item is next; many versions use a third for the next free spot in the merged output.
:::

:::{dropdown} B. The pivot's position
✗ Not correct

Merge sort has no pivot; that's quicksort.
:::

:::{dropdown} C. The current gap size
✗ Not correct

That's shell sort.
:::

:::{dropdown} D. The digit being sorted
✗ Not correct

That's radix sort.
:::


(E-SO-09)=
## Problem 9


Which algorithm sorts by **splitting the list in half**, sorting each half the same way, and **merging** the results?

:::{dropdown} A. Merge sort
**✓ Correct**

Divide and conquer: split, sort each half recursively, merge.
:::

:::{dropdown} B. Quicksort
✗ Not correct

Quicksort partitions around a pivot; its parts aren't necessarily halves, and nothing is merged.
:::

:::{dropdown} C. Shell sort
✗ Not correct

Shell sort uses gaps, not halves.
:::

:::{dropdown} D. Bubble sort
✗ Not correct

Bubble sort swaps neighbours in repeated passes.
:::


(E-SO-10)=
## Problem 10


After quicksort partitions a list around a pivot, which describes the values in the **high** partition?

:::{dropdown} A. Values in sorted order
✗ Not correct

Each partition is only *separated* from the other; it isn't sorted until quicksort recurses into it.
:::

:::{dropdown} B. Values greater than or equal to the pivot
**✓ Correct**

Partitioning puts values ≤ pivot in the low part and ≥ pivot in the high part (equal values may land on either side).
:::

:::{dropdown} C. The second half of the original list
✗ Not correct

Partitions depend on values, not positions — they can be very uneven.
:::

:::{dropdown} D. Values less than the pivot
✗ Not correct

That's the low partition.
:::


(E-SO-11)=
## Problem 11


Why does **quickselect** use quicksort's partition step?

:::{dropdown} A. To merge two sorted lists
✗ Not correct

That's merge sort.
:::

:::{dropdown} B. To sort the whole list first and then pick item k
✗ Not correct

That works but does unnecessary work — quickselect never sorts both sides.
:::

:::{dropdown} C. To find the k-th smallest item by recursing into only the side that contains it
**✓ Correct**

After partitioning, the pivot's final position tells which side holds the k-th item; the other side is ignored. Average $\mathcal{O}(N)$.
:::

:::{dropdown} D. To build a heap
✗ Not correct

That's heapsort.
:::


(E-SO-12)=
## Problem 12


Radix sort, first pass (ones digit), on `[52, 31, 47, 13, 25, 40]`. What is the list after this pass?

:::{dropdown} A. [13, 25, 31, 40, 47, 52]
✗ Not correct

Fully sorted — that needs the tens-digit pass too.
:::

:::{dropdown} B. [13, 25, 31, 40, 52, 47]
✗ Not correct

That sorts by the tens digit only.
:::

:::{dropdown} C. [52, 47, 40, 31, 25, 13]
✗ Not correct

Descending by value; radix groups by one digit at a time.
:::

:::{dropdown} D. [40, 31, 52, 13, 25, 47]
**✓ Correct**

Grouped by ones digit 0, 1, 2, 3, 5, 7: 40, 31, 52, 13, 25, 47. Items with the same digit keep their order.
:::


(E-SO-13)=
## Problem 13


Which kind of data is radix sort designed for?

:::{dropdown} A. Any objects that can be compared
✗ Not correct

That describes comparison sorts like merge sort.
:::

:::{dropdown} B. Integers or strings, processed one digit or character at a time
**✓ Correct**

It never compares two items directly — it distributes them by the current digit.
:::

:::{dropdown} C. Only floating-point numbers
✗ Not correct

Floats need extra handling; radix sort is built for digits.
:::

:::{dropdown} D. Only data that is nearly sorted
✗ Not correct

That's where insertion sort shines.
:::


(E-SO-14)=
## Problem 14


Bucket sort places values from 0 up to (not including) 1 into **10 buckets** by `int(value * 10)`. Which bucket gets 0.47?

:::{dropdown} A. 4
**✓ Correct**

`0.47 * 10` is 4.7, and `int` drops the fraction: bucket 4 (values 0.40 to 0.49…).
:::

:::{dropdown} B. 5
✗ Not correct

`int` truncates; it doesn't round 4.7 up.
:::

:::{dropdown} C. 47
✗ Not correct

That multiplies by 100, not 10.
:::

:::{dropdown} D. 0
✗ Not correct

Every value below 1 would land in bucket 0 that way.
:::


(E-SO-15)=
## Problem 15


When is bucket sort especially efficient?

:::{dropdown} A. When values are spread evenly across a known range, so each bucket gets only a few
**✓ Correct**

Then each small bucket sorts quickly and the whole thing approaches $\mathcal{O}(N)$.
:::

:::{dropdown} B. When all values are the same
✗ Not correct

Then everything lands in one bucket and nothing is gained.
:::

:::{dropdown} C. When the list is already sorted
✗ Not correct

Insertion sort is the one that benefits most from sorted input.
:::

:::{dropdown} D. When values are strings of different lengths
✗ Not correct

Bucket sort is designed around numeric ranges.
:::


(E-SO-16)=
## Problem 16


Which sorting algorithm needs the **range of values** (smallest to largest) before it starts?

:::{dropdown} A. Insertion sort
✗ Not correct

Works by comparisons; needs no range.
:::

:::{dropdown} B. Selection sort
✗ Not correct

Works by comparisons; needs no range.
:::

:::{dropdown} C. Counting sort
**✓ Correct**

It makes one counter per possible value, so it must know the range first.
:::

:::{dropdown} D. Merge sort
✗ Not correct

Works by comparisons; needs no range.
:::


(E-SO-17)=
## Problem 17


What is printed?

```python
nums = [3, 1, 2]
a = sorted(nums)
b = nums.sort()
print(a, b, nums)
```

:::{dropdown} A. None None [1, 2, 3]
✗ Not correct

`sorted()` returns the new list.
:::

:::{dropdown} B. [1, 2, 3] [1, 2, 3] [3, 1, 2]
✗ Not correct

`.sort()` returns `None`, and it does change `nums`.
:::

:::{dropdown} C. [1, 2, 3] [1, 2, 3] [1, 2, 3]
✗ Not correct

`.sort()` returns `None`, not the list.
:::

:::{dropdown} D. [1, 2, 3] None [1, 2, 3]
**✓ Correct**

`sorted()` returns a **new** sorted list; `.sort()` sorts the list **in place** and returns `None`.
:::


(E-SO-18)=
## Problem 18


Which sorting algorithm is this?

```python
def mystery(a):
    for i in range(len(a) - 1):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
```

:::{dropdown} A. Selection sort
✗ Not correct

Selection sort finds the minimum and swaps it to the front, once per pass.
:::

:::{dropdown} B. Insertion sort
✗ Not correct

Insertion sort slides one item backward into a sorted left part.
:::

:::{dropdown} C. Bubble sort
**✓ Correct**

Nested loops comparing **adjacent** items `a[j]` and `a[j + 1]` and swapping them.
:::

:::{dropdown} D. Quicksort
✗ Not correct

No pivot, no partition, no recursion.
:::


(E-SO-19)=
## Problem 19

*(Secondary)*


Which sort is $\mathcal{O}(N\log N)$ on average but $\mathcal{O}(N^2)$ in the **worst** case?

:::{dropdown} A. Quicksort
**✓ Correct**

When pivots keep landing at the ends (e.g. a first-item pivot on sorted input), each partition removes only one item: $\mathcal{O}(N^2)$. Random pivots make this unlikely.
:::

:::{dropdown} B. Merge sort
✗ Not correct

Merge sort is $\mathcal{O}(N\log N)$ in every case: it always splits exactly in half.
:::

:::{dropdown} C. Bubble sort
✗ Not correct

Bubble sort is $\mathcal{O}(N^2)$ on average too.
:::

:::{dropdown} D. Heapsort
✗ Not correct

Heapsort is $\mathcal{O}(N\log N)$ in the worst case.
:::


(E-SO-20)=
## Problem 20

*(Secondary)*


Which of these does **not** sort by comparing items with each other?

:::{dropdown} A. Merge sort
✗ Not correct

Merging compares front items.
:::

:::{dropdown} B. Radix sort
**✓ Correct**

It distributes items by digit; no two items are ever compared. That's how it can beat the $\mathcal{O}(N\log N)$ limit for comparison sorts.
:::

:::{dropdown} C. Quicksort
✗ Not correct

Partitioning compares items with the pivot.
:::

:::{dropdown} D. Insertion sort
✗ Not correct

It compares each item with its left neighbours.
:::


(E-SO-21)=
## Problem 21


Quick memory check. **Select every correct pair** of average-case and worst-case runtimes.

*Learn these as pairs: the simple sorts are N² both ways; merge sort and heapsort are N log N both ways; quicksort is the one that differs.*

:::{dropdown} A. Bubble sort: average $\mathcal{O}(N^2)$, worst $\mathcal{O}(N^2)$
**✓ True — select it**

Nested passes over the list in both cases.
:::

:::{dropdown} B. Insertion sort: average $\mathcal{O}(N\log N)$, worst $\mathcal{O}(N^2)$
✗ False — leave it

Insertion sort is $\mathcal{O}(N^2)$ on average too. (Its best case, an already sorted list, is $\mathcal{O}(N)$.)
:::

:::{dropdown} C. Selection sort: average $\mathcal{O}(N^2)$, worst $\mathcal{O}(N^2)$
**✓ True — select it**

It scans the whole unsorted part for the minimum every pass, whatever the input.
:::

:::{dropdown} D. Merge sort: average $\mathcal{O}(N\log N)$, worst $\mathcal{O}(N\log N)$
**✓ True — select it**

It always splits exactly in half, so every case is $\mathcal{O}(N\log N)$.
:::

:::{dropdown} E. Quicksort: average $\mathcal{O}(N\log N)$, worst $\mathcal{O}(N\log N)$
✗ False — leave it

Quicksort's worst case is $\mathcal{O}(N^2)$, when pivots keep landing at the ends.
:::

:::{dropdown} F. Heapsort: average $\mathcal{O}(N\log N)$, worst $\mathcal{O}(N\log N)$
**✓ True — select it**

Building the heap and N removals of $\mathcal{O}(\log N)$ each, in every case.
:::

