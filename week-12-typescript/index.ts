function greetName(firstname : string){
    return "hello " + firstname + ` hii ${firstname}`;
}

let fname  = greetName("god");
console.log(fname);

function executer(anotherFunction : Function){
    setInterval(() => anotherFunction(), 1000)
}

function anotherFunction(){
    console.log("another function executed after 1 second");
}

executer(anotherFunction);

function delayedCall(fn: () => void){
    setTimeout(fn, 1000);
}

delayedCall(function(){
    console.log("hi there");
})