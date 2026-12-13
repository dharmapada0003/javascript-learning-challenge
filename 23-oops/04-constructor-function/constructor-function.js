// Constructor Function: A constructor function is a special function used to create multiple objects with the same properties and methods.

//------ Ex-1 --------

function Student(name, age) {
  this.name = name;
  this.age = age;
}

// Creating objects
const student1 = new Student("Rahul", 22);
const student2 = new Student("Dharma", 24);

console.log(student1.name); // Rahul
console.log(student1.age); // 22

console.log(student2.name); // Dharma

//------- Ex-2 ---------

function Employee(id, name, salary) {
  this.id = id;
  this.name = name;
  this.salary = salary;
}

let e1 = new Employee(101, "Jagannath", 30000);
let e2 = new Employee(102, "Anirudha", 40000);

console.log(e1.name);
console.log(e2.salary);

//------- Ex-3 -------

function Mobile(company, model, price) {
  this.company = company;
  this.model = model;
  this.price = price;
}

let m1 = new Mobile("Samsung", "S24", 60000);
let m2 = new Mobile("Apple", "iPhone 16", 80000);

console.log(m1.company);
console.log(m2.model);

// --------- Adding Methods to Constructor Function ----------

//------Ex-1 -----------

function User(name, age) {
  this.name = name;
  this.age = age;

  this.introduce = function () {
    console.log(`My name is ${this.name}.`);
  };
}

const s1 = new User("Niranjan", 24);

s1.introduce();

//------ Ex-2 --------

function Car(brand, color) {
  this.brand = brand;
  this.color = color;

  this.start = function () {
    console.log(this.brand + " car is starting");
  };
}

let c1 = new Car("BMW", "Black");
let c2 = new Car("Audi", "White");

c1.start();
c2.start();

//------ Ex-3 -------

function BankAccount(name, balance) {
  this.name = name;
  this.balance = balance;

  this.deposit = function (amount) {
    this.balance = this.balance + amount;
    console.log("New Balance: " + this.balance);
  };
}

let b1 = new BankAccount("Rahul", 5000);

b1.deposit(2000);
