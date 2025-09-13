class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class LinkedList<T> {
  head: ListNode<T> | null = null;

  find(value: T): ListNode<T> | null {
    let current = this.head;
    while (current) {
      if (current.value === value) return current;
      current = current.next;
    }
    return null;
  }

  append(value: T) {
    const newNode = new ListNode(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  prepend(value: T) {
    const newNode = new ListNode(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  clone(): LinkedList<T> {
    const newList = new LinkedList<T>();
    let current = this.head;
    while (current) {
      newList.append(current.value);
      current = current.next;
    }
    return newList;
  }

  static fromArray<U>(arr: U[]): LinkedList<U> {
    const list = new LinkedList<U>();
    arr.forEach((item) => list.append(item));
    return list;
  }
}
