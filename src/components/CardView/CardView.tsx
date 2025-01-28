// Components
import Card from "../Card/Card"

// Styles

// Assets

export default function CardView() {

    return (
        <div className="card-view">
            {projects.map((project) => (
                <Card
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                />
            ))}
        </div>
    )
}