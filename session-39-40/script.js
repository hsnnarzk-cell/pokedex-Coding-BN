// const skills = ["HTML", "CSS", "JavaScript"];

// const myArr =
// console.log(myArr); // [5,3,9,1]
// console.log(myArr[0]); // 5
// console.log(myArr[1]); // 3
// console.log(myArr[2]); // 9
// console.log(myArr[3]); // 1

// console.log(myArr.length); // 8 (number of items inside array)
// console.log(myArr[8]); //undefined

// console.log(skills[0]);    // HTML
// console.log(skills[2]);    // JavaScript
// console.log(skills.length); // 3
// console.log(skills[3]);    // undefined

// /* Update an Array */
// const skills = ["HTML", "CSS"];

// skills.push("JavaScript"); // << ["HTML", "CSS", "Javascript"];

// console.log(skills.length); // 3

// const removed = skills.pop(); /* pop; taking the last item of the array */
// console.log(removed); // JavaScript
// console.log(skills);  // ["HTML", "CSS"

/* Objects describe one thing */
// const PROJECT = {
//   title: "Portfolio",
//   category: "web",
//   featured: true
// };

// console.log(PROJECT.title); // Portfolio
// PROJECT.featured = false;
// console.log(PROJECT.featured); // false

// /* Combine Arrays & Objects */
// const PROJECTS = [
//   { title: "Portfolio", category: "web" },
//   { title: "Recipe page", category: "web" },
//   { title: "Logo concept", category: "design" }
// ];

// console.log(projects[0].title); // Portfolio
// console.log(projects.length);  // 3

/* Visit each item with for...of */
const PROJECT_LIST = [
  { title: "Portfolio", category: "web" },
  { title: "Recipe page", category: "web" },
  { title: "Logo concept", category: "design" }
];

for (const PROJECT_ITEM of PROJECT_LIST) {
  console.log(PROJECT_ITEM.title);
}
// Portfolio
// Recipe page
// Logo concept

/* map Creates a new array of results*/liat title
const PROJECT_LIST = [
  { title: "Portfolio", category: "web" },
  { title: "Recipe page", category: "web" },
  { title: "Logo concept", category: "design" }
];

const webProjects = projects.filter((project) => {
  return project.category === "web";
});

console.log(webProjects.length); // 2
console.log(projects.length);    // 3

/*filter Keeps the matching items*/ liat web
const PROJECT_LIST = [
  { title: "Portfolio", category: "web" },
  { title: "Recipe page", category: "web" },
  { title: "Logo concept", category: "design" }
];

const WEB_PROJECTS = projects.filter((PROJECT_LIST) => {
  return PROJECT_LIST.category === "web";
});

console.log(WEB_PROJECTS.length); // 2
console.log(PROJECT_LIST.length);   // 3

/* destructuring & spread syntax */
const project = {
  title: "Portfolio",
  featured: false
};
const { title } = PROJECT_LIST // Portfolio

const updated = {...PROJECT_LIST, featured: true };

console.log(title);            // Portfolio
console.log(project.featured); // false
console.log(updated.featured); // true


/* challenge */
// 1. Create an object with 2 keys 

const student = {
 name: "Nina",
 age: 20
};

//

console.log(PROJECT.title); // Portfolio
PROJECT.featured = false;
console.log(PROJECT.featured); // false