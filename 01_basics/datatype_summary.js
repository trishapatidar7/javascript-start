//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);//false

// const bigNumber = 3456543576654356754n ...BigInt



// Reference (Non primitive)

// Array, Objects, Functions

const heroes = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}
//teeno ka datatype object he..function ka datatype function(object) he
console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Stack (primitive) , Heap (non-primitive)
//Stack me original value kki copy milti he 
//Heap me reference milti he, original value me changes hote he 

let myName="Trisha" ; //primitive-> Stack
let anotheName = myName ;
let anotherName = "Rashi";

console.log(anotherName);// initially Trisha but after changing anotherName to Rashi, it will print Rashi
console.log(myName); //Trisha ..unchanged value because anotheName has copy of myName value, not reference


let userOne = {
    email: "user@google.com",
    upi: "user@upi",
}

let userTwo = userOne;
userTwo.email = "trisha@gmail.com";

console.log(userOne.email);
console.log(userTwo.email);