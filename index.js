const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const addBtn = document.getElementById('btn');

addBtn.addEventListener('click', () => {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);
    alert(n1 + n2);
    console.log(n1 + n2);
})
addBtn();




function sayHello(){
    console.log("Hello");
}
sayHello();