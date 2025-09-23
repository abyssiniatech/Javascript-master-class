const val=false;
function pro(){
  return new Promise((resolve, reject)=>{
      if(val ===true){
            resolve("excute the code")
      }
      else{
            reject("error")
      }
  })
}
pro()

.then(resolve =>console.log("hello these is the best"))

.catch(error =>console.log(error))