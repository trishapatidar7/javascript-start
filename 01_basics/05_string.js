const name = "Trisha"
const repoCount = 1

//console.log(name + repoCount + "value is"); ..old way

console.log(`hello my name is ${name.toUpperCase()} and my repo count is ${1}`);
//use back ticks for string interpolation(new way)
//use .uppercase for string manipulation

const gameName = new String('heyhhhtrisha') //way to create string using constructor
// you can use string methods on this object

console.log(gameName[7]);
console.log(gameName.charAt(7));
console.log(gameName.indexOf('h'));
console.log(gameName.lastIndexOf('h'));
console.log(gameName.indexOf('h', 9));
console.log(gameName.length);
console.log(gameName.toUpperCase());

//const newString = gameName.substring(0, 6);
//console.log(newString);

console.log(gameName.substring(0,5));

console.log(gameName.slice(4, 2));

const newString = "  trisha  ";
console.log(newString);
console.log(newString.trim());

const url  ="https://yoursaadgi.com/your20%saadgi";
console.log(url.replace(':', '='));
console.log(url.includes('saadgi'));
console.log(url.split('.')); 