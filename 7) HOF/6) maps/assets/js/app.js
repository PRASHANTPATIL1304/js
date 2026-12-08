// forEach caan not return a value and can not create new array automatically

const cl=console.log ;



let num=[10,20,30,40,50,60,70,80];



// num.forEach(n=>{
//     cl(n)               //print each array element
// })

// cl(newArray);




// let newArray=[]

// num.forEach(n=>{
//     newArray.push(n*2)
// });

// cl(newArray);




//for in method :keys give index number 


// let newArray=[]
// for(let key in num ){
//     //cl(key)                   //gives index number
//     let dbNO=num[key]*2          //convert index into number
//     newArray.push(dbNO)
// }
// cl(newArray);



//for of method : key gives array element 


// let numArray=[];
// for(let key of num){
//    numArray.push(key*2)
// }
// cl(numArray);



//map 

//map method each element apply same functionality
//we have given array and we have to create new array
//it returns a  new array
//by applying same functionality on every element of the give array

// let num=[7,15,30,42,33,52,70,81,90];

// console.time('map')   //to check time taken to run the program which has console.time and console.timeend

// let doubleNum=num.map(function(params){
//     return params*2
// });


// cl(doubleNum);

// console.timeEnd('map')


// let num=[10,20,30,40,50,60,70,80,90]

// let newArray01=[]
// num.forEach(params=>{
//    // let sqt=Math.sqrt(params).toFixed(2);  //output is giving in string 
//     let sqt=+Math.sqrt(params).toFixed(2);   //plus sign convert string into number 
//     newArray01.push(sqt)
//     cl(sqt,typeof sqt)
// })

// cl(newArray01);


//in map methods

// let sqtArray=num.map((param) =>{
//     return +Math.sqrt(param).toFixed(2);
// })

// let sqtArray=num.map(param => +Math.sqrt(param).toFixed(2) );   single line output

// cl(sqtArray);





//create array of company name 
//['company one','company two',.....]

var companies = [
    { name: "Company One", category: "Finance", start: 1981, end: 2003 },
    { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
    { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
    { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
    { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
    { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
    { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
    { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
    { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];

let newCompany=[];

for(let i =0; i<companies.length ; i++){
   // cl(companies[i].name);
    newCompany.push(companies[i].name);
};

cl(newCompany)