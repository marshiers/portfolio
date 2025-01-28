import "../../global.css"
import "./Work.css"
import CardView from "../../components/CardView/CardView"



export default function Work() {

    // Create an array of 3 objects with data for the Card components
    const projects = [
        {
            title: "Tonal",
            description: "CUDA-optimised seizure detection model, trained on Mayo Clinic data.",
            tags: ["Python", "C++"]
        },
        {
            title: "Galvani",
            description: "Real-time neurodynamic modelling, all done in the browser.",
            tags: ["TypeScript", "React"]
        },
        {
            title: "Chatter",
            description: "Serverless messaging service build on a modern, secure stack.",
            tags: ["TypeScript", "React", "Node"]
        }
    ]

    return (
        <section id="work">
            <div className="card-view">
                {projects.map((project) => (
                    <Card
                        title={project.title}
                        description={project.description}
                        tags={project.tags}
                    />
                ))}
            </div>
            <p>View more of my work on <a href="https://github.com/marshiers">GitHub</a></p>
        </section>
    )
}