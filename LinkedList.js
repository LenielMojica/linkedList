import { Node } from "./Node.js"
export class LinkedList {
  constructor() {
    this.nodes = null;
  }

  append(value, current = this.nodes) {
    if (current === null) {
      this.nodes = new Node();
      this.nodes.value = value;
      return;
    }
    if (current.nextNode === null) {
      current.nextNode = new Node();
      current.nextNode.value = value;
      return;
    }
    current = current.nextNode;
    this.append(value, current);
  }

  prepend(value) {
    if (this.nodes === null) {
      this.nodes = new Node(value);
      return;
    }
    const node = new Node();
    node.value = value;
    node.nextNode = this.nodes;
    this.nodes = node;
  }
  size(current = this.nodes) {
    let total = 0;
    if (current === null) return total;
    total++;
    current = current.nextNode;
    return this.size(current) + total;
  }
  head() {
    if (this.nodes === null) return undefined;
    return this.nodes;
  }
  tail() {
    if (this.nodes === null) return undefined;
    let tail = this.nodes;
    for (let i = 1; i < this.size(); i++) {
      tail = tail.nextNode;
    }
    return tail;
  }
  at(index) {
    if (index < 0) return undefined;
    let current = this.nodes;
    for (let i = 0; i < index; i++) {
      if (current === null) return undefined;
      current = current.nextNode;
    }
    return current.value;
  }
  pop() {
    if (this.nodes === null) {
      return undefined;
    }
    let oldNode = this.nodes;
    this.nodes = this.nodes.nextNode;
    return oldNode;
  }
  contains(value) {
    let current = this.nodes;
    for (let i = 0; i < this.size(); i++) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }
  findIndex(value) {
    if (!this.contains(value)) return -1;
    let current = this.nodes;
    for (let i = 0; i < this.size(); i++) {
      if (current.value === value) return i;
      current = current.nextNode;
    }
  }
  toString() {
    if (this.nodes === null) return "";
    let chain = "";
    let current = this.nodes;
    for (let i = 0; i < this.size() + 1; i++) {
      if (current === null) {
        return (chain = chain + "->" + null);
      }
      const string = `(${current.value})`;
      if (this.findIndex(current.value) == 0) {
        chain = chain + string;
      } else {
        chain = chain + "->" + string;
      }
      current = current.nextNode;
    }

    return chain;
  }
  insertAt(index,...values){

   for(let value of values)
    { 
    let current = this.nodes;
    for (let i = 0; i < this.size(); i++) {
      if (i === index-1) {
let newNode = new Node();
newNode.nextNode=current.nextNode
newNode.value = value;
         current.nextNode=newNode
         break
      }
      current = current.nextNode;
    }
    

  }
}
removeAt(index){
if(this.at(index)===undefined) {
    
throw new RangeError("Out of range")

}
let current=this.nodes
for (let i=0;i<this.size();i++){
if (
  this.findIndex(current.value) === index - 1 &&
  this.findIndex(current.value)!=0
) {
  current.nextNode = current.nextNode.nextNode;
  return;
}
else if (this.findIndex(current.value) == 0){
this.pop()
} 
current = current.nextNode;
}
}
}


