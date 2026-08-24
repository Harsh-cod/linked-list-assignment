class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  addFirst(value) {
    const newNode = new Node(value);

    newNode.next = this.head;
    this.head = newNode;
  }

  addLast(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      current = current.next;
    }

    current.next = newNode;
  }

  deleteFirst() {
    if (this.head === null) {
      return;
    }

    this.head = this.head.next;
  }

  deleteLast() {
    if (this.head === null) {
      return;
    }

    if (this.head.next === null) {
      this.head = null;
      return;
    }

    let current = this.head;

    while (current.next.next !== null) {
      current = current.next;
    }

    current.next = null;
  }

  print() {
    let current = this.head;
    let result = "";

    while (current !== null) {
      result += current.value + " → ";
      current = current.next;
    }

    console.log(result + "null");
  }
}


// Testing

const list = new LinkedList();

console.log("Empty list:");
list.print();

console.log("Adding elements:");
list.addLast(10);
list.addLast(20);
list.addLast(30);
list.print();

console.log("Adding at beginning:");
list.addFirst(5);
list.print();

console.log("Deleting from beginning:");
list.deleteFirst();
list.print();

console.log("Deleting from end:");
list.deleteLast();
list.print();