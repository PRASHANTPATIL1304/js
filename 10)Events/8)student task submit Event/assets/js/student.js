const cl=console.log;

const stdForm=document.getElementById('stdForm')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')


let stdsArr=[]   //temporary storage for curd create array (in -memory databse)


//this way database pushed or stored in database
// let stdsArr=[
//     {
//         fname:"prashant",
//         lname:"patil",
//         email:"prashantpatil1329@gmail.com",
//         contact:"8767104058"

// },
// {
//        fname:"pratiksha",
//         lname:"patil",
//         email:"pratikshpatil1329@gmail.com",
//         contact:"8767104059"
// }
// ]


function onStdAdd(eve){                              
    eve.preventDefault();                           
    let stdObj={
        fname:fnameControl.value,
        lname:lnameControl.value,                        //create key own values comes from form
        email:emailControl.value,
        contact:contactControl.value
                                                    
    }
    stdsArr.push(stdObj)         //create Api Success
}



stdForm.addEventListener('submit',onStdAdd)


