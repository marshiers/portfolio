import "./Card.css"
import { ArrowUpRight } from "lucide-react"

type Props = {
    title: string,
    description: string,
    tags: string[]
    // image: string,
}

export default function Card({title, description, tags}: Props) {
    return (
        <div className="card">
            <div className="arrow-wrapper"><ArrowUpRight className="arrow" /></div>
            <h2 className="card-title">{title}</h2>
            <p className="card-description">{description}</p>
            <div className="card-tags">
                {tags.map((tag) => (
                    <p className="card-tag">{tag}</p>
                ))}
            </div>
        </div>
    )
}