const cl=console.log ;

//cl(document.getElementsByClassName('info'))
// getElementsByClassName('info')
//multiple selection method
//it gives html collection
//htmlcollection>>it is array like object ,not array
//htmlcollection>>it is a collection of document object


const listGroup=document.getElementsByClassName('list-group-item')
cl(listGroup,typeof listGroup)                            //list group is html collection not a array

//listGroup.style.backgroundcolor='green'  //error we can not apply property on html collection and we have to iterate array

// cl(listGroup.length)  //find htmlcollection length

//print data from htmlcollection use for loop

for(i=0;i<listGroup.length;i++){
   // cl(listGroup[i])
    listGroup[i].style.backgroundColor='red';
    listGroup[i].style.color='#fff';
    listGroup[i].style.marginTop='10px';

}


//listGroup.pop() ; //not work because it is not array is array like object or htmlcollection
//convert it into array by using Array.from () or spread Operator  [...]


// let newList=Array.from(listGroup)
// cl(newList,typeof newList)

let newList1=[...listGroup]
cl(newList1,typeof newList1)


//now we can perform hof function because converted to array

newList1.forEach((ele)=>{
    cl(ele);
    ele.style.backgroundColor="green";
    ele.style.color='red';
    ele.style.marginTop='20px';
})


// short trick: convert it into array

// const listGroup=Array.from(document.getElementsByClassName('list-group-item'));
// const listGroup=[...document.getElementsByClassName('list-group-item')];
// cl(listGroup,typeof listGroup)



// listGroup.forEach(ele=>ele.classList.add('active'))

//or

listGroup.forEach(ele=>{
    ele.classList.add("active01")
})






