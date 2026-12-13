const colours = ["pink", "blue", "green"];
const shades = ["dark", "light"];

// colours.push(shades);
// console.log(colours);
// console.log(colours.length);//4
//push-> new element is added to array

const newArr = colours.concat(shades);
console.log(newArr);
//concat-> this method returns a new array without changing the og array

const all_new_colours = [...colours, ...shades];
console.log(all_new_colours); 
// Spread's work is same concat but here we use ... 
//Spread and Concat needs a new array

const anotherArr = [1, 2, 3, [4, 5, 6], 7,[6,7,[4,5]]];
const real_anotherArr = anotherArr.flat(Infinity);
console.log(real_anotherArr); 



console.log(Array.isArray("Trisha"));
console.log(Array.from("Trisha"));
console.log(Array.from({name: "trisha"})) //intersting ..output []

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));


