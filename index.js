const Info = ()=>{
  console.log("run after 3 seconds")
}



setTimeout(()=>{
   Info()
},3000)



function SayHello(){
  console.log("Run after 2 seconds")
}



setTimeout(()=>{
       SayHello()
},2000)