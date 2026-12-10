const cl=console.log 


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


//printing newarray object by for loops

// let newCompany=[];

// for(let i =0; i<companies.length ; i++){
//    // cl(companies[i].name);
//     newCompany.push(companies[i].name);
// };

// cl(newCompany)


//printing newarray objectby foreach method

// let compName=[]

// companies.forEach(comp=>{
//    compName.push(comp.name);

// })

// cl(compName)



//printing newarray objectby map method

// let CompanyName=companies.map((params)=>{
//         return params.name  
       
// })


// cl(CompanyName)


// //praactice 1: create new array element like this ['company name(1981-2003)] gives me this output 

// //by using for loop

// let result=[]

// for(let i=0;i<companies.length;i++){
//     result.push(`${companies[i].name}(${companies[i].start}-${companies[i].end})`)
// };

// cl(result);

// //by using forrach

// let resultNew=[]

// companies.forEach((params)=>{
//     resultNew.push(`${params.name}(${params.start}-${params.end})`)
// })


// //by using maps

// let result01=companies.map((params)=>`${params.name}(${params.start}-${params.end})` )

// cl(result01)

// //practice 2 create new array element like this ['company name-category',....]

// //crreating new array by using for loop

// let result02=[];

// for(let i=0;i<companies.length;i++){
//     result02.push(`${companies[i].name}-${companies[i].category}`)
// }

// cl(result02)


// //creating new array by using foreach

// let result03=[]

// companies.forEach(params=>{
//     result03.push(`${params.name}-${params.category}`)
// })

// cl(result03)


// //creating new arraay by using maps

// let result04=companies.map(params=>`${params.name}-${params.category}`)

// cl(result04)


//practice3=crreate new array look each element like this['company name-company age',.....]

//by using for loop

let result5=[]

for(i=0;i<companies.length;i++){
    result5.push(`${companies[i].name}-${companies[i].end-companies[i].start}`)
}

cl(result5)


//by using foreach

let result6=[]

companies.forEach(params=>result6.push(`${params.name}-${params.end-params.start} years`))

cl(result6);


//by using map method

// let result7=companies.map(params=>`${params.name}-${params.end-params.start} years`)

//or

let result7=companies.map(params=>{

return `${params.name}-${params.end-params.start} years`
})


cl(result7)