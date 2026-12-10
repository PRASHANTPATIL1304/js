var cl=console.log

//event=when user interact with website then event occurs


const box=document.getElementById('box');
const btnInfo=document.getElementById('btnInfo')

box.style.width='300px';
box.style.height='300px';
box.style.backgroundColor='red';

//syntax:
//documentOBj.addEventLister('eventname',callbackfunction)


// btnInfo.addEventListener('click',function(){
//     box.classList.add("d-none")
// })

// btnInfo.addEventListener('click',function(){
//     box.classList.remove("d-none")
// })


//remove add box by addeventListener

// btnInfo.addEventListener('click',function(){
//     box.classList.toggle("d-none")
// })


//by using condition when d-none class not present on id box

// let flag=true

// let hideShow=()=>{                                          
//     if(flag===true){
//         box.style.display='none'
//         flag=false                                         //again click theirfore chnage value to false

//     } else{
//         box.style.display='block'
//         flag=true
//     }                                            

// }


//d-none alreaady present on box id

const hideShow=()=>{
    let classes=box.className;
   // cl(classes,typeof classes)                                    //string format
    if(classes.includes('d-none')){
        box.classList.remove('d-none')
    }else{
        box.classList.add('d-none')
    }
}




btnInfo.addEventListener('click',hideShow)