
// {} is scope when it come with objs or functions
//global variable ko block scope me use kr skte h but block scope ki values scope ke bahar use nhi hoti
var c = 300;
let a = 100;
if (true){
    let a = 10;
    const b = 20;
    var c = 30;
}
console.log(a); //100 bcz 
//console.log(b); //error
console.log(c); // 30 bcz var recent value leta h