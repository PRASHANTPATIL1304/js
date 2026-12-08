//(child) instance member:: the method/property which directly present in instance/object
//(parent)prototype member:: the method/property which present in prototype not on instance/object

const cl=console.log ;

function Circle(rad){
    // let this= {}       //this empty  object created 
    this.rad=rad;
    this.defaultLocation={x:0,y:0}
    //  this.findArea=function(){
        
    //     return(this.rad*this.rad*Math.PI)
    // }
    //return this 

}

Circle.prototype.findArea=function(){           //this method add to circlebase to access instance member to access
     return(this.rad*this.rad*Math.PI)  
}


//upper complete object store in c1 

let c1=new Circle(100) //new keyword create this empty object and return this

// {
//     "rad": 100,                  //property 
//       " diameter":200,             //property
//     "defaultLocation": {
//         "x": 0,
//         "y": 0
//     }                      //property 
//    duplicate: fun(){}   //method 
// }


// rad ,diameter,defaultlocattion and duplicate are the instance members

//c1.toString() it is a prototype member 

cl(c1)




// note:

// function Circle(rad){
//     this.rad=rad;
//     this.diameter=diameter; 
//     this.defaultLocation={x:0,y:0}
//      this.duplicate=function(){

//         ////
//     }

// }


// let c1=Circle(100)  //does not create this empty object and return this keyword repres