"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greetName(firstname) {
    return "hello " + firstname + ` hii ${firstname}`;
}
let fname = greetName("god");
console.log(fname);
function executer(anotherFunction) {
    setInterval(() => anotherFunction(), 1000);
}
function anotherFunction() {
    console.log("another function executed after 1 second");
}
executer(anotherFunction);
//# sourceMappingURL=index.js.map