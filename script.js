const increment = document.getElementById("increment");
const count = document.querySelector("#count");
const decrement = document.getElementById("decrement");
const clear = document.getElementById("clear");
const error = document.getElementById("errorMsg");

increment.addEventListener("click", function(event){
   let num = +count.innerText;
   num++;

   if(num > 1){

    clear.style.display = "block";

   }

   if(num > 0){
    error.style.display = "none";
   }
   count.innerText = num; 
});


decrement.addEventListener("click", function(event){
    
    let num = +count.innerText;
    if(num === 0){
        
        error.innerText = "Error : Count can not go below 0"
       
        error.style.color = "red";

        error.style.display = "block";

        return;
    }
    error.innerText = ""
    num--;
    if(num === 0){
        clear.style.display = "none";   
    }
    count.innerText = num;
});

clear.addEventListener("click", function(event){
    let num = +count.innerText;
    num = 0;
    count.innerText = num;
    clear.style.display = "none";
});