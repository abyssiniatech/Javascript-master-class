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