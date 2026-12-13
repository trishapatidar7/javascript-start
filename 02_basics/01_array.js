// Array

const myArr = [1, 2, 3, 4, 5];
const myHeroes = ["Superman", "Batman", "Wonder Woman"];

const myArr2 = new Array(12, 13, 14, 15);

console.log(myArr[4]);
console.log(myHeroes[1]);


// Array Methods

myArr.push(6); // adds an element to the end 
console.log(myArr);
myArr.pop(); // removes the last element
console.log(myArr);

myArr.unshift(9); // adds an element to the beginning and shifts elements
console.log(myArr);
myArr.shift(); // removes the first element and shifts elements


console.log(myArr);
console.log(myArr.includes(9)); // checks if an element is in the array
console.log(myArr.indexOf(9)); // -1 if not found, otherwise returns the index of the element

const newArr = myArr.join(); // joins the elements of the array into a string -> 0,1,2,3..
console.log(newArr);

//slice,splice

console.log("A", myArr);

const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("B", myArr);

const myn2 = myArr.splice(1,3);;
console.log(myn2);
console.log("C", myArr);
