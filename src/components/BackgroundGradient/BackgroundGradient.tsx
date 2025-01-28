import "./BackgroundGradient.css"

type Props = {
    orientation?: "" | "inverted"
}

export default function BackgroundGradient({orientation} : Props) {
    return (
        <img id="background-gradient" className={orientation}></img>
    )
}