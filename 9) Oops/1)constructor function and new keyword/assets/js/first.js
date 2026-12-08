const cl=console.log ;

//constructor function in js:: it is a blue print of create object /instance 
// {fname:"",lname:"" ,email:"",contact:""}

function CreateStudent(){
    //let this={}
    this.fname='jhon';
    this.lname='doe';
    this.email='jhon123@gmail.com';
    this.contact=1234567890;
    //return this
}


let std1=CreateStudent() //undefined
cl(std1)

let std2=new CreateStudent() //due to new keyword this object create hoga 
cl(std2)