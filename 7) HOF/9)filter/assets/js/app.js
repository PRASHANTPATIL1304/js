const cl=console.log 




//filter
//we have given array with aat least one condition
//we have to create a array of those element who pass the given condition
//length of the new array may be may not  be=length of given array



let num=[65,34,30,15,53,73,23,10,45,76]


//by using for loop

let result=[]

for(let i=0;i<num.length;i++){
    if(num[i]%2===0){
       result.push(num[i])
    }
}

cl(result)


//by using foreach

let result1=[]

num.forEach((params)=>{
    if(params%2===0){
        result1.push(params)
    }
})

cl(result1)



//by using filter :makes true values of array

// let result2=num.filter((params)=>{
//     if(params%2==0){
//         return true;
//     }
//     else{
//         return false;
//     }
// })

//or


// let result2=num.filter((params)=>{
//     return params%2==0
    
// })

//or

let result2=num.filter((params)=> params%2==0)  //filter le callback function ke block main direct condition ko return karo

cl(result2)


// practice 1:create a Array of number which are divisible by 3 and 5


//by using for loop

let result3=[]

for(i=0;i<num.length;i++){
    if(num[i]%3===0 && num[i]%5===0){
        result3.push(num[i])
    }
}

cl(result3)


//by using foreach

let result4=[]

num.forEach((params)=>{
    if(params%3===0 && params%5===0){
        result4.push(params)
    }
})

cl(result4)


//by using filter

// let result5=num.filter((params)=>params%3==0 && params%5===0)

//or

let result5=num.filter((params)=>{
   return (params%3==0 && params%5===0)
})
cl(result5)



//practice3:create a array of number which are divisible by 3 and double it


//by using for loop

let result6=[]

for(let i=0;i<num.length;i++){
    if(num[i]%3==0){
        result6.push(num[i]*2)
    }
}

cl(result6)


//by using foreach

let result7=[]

num.forEach((params)=>{
    if(params%3===0){
        result7.push(params*2)
    }
})

cl(result7)


//by using filter

// let result8=num.filter((params)=>{
//     return (params%3===0)
// })

// cl(result8)

// let newArray=result8.map((ele)=>{
//     return ele*2;
// })


//or 

// let result8=num.filter((ele)=>{
//     return ele%3==0
// }).map((params)=>{
//     return params *2
// });



//or

let result8=num.filter((ele)=>ele%3==0).map((params)=> params *2);

cl(result8)



//practice 3:array of company who run for at least 10 years
//(end-start>=10)
// [{ name: "Company One", category: "Finance", start: 1981, end: 2003 }...]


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

let result9=[]

for(let i=0;i<companies.length;i++){
    let age=(companies[i].end-companies[i].start)
    if(age>=10){
        result9.push(companies[i]);
    }
}

cl(result9)


//by using foreach

let result10=[]

companies.forEach(params=>{
    if(params.end-params.start>=10){
        result10.push(params)
    }
})

cl(result10)


let result11=companies.filter((params)=>{
    return(params.end-params.start>=10)
})