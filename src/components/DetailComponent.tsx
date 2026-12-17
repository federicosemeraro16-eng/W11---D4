
import { useParams } from "react-router"
import { baseUrl } from "../config/api"
import { useFetch } from "../hooks/useFetch"
import type { ArticleDataFormat } from "../types/Article"
import { Container, Card, Button, Spinner, Alert } from "react-bootstrap"
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { addToSaved } from "../redux/savedSlice"


const DetailComponent = () => {

    const { elementId } = useParams<{ elementId: string }>()

    const { data, isLoading, fetchError } = useFetch<ArticleDataFormat>(`${baseUrl}articles/${elementId}/`)

    const dispatch = useAppDispatch()
    const content = useAppSelector((state) => state.saved.content)



    return (
        <Container>
            {isLoading && <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
            </Spinner>}
            {fetchError && <Alert variant="danger">
                Errore nel caricamento dell'articolo
            </Alert>}
            {data && <Card className="w-75 mx-auto my-3">
                <Card.Img variant="top" src={data?.image_url} alt={data?.title} />
                <Card.Body>
                    <Card.Title>{data?.title}</Card.Title>
                    <Card.Text>
                        {data?.summary}
                    </Card.Text>
                    <div className="d-flex gap-2">
                        <a href={data.url} target="_blank" rel="noreferrer" className="btn btn-success">Leggi l'articolo completo</a>
                        <Button variant="outline-warning" onClick={() => dispatch(addToSaved(data.title))}>{content.includes(data.title) ? 'Già salvato' : 'Salva'}</Button>
                    </div>
                </Card.Body>
            </Card>
            }
        </Container>


    )
}


export default DetailComponent