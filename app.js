/* console.log(module);
console.log(__dirname);
console.log(__filename); */
//var logger = require('./logger');
//logger.log2('Hello, World!');
//console.log(logger);
//log2('Hello, World!');

//use the exports from calculator.js
var calculator = require('./calculator');
var a = 10;
var b = 5;

console.log(`Addition: ${calculator.add(a, b)}`);
console.log(`Subtraction: ${calculator.substract(a, b)}`);
console.log(`Multiplication: ${calculator.multiply(a, b)}`);
console.log(`Division: ${calculator.divide(a, b)}`);



