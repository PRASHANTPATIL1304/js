//this keyword :the closest parent objecct of the methood the
//  method in which we are using this keyword


const cl=console.log ;

// let person={
//     firstName:"jhon",
//     lastName:"doe",
//     age:22,
//     profile:"mean stack",
//     nativePlace:"pune",
//     skills:["js",'ts','angular','express','mongodb'],
//     fullName:function(){
//         return person.firstName+" "+person.lastName   //time wasting use this keyword 
//     }

// };

// let getFullName=person.fullName();
// cl(getFullName);   //jhon doe



let person={
     
    //key:value
    firstName:"jhon",
    lastName:"doe",
    age:22,
    profile:"mean stack",
    nativePlace:"pune",
    skills:["js",'ts','angular','express','mongodb'],
    fullName:function(){
        //console.log(this)    // background return person object 
        return this.firstName+" "+this .lastName   //this access person object 
    },

child:{
    firstName:"may",
    lastName:"doe",
    fullName:function(){
        //console.log(this)  //backgroudn return child object 
      //  return person.child.firstName+" "+person.child.lastName
      return this.firstName+" "+this.lastName   //this acccess child properties 
    },

grandchild:{
      firstName:"june",
    lastName:"doe",
    fullName:function(){
       // console.log(this)  //backgroudn return grandchild object 
      //return person.child.grandchild.firstName+" "+person.child.grandchild.lastName
     return this.firstName+" "+this.lastName   //this acccess grandchild properties 
    }

}   
} 
};



let getFullName=person.child.grandchild.fullName();
 cl(getFullName);   //june doe

let getFullName1=person.child.fullName();
 cl(getFullName1);   //may doe
