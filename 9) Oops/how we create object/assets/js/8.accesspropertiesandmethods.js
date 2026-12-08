const employee = {
    name: "Prashant",
    age: 23,

    display: function() {
        return this.name;
    }
};

// 1. Dot notation
console.log(employee.name);

// 2. Bracket notation
console.log(employee["name"]);

// 3. Access method using dot notation
console.log(employee.display());

// 4. Access method using bracket notation
console.log(employee["display"]());

// 5. Add new property
employee.salary = 30000;

// 6. Update property
employee.age = 24;

// 7. Delete property
delete employee.salary;

// 8. Check property exists
console.log("name" in employee);

// 9. Get all property names
console.log(Object.keys(employee));

// 10. Get all property values
console.log(Object.values(employee));

// 11. Get property-value pairs
console.log(Object.entries(employee));

// 12. Check own property
console.log(Object.hasOwn(employee, "name"));

// 13. Enumerate object properties
for (let key in employee) {
    console.log(key, employee[key]);
}