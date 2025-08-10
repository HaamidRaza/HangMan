//const of the game
const hangmanImage = document.querySelector('.hangman-box img')
const wordDisplay = document.querySelector(".word-display");
const guessText = document.querySelector(".guesses-text b");
const keyboardDiv = document.querySelector(".keyboard");
const gameModal = document.querySelector('.game-modal')
const playAgainBtn = document.querySelector('.play-again');
const themeSelect = document.getElementById("themes");
const startGameBtn = document.getElementById("start-game");

let selectedTheme = null;

let currWord,correctWord = [],wrongGuessCount = 0;
const maxGuess = 6;

//Start game btn
startGameBtn.addEventListener("click", () => {
    selectedTheme = themeSelect.value;
    if (!selectedTheme) {
        return;
    }

    // Show game area
    document.querySelector('.container').style.display = 'flex';

    // Hide theme selection 
    document.querySelector('.theme-select').style.display = 'none';

    getRandomWord();
});



//Reseting the game
const resetGame = () => {
    correctWord = [];
    wrongGuessCount = 0;
    hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`
    guessText.innerText = `${wrongGuessCount} / ${maxGuess}`;
    keyboardDiv.querySelectorAll('button').forEach(btn => btn.disabled = false);
    wordDisplay.innerHTML = currWord.split("").map(() => `<li class="letter"></li>`).join("");
    gameModal.classList.remove('show');
}

//selecting random word and hint and displaying it
const getRandomWord = () =>{
    if(!selectedTheme || !wordLists[selectedTheme]){
        return;
    }
    const themeWords = wordLists[selectedTheme];
    const {word , hint} = themeWords[Math.floor(Math.random()*themeWords.length)];
    currWord = word;
    document.querySelector('.hint-text b').innerText = hint;
    wordDisplay.innerHTML = word.split("").map(() => `<li class="letter"></li>`).join("");
    resetGame();
}

//After the maxCount is reached
const gameOver = (isVictory) => {
    setTimeout(() => {
        const modalText = isVictory ? `You Found the Word:` : `The correct word was:`;
        gameModal.querySelector('img').src = `images/${isVictory ? `victory` : `lost`}.gif`;
        gameModal.querySelector('h4').innerText = `${isVictory ? `Congrats!` : `Game Over!`}`;
        gameModal.querySelector('p').innerHTML = `${modalText} <b>${currWord}</b>`;
        gameModal.classList.add("show")
    },300)
}

//main frame
const initGame = (button,clickedLetter)=>{
    if(currWord.includes(clickedLetter)) {
        [...currWord].forEach((letter, index) => {
            if(letter === clickedLetter) {
                correctWord.push(letter);
                wordDisplay.querySelectorAll('li')[index].innerText = letter;                
                wordDisplay.querySelectorAll('li')[index].classList.add('guessed');
            }
        })
    } else {
        wrongGuessCount++;
        hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`
    }
    button.disabled = true;
    guessText.innerText = `${wrongGuessCount} / ${maxGuess}`;
    if(wrongGuessCount === maxGuess) return gameOver(false);
    if (correctWord.length === currWord.length) return gameOver(true);

}
// Creates Keyboard Buttons and events
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button)
    button.addEventListener('click', e => initGame(e.target, String.fromCharCode(i)));
}

getRandomWord()
playAgainBtn.addEventListener("click",getRandomWord);