// Static Properties: Static properties are properties that belong to the class itself rather than individual objects (instances) of that class. In JavaScript, we use the "static" keyword to declare static properties.

//----- Ex-1 -------

class Student {
  static schoolName = "ABC School";

  constructor(name) {
    this.name = name;
  }
}

console.log(Student.schoolName); //ABC School

//------ Static property vs Normal property ------

//----- Ex-1 ------

class NewStudent {
  // Static property
  static school = "XYZ School";

  // Normal property
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const student1 = new NewStudent("Dharmapada", 22);
const student2 = new NewStudent("Niranjan", 24);

// Access static property
console.log(NewStudent.school);

// Access instance properties
console.log(student1.name);
console.log(student2.name);

console.log(student1.school); // undefined

//------ Ex-2 ------

class Employee {
  static companyName = "Google";

  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
}

const emp1 = new Employee("Ajay", 50000);
const emp2 = new Employee("Akash", 60000);

console.log(Employee.companyName); // Google
console.log(emp1.name); //Ajay
console.log(emp2.name); //Akash

//----- Ex-3 ------

class User {
  static count = 0;

  constructor(name) {
    this.name = name;
    User.count++;
  }
}

const s1 = new User("Amrit");
const s2 = new User("Raja");
const s3 = new User("Priya");

console.log(User.count); //3

//----- Ex-4 ------

class Bank {
  static interestRate = 7;

  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this.balance = balance;
  }

  calculateInterest() {
    return (this.balance * Bank.interestRate) / 100;
  }
}

const account1 = new Bank("Bhabani", 10000);

console.log(Bank.interestRate); // 7

console.log(account1.calculateInterest()); // 700

//----------- Static Property Modification ---------

//Static properties can also be modified using the class name.

//----- Ex-1 ------

class Product {
  static category = "Electronics";
}

console.log(Product.category); // Electronics

// Modify static property
Product.category = "Clothing";

console.log(Product.category); // Clothing

//----------- Static Methods --------------

// Static methods are methods that belong to a class itself rather than individual objects (instances) of that class. In JavaScript, we use the "static" keyword to declare a static method. We can call a static method directly using the class name without creating an object.

//------ Ex-1 --------

class Calculator {
  static add(a, b) {
    return a + b;
  }
}

// Calling static method using class name
console.log(Calculator.add(10, 20)); //30

//----- Ex-2 -------

class NewEmployee {
  static companyDetails() {
    console.log("Company: Google");
    console.log("Location: USA");
  }

  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  displayEmployee() {
    console.log(this.name, this.salary);
  }
}

// Calling static method
NewEmployee.companyDetails();

// Creating object
const emp4 = new NewEmployee("Jagadish:", 50000);

emp4.displayEmployee();

//------ Ex-3 -------

class NewCalculator {
  static add(a, b) {
    return a + b;
  }

  static subtract(a, b) {
    return a - b;
  }

  static multiply(a, b) {
    return a * b;
  }

  static divide(a, b) {
    return a / b;
  }
}

console.log(NewCalculator.add(10, 5));
console.log(NewCalculator.subtract(10, 5));
console.log(NewCalculator.multiply(10, 5));
console.log(NewCalculator.divide(10, 5));

//------ Ex-4 ------

class NewUser {
  static validateEmail(email) {
    return email.includes("@");
  }

  static validatePassword(password) {
    return password.length >= 8;
  }
}

console.log(NewUser.validateEmail("test@gmail.com")); // true
console.log(NewUser.validateEmail("testgmail.com")); // false
console.log(NewUser.validatePassword("hello123")); // true

//---------- Static Blocks -----------

// A static block is a special block of code inside a JavaScript class that executes only once when the class is initialized. It is mainly used to initialize static properties and perform complex setup operations. We declare a static block using the static keyword followed by { }.

//----- Ex-1 ------

class MyStudent {
  static {
    console.log("Static block executed");
  }
}

console.log("Hello JavaScript");

//----- Ex-2 ------

class MyStudentTwo {
  static schoolName;

  static {
    MyStudentTwo.schoolName = "My School";

    console.log("Static block executed");
  }
}

console.log(MyStudentTwo.schoolName); // My School

//----- Ex-3: Multiple Static Blocks --------

class Example {
  static {
    console.log("First static block");
  }

  static {
    console.log("Second static block");
  }

  static {
    console.log("Third static block");
  }
}

console.log("Outside class");

//------ Ex-4: Static Block with Static Method -------

class MyCalculator {
  static result;

  static add(a, b) {
    return a + b;
  }

  static {
    MyCalculator.result = MyCalculator.add(10, 20);

    console.log("Calculation completed");
  }
}

console.log(MyCalculator.result); // 30

//------ Ex-5 -------

class MyEmployee {
  static companyName;
  static location;
  static employeeCount = 0;

  static {
    MyEmployee.companyName = "Google";
    MyEmployee.location = "USA";

    console.log("Company information initialized");
  }

  constructor(name) {
    this.name = name;
    MyEmployee.employeeCount++;
  }

  display() {
    console.log(this.name);
  }
}

const emp5 = new MyEmployee("Rohan");
const emp6 = new MyEmployee("Rosy");

console.log(MyEmployee.companyName);
console.log(MyEmployee.location);
console.log(MyEmployee.employeeCount);
