export let board = [0, 0, 0, 0, 0, 0, 0, 0, 0];
export default board;

export const playerNumber = 1;
export const computerNumber = -1;

export function playMove(moveIndex: number, symbolIndex: number): void {
    board[moveIndex] = symbolIndex;
}

export function isGameOver(): boolean {
    function isBoardFilled(): boolean {
        return board.every(squareValue => !!squareValue);
    }

    return !!getWinner() || isBoardFilled();
}

export function getWinner(): number {
    function hasWon(squareIndices: number[], symbolIndex: number): boolean {
        return squareIndices.every(squareIndex => board[squareIndex] == symbolIndex);
    }

    if(hasWon([0, 1, 2], 1)
    || hasWon([3, 4, 5], 1)
    || hasWon([6, 7, 8], 1)
    || hasWon([0, 3, 6], 1)
    || hasWon([1, 4, 7], 1)
    || hasWon([2, 5, 8], 1)
    || hasWon([0, 4, 8], 1)
    || hasWon([2, 4, 6], 1)) return 1;

    if(hasWon([0, 1, 2], -1)
    || hasWon([3, 4, 5], -1)
    || hasWon([6, 7, 8], -1)
    || hasWon([0, 3, 6], -1)
    || hasWon([1, 4, 7], -1)
    || hasWon([2, 5, 8], -1)
    || hasWon([0, 4, 8], -1)
    || hasWon([2, 4, 6], -1)) return -1;

    return 0;
}

export function resetBoard() {
    for(let index = 0; index < board.length; index++) {
        board[index] = 0;
    }
}