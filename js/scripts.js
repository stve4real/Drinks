$(document).ready(function(){
    const age = parseInt(prompt("are you over 21! click OK or yes or cancel for no"))
    if(age>=21){
        $('#drinks').show();
    } else if (age===21){
        alert("Now don't go wild");
        $('#drinks').show();
         }  else {  
        $('#under-21').show(); //this is the resason
        


    }
})