const cl=console.log;


//cookies::
//28kb

//web storage::
//5mb

//2types of web storage local sotrage and session storage
// toadd data storage.setItem('key','value')
//to get data storage.getItem('key')
//to delete single data localStorage.removeItem('key') or sessionStorage.removeItem('key")


localStorage.setItem("username","iamJhon")  //can see in appllication inspect tab
localStorage.setItem("age",42) 
localStorage.setItem("email","jhon@gmail.com")    

sessionStorage.setItem("username",'iamjhone')  //can see in application inspect  tab



//local storaage data not clear we have to manual clear the data
localStorage.clear()