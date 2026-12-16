//objects
//object.create
//object literals...singelton is not used

const mySym = Symbol("key1") //symbol in objects

//literal way of declaring an object
const JsUser =  {
    name: "Trisha",
    "full name": "Trisha Patidar",
    [mySym]: "mykey1", //typeof is symbol
    age: 19,
    location: "Kasrawad",
    email: "trisha@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"],
}

console.log(JsUser.email);

// another method is using []
console.log(JsUser["email"]);
console.log(JsUser["full name"]);

console.log(JsUser[mySym]);//output is mykey1
console.log(typeof mySym);
//typeof JsUser[mySym] = string
//typeof [mySym] = object
//typeof mySym = symbol ...so use this syntax

JsUser.email = "trisha@chatgpt.com";
// Object.freeze(JsUser); // freezes value so they cannot be changed
// JsUser.email = "trisha@microsoft.com";
console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS User!!!");
}
//console.log(JsUser.greeting); output is value + undefined
JsUser.greeting(); //this is the way

JsUser.greetingTwo = function(){
    console.log(`Hello JS User, ${JsUser.name}`);//use backticks ` ` to enable ${}
}
JsUser.greetingTwo();