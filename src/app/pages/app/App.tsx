import { useState } from "react";
import GameBoard from "../../components/GameBoard";
import Header from "../../components/Header";
import GameConfig from "../../components/GameConfig";
import MainContent from "../../components/MainContent";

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
                {makingGame ? (
                    <MainContent
                        title="Bauen Ihr eigene Verbindungen"
                        subTitle="Machen Sie vier Gruppen von sechzehn Wörtern, die in einer Verbindung passen."
                    >
                        <GameConfig />
                    </MainContent>
                ) : (
                    <MainContent
                        title="Welche Wörter gehören zusammen?"
                        subTitle="Finden Sie die vier Gruppen."
                    >
                        <GameBoard />
                    </MainContent>
                )}
            </div>
        </>
    );
}

export default App;
