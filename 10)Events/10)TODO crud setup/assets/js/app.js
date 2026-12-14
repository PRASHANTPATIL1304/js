
const TodoForm=document.getElementById('todoForm')
const todoItemControl=document.getElementById('todoItemControl')
const todosContainer=document.getElementById('todosContainer')


//Db::in memory Data for pratice Arraay

let todoSArr=[
    {
        todoItem:"js",
        todoId:"123"
    },
    {
        todoItem:"Ts",
        todoId:"124"
    }
]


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
    todosContainer.innerHTML=result
}



createList(todoSArr)

function ontodoAdd(eve){
    eve.preventDefault()
    let todoobj={
        todoItem:todoItemControl.value,
        todoId:crypto.randomUUID

    }
    todoSArr.push(todoobj)

    TodoForm.reset()
  

    //createList(todoSArr)  //unnessary dom created
    //instead of creating all LIs
    //we will create only one li for newly created obj
    //append it on ul

      let li=document.createElement('li')

      li.className=`list-group-item d-flex justify-content-between`;
      li.innerHTML=`
                        <strong>${todoobj.todoItem}</strong>
                        <div>
                            <button class="btn btn-sm btn-outline-info">Edit</button>
                            <button class="bbtn btn-sm btn-outline-danger">Remove</button>
                        </div>
                    `


      todosContainer.append(li)
}







TodoForm.addEventListener("submit",ontodoAdd)

//the 1st parameter of the eventHandler(event ka callback)
//always represent Event
//submit event::page reload karna ,its default behaviour 