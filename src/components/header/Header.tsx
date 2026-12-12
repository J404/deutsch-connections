import "./Header.css";

interface HeaderProps {
    onConfigClicked: () => void;
}

export default function Header(props: HeaderProps) {
    return (
        <div className="header">
            <div className="left-content">
                <h1>Deutsche Verbindungen</h1>
                <h4>Machen Sie Gruppen von Vier Wörtern!</h4>
            </div>
            <div className="right-content">
                <a href="#" onClick={props.onConfigClicked}>
                    Machen Ihr eigenes Spiel!
                </a>
            </div>
        </div>
    );
}
