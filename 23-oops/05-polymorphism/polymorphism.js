//Polymorphism: Polymorphism means that the same method can behave differently depending on which object is calling it.

//----- Ex-1 ------

function Animal(type) {
  this.type = type;
}

Animal.prototype.sound = function () {
  if (this.type === "Dog") {
    console.log("Dog barks");
  } else if (this.type === "Cat") {
    console.log("Cat meows");
  } else {
    console.log("Animal makes sound");
  }
};

// Create objects
const dog = new Animal("Dog");
const cat = new Animal("Cat");
const cow = new Animal("Cow");

// Same method, different behavior
dog.sound();
cat.sound();
cow.sound();

//------ Ex-2 ------

function Calculator(operation) {
  this.operation = operation;
}

Calculator.prototype.calculate = function (a, b) {
  if (this.operation === "add") {
    return a + b;
  }

  if (this.operation === "subtract") {
    return a - b;
  }
};

const addition = new Calculator("add");
const subtraction = new Calculator("subtract");

console.log(addition.calculate(10, 5)); // 15
console.log(subtraction.calculate(10, 5)); // 5

//------ Ex-3 -------

function Employee(role) {
  this.role = role;
}

Employee.prototype.work = function () {
  if (this.role === "Developer") {
    console.log("Writing code");
  } else if (this.role === "Designer") {
    console.log("Designing UI");
  } else if (this.role === "Tester") {
    console.log("Testing application");
  }
};

const emp1 = new Employee("Developer");
const emp2 = new Employee("Designer");
const emp3 = new Employee("Tester");

emp1.work();
emp2.work();
emp3.work();

//------ Ex-4 -------

function Notification(type) {
  this.type = type;
}

Notification.prototype.send = function () {
  if (this.type === "Email") {
    console.log("Sending Email");
  } else if (this.type === "SMS") {
    console.log("Sending SMS");
  } else if (this.type === "Push") {
    console.log("Sending Push Notification");
  }
};

const n1 = new Notification("Email");
const n2 = new Notification("SMS");
const n3 = new Notification("Push");

n1.send();
n2.send();
n3.send();

//------ Ex-5 -------

function Food(type) {
  this.type = type;
}

Food.prototype.price = function () {
  if (this.type === "Pizza") {
    console.log("Pizza price: 250");
  } else if (this.type === "Burger") {
    console.log("Burger price: 100");
  } else if (this.type === "Sandwich") {
    console.log("Sandwich price: 80");
  }
};

const f1 = new Food("Pizza");
const f2 = new Food("Burger");
const f3 = new Food("Sandwich");

f1.price();
f2.price();
f3.price();
