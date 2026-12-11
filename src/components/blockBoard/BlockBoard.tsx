import "./BlockBoard.css";
import { BoardBlock } from "../gameBoard/GameBoard";

interface BlockBoardProps {
    blocks: BoardBlock[];
    onBlockClicked: (label: string) => void;
}

export default function BlockBoard(props: BlockBoardProps) {
    return (
        <div className="block-container">
            {props.blocks.sort(sortBlocks).map((block) => (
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

/**
 * Sort the blocks in the board such that:
 * 1. Unsolved blocks stay in the original (random) order.
 * 2. If two adjacent blocks are both solved, sort them by their color. (arbitrary)
 * 3. If one is solved, and the other is not, the solved block should come first.
 *
 * @param a The first block to compare
 * @param b The second block to compare
 * @returns The sort order of the two blocks
 */
function sortBlocks(a: BoardBlock, b: BoardBlock): number {
    if (a.solved === b.solved) {
        if (a.solved) {
            return a.color.localeCompare(b.color);
        } else {
            return 0;
        }
    } else {
        return a.solved ? -1 : 1;
    }
}
