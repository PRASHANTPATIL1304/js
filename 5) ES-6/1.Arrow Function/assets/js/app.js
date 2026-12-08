// //Arrow function: An Arrow Function is a shorter way to write a function in JavaScript. 
// // It was introduced in ES6 (ECMAScript 2015).
// //It uses the => (arrow) symbol.


const cl = console.log;

// //normal function  
// function add(a, b) {
//     return a + b;
// }

// cl(add(10, 20)); // 30


// //arrow function
// const addition = (a, b) => {
//     return a + b;
// };

// cl(addition(10, 20)); // 30


// //example 1: to write the arrow function 

// var doubleAmout=function(amount){
//     return amount*2
// }

// var doubleAmout1=(amount)=>{  //need to be return or given undefined output becausue bracket are used 
//     return amount*3
// }

// var doubleAmout3=(amount)=>amount*4  //arroa function does not need return if we use arrow function directly

// let result1=doubleAmout3(50)

// cl(result1)

// //example 2: write arrow function to write multiplication of two number 

// let multiplication=(n1,n2)=> n1*n2

// cl(multiplication(10,20))





// - Normal function: this depends on how the function is called.
// - Arrow function: this comes from where the arrow function is defined (lexical scope).

var person={
    fname:"jhon",
    lname:"doe",
    age:42,
    // fullName:function(){

    //     return this.fname + " " +this.lname
    // }

     fullName:()=>{
        return this.fname + " " +this.lname                    //undefined answer because arrow function dont have his own this keyword 
                                                               // not appropriate answer this keywords represent wondows object 
     }

};

let getFullName=person.fullName();  //call function
cl(getFullName)

let getFullName1=person.fullName; //define function
cl(getFullName1)