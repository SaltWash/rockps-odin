function getComputerChoice() {
    const rando = Math.floor(Math.random() * 3);
    switch (rando) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}

// function getHumanChoice() {
//     const choice = prompt('Enter rock, paper, or scissors:').toLowerCase();
//     if (choice !== 'rock' && choice !== 'paper' && choice !== 'scissors') {
//         alert('Invalid choice. Please enter rock, paper, or scissors.');
//         return getHumanChoice();
//     }
//     return choice;
// }

let humanScore = 0;
let computerScore = 0;
let rounds = 0;

function playRound(computerchoice, humanchoice) {
    document.getElementById('computer-choice').textContent = computerchoice;
    document.getElementById('human-choice').textContent = humanchoice;
    let result = '';

    if (computerchoice === humanchoice) {
        console.log('It\'s a tie!');
        result = "tie";
        rounds++;
        document.getElementById('round').textContent = rounds;
        return result;
    } else if (
        (computerchoice === 'rock' && humanchoice === 'scissors') ||
        (computerchoice === 'paper' && humanchoice === 'rock') ||
        (computerchoice === 'scissors' && humanchoice === 'paper')
    ) {
        switch (computerchoice) {
            case 'rock':
                console.log('You Lose! rock beats scissors!');
                break;
            case 'paper':
                console.log('You Lose! paper beats rock!');
                break;
            case 'scissors':
                console.log('You Lose! scissors beats paper!');
                break;
        }
        result = "lose";
        computerScore++;
        document.getElementById('computer').textContent = computerScore;
        rounds++;
        document.getElementById('round').textContent = rounds;
        return result;

    } else {
        switch (humanchoice) {
            case 'rock':
                console.log('You Win! rock beats scissors!');
                break;
            case 'paper':
                console.log('You Win! paper beats rock!');
                break;
            case 'scissors':
                console.log('You Win! scissors beats paper!');
                break;
        }
        result = "win";
        humanScore++;
        document.getElementById('human').textContent = humanScore;
        rounds++;
        document.getElementById('round').textContent = rounds;
        return result;
    }
}



// function playGame() {
//     let humanScore = 0;
//     let computerScore = 0;
//     let rounds = 0;

//     while (rounds < 5) {
//         console.log(`Round ${rounds + 1}`);
//         rounds++;

//         const computerchoice = getComputerChoice();
//         const humanchoice = getHumanChoice();

//         const roundResult = playRound(computerchoice, humanchoice);

//         if (roundResult === "win") {
//             humanScore++;
//         } else if (roundResult === "lose") {
//             computerScore++;
//         }

//         console.log(`Score: You ${humanScore} - Computer ${computerScore}`);
//     }
// }

// playGame();

const handButtons = document.querySelectorAll('.hand');
handButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
        const humanchoice = event.target.id;
        const computerchoice = getComputerChoice();
        if (humanScore === 5 || computerScore === 5) {
            playRound(computerchoice, humanchoice);
            alert(`Game over! Final score: You ${humanScore} - Computer ${computerScore}`);
            humanScore = 0;
            computerScore = 0;
            rounds = 0;
            document.getElementById('human').textContent = humanScore;
            document.getElementById('computer').textContent = computerScore;
            document.getElementById('round').textContent = rounds;
            document.getElementById('computer-choice').textContent = '';
            document.getElementById('human-choice').textContent = '';
        } else {
            playRound(computerchoice, humanchoice);
        }
    });
});