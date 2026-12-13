const cl=console.log

//document.querySelectorAll('')  /class,id,tag can we used
//multipl selection method
//it gives nodeList
//nodeList>> it is array like a object,not a array
//nodelist>>it is a collection of document object


// const listGroup=document.querySelectorAll('li')
const listGroup=[...document.querySelectorAll('li')]   //converted into array if we want to use for loop
// cl(listGroup);

// nodelist can we use foreach method directly used because it has foreach method present  (can not use for loop first convert into array)

// listGroup.forEach((params)=>{
//     cl(params.innerText)
// })



listGroup.forEach((params)=>{
    let result=params.innerText           //get and set 
    params.innerText=`hello ${result}`
})


const skillList=document.querySelectorAll('.skillSet02>li')
//cl(skillList)


const skillSet01=document.querySelectorAll(".skillSet02 li:nth-child(odd)");
//cl(skillSet01)

const skillSet02=document.querySelectorAll("#skillSet02 li:nth-child(even)");

skillSet01.forEach((params)=>{
    params.classList.add('bg-primary')
})


skillSet02.forEach((params)=>{
    params.style.backgroundColor='red';
    params.style.color='#fff';
})


const firstname=document.getElementById('firstName')          //form control get set
let result=firstname.value;
firstname.value='Tendulkar'


