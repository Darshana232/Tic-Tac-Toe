import { useState } from "react";
import Square from "./squares";
import "../styles/game.css";

function Board() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [started, setStarted] = useState(false);

  function resetGame() {
  setBoard(Array(9).fill(null));
  setWinner(null);
  setCurrentPlayer("X");
}

  function calculateWinner(board){
    const winnigCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for(let combo of winnigCombos){
        const [a, b, c] = combo;

        if(board[a] &&
           board[a] === board[b] &&
           board[a] === board[c]
        ){
            return board[a];
        }
    }
    return null;
  }

  function handleClick(index) {
    if(board[index] || winner){
    return;
  }
  const newBoard = [...board];
  newBoard[index] = currentPlayer;
  setBoard(newBoard);
  const result = calculateWinner(newBoard);
  if(result){
    setWinner(result);
    setScores(prev => ({
        ...prev,
        [result]: prev[result]+1
    }));
    return;
  }
  if (!newBoard.includes(null)) {
  setWinner("DRAW");
  return;
  }
  setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  }
  if (!started) {
    return (
      <div className="start-screen">
        <h1 className="title">TIC TAC TOE</h1>
        <div
          className="press-start"
          onClick={() => setStarted(true)}
        >
          PRESS START
        </div>
      </div>
    );
  }
  
  return (
    <div className="board-container">
      <div className="hud">
        <span>1UP {scores.X}</span>
        <span>HIGH SCORE {Math.max(scores.X, scores.O)}</span>
        <span>2UP {scores.O}</span>
      </div>

      <h1 className="title">TIC TAC TOE</h1>

      <div className="board">
        {board.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>

      {winner && (
        <>
            <div className="winner-text">
            {winner === "DRAW"
                ? "IT'S A DRAW!"
                : `PLAYER ${winner} WINS!`}
            </div>

            <button onClick={resetGame} className="reset-btn">
            RESET
            </button>
        </>
        )}
    </div>
  );
}

export default Board;