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

function getHumanChoice() {
    const choice = prompt('Enter rock, paper, or scissors:').toLowerCase();
    if (choice !== 'rock' && choice !== 'paper' && choice !== 'scissors') {
        alert('Invalid choice. Please enter rock, paper, or scissors.');
        return getHumanChoice();
    }
    return choice;
}

function playRound(computerchoice, humanchoice) {
    console.log('computer choose: ' + computerchoice);
    console.log('human choose: ' + humanchoice);
    let result = '';

    if (computerchoice === humanchoice) {
        console.log('It\'s a tie!');
        result = "tie";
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
        return result;
    }
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let rounds = 0;

    while (rounds < 5) {
        console.log(`Round ${rounds + 1}`);
        rounds++;

        const computerchoice = getComputerChoice();
        const humanchoice = getHumanChoice();

        const roundResult = playRound(computerchoice, humanchoice);

        if (roundResult === "win") {
            humanScore++;
        } else if (roundResult === "lose") {
            computerScore++;
        }

        console.log(`Score: You ${humanScore} - Computer ${computerScore}`);
    }
}

playGame();