import { Button } from "@/components/ui/button";
import React from "react";
import { useGameStore } from "./game-store";

type SquareProps = {
  value: string;
  onSqClick: () => void;
};

export const Square: React.FC<SquareProps> = ({ value, onSqClick }) => {
  return (
    <Button variant={"outline"} onClick={onSqClick} className="font-bold">
      {value}
    </Button>
  );
};

type BoardProps = {
  xIsNext: boolean;
  squares: string[];
  onPlay: (nextSquares: Array<string | null>) => void;
};

export const Board: React.FC<BoardProps> = ({ xIsNext, squares, onPlay }) => {
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const player = xIsNext ? "X" : "O";
  const status = calculateStatus(winner, turns, player);

  const handleClick = (idx: number) => {
    if (squares[idx] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[idx] = player;
    onPlay(nextSquares);
  };

  return (
    <>
      <div className="mb-0.5">{status}</div>

      <div className="border rounded-lg p-3 grid gap-1 grid-cols-[repeat(3,_minmax(3.5rem,_1fr))] grid-rows-[repeat(3,_minmax(2.5rem,_1fr))]">
        {squares.map((_, idx) => (
          <Square
            key={idx}
            value={squares[idx]}
            onSqClick={() => handleClick(idx)}
          />
        ))}
      </div>
    </>
  );
};

const Game: React.FC = () => {
  const history = useGameStore((state) => state.history);
  const setHistory = useGameStore((state) => state.setHistory);
  const currentMove = useGameStore((state) => state.currentMove);
  const setCurrentMove = useGameStore((state) => state.setCurrentMove);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const handlePlay = (nextSquares: (string | null)[]) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  };

  const jumpTo = (nextMove: number) => setCurrentMove(nextMove);

  return (
    <div className="flex  min-h-screen justify-center items-center">
      <div>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>

      <div className="ml-4">
        <ol>
          {history.map((_, historyIndx) => {
            const description =
              historyIndx > 0
                ? `Go to move #${historyIndx}`
                : "Go to game start";

            return (
              <li key={historyIndx} className="mb-1">
                <Button variant={historyIndx > 0 ? 'outline' : 'destructive'} onClick={() => jumpTo(historyIndx)}>
                  {description}
                </Button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

const calculateWinner = (squares: string[]) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
};

const calculateTurns = (squares: number[]) => {
  return squares.filter((square) => !square).length;
};

const calculateStatus = (winner, turns, player) => {
  if (!winner && !turns) return "Draw!";
  if (winner) return `Winner ${winner}`;
  return `Next player ${player}`;
};

export default Game;
