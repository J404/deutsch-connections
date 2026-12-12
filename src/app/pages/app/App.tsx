import "./App.css";
import { useState } from "react";
import GameBoard from "../../components/GameBoard";
import Header from "../../components/Header";
import GameConfig from "../../components/GameConfig";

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
