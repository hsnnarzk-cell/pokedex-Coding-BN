/* Compare values */
// console.log(3 === 3);   // true
// console.log(3 === "3"); // false
// console.log(3 !== 0);   // true
// console.log(3 >= 5);    // false

// /* Choose a path with if/else */
// const completed = 3;
// if (completed === 0) {
//   console.log("No projects yet");
// } else if (completed < 3) {
//   console.log("Keep building");
// } else {
//   console.log("Ready to showcase");
// }

// /* combine conditions */
// const hasProjects = true;
// const available = false;

// console.log(hasProjects && available); // false
// console.log(hasProjects || available); // true
// console.log(!available);    

/* Repeat work with a for Loop */
// for (let number = 1; number <= 3; number += 1) {
//   console.log(`Project ${number}`);
// }
// // Project 1
// // Project 2
// // Project 3

// for(let i = 1; i <= 3; i += 1){
//     console.log('Project ${i}'); 
// }

/* functions group reusable steps */
// function greet(name) {
//   console.log(`Hello, ${name}!`);
// }

// Function functionName (parameter){
//     // Do things here
// }
// greet("Alya");
// greet("Nina");

// function getProgress(completed, total) {
//   return (completed / total) * 100;
// }

// Function tripleTheDigit (number){
//     Return number * 3;
// }

// const ninaProgress = getProgress (3, 5); //< 60
// const alyaProgress = getProgress (4, 5); //< 80
// const zeroProgress = getProgress (0, 5); //< 0

// Const tripleFour = tripleTheDigit(4);

// console.log(`${progress}% complete`);
// console.log(`${tripleFour}`); <- 12;

/*Another function syntax */

function double(value) {
  return value * 2;
}

const doubleArrow = (value) => value * 2;

console.log(double(4));      // 8
console.log(doubleArrow(4)); // 8