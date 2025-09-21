// selectrors in javascript 
// element selector
const title = document.querySelector("#header");
console.log(title);
title.style.backgroundColor =" green"


// selecting the dom 
// there are five methods to select the dom elements
// 1. element selector
// 2. id selector
//3. class selector
// 4.queryselector
// 5. queryselectroAll



// traversing the dom 

const par1= document.querySelector("#par-1");
const par2= document.querySelector("#par-2");
const items= document.getElementById('item-list');
console.log(items.firstElementChild.style.backgroundColor="yellow");
console.log(items.lastElementChild.style.backgroundColor="pink");
console.log(items.children[1].style.backgroundColor="blue");
par1.parentNode.style.borderBottom="5px solid gray";
// par1.parentNode.style.borderBottom="5px solid gray";
items.firstElementChild.textContent= "Java ";
items.children[1].textContent= "python ";
items.lastElementChild.textContent= "Javascript ";


// create elements
const newDiv = document.createElement("div");
newDiv.id = "newDiv"
const par=document.createElement("p");
par.setAttribute("id","par-3")
par.textContent ="these is the random paragraph related to the following paragraphs"
newDiv.appendChild(par);
console.log(par);
console.log(newDiv)