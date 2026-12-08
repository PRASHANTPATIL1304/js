const cl=console.log ;


// //normal template literal 

// var fname="prashant "
// var lname="patil"
// var age=22
// var nativePlace="udgir"
// var profile="Mean stack developer"

// //hello there,i'm prashant patil from udgir and i am mean stack developer 

// var result=`hello,i'm ${fname} ${lname} from ${nativePlace} and i am ${profile} `;

// cl(result);


// var textInfo=document.getElementById("info");
// textInfo.innerText=result ;


// in object template literal use

var sachin ={

    fname:"sachin tendular ",
    country:"india",
    role:'batsman',
    testRuns:1600,
    centuries:100

};



//Hello i am Sachin Tendulakar and i am from india 

var result1=`hello i am ${sachin.fname} and i am from ${sachin.country}`;

cl(result1);

var textInfo=document.getElementById("info");
textInfo.innerText=result1 ;
