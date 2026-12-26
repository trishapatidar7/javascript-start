//Function

function sayMyName(){
    console.log("R");
    console.log("A");
    console.log("S");
    console.log("H");
    console.log("I");
}

sayMyName()

// function addTwoNumbers(number1 , number2)//n1 and n2 are parameters
// {
//     console.log(number1 + number2);
// }

//addTwoNumbers(3, 4);//3,4 are arguments
//addTwoNumbers(3, "a"); //3a..check lgao if else wala

// const result = addTwoNumbers(3,4)
// console.log("Result: ",result) ;//output is Result: undefined..bcz return not used

function addTwoNumbers(number1 , number2)
{
    // let result = number1 + number2
    // return result
    return number1 +  number2
}

const result = addTwoNumbers(3,5)
console.log("Result: ", result)

function loginUserMessage(username){
    if(username === undefined)//or use !username which is if username is true
    {
        console.log("PLease enter a username");
        return///iske bad kuch print nhi hoga niche function ka
    }
    return `${username} just logged in`
}
//loginUserMessage("Trisha") ;//mtlb ki value return krdo
console.log(loginUserMessage())//undefined just log..if IF statement not used
//put if statement for undefined and a return so that further ka print na ho



// function calculateCartPrice(...num1){
//     return num1
// }
// console.log(calculateCartPrice(200,400,500));//500 //rest operator se array bna

function calculateCartPrice(val1,val2,...num1){
    return num1
}
console.log(calculateCartPrice(200,400,500,2000));
//[ 500, 2000] bcz val1 200,val2 400,we have printed only num1 500, 2000
//this was for interview

//object in functions
const user = {
    username: "Trisha",
    price: 199
}
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and Price is ${anyobject.price}`)
}

handleObject(user);//anyobject is used kuki bhot sare obj ho skte he
//direct object pass kr skte h
handleObject({
    username: "samy",
    price: 399
})

//Array in functions
const myNewArray = [200, 400 ,100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}
console.log(returnSecondValue(myNewArray)) ;
//or pass an array directly
console.log(returnSecondValue([200,500,600,800,2000,1000]));

