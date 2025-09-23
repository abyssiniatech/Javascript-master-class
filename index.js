// promis in js
function Promises(){
      const val=false;
    return new Promise((resolve,reject)=>{
          if(val){
            resolve("Success")
          }
          else{
            reject("error")
          }
    })
}
Promises()

.then(info=>console.log(info))

.catch(err=>console.log(`404 | the error has happend ${err}`))