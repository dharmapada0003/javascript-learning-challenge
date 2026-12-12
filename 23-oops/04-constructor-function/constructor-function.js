// Constructor Function: A constructor function is a special function used to create multiple objects with the same properties and methods.

//------ Example --------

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

// --------- Adding Methods to Constructor Function ----------

function NewStudent(name, age) {
  this.name = name;
  this.age = age;

  this.introduce = function () {
    console.log(`My name is ${this.name}.`);
  };
}

const s1 = new NewStudent("Niranjan", 24);

s1.introduce();
