import { Container,Navbar,Nav } from "react-bootstrap"
import { NavLink,Link } from "react-router"
import { useAppSelector } from "../../redux/hooks"


const Header = () => {

    const content = useAppSelector((state) => state.saved.content)
    return (
        
            <Navbar expand="lg" className="bg-black" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand as={Link} to="/">Space-Flight-News </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse className="justify-content-end" id="basic-navbar-nav">
                        <Nav>
                            <Nav.Link  as={NavLink} to ="/" end >Notizie</Nav.Link>
                            <Nav.Link as={NavLink}to="/saved">Salvati ({content.length})</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        
    )
}

export default Header