// increment project

const results=document.getElementById("results")
const dec=document.getElementById("dec")
const res=document.getElementById("res")
const inc=document.getElementById("inc")
console.log('====================================');
console.log(results);
console.log('====================================');
let count=0;
function handleIncrement(){
    dec.addEventListener("click",function(){
       
        // decrement logic in javascript
        count--
        results.textContent=count
        

    
        
    })
    res.addEventListener("click",function(){
        count=0;
        results.textContent=count 
    })
    inc.addEventListener("click",function(){
        count++;
        results.textContent=count
    })
}
handleIncrement()