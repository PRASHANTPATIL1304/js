//hoising: all the declartion in scope are get shifted aat the top of scope

//anonymous function: a function without a name

//first class function: a function stored as a value in varible 
// doubleamounr1 is firstclass function and storedd value is anonymous function

//function expression: doubleamount1 and doubleamount2 is function expresssion we can not use before declaration 

//function declaration doubleamount3 is function declaration

const cl=console.log ;

var doubleamount1=function(amount){
    return amount*2
}

// function doubleamount3(amount){
//     return amount*2
// }


cl(doubleamount1(1000));  //2000





// doubleamount2(1000);  //doubleamount2 is not defined 

//console.log(doubleamount2())  //doubleamount2 is not defined


//next program 


//doubleamount2(1000);  //doubleamount2 is not a function 

//console.log(doubleamount2())  //undefined beacause function hoisting is done 



var doubleamount2=function(amount){
    return amount*3
}




