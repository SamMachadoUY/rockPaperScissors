console.log("Rock Paper Scissors");

function getComputerChoice(){
    let numRandom = Math.floor((Math.random()*3)+1);

    if(numRandom==1){
        return console.log("Rock");
    
    }else if(numRandom==2){
        return console.log("Paper");
    
    }else{
        console.log("Scissors");
    }

}

console.log(getComputerChoice());