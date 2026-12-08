// METHOD 3: CONSTRUCTOR FUNCTION : Useful when you want to create multiple objects with the same structure.

// Creating constructor function
function Employee(name, age, salary) {

    // this refers to the newly created object
    this.name = name;
    this.age = age;
    this.salary = salary;

    // Creating a method
    this.display=function() {
        console.log(this.name, this.age, this.salary);
    };
}

// Creating multiple objects using new keyword
const emp1 = new Employee("Prashant", 23, 30000);
const emp2 = new Employee("Rahul", 22, 25000);

// Accessing properties
console.log(emp1.name);
console.log(emp2.name);

// Calling methods
emp1.display();
emp2.display();

// Adding property to only emp1
emp1.city = "Pune";

console.log(emp1.city);