//if 

const isUserloggedIn = true 

if( 2 === "2") {
    console.log("executed");
}

//implicit scope...nhi krna h but dekhlo 
 const balance = 3000
// if(balance > 500) console.log("positive"),console.log("good to go!!!");

if(balance < 500) {
    console.log("less than 500");
}else if (balance < 750) {
    console.log("less than 750");
}
else {
    console.log("less than 4000");
}

//Multiple condition checking
const userLoggedIn = true
const debitCard = true 
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3 ){
    console.log("ALlow to buy course");
}

if(loggedInFromGoogle || loggedInFromEmail ){
    console.log("User logged in");
}



