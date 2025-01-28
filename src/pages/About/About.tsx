import "../../global.css"
import "./About.css"
import Neuron from "../../assets/Neuron.jpg"

export default function About() {
    return (
        <section id="about">
            <img src={Neuron} alt="Neuron" />
            <p id="about-text">
                <span className="muted">Past lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. <br /></span>

                Present duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. <br />

                <span className="muted">Future excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</span>
            </p>
        </section>
    )
}