// Components

// Styles
import "./Hero.css"

// Assets
import BondiIcebergs from "../../assets/Bondi Icebergs.jpg"
import HarbourBridge from "../../assets/Harbour Bridge.jpg"

export default function Hero() {
    return (
        <section id="hero">
            <img id="landscape" src={HarbourBridge} alt="Sydney Harbour Bridge" />
            <img id="portrait" src={BondiIcebergs} alt="Bondi Icebergs" />
            <div id="description">
                <p>Computer science student <span className="muted">at the</span> University of Technology Sydney, <span className="muted">majoring in</span> data science <span className="muted">and</span> machine learning.</p>
            </div>
        </section>
    )
}