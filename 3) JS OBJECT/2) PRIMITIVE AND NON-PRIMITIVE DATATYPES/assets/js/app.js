//primitive hold values and non-primitive holds the references 
const cl=console.log ;


//simple example understand primitive in variable 

var x=100;
var y=x;


x=500;

cl(x);  //500
cl(y);  //100    


//simple example to understand non-primitive in object 

var person1={
    fname:"prashant",
    lname:"patil"
}

var person2=person1;

person2.fname="jhon";

cl(person1);  //jhon patil   because non primitive hold reference 
cl(person2);  //jhon patil


//other example in function

var car="maruti 800"

function child(){
    car="bmw "
}

child();
cl(car);  //bmw  (acccess same variable )



var car2="maruti 800"

function child2(){
   var car2="bmw "
}

child2();
cl(car2);  //Maruti 800 because scope changed 



