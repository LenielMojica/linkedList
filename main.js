import { LinkedList } from "./LinkedList.js";
const list= new LinkedList()
console.log(list)
list.append(2)
list.append(3);

list.append(4);
list.insertAt(2, 10, 6);

console.log(list.toString());