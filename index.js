function sayHello(name) {
    return `Hello, ${name}!`;
}

console.log(sayHello('World'));

console.error('this is an error message.');

setTimeout(() => {
    console.log('This message is displayed after 2 seconds.');
}, 2000);

var message = 'Hello, world';
globalThis.console.log(message);