import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();
    const navegaADueno=()=>{
        navigate('/dueno', { replace: true });
    }
  return (
    <>
    
    <Navbar expand="lg" fixed="top" className="bg-body-tertiary" >      
    <Container fluid>
        <Navbar.Brand href="#home">Patitas Felices</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" onClick={navegaADueno}>Dueños</Nav.Link>
            <Nav.Link href="#link">Mascotas</Nav.Link>
            <Nav.Link href="#link">Historial clinico</Nav.Link>
            {/*<NavDropdown title="Lista desplegable" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2"><Nav.Link href="#link">Mascotas</Nav.Link>
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>*/}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <h1>Bienvenido</h1>
    </>
  );
}


export default Dashboard;