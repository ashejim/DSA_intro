# Algorithm characteristics and strategies

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Algorithm%20characteristics%20and%20strategies) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Algorithm_characteristics_and_strategies_worksheet.pdf) · [Answer key (PDF)](../worksheets/Algorithm_characteristics_and_strategies_key.pdf)

**What makes a procedure an algorithm.** Textbooks list slightly different sets of properties; these
are the ones the assessments use:

| Property | Meaning | Fails when… |
|---|---|---|
| **Definiteness** | Every step is precisely defined: exactly what to do, in what order | "Add salt to taste" |
| **Unambiguity** | Each step has only one possible interpretation | "Take the larger one" when there's a tie |
| **Finiteness** | It always stops after a finite number of steps | A loop with no way out |
| **Input / output** | It takes zero or more inputs and produces at least one output | Nothing is ever returned or shown |
| **Effectiveness** | Each step is basic enough to actually carry out | "Find the largest prime number" |

Definiteness and unambiguity overlap: a precisely defined step can be read only one way. *Assessments
sometimes describe definiteness loosely, as the steps being "in a certain order"; the order is part of
a precise definition, but precision is the core idea.*

**Design strategies:**

| Strategy | Idea | Example |
|---|---|---|
| **Brute force** | Try every possibility | Try every 3-digit code, 000 to 999 |
| **Backtracking** | Build a solution step by step; undo a step as soon as it can't work | Maze solver retreating from dead ends |
| **Divide and conquer** (top-down) | Split into smaller problems of the same kind, solve each, combine | Merge sort |
| **Greedy** | Take the best-looking choice at each step; never reconsider | Making change with the largest coin first |
| **Dynamic programming** | Solve overlapping subproblems once and store the answers | Fibonacci with a saved table |

Backtracking is a *smarter* brute-force search: it still explores possibilities, but abandons dead ends
early. Some sources group it with brute force for that reason.

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 1.2 Algorithms overview (with linked external reading)
- zyBooks 1.11 Greedy algorithms
- zyBooks 1.12 Dynamic programming
- zyBooks 11.18 Merge sort (divide and conquer, unnamed)
:::

Choose an answer, then open it to check.

(F-ST-01)=
## Problem 1


A recipe step says "stir until it looks right." Which property of an algorithm does this step fail?

:::{dropdown} A. Finiteness
✗ Not correct

Stirring does end eventually; the problem is that *when* is left to judgment.
:::

:::{dropdown} B. Definiteness
**✓ Correct**

The step doesn't say precisely what to do — "looks right" isn't defined. (It's also ambiguous: two cooks would stop at different times.)
:::

:::{dropdown} C. Input
✗ Not correct

The step works on the ingredients already there; inputs aren't the issue.
:::

:::{dropdown} D. Effectiveness
✗ Not correct

Stirring is easy to carry out; it's the stopping rule that's undefined.
:::


(F-ST-02)=
## Problem 2


Which instruction is **precise and unambiguous**?

:::{dropdown} A. Add 2 to `x`
**✓ Correct**

Exactly one way to carry it out.
:::

:::{dropdown} B. Make `x` bigger
✗ Not correct

By how much? Any increase would satisfy it.
:::

:::{dropdown} C. Add a few to `x`
✗ Not correct

"A few" could mean 2, 3, or 5.
:::

:::{dropdown} D. Adjust `x` as needed
✗ Not correct

"As needed" leaves the decision to whoever runs it.
:::


(F-ST-03)=
## Problem 3


Why must every step of an algorithm be **unambiguous**?

:::{dropdown} A. So that it can be written in any programming language
✗ Not correct

That's language independence, a different property.
:::

:::{dropdown} B. So that it runs faster
✗ Not correct

Clarity doesn't change speed; an ambiguous step can't be run reliably at all.
:::

:::{dropdown} C. So that it uses less memory
✗ Not correct

Unrelated to memory.
:::

:::{dropdown} D. So that anyone (or any computer) following it does exactly the same thing
**✓ Correct**

With one interpretation per step, the same input always leads to the same actions and the same result.
:::


(F-ST-04)=
## Problem 4


Which property of an algorithm does this code **lack**?

```python
total = 0
while True:
    total += 1
```

:::{dropdown} A. Definiteness
✗ Not correct

Each step is perfectly clear: add 1.
:::

:::{dropdown} B. Unambiguity
✗ Not correct

Nothing here can be read two ways.
:::

:::{dropdown} C. Finiteness
**✓ Correct**

`while True` with no `break` never stops. An algorithm must finish after a finite number of steps.
:::

:::{dropdown} D. Effectiveness
✗ Not correct

Adding 1 is easy to carry out — over and over, forever.
:::


(F-ST-05)=
## Problem 5


**Pseudocode** is best described as:

:::{dropdown} A. A required property of every algorithm
✗ Not correct

An algorithm can be described in English, a flowchart, or code; pseudocode is just one way.
:::

:::{dropdown} B. An informal, language-independent way of writing an algorithm's steps
**✓ Correct**

It reads like code but follows no single language's rules, so anyone can implement it.
:::

:::{dropdown} C. A programming language
✗ Not correct

No computer runs pseudocode directly.
:::

:::{dropdown} D. A measure of how fast an algorithm runs
✗ Not correct

That's time complexity.
:::


(F-ST-06)=
## Problem 6

*(Secondary)*


*Assessment wording:* "the need for all steps to be in a certain order" is used for **definiteness**. What does definiteness mean, precisely?

*The assessments' description is loose. Learn the precise meaning; recognise their wording.*

:::{dropdown} A. The algorithm produces the correct answer
✗ Not correct

That's correctness — a precise algorithm can still be wrong.
:::

:::{dropdown} B. The steps are listed in alphabetical order
✗ Not correct

Order here means sequence of execution, not alphabetical.
:::

:::{dropdown} C. The algorithm always finishes
✗ Not correct

That's finiteness.
:::

:::{dropdown} D. Every step is precisely defined: exactly what to do (including in what order)
**✓ Correct**

Precision is the core; the order of steps is one part of a precise definition.
:::


(F-ST-16)=
## Problem 7

*(Secondary)*


A program keeps working sensibly when given empty, missing, or badly formatted input, instead of crashing. Which quality is this?

*Lists of algorithm qualities vary; robustness and correctness appear in course study materials.*

:::{dropdown} A. Robustness
**✓ Correct**

A robust program handles unexpected or invalid input gracefully.
:::

:::{dropdown} B. Correctness
✗ Not correct

Correctness means giving the right output for valid input; it says nothing about handling bad input.
:::

:::{dropdown} C. Finiteness
✗ Not correct

Finiteness is about always stopping.
:::

:::{dropdown} D. Definiteness
✗ Not correct

Definiteness is about every step being precisely defined.
:::


(F-ST-07)=
## Problem 8


A program finds a forgotten 3-digit code by trying 000, 001, 002, … until one works. Which strategy is this?

:::{dropdown} A. Greedy
✗ Not correct

Greedy makes one best-looking choice per step; there's no "best" guess here.
:::

:::{dropdown} B. Divide and conquer
✗ Not correct

Nothing is split into smaller problems.
:::

:::{dropdown} C. Brute force
**✓ Correct**

Trying every possibility in turn, with no shortcuts — up to 1,000 tries.
:::

:::{dropdown} D. Dynamic programming
✗ Not correct

No answers to smaller problems are stored and reused.
:::


(F-ST-08)=
## Problem 9


A program finds the shortest route through 6 cities by checking **every** possible order of visiting them and keeping the shortest. Which strategy is this?

:::{dropdown} A. Divide and conquer
✗ Not correct

The cities aren't split into independent smaller problems.
:::

:::{dropdown} B. Greedy
✗ Not correct

Greedy would always go to the nearest unvisited city — fast, but it might miss the shortest route.
:::

:::{dropdown} C. Backtracking
✗ Not correct

Backtracking would abandon a partial route as soon as it's already longer than the best so far; this checks every order fully.
:::

:::{dropdown} D. Brute force
**✓ Correct**

It examines all 720 orders ($6!$). Guaranteed correct, but the work explodes as cities are added.
:::


(F-ST-09)=
## Problem 10


A maze solver walks forward, and when it hits a dead end it **retreats to the last junction** and tries the next path. Which strategy is this?

:::{dropdown} A. Backtracking
**✓ Correct**

Build a path step by step; undo the most recent choice as soon as it can't lead to a solution.
:::

:::{dropdown} B. Divide and conquer
✗ Not correct

The maze isn't split into independent subproblems that are combined.
:::

:::{dropdown} C. Greedy
✗ Not correct

Greedy never goes back to reconsider a choice.
:::

:::{dropdown} D. Dynamic programming
✗ Not correct

No table of sub-answers is stored and reused.
:::


(F-ST-10)=
## Problem 11


How does **backtracking** differ from plain brute force?

:::{dropdown} A. Backtracking is a kind of greedy algorithm
✗ Not correct

Greedy never reconsiders; backtracking is built on reconsidering.
:::

:::{dropdown} B. Backtracking always checks fewer than half of the possibilities
✗ Not correct

How much it saves depends on the problem; in the worst case it can check almost everything.
:::

:::{dropdown} C. Backtracking abandons a partial solution as soon as it can't succeed
**✓ Correct**

Both search through possibilities; backtracking prunes dead ends early instead of finishing every candidate. That's why some sources count it as a refined brute force.
:::

:::{dropdown} D. Backtracking never explores more than one possibility
✗ Not correct

It explores many — it just stops exploring each one early when it fails.
:::


(F-ST-11)=
## Problem 12


An algorithm finds the largest number in a list by splitting the list in half, finding the largest in each half the same way, and returning the larger of the two. Which strategy is this?

:::{dropdown} A. Brute force
✗ Not correct

It doesn't try every possibility; it solves subproblems and combines them.
:::

:::{dropdown} B. Divide and conquer
**✓ Correct**

Split into smaller problems of the same kind, solve each (recursively), combine the answers.
:::

:::{dropdown} C. Greedy
✗ Not correct

No step-by-step best choice; the work is split and combined.
:::

:::{dropdown} D. Backtracking
✗ Not correct

Nothing is undone; every half's answer is used.
:::


(F-ST-12)=
## Problem 13


What does **top-down** design mean?

*On the assessments, "top-down" usually points to divide-and-conquer.*

:::{dropdown} A. Try the largest values first
✗ Not correct

That's closer to a greedy choice rule.
:::

:::{dropdown} B. Start from the smallest pieces and combine them into the full solution
✗ Not correct

That's bottom-up design (dynamic programming tables are often built bottom-up).
:::

:::{dropdown} C. Write the code from the top of the file to the bottom
✗ Not correct

It's about how the problem is broken down, not the order code is typed.
:::

:::{dropdown} D. Start from the whole problem and break it into smaller parts, then solve those
**✓ Correct**

Top-down works from the big picture down; divide-and-conquer is the classic top-down strategy.
:::


(F-ST-13)=
## Problem 14


To make 41 cents, an algorithm repeatedly takes the **largest coin that still fits**: 25, 10, 5, 1. Which strategy is this?

:::{dropdown} A. Dynamic programming
✗ Not correct

Nothing is stored and reused; each choice is made once.
:::

:::{dropdown} B. Brute force
✗ Not correct

It doesn't try every combination of coins.
:::

:::{dropdown} C. Greedy
**✓ Correct**

Take the best-looking choice now (the largest coin) and never reconsider.
:::

:::{dropdown} D. Backtracking
✗ Not correct

It never undoes a coin.
:::


(F-ST-14)=
## Problem 15

*(Secondary)*


The coins are 4, 3 and 1 cents. What does this greedy function print for 6 cents?

```python
def make_change(amount, coins):
    used = []
    for c in coins:            # coins listed largest first
        while amount >= c:
            used.append(c)
            amount -= c
    return used

print(make_change(6, [4, 3, 1]))
```

:::{dropdown} A. [3, 3]
✗ Not correct

That's the *best* answer (two coins) — but greedy takes the 4 first and can't undo it.
:::

:::{dropdown} B. [4, 1, 1]
**✓ Correct**

Largest first: 4, then 1, then 1 — three coins. The optimum is 3 + 3, two coins: greedy is fast but can miss the best solution.
:::

:::{dropdown} C. [4, 2]
✗ Not correct

There's no 2-cent coin.
:::

:::{dropdown} D. [6]
✗ Not correct

There's no 6-cent coin.
:::


(F-ST-15)=
## Problem 16

*(Secondary)*


A Fibonacci function saves each value the first time it computes it and looks it up afterwards. Which strategy is this?

:::{dropdown} A. Dynamic programming
**✓ Correct**

Overlapping subproblems are solved once and stored (memoization). It turns exponential recursive Fibonacci into linear time.
:::

:::{dropdown} B. Brute force
✗ Not correct

Brute force would recompute the same values again and again.
:::

:::{dropdown} C. Divide and conquer
✗ Not correct

Plain divide and conquer solves subproblems independently and would recompute shared ones.
:::

:::{dropdown} D. Greedy
✗ Not correct

No best-looking choice is being made.
:::

