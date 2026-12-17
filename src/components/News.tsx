import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { Form } from "react-bootstrap"
import { useSearchParams } from "react-router"

const News = () => {

    const [dataForm,setDataForm] = useState('')
    const [params,setParams] = useSearchParams()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setDataForm(e.target.value)
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) =>  {
        e.preventDefault();
        setParams({search:dataForm})

    }
    return (
        <Container>
            <div className="text-center mt-2">
                <h2>Benvenuti su Spaceflight News</h2>
                <p className="text-muted">Le ultime notizie sui voli spaziali</p>
                <p className="text-muted">0 articoli disponibili</p>
            </div>
        <section>
            <Row>
                <Col xs={12}>
                <Form onSubmit={handleSubmit}>
                    <Form.Control
                    type="text"
                    onChange={handleChange} 
                    value = {dataForm}                
                    ></Form.Control>
                    
                </Form>
                
                
                </Col>
            </Row>
        </section>
        </Container>
    )
}

export default News