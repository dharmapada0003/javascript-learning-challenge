// In JavaScript, getters and setters are special methods that allow us to access and modify an object's properties in a controlled way.

// Getter (get): Used to retrieve or read a property value. It takes zero parameters and must return a value.

// Setter (set): Used to update or assign a property value. It takes exactly one parameter (the new value).

// They help us achieve encapsulation, which means protecting an object's data from direct and uncontrolled access.

//------------------ Getter -------------------

// Ex-1

class Student {
  constructor(name) {
    this._name = name;
  }

  get name() {
    return this._name;
  }
}

const student1 = new Student("Dharmapada");

console.log(student1.name);

// Ex-2

class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }

  get area() {
    return this.length * this.width;
  }
}

const r1 = new Rectangle(10, 5);

console.log(r1.area);

// Ex-3

class Product {
  constructor(price) {
    this.price = price;
  }

  get priceWithGST() {
    return this.price + (this.price * 18) / 100;
  }
}

const product = new Product(1000);

console.log(product.priceWithGST);

// Ex-4

class Car {
  constructor(brand) {
    this.brand = brand;
  }

  // Normal method
  getBrand() {
    return this.brand;
  }

  // Getter
  get carBrand() {
    return this.brand;
  }
}

const car = new Car("BMW");

console.log(car.getBrand()); // Normal method
console.log(car.carBrand); // Getter

//----------- Getters and Setters Together -------------

//Ex-1

class MyStudent {
  constructor(name) {
    this._name = name;
  }

  set name(newName) {
    this._name = newName;
  }

  get name() {
    return this._name;
  }
}

const myStudent1 = new MyStudent("Niranjan");

console.log(myStudent1.name);

myStudent1.name = "Bhabani";

console.log(myStudent1.name);

// Ex-2: Using Getters and Setters in Objects

const user = {
  firstName: "Ajay",
  lastName: "Kumar",

  // Getter
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  // Setter
  set fullName(value) {
    // const [firstName, lastName] = value.split(" ");
    // this.firstName = firstName;
    // this.lastName = lastName;

    //OR

    [this.firstName, this.lastName] = value.split(" ");
  },
};

console.log(user.fullName); // Ajay Kumar

user.fullName = "Chita Ranjan";
console.log(user.firstName); // Chita
console.log(user.lastName); // Ranjan

// Ex-3: Using Getters and Setters in Classes (with Private Fields)

class BankAccount {
  #balance = 0;

  constructor(initialDeposit) {
    this.balance = initialDeposit;
  }

  get balance() {
    return `₹${this.#balance}`;
  }

  set balance(amount) {
    if (amount < 0) {
      console.error("Balance cannot be negative.");
      return;
    }
    this.#balance = amount;
  }
}

const account = new BankAccount(5000);
console.log(account.balance); // "₹5000"

account.balance = -200; // Error: "Balance cannot be negative."
console.log(account.balance); // "₹5000" (unchanged)

// Ex-4

class Employee {
  constructor(salary) {
    this._salary = salary;
  }

  get salary() {
    return this._salary;
  }

  set salary(newSalary) {
    if (newSalary > 0) {
      this._salary = newSalary;
    }
  }
}

const emp = new Employee(20000);

emp.salary = 30000;

console.log(emp.salary);

// Ex-5

class Person {
  constructor(age) {
    this._age = age;
  }

  // Normal method
  getAge() {
    return this._age;
  }

  // Getter
  get age() {
    return this._age;
  }
}

const person = new Person(25);

console.log(person.getAge()); // Normal method
console.log(person.age); // Getter
