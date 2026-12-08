const cl = console.log;

// Prototype base Inheritance
// Abstraction :: Hide details and show insentals


// clousers in JS :: A function with laxical scope
// lexical scope :: scope of the parent function, when we call or return a function(inner)
// inside another function(outer)


//when we call output function then inner function defination store in f1 variable and that can
//access outer function properties is known as closure 


function outerFun(){
    var x = 10
    return function innerFun(){
        x++
        return x
    }
}

// innerFun()
let f1 = outerFun()   //this will store inner function (inner function can access parent function properties)

cl(f1)  //return inner function 

cl(f1()) // 11
cl(f1()) // 12
cl(f1()) // 13
cl(f1()) // 14

let f2 = outerFun() // x = 10
cl(f2()) // 11
cl(f2()) // 12






//note: 

// function test(){

//     return 100
// }

//let x=test()  //return only 100.