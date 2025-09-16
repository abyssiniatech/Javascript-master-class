// if else statements
  const grade =window.prompt("enter the grade  ")
  const age = window.prompt("enter the current age the person")
  const healthStatus =true;
  function DrivingLicense(){
       if(input>=10 && healthStatus ===true){
            alert("you can start the driving License")
       }
       else if(input>=10 && age>=18){
        window.alert("you can start driving license")
       }
       else{
        alert("you can not start driving License ")
       }
  }
DrivingLicense()