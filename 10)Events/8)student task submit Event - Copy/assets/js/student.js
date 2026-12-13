const cl=console.log;


const stdForm=document.getElementById('stdForm')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const stdTableBody=document.getElementById("stdTableBody")


// let stdsArr=[]   //temporary storage for curd create array (in -memory databse)


//this way database pushed or stored in database
let stdsArr=[
    {
        fname:"prashant",
        lname:"patil",
        email:"prashantpatil1329@gmail.com",
        contact:"8767104058"

},
{
       fname:"pratiksha",
        lname:"patil",
        email:"pratikshpatil1329@gmail.com",
        contact:"8767104059"
}
]


function  renderStdTr(arr){    //same prashant and pratiksha object also printing in arr so solve this 
     let result=""
     arr.forEach((std,i)=>{
        result +=` <tr>
                            <td>${i+1}</td>
                            <td>${std.fname}</td>
                            <td>${std.lname}</td>
                            <td>${std.email}</td>
                            <td>${std.contact}</td>
                            <td class="text-center"><i class="fa-solid fa-pen-to-square fa-2x" role="button"></i></td>
                            <td class="text-center"><i class="fa-solid fa-delete-left fa-2x" role="button"></i></td>
                        </tr> `
     })
     
stdTableBody.innerHTML=result
}

renderStdTr(stdsArr);  //display existinf students on page load

function onStdAdd(eve){                              
    eve.preventDefault();                           
    let stdObj={
        fname:fnameControl.value,
        lname:lnameControl.value,                        //create key own values comes from form
        email:emailControl.value,
        contact:contactControl.value,
        id:crypto.randomUUID
                                                    
    }
    stdsArr.push(stdObj)         //create Api Success

    stdForm.reset()

    //renderStdTr(stdsArr)  //instead of creating all Tr double loaded same element (newly added) twice so create 
    //we will create only one tr for the new std obj
    //and append it in tbody

    let tr=document.createElement('tr')

    tr.innerHTML=`
                            <td>${stdsArr.length}</td>
                            <td>${stdObj.fname}</td>
                            <td>${stdObj.lname}</td>
                            <td>${stdObj.email}</td>
                            <td>${stdObj.contact}</td>
                            <td class="text-center"><i class="fa-solid fa-pen-to-square fa-2x" role="button"></i></td>
                            <td class="text-center"><i class="fa-solid fa-delete-left fa-2x" role="button"></i></td>
                         `

    stdTableBody.append(tr)
}



stdForm.addEventListener('submit',onStdAdd)


