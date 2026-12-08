//Inheritance  : access parent property 
//prototype ::called as parent object

//mosh hemdani:: youtube reference

//notes
//function are also object

//every object creation done by only construction function




const cl=console.log ;

// function Circle(rad){
//     this.rad=rad;
//     this.defaultLocation={x:0,y:0}
//      this.duplicate=function(){

//         ////
//     }
// }

// function Square(side){
//     this.side=side;
//     this.duplicate=function(){

//         ////
//     }
// }

// function Ellipse(){
//      this.duplicate=function(){

//         ////
//     }
// }




// shape (object constructor) is a prototype of Circle,sqaure and ellipse


let obj1={}  //object literal :: object constructor function

let obj2=new  Object() //object constructor Function 

cl(obj1);

// cl(obj1.getName());undefined():: obj1.getName() is not  a function

cl(obj1.toString()); //check tostring method in obj1 and if not method go to objectbase method present then method call from
// objectbase (parent) 


cl(obj2);


let protoOfObj1=Object.getPrototypeOf(obj1);   //objectbase
let protoOfObj2=Object.getPrototypeOf(obj2);   //objectbase

cl(protoOfObj1===protoOfObj2)


//a object with has no prototype is called as objectbase

//array created by array constructor(arraybase) prototype  which has prototype objectbase


let arr1=[10,20,30,40];  //Array Literal :: Array Constructor 

let arr2=new Array(100,200,300)  //Array Constructor 

let x =arr1.pop()

cl(x)