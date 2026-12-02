# Counting and compression

:::{warning} This page is new
It may have errors and needs improvement. If you spot a problem, please [open an issue](https://github.com/ashejim/DSA_intro/issues/new?title=Problem%20on%20page%3A%20Counting%20and%20compression) (it's quick, and the page name is filled in for you), or be a boss and submit a fix: fork the [repository](https://github.com/ashejim/DSA_intro), make the change, and open a pull request ([how to submit a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)). Issues are public; for anything about your own progress, contact your course instructor.
:::


**Printable:** [Worksheet (PDF)](../worksheets/Counting_and_compression_worksheet.pdf) · [Answer key (PDF)](../worksheets/Counting_and_compression_key.pdf)

**Counting accurately** means looking at every item: an exact count is at least $\mathcal{O}(N)$.
Checking only a sample gives an **estimate**, which can be fast but isn't exact. For many lookups on
the same data, build a **dictionary of counts** once.

**Compression** re-encodes data in fewer bits. The core idea behind every method here:
**frequent items get shorter codes**, and a **dictionary** (code table) stored with the data maps the
codes back. *Lossless* compression rebuilds the original exactly.

- **Dictionary compression:** store each repeated word or phrase once with a short code, and replace
  every occurrence in the text with its code.
- **Huffman coding:** builds a code from character frequencies using a binary tree, so frequent
  characters get the shortest codes.

Not compression: replacing each character with its **ASCII** value (that's the normal, uncompressed
8 bits per character) or writing it in **hexadecimal** (a notation for the same bits — longer as text).

:::{admonition} Practice the same skills in zyBooks
:class: tip
- zyBooks 1.8 Huffman compression
- zyBooks 1.9 Huffman implementation
- zyBooks 17.4 Counting
:::

Choose an answer, then open it to check.

(U-CC-01)=
## Problem 1


What is printed?

```python
words = ["cat", "dog", "cat", "bird", "cat", "dog"]
count = 0
for w in words:
    if w == "cat":
        count += 1
print(count)
```

:::{dropdown} A. 3
**✓ Correct**

The loop checks every word and adds 1 for each match.
:::

:::{dropdown} B. 6
✗ Not correct

That's the total number of words, not the matches.
:::

:::{dropdown} C. 1
✗ Not correct

`count` keeps growing; it isn't reset.
:::

:::{dropdown} D. 2
✗ Not correct

Count again: positions 0, 2 and 4.
:::


(U-CC-02)=
## Problem 2


To count **accurately** how often a word appears in a list, what must an algorithm do?

:::{dropdown} A. Count all the words, whichever they are
✗ Not correct

That's the list's length, not how often one word appears.
:::

:::{dropdown} B. Check a random sample and scale up
✗ Not correct

That gives an estimate — fast, but not accurate.
:::

:::{dropdown} C. Check every word and add 1 for each match
**✓ Correct**

Any word it skips could be a match, so an exact count looks at all $N$ words.
:::

:::{dropdown} D. Divide the number of letters by the word's length
✗ Not correct

Letters say nothing about which words appear.
:::


(U-CC-03)=
## Problem 3

*(Secondary)*


For **many** lookups on the same list, a dictionary of counts is built once. What is printed?

```python
from collections import Counter
words = ["cat", "dog", "cat", "bird", "cat", "dog"]
counts = Counter(words)
print(counts["cat"], counts["dog"], counts["fish"])
```

:::{dropdown} A. 3 2 0
**✓ Correct**

One pass builds all the counts ($\mathcal{O}(N)$); each lookup is then $\mathcal{O}(1)$. A `Counter` returns 0 for missing words.
:::

:::{dropdown} B. 3 2 KeyError
✗ Not correct

A `Counter` returns 0 for a missing key instead of raising.
:::

:::{dropdown} C. 3 2 None
✗ Not correct

Missing counts are 0, not `None`.
:::

:::{dropdown} D. 1 1 0
✗ Not correct

It counts every occurrence.
:::


(U-CC-04)=
## Problem 4


What is the main idea of compressing a text that has many repeated words?

:::{dropdown} A. Expand each word into a fuller explanation
✗ Not correct

The opposite of compression.
:::

:::{dropdown} B. Add markers between repeated words
✗ Not correct

That adds data; the file gets bigger.
:::

:::{dropdown} C. Change all the text to lower case
✗ Not correct

Same number of characters — no smaller, and the original case is lost.
:::

:::{dropdown} D. Replace frequent words with shorter codes
**✓ Correct**

The repeats are where the savings come from; a code table lets the text be rebuilt.
:::


(U-CC-05)=
## Problem 5


How is a **dictionary** used to compress a text with repeated phrases?

:::{dropdown} A. The phrases are sorted alphabetically
✗ Not correct

Sorting reorders the text; it doesn't shrink it.
:::

:::{dropdown} B. Each repeated phrase is stored once with a short code, and every occurrence in the text is replaced by that code
**✓ Correct**

Both steps matter: the code table, and the replacement that makes the text shorter.
:::

:::{dropdown} C. Each word is replaced by its definition
✗ Not correct

That plays on an English dictionary and makes the text longer.
:::

:::{dropdown} D. The text is converted to numbers of the same size
✗ Not correct

Compression must make it smaller.
:::


(U-CC-06)=
## Problem 6


How does **Huffman coding** compress text?

:::{dropdown} A. It writes the text in hexadecimal
✗ Not correct

Hex is a notation for the same bits; written out, it's longer.
:::

:::{dropdown} B. It replaces each character with its ASCII value
✗ Not correct

ASCII is the uncompressed starting point: 8 bits for every character.
:::

:::{dropdown} C. It gives frequent characters shorter codes and rare characters longer ones
**✓ Correct**

Built from the character frequencies using a binary tree.
:::

:::{dropdown} D. It sorts the characters alphabetically
✗ Not correct

Huffman goes by frequency, not alphabetical order.
:::


(U-CC-07)=
## Problem 7


Why must the code table (dictionary) be stored with compressed data?

:::{dropdown} A. To make the file larger
✗ Not correct

It does add a little size, but that's a cost, not the purpose.
:::

:::{dropdown} B. Without it, the codes can't be turned back into the original text
**✓ Correct**

Decompression looks each code up in the table. For large files the table is a tiny fraction of the size.
:::

:::{dropdown} C. To sort the data
✗ Not correct

The table maps codes to items; it doesn't sort.
:::

:::{dropdown} D. It doesn't need to be stored
✗ Not correct

Then nobody could decode the data.
:::


(U-CC-08)=
## Problem 8

*(Extra — optional)*


Building a Huffman tree, which two nodes are **merged** at each step?

:::{dropdown} A. Any two at random
✗ Not correct

The choice matters; it's what makes the code optimal.
:::

:::{dropdown} B. The two with the highest frequencies
✗ Not correct

That would give the most frequent characters the longest codes.
:::

:::{dropdown} C. The first two in alphabetical order
✗ Not correct

Huffman goes by frequency.
:::

:::{dropdown} D. The two with the lowest frequencies
**✓ Correct**

Repeatedly merging the two smallest (a greedy rule, using a priority queue) pushes rare characters deep in the tree, so they get the longest codes.
:::


(U-CC-09)=
## Problem 9

*(Extra — optional)*


Huffman codes are **prefix-free**: no code is the beginning of another. Why does that matter?

:::{dropdown} A. The bits can be decoded without separators between characters
**✓ Correct**

Reading left to right, as soon as the bits match a code, that's a character — no other code could continue it.
:::

:::{dropdown} B. It makes every code the same length
✗ Not correct

Huffman codes have different lengths; that's the point.
:::

:::{dropdown} C. It sorts the characters
✗ Not correct

Prefix-freeness is about decoding, not order.
:::

:::{dropdown} D. It removes the need for a code table
✗ Not correct

The table is still needed.
:::


(U-CC-10)=
## Problem 10

*(Extra — optional)*


The text `MISSISSIPPI` has 11 characters. Stored as 8-bit ASCII it takes 88 bits. How many bits does its Huffman encoding take?

:::{dropdown} A. 21
**✓ Correct**

Frequencies I 4, S 4, P 2, M 1 give code lengths of 1–3 bits: 21 bits in total, about a quarter of 88.
:::

:::{dropdown} B. 44
✗ Not correct

That's 4 bits per character, a fixed-length code.
:::

:::{dropdown} C. 88
✗ Not correct

That's the uncompressed ASCII size.
:::

:::{dropdown} D. 11
✗ Not correct

That would need 1 bit per character, which can't distinguish 4 different letters.
:::

