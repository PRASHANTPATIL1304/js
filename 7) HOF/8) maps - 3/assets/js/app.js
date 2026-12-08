const cl=console.log 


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


// pratice 1: obj in array
// [
//     {
//         compName:'company one',
//         lifeSpan:'1981-2003'
//     }
// ]


//by using for loop

let result=[]

for(let i=0;i<companies.length;i++){
    let obj={
        compName:companies[i].name,
        lifeSpan:`${companies[i].start}-${companies[i].end}`
    }
    result.push(obj);

}

cl(result);



//by using foreach

let result1=[]

companies.forEach((params)=>{
    let obj={
        compName:params.name,
        lifeSpan:`${params.start}-${params.end}`
    }
    result1.push(obj)

})

cl(result1)


//by using maps

let result3=companies.map((params)=>{
    // let obj={
    //     compName:params.name,
    //     lifeSpan:`${params.start}-${params.end}`
    // }
    // return obj

    //or 

    return {
        compName:params.name,
        lifeSpan:`${params.start}-${params.end}`
    }

})

cl(result3)


// practice 2: obj in array 

// // [
// //     {
// //         company:'company one',
// //         age:22 Years
// //     }
// // ]


//by using for loop

let result4=[]

for(let i=0;i<companies.length;i++){
    let obj={
        compName:companies[i].name,
        age:`${companies[i].end-companies[i].start} Years`
    }

    result4.push(obj)

}

cl(result4)


//by using foreach

let result5=[]

companies.forEach((params)=>{
    let obj={
        compName:params.name,
        age:`${params.end-params.start} Years`
    }

    result5.push(obj)

})

cl(result5)


//by using map

let result6= companies.map(comp=> {
    return{ 
    compName:comp.name,
     lifeSpan:`${comp.start}-${comp.end} Years`
    }
})

cl(result6)



//practice 3:

// [

//     {
//         compName:'company one'
//         details:'the name of company is company one,category is finance and it run for 22 years'
//     }
// ]

//by using for loop

let result7=[]

for(i=0;i<companies.length;i++){
    let obj={
        compName:companies[i].name,
        details:`the name of company is ${companies[i].name},categoary is ${companies[i].category} and it run for ${companies[i].start}-${companies[i].end} Years`
    }
        result7.push(obj)
}

cl(result7)


//by using foreach

let result8=[]

companies.forEach((params)=>{
    let obj={
        compName:params.name,
        details:`the name of company is ${params.name},categoary is ${params.category} and it run for ${params.start}-${params.end} Years`
    }
        result8.push(obj)

})

cl(result8)


//by using maps 


// let result9=companies.map((params)=>{
//     return {
//         compName:params.name,
//         details:`the name of company is ${params.name},categoary is ${params.category} and it run for ${params.start}-${params.end} Years`
//     }


// })

//or

let result9=companies.map((params)=>( {
        compName:params.name,
        details:`the name of company is ${params.name},categoary is ${params.category} and it run for ${params.start}-${params.end} Years`
    


}))

cl(result9)


//practice 4:

// [
//     {
//         compName:"company one",
//         lifeSpan:"1981-2003",
//         duration:"run for 22 years",
//         catg:'the category is finance'
//     }
// ]


let result10=companies.map(params=>{
    return{
        compName:params.name,
        lifeSpan:`${params.end}-${params.start}`,
        duration:`Run for ${params.end-params.start} Years`,
        catg:`the category is ${params.category}`
    }
})

cl(result10)