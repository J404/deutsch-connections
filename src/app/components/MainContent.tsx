interface MainContentProps {
    title: string;
    subTitle: string;
    children: React.ReactNode;
}

export default function MainContent(props: MainContentProps) {
    return (
        <div className="main-content">
            <h1>{props.title}</h1>
            <p>{props.subTitle}</p>
            {props.children}
        </div>
    );
}
