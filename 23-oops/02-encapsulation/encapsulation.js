// Encapsulation: Encapsulation means protecting an object's data from being accessed or modified directly from outside.

//----- Without Encapsulation: -------

const bankAccount = {
  balance: 1000,
};

bankAccount.balance = -5000;

console.log(bankAccount.balance); //-5000

//------ Using Encapsulation with Factory Functions -------

function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit: function (amount) {
      if (amount > 0) {
        balance += amount;
      }
    },

    withdraw: function (amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
      }
    },

    getBalance: function () {
      return balance;
    },
  };
}

const account = createBankAccount(1000);

account.deposit(500);

account.withdraw(200);

console.log(account.getBalance()); //1300

console.log(account.balance); //undefined

// Note: Balance is undefined because, it is declared inside the factory function using let. It cannot be accessed directly from outside.

//------ Where Is Encapsulation Used? -------

// Some real-world examples:

// Banking applications: Protect account balances.
// E-commerce applications: Control product prices and quantities.
// User authentication: Protect sensitive authentication data.
// Game development: Control player health and scores.
// Student management systems: Control student marks and personal records.

//------ Ex-2: Student Marks Management -------

function createStudent(name, marks) {
  let studentMarks = marks;

  return {
    name: name,

    getMarks() {
      return studentMarks;
    },

    updateMarks(newMarks) {
      if (newMarks >= 0 && newMarks <= 100) {
        studentMarks = newMarks;
      } else {
        console.log("Invalid marks!");
      }
    },
  };
}

const newStudent = createStudent("Dharmapada", 85);

console.log(newStudent.getMarks()); // 85

newStudent.updateMarks(95);

console.log(newStudent.getMarks()); // 95

newStudent.updateMarks(150); // Invalid marks!

console.log(newStudent.studentMarks); // undefined

console.log(newStudent.name);

//----- Ex-3: Employee Salary Management ------

function createEmployee(name, salary) {
  let employeeSalary = salary;

  return {
    name,

    getSalary() {
      return employeeSalary;
    },

    increaseSalary(amount) {
      if (amount > 0) {
        employeeSalary += amount;
      }
    },
  };
}

const employee1 = createEmployee("Amit", 30000);

employee1.increaseSalary(5000);

console.log(employee1.getSalary()); // 35000

console.log(employee1.employeeSalary); // undefined

//------- Ex-4: Product Stock Management ---------

function createProduct(productName, stock) {
  let productStock = stock;

  return {
    productName,

    getStock() {
      return productStock;
    },

    purchase(quantity) {
      if (quantity > 0 && quantity <= productStock) {
        productStock -= quantity;
        console.log("Purchase successful!");
      } else {
        console.log("Insufficient stock or invalid quantity!");
      }
    },

    addStock(quantity) {
      if (quantity > 0) {
        productStock += quantity;
      }
    },
  };
}

const laptop = createProduct("Laptop", 10);

laptop.purchase(3);

console.log(laptop.getStock()); // 7

laptop.purchase(20); // Insufficient stock or invalid quantity!

//-------- Ex-5: User Password Management ---------

function createUser(username, password) {
  let userPassword = password;

  return {
    username,

    changePassword(oldPassword, newPassword) {
      if (oldPassword === userPassword && newPassword.length >= 8) {
        userPassword = newPassword;
        console.log("Password changed successfully!");
      } else {
        console.log("Invalid password or new password!");
      }
    },

    verifyPassword(password) {
      return userPassword === password;
    },
  };
}

const user1 = createUser("rahul123", "hello1234");

console.log(user1.verifyPassword("hello1234")); // true

user1.changePassword("hello1234", "newpass123");

console.log(user1.userPassword); // undefined

//-------- Ex-6 ---------

function createWallet() {
  let balance = 500;

  return {
    deposit(amount) {
      if (amount > 0) {
        balance += amount;
        console.log("Deposit Successful!");
      } else if (amount < 0) {
        console.log("Negative Deposit!");
      } else {
        console.log("Invalid Deposit!");
      }
    },

    withdraw(amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        console.log("Withdraw Successful!");
      } else {
        console.log("Low Balance!");
      }
    },

    getBalance() {
      return balance;
    },
  };
}

const wallet = createWallet();

wallet.deposit(200);
wallet.withdraw(100);

console.log(wallet.getBalance()); // 600
console.log(wallet.balance);
