var cl=console.log

const paraInfo=document.getElementById('paraInfo')
const skillSet01=document.getElementById('skillSet01')
const skillSet02=document.getElementById('skillSet02')



//traversing>>selecting the html element on the basis of there relationship



let getList=skillSet01.childNodes; //it gives nodelist([texnode,text,(white space)}],string,html element) //textnode=text=whitespace  text means space //nodelist combination of space and html element
cl(getList,typeof getList)

let pInfo=paraInfo.childNodes;  //pinfo converted into array
cl(pInfo,typeof pInfo)

cl(pInfo[0])
cl(pInfo[0].textContent)
//cl(pInfo[0].innerText)  //not use innertext
cl(pInfo[1])

pInfo.forEach((ele)=>
    //cl(ele.innerText)
    cl(ele.textContent)
)

pInfo[0].textContent='hello angular'


// ------------------------------------------------------------------------------------------------------

let listGroup=[...skillSet01.childNodes];  //it gives html collection
cl(listGroup)

cl(listGroup[0])
cl(listGroup[1])
cl(listGroup[2])
cl(listGroup[3])
cl(listGroup[4].children)

listGroup.forEach((params)=>{
   // cl(params.innerText)
    let result=params.innerText;
    //cl(result)

    params.innerText=`welcome to the beautiful wolrd of ${result}`
})

// ------------------------------------------------------------------------------------------------------


//count the number of html elements

cl(skillSet02.childElementCount)

//or store int in variable to apply


let result=skillSet01.childElementCount
cl(result)



// ------------------------------------------------------------------------------------------------------

//get first child

let getChild=skillSet01.firstChild;   //it gives text node(space)
cl(getChild)

let getChild1=skillSet01.firstElementChild;    //it give first html element
cl(getChild1.innerText)


let getChild2=skillSet01.lastChild;      //it gives text node(space)
cl(getChild2.innerText)


let getChild3=skillSet01.lastElementChild;   //it gives last html element
cl(getChild3.innerText)


// ------------------------------------------------------------------------------------------------------

