import { BoardBlock } from "./GameBoard";

interface BlockBoardProps {
    blocks: BoardBlock[];
    onBlockClicked: (label: string) => void;
}

export default function BlockBoard(props: BlockBoardProps) {
    return (
        <div className="block-container">
            {props.blocks
                .filter((block) => !block.solved)
                .map((block) => (
                    <div
                        className={`cell ${block.clicked ? "active" : ""} ${block.solved ? block.color : ""}`}
                        key={block.label}
                        onClick={() => props.onBlockClicked(block.label)}
                    >
                        {block.label}
                    </div>
                ))}
        </div>
    );
}
