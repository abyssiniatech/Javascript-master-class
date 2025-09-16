// objects and array
// array is the collotion of number or other string valu
//  there are two types of array declartions
// 1 const numbers=[1,2,3]
// const evenNum=new Array(2,4,6,8)
// filter method

// example 
const information =[
    {name:"surafel",age:23},
    {name:"abel",age:13},
    {name:"ahmed",age:3},
    {name:"bety",age:93},
]

const filterInfo =information.filter(function(item){
      return item.age>=40
})
console.log(filterInfo)


// map methods in js

const newName=information.map(list=>{
    return list.name
})
console.log(newName)


// find method in js
const findmethod=information.find((item)=>{
    return item.name="surafel"
})
console.log(findmethod)




// foreach method in js
console.log(`hello these is the best programming langudge`)
const foreachmethod=information.forEach(items=>{
    console.log(items.age);
})
console.log(foreachmethod)




// include method in array 
let num1=[1,2,3,4,5,6]
const includeMethod=num1.includes(2)
console.log(includeMethod)