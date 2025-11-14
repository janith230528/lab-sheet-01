// Task 1.1: Creating and Accessing Arrays
// Creating the array
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"]; 
console.log(fruits);

// Print the first and last item in the array
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// Add a new fruit at the end of the array
fruits.push("Pineapple");
console.log("After adding new fruit:", fruits);

// Remove the second fruit.
fruits.splice(1, 1);
console.log("After removing second fruit:", fruits);

// length of the array.
console.log("Length of the array:", fruits.length);

// Task 1.2: Looping Through an Array
// Using for loop
for (let i = 0; i < fruits.length; i++) {
  console.log("For loop:", fruits[i]);
}

// Using forEach()
fruits.forEach(f => console.log("forEach:", f));
/* Difference between using a normal for loop and forEach()
    for loop - We can control index manually.
    forEach() - No index control, clean and easy. */

// Task 2.1: Transforming Arrays
const numbers = [2, 5, 8, 10, 12];

// Using .map() to create a new array that doubles each number.
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// Using .filter() to keep only numbers greater than 6.
const filtered = numbers.filter(n => n > 6);
console.log("Numbers > 6:", filtered);

// Using .reduce() to find the sum of all numbers.
const total = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", total);

// Task 2.2: Searching and Sorting
// Check if 8 is in the array (includes() method).
console.log("Does array include 8?", numbers.includes(8));

// Find the index of 10.
console.log("Index of 10:", numbers.indexOf(10));

// Sort the array in ascending order.
console.log("Sorted ascending:", numbers.sort((a, b) => a - b));

// Task 3.1: Creating and Accessing Objects
// Create an object called student
const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"]
};

// Print the student’s name and faculty.
console.log("Name:", student.name);
console.log("Faculty:", student.faculty);

// Add a new property called year with value 2025.
student.year = 2025;

// student.age = 22;
student.age = 22;

// Print all subjects in a loop.
student.subjects.forEach(sub => console.log("Subject:", sub));

// Task 4.1: Array of Objects
const students = [ {name: "Kavindu", age: 21, faculty: "Computing"}, 
    {name: "Nimesha", age: 22, faculty: "Engineering"}, 
    {name: "Dinuka", age: 23, faculty: "Business"} ];

// Print all student names.
students.forEach(s => console.log("Student:", s.name));

// Use .filter() to find students older than 21.
const older = students.filter(s => s.age > 21);
console.log("Students Older than 21:", older);

// Use .map() to create an array of all faculty names.
const faculties = students.map(s => s.faculty);
console.log("Faculties:", faculties);

// Task 4.2: Object Containing an Array of Objects
const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    { name: "Kavindu", age: 21 },
    { name: "Nimesha", age: 22 },
    { name: "Dinuka", age: 23 }
  ]
};

// Print the teacher’s name.
console.log("Teacher:", classroom.teacher);

// Add a new student to the array.
classroom.students.push({ name: "Sahan", age: 20 });

// Print all student names in the classroom.
classroom.students.forEach(s => console.log("Student:", s.name));

// 5. Challenge Activity
// Creating a script that stores a list of products
const products = [
  { name: "Keyboard", price: 2500, qty: 2 },
  { name: "Mouse", price: 1500, qty: 3 },
  { name: "Monitor", price: 22000, qty: 1 }
];

// Calculating total value of all products Using reduce()
const totalValue = products.reduce(
  (total, item) => total + item.price * item.qty,
  0
);

console.log("Total value of all products:", totalValue);

// 6. Reflection Questions
/* 1. Difference between an array and an object - An Array is an ordered list (index-based).
      But an object is with key–value pairs (property-based). */
     
/* 2. Why use both together - 
    Example: student list.
    Here, An Array is used to store list of students.
    An object is used to add details like name, age, etc. of each student in the list*/

/*3. Most challenging part of this lab - 
    Using .reduce() to find the sum of all numbers and to calculate total value of
    all products.*/


