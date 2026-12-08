var cl=console.log ;

skills=["html","css","javascript","angular"];

const listGroup=document.getElementById('listInfoo');

cl(listGroup,typeof listGroup)

let result=` <ul class="list-group">`

skills.forEach(function(param){
    result +=` <li class="list-group-item">${param}</li>`
});

result+=`</ul>`;

cl(result);

listGroup.innerHTML=result ;