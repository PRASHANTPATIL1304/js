const cl=console.log

//create element,createtestNode,append ,prepend

// const infoContainer=document.getElementById('infoContainer')
// const heading=document.getElementById('heading')

// const para=document.createElement('p')

// para.innerText=`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloremque natus sunt accusamus!
//                             Suscipit vitae voluptatum sapiente quae quam quisquam modi facilis necessitatibus iusto! Sit
//                             quos
//                             voluptate magnam nesciunt repudiandae! Ipsa.`



// para.className='alert alert-info'


// cl(para,typeof para);


// infoContainer.append(para);  //dom ke andar dom set karna toh append  //do not use quote to pass append




//create h1 heading

// const heading01=document.createElement('h1')
// //cl(heading01, typeof heading01)

// heading01.innerText='hello javascript';

// heading01.className='alert alert-secondary'

// // infoContainer.append(heading01)        //add as a last child

// infoContainer.prepend(heading01)      //add as a first child



// const heading01=document.createElement('h1')    //create h1 tag

// let headingText=document.createTextNode('Main heading')  //createtextnode: add data in h1 tag 


// heading01.innerText=headingText   //error both are document object so not set therefore use append and prepend 

// heading01.append(headingText);

// heading01.className='display-2' 

// infoContainer.prepend(heading01);    

// cl(heading01, typeof heading01)



const ulList=document.getElementById('ulList')

const jsInfo=document.getElementById('jsInfo')

const skillList=document.createElement('li')

const skillText=document.createTextNode('sass')

skillList.prepend(skillText);

skillList.className='list-group-item'


cl(skillList,typeof skillList)


ulList.insertBefore(skillList,jsInfo)