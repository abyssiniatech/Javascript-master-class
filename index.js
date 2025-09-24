// lexical scope

function sayhello(){
     var num1=12;
         function internal(){
          console.log(num1)
         }
         internal()
}
sayhello();







(function(){
  console.log("hello world")
})
()





// callback function
function a(callback){
  console.log("A")
}

function b(){
  console.log("B")
  
}

b(a())
