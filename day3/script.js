// console.log("My first javascript");
// console.log(2 + 3);
// console.log("2 + 3");
// console.log("2" + 3);

/* Variables: const & let */

// const MY_NAME = "Nina"; /*
// let projectCount = 2;

// projectCount = 3;

// console.log(MY_NAME);
// console.log(projectCount);

/* Common types of values */

const MY_NAME = "Nina";
const PROJECT_COUNT = 3
const IS_AVAILABLE = true;
let bio;
const SELECTED_PROJECT = null;

console.log(typeof MY_NAME); // string
console.log(typeof PROJECT_COUNT); // number
console.log(typeof IS_AVAILABLE); // boolean

const VISITOR_NAME = prompt("what is your name?")

document.querySelector("#greeting").textContent = "Hello, " + VISITOR_NAME + "!";



"Hello, " + VISITOR_NAME + "!";
'Hello, ${VISITOR_NAME}!'

// /* Numbers & Arithmetic */

// // let completed = 3;
// // const total = 5;

// // const progress = (completed / total) * 100;
// // console.log(progress); // 60
// // console.log(7 % 2);    // 1

// // completed += 1;
// // console.log(completed); // 4

// // /* Text & Numbers Behave differently */
// // console.log(2 + 3);        // 5
// // console.log("2" + "3");    // "23"
// // console.log(Number("2") + 3); // 5
// // console.log(Number("hello")); // NaN /* Not-a-Number */

// /* Build text with template literals */
// const name = "Alya";
// const projectCount = 3;

// const intro = `Hi, I am ${MY_NAME}.`;
// const summary = `I have ${PROJECT_COUNT} projects.`;

// console.log(intro);

const HAS_PROJECTS = true;
const IS_AVAILABLE = false;

console.log(HAS_PROJECTS && IS_AVAILABLE); // false
console.log(HAS_PROJECTS || IS_AVAILABLE); // true
console.log(!IS_AVAILABLE); // true

if(HAS_PROJECTS && IS_AVAILABLE){
    console.log("I have a lot of projects but still available");
} else if (HAS_PROJECTS && !IS_AVAILABLE){
    console.log("I have too many projects and not currently available");
}

