const cl=console.log;

//submit is a form event

const todoForm=document.getElementById('todoForm')
const todoItemControl=document.getElementById('todoItemControl')
const todoContainer=document.getElementById("todoContainer")

//submit event default behaviour to reload the page
// function onTodoAdd(){
//     cl('submitted')
// }

//submit event default behaviour to reload the page to solve this we have to event
// function onTodoAdd(eve){
//     eve.preventDefault()
//     cl('submitted')
// }

//
//thiss array DB(memory Db)
let todosArr=[
    {
    todoItem:'js'
},
{
    todoItem:"ts"
}
]

 function onTodoAdd(eve){
     eve.preventDefault()
     let todoObj={
        todoItem:todoItemControl.value       //form control has value 

     }
     cl(todoObj)
     todoForm.reset()  //delete the data when refresh or session expire
     todosArr.push(todoObj) //create api call ::create anew LI for new Object
    // createList(todosArr)
     //creatLIst(todoArr) instead of creating all li,we have to create only one li and add in ul (productivity loss)
     let li=document.createElement('li');
     li.className='list-group-item d-flex justify-content-between'
     li.innerHTML=`  <strong>${todoObj.todoItem}</strong>
                        <div>
                            <button class="btn btn-sm btn-outline-info">Edit</button>
                            <button class="bbtn btn-sm btn-outline-danger">Remove</button>
                        </div>
                    </li>`
    
    //todoContainer.innerHtml=li //object does not pass in object

    todoContainer.append(li)
 }

function createList(arr){
    let result='';
    arr.forEach(element => {
        result+=` <li class="list-group-item d-flex justify-content-between">
                        <strong>${element.todoItem}</strong>
                        <div>
                            <button class="btn btn-sm btn-outline-info">Edit</button>
                            <button class="bbtn btn-sm btn-outline-danger">Remove</button>
                        </div>
                    </li>`
    });
    todoContainer.innerHTML=result
}




createList(todosArr)



//event has event hadler
todoForm.addEventListener('submit',onTodoAdd)


