const cl=console.log ;

// document.getElementByTagName('p')
//it gives html collection
//htmlcollection>>it is array like a object,not array
//htmlcollection>>it is a collection of document object


const listGroup=Array.from(document.getElementsByTagName('li'))
cl(listGroup,typeof listGroup)



listGroup.forEach((params)=>{
    let result=params.innerText;
    cl(result);
    params.innerText=`WelCome in the beautiful world of ${result}`
})