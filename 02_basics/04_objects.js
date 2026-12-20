//objects ..constructive way
//singelton used
//const tinderUser = new Object(); //singelton object
const tinderUser = {} //it is not singelton object (literal way)


tinderUser.id ="123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

console.log(tinderUser);
//nested object
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userFullName:{
            firstName: "trisha",
            lastName: "patidar",
        }
    }
}
console.log(regularUser.fullname.userFullName.firstName)
//Optional chaining - fullname?...? is used

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3 = { obj1 , obj2 } ..not a good output
//const obj3 = Object.assign( obj1 , obj2 )
//obj1 which is target ,me sari values ja rhi he (target , source)

//const obj3 = Object.assign( {}, obj1 , obj2 ) //use {} taki obj1 ki jgh obj 3 me values jaye

//but we will use SPREAD here asaan he and same as array
const obj3 = {...obj1, ...obj2}
console.log(obj3);
console.log(obj1);

//Array of Objects
const User = [
        {
            id: "123abc",
            name: "Trisha",
        },
        {
            id: "678xyz",
            name: " Rashi",
        },
        {
            id: "345hey"
        }
]
console.log(User[1].name);
console.log(tinderUser);


//Methods
console.log(Object.keys(tinderUser)); //print keys
console.log(Object.values(tinderUser)); //print values
console.log(Object.entries(tinderUser)); //print each pair of keys values in array..[ [],[],[] ]
//many more methods
User.__proto__ = tinderUser;// User's prototype is tinderUser
console.log(tinderUser.isPrototypeOf(User))

//to check a value in Object
console.log(tinderUser.hasOwnProperty('name')); //true