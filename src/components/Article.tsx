import { Col, Card, Button } from "react-bootstrap"
import { Link } from "react-router"
import type { ArticleDataFormat } from "../types/Article"
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { addToSaved } from "../redux/savedSlice"

interface ArticleProps {
    article: ArticleDataFormat
}

const Article = ({ article }: ArticleProps) => {

const content = useAppSelector((state) => state.saved.content)
    const dispatch = useAppDispatch()
    return (
        <Col xs={12} md={6} lg={4}>
            <Card className="h-100">
                <Card.Img variant="top" src={article.image_url} alt={article.title} style={{ height: 400, objectFit: 'cover' }} />
                <Card.Body className="d-flex flex-column">
                    <Card.Title>{article.title}</Card.Title>
                    <Card.Text className="small">
                        {article.summary}
                    </Card.Text>
                    <div className="d-flex gap-2 mt-auto">
                        <Link className="btn btn-sm btn-dark" to={`/details/${article.id}`}>Leggi</Link>
                        <Button disabled={content.includes(article.title)} className="btn-sm" variant="outline-warning" onClick={()=>dispatch(addToSaved(article.title))}>{content.includes(article.title)?'Già salvato':'Salva'}</Button>
                    </div>
                </Card.Body>
            </Card></Col>
    )
}

export default Article