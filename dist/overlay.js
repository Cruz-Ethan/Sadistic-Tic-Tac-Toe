import { getWinner, resetBoard } from './board.js';
const titleElement = document.querySelector('.title');
const overlayElement = document.querySelector('.overlay');
export function displayOverlay() {
    displayMessage();
    overlayElement?.classList.remove("invisible");
}
function hideOverlay() {
    overlayElement?.classList.add("invisible");
}
function displayMessage() {
    if (!titleElement)
        return;
    switch (getWinner()) {
        case -1:
            titleElement.innerHTML = "You Lost!";
            break;
        case 0:
            titleElement.innerHTML = "You Tied!";
            break;
        case 1:
            titleElement.innerHTML = "You Won!";
            break;
    }
}
export function playAgain() {
    resetBoard();
    hideOverlay();
}
