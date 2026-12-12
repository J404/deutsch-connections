import "./App.css";
import { useState } from "react";
import GameBoard from "../../components/gameBoard/GameBoard";
import Header from "../../components/header/Header";
import GameConfig from "../../components/gameConfig/GameConfig";

function App() {
    const [makingGame, setMakingGame] = useState(false);

    return (
        <>
            <Header
                playingGame={!makingGame}
                onConfigClicked={() =>
                    setMakingGame((makingGame) => !makingGame)
                }
            />
            <div className="centered-content">
                {makingGame ? <GameConfig /> : <GameBoard />}
            </div>
        </>
    );
}

export default App;
