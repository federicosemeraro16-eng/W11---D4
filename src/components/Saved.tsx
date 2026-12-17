import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { Alert, Container, ListGroup,Button } from "react-bootstrap"
import { removeFromSaved } from "../redux/savedSlice"

const Saved = () => {


    const content = useAppSelector((state) => state.saved.content)
    const dispatch = useAppDispatch()

    if (content.length === 0) return <Alert variant="info">Non ci sono articoli salvati</Alert>
    return (
        <Container>
            <h1>Articoli salvati</h1>

            <ListGroup>
                {content.map((title) => (
                    <ListGroup.Item key={title} className="d-flex justify-content-between align-items-center">{title}
                        <Button variant='outline-danger' size='sm'
                            onClick={() => dispatch(removeFromSaved(title))}>Rimuovi</Button>
                    </ListGroup.Item>
                ))}
            </ListGroup>


        </Container >

    )
}

export default Saved