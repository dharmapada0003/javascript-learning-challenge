// Abstraction: Abstraction means hiding internal implementation details and showing only the essential features to the user.

//------- Ex-1 -------

function createCar() {
  // Private method
  function checkEngine() {
    console.log("Checking engine...");
  }

  // Public method
  return {
    start() {
      checkEngine();
      console.log("Car started");
    },
  };
}

const car = createCar();

car.start();
// car.checkEngine(); // Error: not a function

//---------- Ex-2 ---------

function createBankAccount(initialBalance) {
  // Private variable
  let balance = initialBalance;

  // Private function
  function validateAmount(amount) {
    return amount > 0;
  }

  // Public methods
  return {
    deposit(amount) {
      if (validateAmount(amount)) {
        balance += amount;
        console.log("Amount deposited");
      }
    },

    withdraw(amount) {
      if (validateAmount(amount) && amount <= balance) {
        balance -= amount;
        console.log("Amount withdrawn");
      } else {
        console.log("Invalid amount or insufficient balance");
      }
    },

    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance());

//------- Ex-3 -------

function createPayment() {
  function processPayment(amount) {
    console.log(`Processing payment of ₹${amount}`);
  }

  function verifyPayment() {
    console.log("Payment verified");
  }

  return {
    pay(amount) {
      verifyPayment();
      processPayment(amount);
      console.log("Payment successful");
    },
  };
}

const payment = createPayment();

payment.pay(500);

//------- Ex-4 ---------

function createUser(username, password) {
  let storedUsername = username;
  let storedPassword = password;

  console.log("User created!");

  return {
    login: function (userPassword) {
      if (storedPassword === userPassword) {
        console.log("Login successful");
      } else {
        console.log("Wrong password!");
      }
    },

    changePassword: function (oldPassword, newPassword) {
      if (oldPassword === storedPassword && newPassword.length >= 6) {
        console.log("Password changed successfully");
      } else {
        console.log("You entered wrong password or password is shorter than 6");
      }
    },

    getUsername: function () {
      console.log(`Username: ${storedUsername}`);
    },
  };
}

const newUser = createUser("dharma21", "Dharma21");

newUser.login("Dharma21");
newUser.changePassword("Dharma21", "Niranjan31");
newUser.getUsername();
