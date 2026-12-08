// METHOD 2: USING OBJECT CONSTRUCTOR

// Creating an empty object
const student = new Object();

// Adding properties
student.name = "Rahul";
student.age = 22;
student.course = "MCA";

// Adding a method
student.display = function() {
    console.log(this.name, this.course);
};

// Accessing properties
console.log(student.name);
console.log(student.age);
console.log(student.course);

// Accessing using bracket notation
console.log(student["name"]);

// Calling method
student.display();