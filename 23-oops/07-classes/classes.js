// Class: A class is a blueprint for creating objects. It allows developers to define properties and methods in a single structure, making code more organized, reusable and easier to maintain.

// Constructor: A constructor is a special function used to create and initialize objects. It sets up object properties and is typically invoked using the new keyword. Constructors allow for the creation of multiple instances with similar properties & methods which are defined using the constructor keyword.

//------- Ex-1 -------

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`I am ${this.name} and I am ${this.age} years old.`);
  }
}

const person1 = new Person("Dharmapada", 22);
const person2 = new Person("Ajay", 24);

person1.introduce();
person2.introduce();

//------ Ex-2 -------

class Student {
  constructor(name, rollNo, marks) {
    this.name = name;
    this.rollNo = rollNo;
    this.marks = marks;
  }

  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Roll No: ${this.rollNo}`);
    console.log(`Marks: ${this.marks}`);
  }
}

const student1 = new Student("Rahul", 101, 85);
const student2 = new Student("Akash", 102, 92);

student1.displayDetails();
student2.displayDetails();

//------ Ex-3 --------

class Car {
  constructor(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }

  start() {
    console.log(`${this.brand} ${this.model} is starting.`);
  }

  displayPrice() {
    console.log(`Price: ${this.price}`);
  }
}

const car1 = new Car("Toyota", "Fortuner", 4000000);
const car2 = new Car("Tata", "Nexon", 1200000);

car1.start();
car1.displayPrice();

car2.start();
car2.displayPrice();

//------- Ex-4 -------

class BankAccount {
  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`${amount} deposited successfully.`);
  }

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
      console.log(`${amount} withdrawn successfully.`);
    } else {
      console.log("Insufficient balance.");
    }
  }

  checkBalance() {
    console.log(`${this.accountHolder}'s Balance: ${this.balance}`);
  }
}

const account1 = new BankAccount("Bhabani", 5000);

account1.checkBalance();
account1.deposit(2000);
account1.withdraw(1000);
account1.checkBalance();

//-------- Ex-5 --------

class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }

  displayInfo() {
    console.log(`Employee: ${this.name}`);
    console.log(`Position: ${this.position}`);
    console.log(`Salary: ${this.salary}`);
  }

  increaseSalary(amount) {
    this.salary += amount;
    console.log(`New Salary: ${this.salary}`);
  }
}

const employee1 = new Employee("Chita", "Developer", 30000);
const employee2 = new Employee("Rashmi", "Manager", 50000);

employee1.displayInfo();
employee1.increaseSalary(5000);

employee2.displayInfo();

//------ Ex-6 -------

class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }

  calculateArea() {
    return this.length * this.width;
  }

  calculatePerimeter() {
    return 2 * (this.length + this.width);
  }
}

const rectangle1 = new Rectangle(10, 5);
const rectangle2 = new Rectangle(20, 8);

console.log("Area:", rectangle1.calculateArea());
console.log("Perimeter:", rectangle1.calculatePerimeter());

console.log("Area:", rectangle2.calculateArea());
console.log("Perimeter:", rectangle2.calculatePerimeter());

//-------- Ex-7 ----------

class Product {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  calculateTotal() {
    return this.price * this.quantity;
  }

  displayProduct() {
    console.log(`Product: ${this.name}`);
    console.log(`Total Price: ${this.calculateTotal()}`);
  }
}

const product1 = new Product("Laptop", 50000, 2);
const product2 = new Product("Mobile", 20000, 3);

product1.displayProduct();
product2.displayProduct();

//------- Ex-8 --------

class Mobile {
  constructor(brand, model, battery) {
    this.brand = brand;
    this.model = model;
    this.battery = battery;
  }

  makeCall(number) {
    console.log(`${this.brand} is calling ${number}`);
  }

  charge(amount) {
    this.battery += amount;

    if (this.battery > 100) {
      this.battery = 100;
    }

    console.log(`Battery: ${this.battery}%`);
  }
}

const mobile1 = new Mobile("Samsung", "S24", 50);
const mobile2 = new Mobile("Apple", "iPhone 16", 70);

mobile1.makeCall("9876543210");
mobile1.charge(30);

mobile2.makeCall("9123456780");
mobile2.charge(20);

//------- Ex-9 ---------

class Movie {
  constructor(name, director, rating) {
    this.name = name;
    this.director = director;
    this.rating = rating;
  }

  displayMovie() {
    console.log(`Movie: ${this.name}`);
    console.log(`Director: ${this.director}`);
    console.log(`Rating: ${this.rating}/10`);
  }

  updateRating(newRating) {
    this.rating = newRating;
    console.log(`Updated Rating: ${this.rating}`);
  }
}

const movie1 = new Movie("Inception", "Christopher Nolan", 8.8);
const movie2 = new Movie("Interstellar", "Christopher Nolan", 8.6);

movie1.displayMovie();
movie1.updateRating(9.0);

movie2.displayMovie();

//-------- Ex-10 ---------

class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }

  toFahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  }

  displayTemperature() {
    console.log(`Celsius: ${this.celsius}°C`);
    console.log(`Fahrenheit: ${this.toFahrenheit()}°F`);
  }
}

const temp1 = new Temperature(30);
const temp2 = new Temperature(40);

temp1.displayTemperature();
temp2.displayTemperature();
