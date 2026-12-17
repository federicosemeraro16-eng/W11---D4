import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { Container, Row, Col, Spinner, Form, Alert } from "react-bootstrap"
import { useSearchParams } from "react-router"
import { baseUrl } from "../config/api"
import { useFetch } from "../hooks/useFetch"
import type { ResponseDataFormat } from '../types/Article'
import Article from "./Article"

const News = () => {

    const [dataForm, setDataForm] = useState('')
    const [params, setParams] = useSearchParams()
    // destrutturo la risposta della fetch con tipizzazione come previsto dall'hook di riferimento
    const { data, isLoading, fetchError } = useFetch<ResponseDataFormat>(`${baseUrl}articles/?search=${params.get('search') ?? ''}&limit=12`)

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setDataForm(e.target.value)

    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setParams({ search: dataForm })

    }
    return (
        <Container>
            <div className="text-center mt-2">
                <h2>Benvenuti su Spaceflight News</h2>
                <p className="text-muted">Le ultime notizie sui voli spaziali</p>
                <p className="text-muted">{data?.count} articoli disponibili</p>
            </div>

            <section>
                {isLoading && <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>}
                {fetchError && <Alert variant="danger">
                    Errore nel caricamento degli articoli....
                </Alert>}
                <Row className="g-3">
                    <Col xs={12}>
                        <Form onSubmit={handleSubmit}>
                            <Form.Control
                                type="text"
                                onChange={handleChange}
                                value={dataForm}
                            ></Form.Control>

                        </Form>
                    </Col>


                    {data?.results.map((item) => (
                        <Article key={item.id} article={item} />

                    ))}


                </Row>
            </section>
        </Container>
    )
}

export default News