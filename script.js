console.log("-----Rock Paper Scissors");

function getComputerChoice(){
    let numRandom = Math.floor((Math.random()*3)+1);

    if(numRandom==1){
        return "rock";
    
    }else if(numRandom==2){
        return "paper";
    
    }else if(numRandom==3){
        return "scissors";
    }

}

function getHumanChoice(){
    let valueUser = prompt("rock, paper or scissors!?").toLowerCase().trim();

    return valueUser;
}

console.log(getComputerChoice());
console.log(getHumanChoice());

