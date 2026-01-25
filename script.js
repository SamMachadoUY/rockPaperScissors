console.log("-----Rock Paper Scissors");

let humanScore = 0;
let computerScore = 0;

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

function playRound(humanChoice, computerChoice){

    if(humanChoice==computerChoice){
        console.log("TIE!!!");
    
    }else if(humanChoice=="rock" && computerChoice=="paper"){
        console.log("You lose! Paper beats Rock");
        computerScore++;
        console.log(`Human score: ${humanScore} || Computer score: ${computerScore}`);
    
    }else if(humanChoice=="rock" && computerChoice=="scissors"){
        console.log("You win! Rock beats Scissors");
        humanScore++;
        console.log(`Human score: ${humanScore} || Computer score: ${computerScore}`);

    }else if(humanChoice=="paper" && computerChoice=="scissors"){
        console.log("You lose! Paper beats Rock");
        computerScore++;
        console.log(`Human score: ${humanScore} || Computer score: ${computerScore}`);
        
    }else if(humanChoice=="paper" && computerChoice=="rock"){
        console.log("You win! Rock beats Scissors");
        humanScore++;
        console.log(`Human score: ${humanScore} || Computer score: ${computerScore}`);

    }

}


playRound(getHumanChoice(),getComputerChoice());




