// METHOD 7: CLOSURE FACTORY FUNCTION Creates an object with private data using closures.

function bankAccount() {

    // Private variable
    let balance = 1000;

    // Returning an object
    return {

        // Method to get balance
        getBalance: function() {
            return balance;
        },

        // Method to deposit money
        deposit: function(amount) {
            balance += amount;
            console.log("Amount deposited:", amount);
        },

        // Method to withdraw money
        withdraw: function(amount) {

            if (amount <= balance) {
                balance -= amount;
                console.log("Amount withdrawn:", amount);
            } else {
                console.log("Insufficient balance");
            }
        }
    };
}

// Creating an object
const account = bankAccount();

// Accessing methods
console.log(account.getBalance()); // 1000

account.deposit(500);

console.log(account.getBalance()); // 1500

account.withdraw(200);

console.log(account.getBalance()); // 1300

// Cannot directly access private balance
console.log(account.balance); // undefined