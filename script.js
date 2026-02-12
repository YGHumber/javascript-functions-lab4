function greet(name) {
    return "Hello " + name;
}

console.log(greet("Yasser"));

function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log(addNumbers(5, 7));

let x = 10;

function changeValue() {
    let x = 20;
    console.log("Inside function:", x);
}

console.log("Before function:", x);
changeValue();
console.log("After function:", x);

function outerFunction() {
    let count = 0;

    return function() {
        count = count + 1;
        console.log(count);
    };
}

let counter = outerFunction();

counter();
counter();
counter();
