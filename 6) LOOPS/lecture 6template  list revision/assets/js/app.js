const cl=console.log;

let skills=["javascript","angular","node","express","mongodb","git"]

let result=`<ul class="list-group">`



for(let i=onabort;i<skills.length;i++){

    let skill=skills[i]

    result +=` <li class="list-group-item d-flex justify-content-between">
                        <strong>${skills[i]}</strong>
                        <div>
                        <button class="btn btn-primary btn-sm">remove </button>
                         <button class="btn btn-danger btn-sm">add</button>
                        </div>
                    </li>
              `
}

  result +=`</ul>`


let skillsContainer=document.getElementById('skillsContainer')

skillsContainer.innerHTML=result