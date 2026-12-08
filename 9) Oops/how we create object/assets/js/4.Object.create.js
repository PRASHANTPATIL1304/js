// METHOD 4: OBJECT.CREATE(): Creates an object with another object as its prototype.

// Creating a prototype object
const person = {

    // Property
    country: "India",

    // Method
    greet: function() {
        console.log("Hello", this.name);
    }
};

// Creating a new object using person as prototype
const person1 = Object.create(person);

// Adding own properties
person1.name = "Prashant";
person1.age = 23;

// Accessing own properties
console.log(person1.name);
console.log(person1.age);

// Accessing inherited property
console.log(person1.country);

// Calling inherited method
person1.greet();

// Checking own and inherited properties
console.log(person1.hasOwnProperty("name"));    // true
console.log(person1.hasOwnProperty("country")); // false