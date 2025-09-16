function outer() {
  let outerVar = "I live in outer";

  function inner() {
    console.log(outerVar); 
  }

  return inner;
}

const innerFn = outer();
innerFn(); // "I live in outer"
