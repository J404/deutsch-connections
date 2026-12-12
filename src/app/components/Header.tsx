interface HeaderProps {
    playingGame: boolean;
    onConfigClicked: () => void;
}

export default function Header(props: HeaderProps) {
    return (
        <div className="header">
            <div className="left-content">
                <div className="logo">
                    <i />
                    <i />
                    <i />
                    <i />
                </div>
                <h4>Deutsche Verbindungen</h4>
            </div>
            <div className="right-content">
                <a href="#" onClick={props.onConfigClicked}>
                    {props.playingGame
                        ? "Machen Ihr eigenes Spiel!"
                        : "Zurück zum Spiel!"}
                </a>
            </div>
        </div>
    );
}
