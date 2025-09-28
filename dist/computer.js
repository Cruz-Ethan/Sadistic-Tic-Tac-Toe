import { board, playerNumber, computerNumber, isGameOver, getWinner } from './board.js';
function evaluatePosition(isMaximizingPlayer = true, depth = 1) {
    if (isGameOver())
        return getWinner() * depth;
    if (isMaximizingPlayer) {
        let maxEval = -Infinity;
        board.forEach((squareValue, index) => {
            if (squareValue)
                return;
            board[index] = playerNumber;
            let currEval = evaluatePosition(false, depth + 1);
            board[index] = 0;
            maxEval = Math.max(maxEval, currEval);
        });
        return maxEval;
    }
    let minEval = Infinity;
    board.forEach((squareValue, index) => {
        if (squareValue)
            return;
        board[index] = computerNumber;
        let currEval = evaluatePosition(true, depth + 1);
        board[index] = 0;
        minEval = Math.min(minEval, currEval);
    });
    return minEval;
}
export function calculateBestMove() {
    console.assert(!isGameOver());
    let minEval = Infinity;
    let bestMoves = [];
    board.forEach((squareValue, index) => {
        if (squareValue)
            return;
        board[index] = computerNumber;
        let currEval = evaluatePosition();
        board[index] = 0;
        if (currEval == minEval) {
            bestMoves.push(index);
        }
        else if (currEval < minEval) {
            minEval = currEval;
            bestMoves = [index];
        }
    });
    let bestMove = bestMoves[Math.floor(Math.random() * bestMoves.length)];
    if (bestMove == undefined)
        throw Error();
    return bestMove;
}
