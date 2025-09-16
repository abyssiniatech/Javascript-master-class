// closure in javascript
function outer(){
    let name="surafel"
    function  inner(){
        console.log(name)
        return name;
    }
    inner()
}
outer()






// the second example
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();
console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
