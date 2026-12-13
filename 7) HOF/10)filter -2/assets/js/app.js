const cl=console.log 

//filter
//we have given array with aat least one condition
//we have to create a array of those element who pass the given condition
//length of the new array may be may not  be=length of given array



var companies = [
    { name: "Company One", category: "Finance retail", start: 1981, end: 2003 },
    { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
    { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
    { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
    { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
    { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
    { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
    { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
    { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];



//practice 1: create a array of company who category is retail



//using for loop using combination of toLowerCase and trim

let result=[]

for(let i=0;i<companies.length;i++){
    if(companies[i].category.toLowerCase().trim()==='retail'){   //due to trim due to space to lowecase because retail in capital ad small
        result.push(companies[i]);
    }
}

cl(result)


//or using indexof


let result1=[]

for(let i=0;i<companies.length;i++){
    if(companies[i].category.toLowerCase().indexOf('retail')>-1){    //special case study this case
        result1.push(companies[i]);
    }
}

cl(result1)

//or using includes


let result2=[]

for(let i=0;i<companies.length;i++){
    if(companies[i].category.toLowerCase().includes('retail')){
              result2.push(companies[i])
    }
}

cl(result2)


//by using foreach

let result3=[]

companies.forEach((params)=>{
    if(params.category.toLowerCase().trim()==='retail'){
        result3.push(params)
    }
})

cl(result3)

//or indexof

let result4=[]

companies.forEach((params)=>{
    if(params.category.toLowerCase().indexOf('retail')>-1){
        result3.push(params)
    }
})

cl(result4)

//orincludes

let result5=[]

companies.forEach((params)=>{
    if(params.category.toLowerCase().includes('retail')){
        result5.push(params)
    }
})

cl(result5)


//by using filter

let result6=companies.filter((params)=>{
   // return (params.category.toLowerCase().trim()==='retail')
   // return (params.category.toLowerCase().indexOf('retail')>-1)
    return (params.category.toLowerCase().includes('retail'))

})

cl(result6)


//return both containing finance and retail 

let result7=companies.filter((params)=>{
   
    return (params.category.toLowerCase().includes('retail') ||params.category.toLowerCase().includes('finance'))

})

cl(result7)