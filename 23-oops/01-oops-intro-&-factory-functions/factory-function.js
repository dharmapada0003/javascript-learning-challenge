// Factory Functions:

// A Factory Function in JavaScript is a normal function that creates and returns an object.
// In simple words, instead of creating objects manually every time, we create a function that produces objects for us.

//---- Advantages of Factory Functions: ----

// Code reusability: Write the object creation logic once.
// Avoid repetition: Create multiple objects without repeating code.
// Encapsulation: You can use closures to protect private data.
// Flexibility: You can return different types of objects depending on your logic.

//------ 1. Without a Factory Function ------

const student1 = {
  name: "Dharmapada",
  age: 20,
  study: function () {
    console.log("Student is studying");
  },
};

const student2 = {
  name: "Ajay",
  age: 22,
  study: function () {
    console.log("Student is studying");
  },
};

//------- 2. Using a Factory Function --------

function createStudent(name, age) {
  return {
    name: name,
    age: age,

    study: function () {
      console.log(`${this.name} is studying`);
    },
  };
}

const student3 = createStudent("Akash", 20);
const student4 = createStudent("Kapil", 22);

console.log(student3.name);
console.log(student4.name);

student3.study();
student4.study();
