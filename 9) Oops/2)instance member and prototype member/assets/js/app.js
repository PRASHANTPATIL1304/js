//   object/instance and their constructor function will have same prototype

const cl=console.log ;

function Circle(rad){
    this.rad=rad;
    this.defaultLocation={x:0,y:0}
     this.duplicate=function(){

        ////
    }
}

let c1=new Circle(100)

let c2=new Circle(200)

let protooOFCircleConstr=Circle.prototype ;
let protoOfC1=Object.getPrototypeOf(c1);
let protoOfC2=Object.getPrototypeOf(c2);

cl(c1.toString())  // output from objectbase not from circlebase output: object object 
//prototype member


let obj1={}  //object literal :: also known as object constructor function

let obj2=new  Object() //object constructor Function 


//prototypeof obj1 === prototypeof obj2 === prototypeof object constructor === objectbase

let prototypeofObj1 = Object.getPrototypeOf(obj1);
let prototypeofObj2 = Object.getPrototypeOf(obj2);

let prototypeOfObjectFun =Object.prototype ;

cl(prototypeofObj1===prototypeofObj2) //true 

cl(prototypeofObj1=== prototypeOfObjectFun) //true




// important note ::object is (parent) prototype of arraybase is (parent) prototype of array constructor and arr1,arr2,arr3 

let arr1=[10,20,30,40,50] //array constructor 

let arr2=new Array(10)  // create empty spaces created 

let arr3=new Array(100,200,300,400) //array constructor 

//prototypeof arr1 === prototypeOf arr2 === prototypeOf array constructor is arraybase 


let prototypeOfArrConstr =Array.prototype ;
let prototypeofArr1 = Object.getPrototypeOf(arr1);
let prototypeofArr2 = Object.getPrototypeOf(arr2);



cl( prototypeOfArrConstr=== prototypeofArr1)  //true 

cl(prototypeofArr2===prototypeofArr1) //true

cl( prototypeOfArrConstr=== prototypeofArr2) //true 

//arraybase=objectbase
cl(prototypeOfArrConstr=== prototypeOfObjectFun)  //output: not objectbase because difference comparing arrayconstructor(arraybase)===objectconstructor(objectbase)   false
//arraybase prototypeof is objectbase

cl(prototypeOfArrConstr===prototypeofObj1)   //false


//prototypeof arraybase==objectBase
cl(Object.getPrototypeOf(prototypeOfArrConstr)=== prototypeOfObjectFun)   //true






