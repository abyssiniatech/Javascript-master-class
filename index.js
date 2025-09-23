const promise = new Promise((resolve,reject) =>{
      let  val=true;
          if(val){
            resolve("congratulation this is the best")
          }
          else{
            reject("error happend")
          }
})
promise.then(val =>{
      console.log("success",val)
})
promise.catch(err => {
      console.log(`the error has happend `,err)
})
promise.finally( ()=>console.log("🌟🌟🌟🌟🌟🌞"))