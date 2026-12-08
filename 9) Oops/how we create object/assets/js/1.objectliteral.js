// METHOD 1: OBJECT LITERAL

// Creating an object
const employee = {
    name: "Prashant",
    age: 23,
    salary: 30000,

    // Creating a method
    display: function() {
        console.log("Employee Name:", this.name);
    }
};

// Accessing object properties using dot notation
console.log(employee.name);
console.log(employee.age);
console.log(employee.salary);

// Accessing properties using bracket notation
console.log(employee["name"]);
console.log(employee["age"]);   //must be in double quote 

// Calling object method
employee.display();

// Adding a new property
employee.city = "Pune";

// Adding a new method
employee.greet = function() {
    console.log("Hello Prashant");
};

// Accessing newly added property and method
console.log(employee.city);
employee.greet();