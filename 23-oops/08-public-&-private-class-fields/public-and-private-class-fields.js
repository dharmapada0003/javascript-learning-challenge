// Public Class Fields: A public class field is a property that can be accessed from anywhere using the object. We declare public fields without using any special symbol.

//------ Ex-1 ------

class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const student1 = new Student("Dharmapada", 22);

// Access public fields
console.log(student1.name); // Dharmapada
console.log(student1.age); // 22

// Modify public fields
student1.name = "Jayram";
student1.age = 25;

console.log(student1.name); // Jayram
console.log(student1.age); // 25

//------ Ex-2 -------

class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }
}

const account = new BankAccount(5000);

console.log(account.balance); // 5000

account.balance = 10000;

console.log(account.balance); // 10000

// Private Class Fields: Private class fields are properties inside a class that cannot be accessed directly from outside the class. They are used to achieve encapsulation in Object-Oriented Programming. In JavaScript, private fields are declared using the "#" symbol before the field name.

//------ Ex-1 ---------

class CreateAccount {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const userAccount = new CreateAccount(5000);

console.log(userAccount.getBalance()); // 5000

// console.log(userAccount.#balance); // SyntaxError

//------ Ex-2 -------

class NewStudent {
  #marks = 90;

  getMarks() {
    return this.#marks;
  }
}

const student2 = new NewStudent();

// Access private field through public method
console.log(student2.getMarks()); // 90

// Direct access
// console.log(student2.#marks); // SyntaxError

//------- Public and Private Fields Together ---------

//------- Ex-1 -------

class UserBankAccount {
  // Public fields
  accountHolder;
  bankName = "SBI";

  // Private field
  #balance;

  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this.#balance = balance;
  }

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const account3 = new UserBankAccount("Rahul", 5000);

// Access public fields
console.log(account3.accountHolder); // Rahul
console.log(account3.bankName); // SBI

// Modify public field
account3.accountHolder = "Chita";

// Access private field through method
console.log(account3.getBalance()); // 5000

// Deposit money
account3.deposit(2000);

console.log(account3.getBalance()); // 7000

// Direct access to private field
// console.log(account3.#balance); // SyntaxError

//----------- Public and Private Methods Together ------------

// A private method is a method inside a class that cannot be accessed directly from outside that class. In JavaScript, we use the "#" symbol before the method name to make it private.

//------ Ex-1 ------

class User {
  #password = "mypassword123";

  #validatePassword() {
    return this.#password.length >= 8;
  }

  login() {
    if (this.#validatePassword()) {
      console.log("Login successful");
    }
  }
}

const user = new User();

user.login(); // Login successful

// user.#validatePassword(); // SyntaxError

//------ Ex-2 -------

class ShoppingCart {
  products = [100, 200, 300];

  // Private method
  #calculateTotal() {
    let total = 0;

    for (let price of this.products) {
      total += price;
    }

    return total;
  }

  // Public method
  checkout() {
    console.log("Total Amount:", this.#calculateTotal());
  }
}

const cart = new ShoppingCart();

cart.checkout(); // Total Amount: 600

//------- Ex-3 --------

class ATM {
  #pin = 1234;
  #balance = 10000;

  // Private method
  #verifyPin(pin) {
    return pin === this.#pin;
  }

  // Public method
  withdraw(pin, amount) {
    if (!this.#verifyPin(pin)) {
      console.log("Incorrect PIN");
      return;
    }

    if (amount > this.#balance) {
      console.log("Insufficient balance");
      return;
    }

    this.#balance -= amount;

    console.log("Withdrawal successful");
  }

  getBalance() {
    return this.#balance;
  }
}

const atm = new ATM();

atm.withdraw(1234, 2000); // Withdrawal successful

console.log(atm.getBalance()); // 8000
