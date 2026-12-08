const cl=console.log ;

function CreateStudent(firstName,lname,email,contact){
    //let this={}
    this.fname=firstName;
    this.lname=lname;
    this.email=email;
    this.contact=contact;
    //return this
}



let std1=new CreateStudent() //undefined need to pass argument
cl(std1)

let std2=new CreateStudent('prashant','Patil','prashant123@gmail.com' ,8767104058); 
cl(std2)