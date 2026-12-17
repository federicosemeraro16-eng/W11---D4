import { Container,Navbar,Nav } from "react-bootstrap"


const Header = () => {
    return (
        
            <Navbar expand="lg" className="bg-black" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand href="#home">Space-Flight-News </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home">Notizie</Nav.Link>
                            <Nav.Link href="#link">Salvati</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        
    )
}

export default Header