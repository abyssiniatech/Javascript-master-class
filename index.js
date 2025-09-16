// rest parametrs
const number=[1,2,3,4,5,6];
let finalNumbers=[...number, 12,34,45];
console.log(finalNumbers);

// spread operators
let frainds =[
    {name:"abel",age:23},
    {name:"biruk",age:12},
    {name:"natan",age:18}
]

const allFriands=[
    ...frainds, {name:"aster",age:23},{name:"Biruk",age:56}
]

console.log(allFriands)