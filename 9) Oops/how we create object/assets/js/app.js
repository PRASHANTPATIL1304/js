// JavaScript Object Creation Methods – When to Use Which Method?
// There are different ways to create objects in JavaScript. Each method has a different purpose. Let's understand when, why, and where we use each method.
// 1. Object Literal {}
// When to use: When you need to create a single object with properties and methods.

// Why: It is simple, readable, and requires less code.
// const student = {
//     name: "Prashant",
//     age: 23,

//     display() {
//         console.log(this.name);
//     }
// };

// console.log(student.name);
// student.display();


// Real-world use: Student details, employee details, product information, configuration objects.
// Best for simple objects



// 2. new Object()
// When to use: When you want to create an empty object first and add properties dynamically.

// Why: You can initialize the object step by step.
// const student = new Object();

// student.name = "Prashant";
// student.age = 23;

// console.log(student.name);
// Real-world use: Dynamically building an object when its properties are added later.
// Note: Object literal {} is generally preferred because it is shorter.


// 3. Constructor Function


// When to use: When you need to create multiple objects with the same structure.

// Why: You can reuse one constructor to initialize many objects.
// function Employee(name, salary) {
//     this.name = name;
//     this.salary = salary;
// }

// const emp1 = new Employee("Prashant", 30000);
// const emp2 = new Employee("Rahul", 35000);

// console.log(emp1.name);
// console.log(emp2.name);
// Real-world use: Creating multiple employee, customer, student or product objects.
// Useful for reusable object creation



// 4. Object.create()
// When to use: When you want to create an object that inherits properties and methods from another object.
// Why: It allows you to control the prototype of the newly created object.
// const person = {
//     greet() {
//         console.log("Hello", this.name);
//     }
// };

// const student = Object.create(person);

// student.name = "Prashant";

// student.greet();
// Real-world use: Prototype-based inheritance and sharing common methods between objects.






// 5. ES6 Classes
// When to use: When you want to organize code using Object-Oriented Programming (OOP).

// Why: Classes provide a structured syntax for constructors, methods and inheritance.
// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }

//     display() {
//         console.log(this.name, this.salary);
//     }
// }

// const emp1 = new Employee("Prashant", 30000);

// emp1.display();
// Real-world use: Large applications, Angular development, reusable components and OOP-based application design.
// Important for Angular development




// 6. Factory Function
// When to use: When you want a function to create and return customized objects without using the new keyword.
// Why: It makes object creation flexible and allows you to create objects based on input.



// function createEmployee(name, salary) {
//     return {
//         name,
//         salary,

//         display() {
//             console.log(this.name, this.salary);
//         }
//     };
// }

// const emp1 = createEmployee("Prashant", 30000);
// const emp2 = createEmployee("Rahul", 35000);

// emp1.display();
// emp2.display();
// Real-world use: Creating customized objects, reusable object creation logic and application configuration.




// 7. Closure Factory Function
// When to use: When you want to create objects with private variables and controlled access to data.
// Why: Closures allow returned methods to access variables from the outer function.


// function bankAccount() {
//     let balance = 1000; // Private variable

//     return {
//         getBalance() {
//             return balance;
//         },

//         deposit(amount) {
//             balance += amount;
//         }
//     };
// }

// const account = bankAccount();

// console.log(account.getBalance()); // 1000

// account.deposit(500);

// console.log(account.getBalance()); // 1500

// Real-world use: Bank account logic, private state, counters, data encapsulation.
// Important for closures


// 8. Comparison – When to use which method?
// Method	When to use
// Object Literal	Single/simple object
// new Object()	Empty object, properties added later
// Constructor Function	Multiple similar objects
// Object.create()	Prototype inheritance
// ES6 Class	OOP and structured applications
// Factory Function	Customized objects
// Closure Factory	Private variables and data protection

// 9. Real-world decision examples
// Imagine you are developing a Hospital Management System.
// Requirement	Recommended method
// Store hospital details	Object Literal
// Dynamically build patient details	Object Literal / new Object()
// Create 100 patient objects	Class / Constructor Function
// Share common prototype methods	Object.create()
// Organize doctor and patient models	ES6 Classes
// Generate customized appointment objects	Factory Function
// Keep internal account or token state private	Closure Factory

const student=new Object();

student.name="prashant";
student.age=22;

student.display=function() {
    return this.name+this.age 
};

console.log(student.age);


function employee(name,age,sname){
    this.name=name;
    this.age=age,
    this.lastname=sname;

    this.display=function(){
        return this.name+" "+this.lastname ;
    }
}

let a=new employee("prashant",22,"patil")


console.log(a.display())

a.vijay=20;

a.product=function(){
   console.log(this.name,this.age)
};

console.log(a.product())