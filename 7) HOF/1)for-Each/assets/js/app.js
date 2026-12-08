const cl=console.log

let nums=[1,2,5,6,8,3,2,1,5,7,8]

let skills=['html','css','javascript','angular']


//old method

for(let i=0;i<nums.length;i++){
    cl(nums[i])
}


nums.forEach(function(num){
    cl(num)
})


skills.forEach(function(params){

    cl(params)
})


//directly using arrow function 

let numo1=[7,30,8,16,20,50,60,3,40,20]

numo1.forEach((params)=>{
    //cl(params)

  if(params%2===0){
    cl(params)
  }
})