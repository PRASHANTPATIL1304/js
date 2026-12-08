// METHOD 6: FACTORY FUNCTION  A factory function is a normal function that creates and returns an object.

// Creating a factory function
function createEmployee(name, age, salary) {

    // Returning an object
    return {

        // Object properties
        name: name,
        age: age,
        salary: salary,

        // Object method
        display: function() {
            console.log(this.name, this.age, this.salary);
        }
    };
}

// Creating objects by calling the function
const e1 = createEmployee("Prashant", 23, 30000);
const e2 = createEmployee("Rahul", 22, 25000);

// Accessing properties
console.log(e1.name);
console.log(e2.salary);

// Calling methods
e1.display();
e2.display();