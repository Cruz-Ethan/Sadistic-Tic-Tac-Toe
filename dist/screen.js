import { board, playerNumber, computerNumber, playMove, isGameOver } from "./board.js";
import { displayOverlay, playAgain } from "./overlay.js";
import { calculateBestMove } from './computer.js';
const boardElement = document.querySelector('.board');
const playAgainButton = document.querySelector('.play-again');
let isFirstPlayer = true;
playAgainButton?.addEventListener('click', () => {
    playAgain();
    isFirstPlayer = !isFirstPlayer;
    if (!isFirstPlayer) {
        const computerMove = calculateBestMove();
        playMove(computerMove, computerNumber);
    }
    displayScreen();
});
displayScreen();
function displayScreen() {
    if (!boardElement)
        return;
    boardElement.innerHTML = board.reduce((HTMLCode, squareValue, squareIndex) => {
        return HTMLCode + `<div class="square-${squareIndex}">
            <div class="x${squareValue == playerNumber ? "" : " invisible"}"></div>
            <div class="o${squareValue == computerNumber ? "" : " invisible"}"></div>
        </div>`;
    }, '');
    for (let index = 0; index < board.length; index++) {
        if (board[index])
            continue;
        const square = document.querySelector(`.square-${index}`);
        if (!square)
            continue;
        square.addEventListener('click', () => {
            playMove(index, playerNumber);
            if (isGameOver()) {
                displayScreen();
                displayOverlay();
                return;
            }
            const computerMove = calculateBestMove();
            playMove(computerMove, computerNumber);
            displayScreen();
            if (isGameOver()) {
                displayOverlay();
            }
        });
    }
}
