var cl=console.log ;

skills=["html","css","javascript","angular"];

const listGroup=document.getElementById('listInfo');

cl(listGroup,typeof listGroup)

let result=''

skills.forEach(function(param){
    result +=` <li class="list-group-item">${param}</li>`
});

cl(result);

listGroup.innerHTML=result ;