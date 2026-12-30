//checking if string is empty
const userEmail = "abc@z.ai"
//String is true but "" is false
if(userEmail){
    console.log("Got user email");
}else {
    console.log("Dont't have user email");
}

//false values
// false , 0 , -0 , BigInt 0n ,"", null , undefined, NaN

//truthy values
// "0", 'false'," "string with space ,{},[], function(){}

//checking if array is empty
const userName = []
if(userName.length === 0) {
    console.log("Array is empty");
}

// checking if object is empty 
const emptyObj = {}
if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}
//Object.keys() returns an array and now we can check length

//Nullish Coalescing Operator (??): null undefined
let val1;
//val1 = 5 ?? 10 //5
//val1 = null ?? 10 //10
//val1 = undefined ?? 10 //10....10 ki jgh koi complex function hota he
val1 = null ?? 10 ?? 20 //10
console.log(val1)

// Terniary Operator
//condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("More than 80");