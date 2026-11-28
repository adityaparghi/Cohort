"use strict";
// function greetName(firstname : string){
//     return "hello " + firstname + ` hii ${firstname}`;
// }
Object.defineProperty(exports, "__esModule", { value: true });
// let fname  = greetName("god");
// console.log(fname);
function executer(anotherFunction) {
    let count = 0;
    setInterval(() => {
        count++;
        anotherFunction(count);
    }, 1000);
}
function anotherFunction(count) {
    console.log(`another function executed after ${count} second`);
}
executer(anotherFunction);
// function delayedCall(fn: () => void){
//     setTimeout(fn, 5000);
// }
// delayedCall(function(){
//     console.log("hi there");
// })
//# sourceMappingURL=index.js.map