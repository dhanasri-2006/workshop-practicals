const bankAccount = {
    accountHolder: "Aarav Sharma",
    accountNumber: "1234567890",
    balance: 5000,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
        } else {
            console.log("Insufficient balance");
        }
    },

    displayBalance() {
        console.log("Current balance:", this.balance);
    }
};

bankAccount.displayBalance();
bankAccount.deposit(1500);
bankAccount.displayBalance();
bankAccount.withdraw(2000);
bankAccount.displayBalance();
bankAccount.withdraw(10000);
