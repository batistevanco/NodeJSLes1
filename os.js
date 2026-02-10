const os = require('os')
var totalMemory = os.totalmem();
var freeMemory = os.freemem();
var osType = os.type();
var uptime = os.uptime();

console.log(`Total Memory: ${totalMemory}`);
console.log(`Free Memory: ${freeMemory}`);
console.log(`OS Type: ${osType}`);
console.log(`Uptime: ${uptime} seconds`);