// Write a JavaScript program that demonstrates the differences between var, let, and const. 


//  Var
var x=10;
var x=11;

console.log(x)

//  let

let name;
 name="praveen";

 console.log(name)

 // const

 const My_Age=25;
 const myage=(My_Age+1)
console.log(myage)

// Show examples of scoping, hoisting, and reassignment behavior for each.
// scoping

let d = 1; // global scope
console.log(d);

function exampleFunction() {
  let d = 2; // function scope

  if (true) {
    let d = 3; // block scope
    console.log(d);
  }

  console.log(d); 
}

exampleFunction();

// Hosting

console.log(message);
message="WELCOME";






