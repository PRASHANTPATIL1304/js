const cl=console.log

var skillInfo=document.getElementById('skilllist');
cl(skillInfo)

var skills=['html','css','sass','javascript','angular'];

var result=" "

for(var i=0;i<skills.length;i++){
    //cl(`hello ${skills[i]}`);
  
     result += `<li class="list-group-item">${skills[i]}</li>`

}

cl(result);


skillInfo.innerHTML=result;