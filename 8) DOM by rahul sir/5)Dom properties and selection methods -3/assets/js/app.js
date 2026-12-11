const cl=console.log

//create element

const infoContainer=document.getElementById('infoContainer')
const heading=document.getElementById('heading')

const para=document.createElement('p')

para.innerText=`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloremque natus sunt accusamus!
                            Suscipit vitae voluptatum sapiente quae quam quisquam modi facilis necessitatibus iusto! Sit
                            quos
                            voluptate magnam nesciunt repudiandae! Ipsa.`



para.className='alert alert-info'


cl(para,typeof para);


infoContainer.append(para);  //dom ke andar dom set karna toh append  //do not use quote to pass append


//create h1 heading

const heading01=document.createElement('h1')
//cl(heading01, typeof heading01)

heading01.innerText='hello javascript';

heading01.className='alert alert-secondary'

infoContainer.append(heading01)