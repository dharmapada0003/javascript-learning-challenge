//Inheritance: Inheritance allows one object or class to acquire the properties and methods of another object or class.

//----------- OR -----------

// Inheritance means reusing the properties and methods of a parent class in a child class.

//-------- Parent.call(this, properties1, properties2) : --------------

// We use Parent.call(this, ...) in JavaScript inheritance to call the parent constructor inside the child object.

// We use Parent.call(this, ...) to invoke the parent constructor inside the child constructor. It allows the child object to initialize and reuse the properties defined in the parent constructor. The this argument ensures those properties are assigned to the child object rather than a separate object.

//-------- Object.create(Parent.prototype) -------------

// We use Object.create() in JavaScript to create a new object that inherits properties and methods from another object (prototype).

// In OOP inheritance, we commonly use it to connect a child constructor's prototype to the parent constructor's prototype.

//--------- Child.prototype.constructor = Child ----------

// We use Child.prototype.constructor = Child to restore the constructor reference of the child after using Object.create() for inheritance.

//Note:

// Parent.call(this, ...) -> to inherit or reuse parent properties.
// Object.create(Parent.prototype) -> to inherit or reuse parent methods.
// constructor = Child -> Restores child constructor reference.

//--------- Ex-1 ---------

// Parent Constructor
function Animal(name) {
  this.name = name;
}

// Parent Method
Animal.prototype.eat = function () {
  console.log(this.name + " is eating");
};

// Child Constructor
function Dog(name) {
  Animal.call(this, name);
}

// Inherit Parent Methods
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

// Create Object
const dog1 = new Dog("Tommy");
const dog2 = new Dog("Kaalu");

// Access Parent Method
dog1.eat();
dog2.eat();

//-------- Ex-2 ---------

function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

Employee.prototype.showDetails = function () {
  console.log("Name: " + this.name);
  console.log("Salary: " + this.salary);
};

function Manager(name, salary, department) {
  Employee.call(this, name, salary);

  this.department = department;
}

Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

Manager.prototype.showDepartment = function () {
  console.log("Department: " + this.department);
};

const manager1 = new Manager("Rahul", 50000, "IT");

manager1.showDetails();
manager1.showDepartment();

//------- Ex-3 --------

// Parent
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.showDetails = function () {
  console.log(this.name, this.age);
};

// Child
function Student(name, age, course) {
  Person.call(this, name, age);
  this.course = course;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

const s1 = new Student("Dharmapada", 22, "JavaScript");

s1.showDetails(); // Dharmapada 22

console.log(s1.course); // JavaScript

//------- Ex-4 --------

// Parent
function Vehicle(brand) {
  this.brand = brand;
}

Vehicle.prototype.start = function () {
  console.log(this.brand + " started");
};

// Child
function Car(brand, color) {
  Vehicle.call(this, brand);
  this.color = color;
}

Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

// Object
const car1 = new Car("BMW", "Black");

car1.start(); // BMW started

console.log(car1.color); // Black
