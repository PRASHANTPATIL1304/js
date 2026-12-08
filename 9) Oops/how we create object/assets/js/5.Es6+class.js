// METHOD 5: ES6 CLASS :Classes provide a structured way to create objects

// Creating a class
class Student {

    // Constructor executes when object is created
    constructor(name, age, course) {

        // Initializing object properties
        this.name = name;
        this.age = age;
        this.course = course;
    }

    // Creating a method
    display() {
        console.log(this.name, this.age, this.course);
    }

    // Another method
    study() {
        console.log(this.name, "is studying");
    }
}

// Creating objects using new keyword
const s1 = new Student("Prashant", 23, "MCA");
const s2 = new Student("Rahul", 22, "BCA");

// Accessing properties
console.log(s1.name);
console.log(s2.course);

// Calling methods
s1.display();
s2.display();

s1.study();