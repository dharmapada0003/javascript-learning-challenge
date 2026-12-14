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

//------ Ex-4 -------

function Laptop(brand, ram, processor) {
  this.brand = brand;
  this.ram = ram;
  this.processor = processor;

  this.showSpecs = function () {
    console.log(`${this.brand}, ${this.ram}GB RAM, ${this.processor}`);
  };
}

const laptop1 = new Laptop("Dell", 16, "Intel i5");
const laptop2 = new Laptop("HP", 8, "Ryzen 5");

laptop1.showSpecs();
laptop2.showSpecs();

//------ Ex-5 -------

function Rectangle(width, height) {
  this.width = width;
  this.height = height;

  this.area = function () {
    return this.width * this.height;
  };

  this.perimeter = function () {
    return 2 * (this.width + this.height);
  };
}

const rect1 = new Rectangle(10, 5);

console.log(rect1.area()); // 50
console.log(rect1.perimeter()); // 30

//------- Ex-6 --------

function Book(title, author, pages) {
  this.title = title;
  this.author = author;
  this.pages = pages;
}

Book.prototype.getInfo = function () {
  console.log(`${this.title} by ${this.author}, ${this.pages} pages`);
};

const book1 = new Book("Atomic Habits", "James Clear", 320);
const book2 = new Book("Rich Dad Poor Dad", "Robert Kiyosaki", 250);

book1.getInfo();
book2.getInfo();

//------- Ex-7 --------

function ShoppingCart() {
  this.items = [];

  this.addItem = function (item) {
    this.items.push(item);
  };

  this.showItems = function () {
    console.log(this.items);
  };
}

const cart1 = new ShoppingCart();

cart1.addItem("Laptop");
cart1.addItem("Mouse");

cart1.showItems();

//------- Ex-8 --------

function Animal(name, sound) {
  this.name = name;
  this.sound = sound;
}

Animal.prototype.makeSound = function () {
  console.log(`${this.name} says ${this.sound}`);
};

const animal1 = new Animal("Dog", "Woof");
const animal2 = new Animal("Cat", "Meow");

animal1.makeSound();
animal2.makeSound();

//------ Ex-9 -------

function Product(name, price, quantity) {
  this.name = name;
  this.price = price;
  this.quantity = quantity;
}

Product.prototype.getTotalPrice = function () {
  return this.price * this.quantity;
};

const product1 = new Product("Monitor", 10000, 2);
const product2 = new Product("Keyboard", 500, 3);

console.log(product1.getTotalPrice()); // 20000
console.log(product2.getTotalPrice()); // 1500
