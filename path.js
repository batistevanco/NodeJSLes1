const pathObj = require('node:path');

var path = pathObj.parse(__filename);

console.log('Filenam: ' + __filename);
console.log(path);
console.log(pathObj)
