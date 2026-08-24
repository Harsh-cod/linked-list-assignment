# Linked List Assignment

## Name

Harsh Thakur

## Assignment Title

Linked List Assignment

## About Linked List

A linked list is a linear data structure made up of nodes. Each node contains a value and a reference to the next node.

The first node is called the head, and the last node points to null.

Example:

`10 → 20 → 30 → null`

## Methods Implemented

* `addFirst(value)` - Adds a node at the beginning.
* `addLast(value)` - Adds a node at the end.
* `deleteFirst()` - Deletes the first node.
* `deleteLast()` - Deletes the last node.
* `print()` - Prints all nodes in the linked list.

## How It Works

The `head` stores the first node of the list.

The `next` property connects one node to the next node.

While traversing the list, `current = current.next` moves the current node to the next node.

## Example Output

```text
Empty list:
null

Adding elements:
10 → 20 → 30 → null

Adding at beginning:
5 → 10 → 20 → 30 → null

Deleting from beginning:
10 → 20 → 30 → null

Deleting from end:
10 → 20 → null
```

## Conclusion

This assignment helped me understand how a linked list works and how nodes can be added, deleted, and displayed from different positions.
