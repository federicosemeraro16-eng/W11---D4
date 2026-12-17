import { Container,Navbar,Nav } from "react-bootstrap"
import { NavLink,Link } from "react-router"


const Header = () => {
    return (
        
            <Navbar expand="lg" className="bg-black" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand as={Link} to="/">Space-Flight-News </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link  as={NavLink} to ="/" end >Notizie</Nav.Link>
                            <Nav.Link as={NavLink}to="/saved">Salvati</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        
    )
}

export default Header