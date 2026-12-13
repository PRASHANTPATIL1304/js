const cl=console.log

const listGroup=[...document.getElementsByClassName('list-group-item')]

cl(listGroup)


listGroup.forEach((ele,i)=>{    //first is value ,second i is index number 
    if(i%2==0){
        ele.classList.add('bg-primary')
    }else{
        ele.classList.add('bg-success')
    }
    
})

