// Prototypal Inheritance: Prototypal Inheritance is a mechanism in JavaScript where one object can inherit properties and methods from another object.

//------ OR ---------

// One object can use the properties and methods of another object without creating them again.

// -------------- extends & super Keywords ------------

// extends: Allows a child class to inherit properties and methods from a parent class.

// super: Allows a child class to call the parent class's constructor or methods.

// Ex-1

// Parent class
class Animal {
  eat() {
    console.log("Animal is eating");
  }
}

// Child class
class Dog extends Animal {
  bark() {
    console.log("Dog is barking");
  }
}

const dog1 = new Dog();

dog1.eat();
dog1.bark();

// Ex-2: Inheritance Using Constructor and Super

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayPerson() {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);

    this.course = course;
  }

  displayStudent() {
    console.log("Course:", this.course);
  }
}

const student1 = new Student("Dharmapada", 22, "JavaScript");

student1.displayPerson();
student1.displayStudent();

// Ex-3: ----------- Method Overriding -------------

// Method Overriding: When a child class (subclass) provides its own implementation of a method that is already defined in the parent class (superclass) with the same method name and parameters, it is called Method Overriding.

class CommonAnimal {
  sound() {
    console.log("Animal makes a sound");
  }
}

class Cow extends CommonAnimal {
  sound() {
    console.log("Cow moos");
  }
}

const animal = new CommonAnimal();
const cow = new Cow();

animal.sound();
cow.sound();

// Ex-4

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  showDetails() {
    console.log("Name:", this.name);
    console.log("Salary:", this.salary);
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }

  showWork() {
    console.log("Programming Language:", this.language);
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department;
  }

  showDepartment() {
    console.log("Department:", this.department);
  }
}

const dev = new Developer("Ranjan", 50000, "JavaScript");

dev.showDetails();
dev.showWork();

const manager = new Manager("Jagadish", 80000, "IT");

manager.showDetails();
manager.showDepartment();

//------------------ Important Rules of super() ---------------

// Rule 1: If a child class defines its own constructor, it must call super() before accessing this.

class School {
  constructor(schoolName) {
    this.schoolName = schoolName;
  }
}

class Teacher extends School {
  constructor(schoolName, subject) {
    super(schoolName);

    this.subject = subject;
  }
}

const teacher1 = new Teacher("ABC School", "Mathematics");

console.log(teacher1.schoolName);
console.log(teacher1.subject);

// Rule 2: You can call parent methods using super.methodName().

class Father {
  show() {
    console.log("I am Father");
  }
}

class Son extends Father {
  show() {
    super.show();

    console.log("I am Son");
  }
}

const obj = new Son();

obj.show();

//Rule 3: If a child class does not define a constructor, JavaScript provides a default derived constructor that forwards arguments to the parent constructor.

class Parent {
  constructor(name) {
    this.name = name;
  }
}

class Child extends Parent {}

const newObj = new Child("Akash");

console.log(newObj.name);
