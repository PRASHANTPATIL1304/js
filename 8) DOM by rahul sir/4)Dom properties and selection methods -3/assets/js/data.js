var cl=console.log

//ClassList,ClassName

const heading=document.getElementById('heading')


// let result=heading.classList;
// cl(result)                             //gives domTokenList


//domtokenLIst convert into array 
let result2=[...heading.classList];        //gives in array
cl(result2)      

heading.classList.add('info');    //add continution to old class classList

heading.className="alert alert-info";  //classname remove old classes and addalert alert info

let result=heading.className;   //given in string formaat
cl(result)