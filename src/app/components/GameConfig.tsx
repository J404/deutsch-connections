import { useState } from "react";
import {
    Color,
    DEFAULT_STATE,
    getShareUrl,
} from "../../util/GameInit";

export default function GameConfig() {
    const [gameConfig, setGameConfig] = useState(DEFAULT_STATE);
    const shareUrl = getShareUrl(gameConfig);

    function onAnswerUpdate(color: Color, newAnswer: string) {
        const newGameConfig = structuredClone(gameConfig);
        newGameConfig[color].answer = newAnswer;
        setGameConfig(newGameConfig);
    }

    function onBlockUpdate(blockId: string, newLabel: string) {
        const newGameConfig = structuredClone(gameConfig);

        Object.values(newGameConfig).forEach((colorConfig) => {
            const block = colorConfig.blocks.find(
                (block) => block.id === blockId,
            );
            if (block) {
                block.label = newLabel;
            }
        });

        setGameConfig(newGameConfig);
    }

    return (
        <div className="custom-game">
            <div className="config-game">
                {Object.entries(gameConfig).map(([color, config]) => (
                    <div key={color} className={"config-color " + color}>
                        <input
                            type="text"
                            value={config.answer}
                            onChange={(e) =>
                                onAnswerUpdate(color as Color, e.target.value)
                            }
                        />
                        <div className="blocks">
                            {config.blocks.map((block) => (
                                <div key={block.id} className="block">
                                    <input
                                        type="text"
                                        value={block.label}
                                        onChange={(e) =>
                                            onBlockUpdate(
                                                block.id,
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="share-game">
                <h3>Teilen mit Freunden!</h3>
                <div className="share-info">
                    <input type="text" readOnly value={shareUrl} />
                    <button
                        onClick={() => navigator.clipboard.writeText(shareUrl)}
                    >
                        Spiellink kopieren
                    </button>
                </div>
            </div>
        </div>
    );
}

// TODO: implement this one day
// function validateGameConfig(gameConfig: BoardConfig): boolean {
//     return true;
// }
