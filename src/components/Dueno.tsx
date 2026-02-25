import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Form from 'react-bootstrap/Form';
import React, { useState, useEffect } from 'react';
import Card from 'react-bootstrap/Card';

interface Dueno{
  nid_dueno:number;  
  snombre: string;
  sapellido: string;
  stelefono: string;
  sdireccion: string;
}
function Dueno() {
    const uriGetDueno='http://localhost:3000/api/protected/duenos';
    const [duenos, setDuenos] = useState<Dueno[]>([]);
    const [nombre, setNombre] = useState<string>('');
    const [apellido, setApellido] = useState<string>('');
    const [direccion, setDireccion] = useState<string>('');
    const [telefono, setTelefono] = useState<string>('');
    useEffect(() => {
    console.log('entre useEffect');
       const getDuenos = async () => {
      try {
        
        const response = await fetch(uriGetDueno, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+localStorage.authToken
          }
        });
    
        if (!response.ok) {
          throw new Error('Failed to create user');
        }
        const data=await response.json();
        setDuenos (data.data.users);
        console.log('data ',data)
        //return duenos;
      } catch (error) {
        console.error('Error:', error);
      }
    };

    getDuenos();
    }, []);
    const handleNombre = (event:any) => {
        setNombre(event.target.value);
    };
    const handleApellido = (event:any) => {
        setApellido(event.target.value);
    };
    const handleTelefono = (event:any) => {
        setTelefono(event.target.value);
    };
    const handleDireccion = (event:any) => {
        setDireccion(event.target.value);
    };
    const createDueno = async()=>{
        const dueno= {"dueno":{"snombre":nombre,"sapellido":apellido,"stelefono":telefono,"sdireccion":direccion}}
        const uriCreateDueno ='http://localhost:3000/api/protected/duenos';
    
        try {
        
        const response = await fetch(uriCreateDueno, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer '+localStorage.authToken
          },
          body:JSON.stringify(dueno)
        });
    
        if (!response.ok) {
          throw new Error('Failed to create user');
        }
        const data=await response.json();
        console.log('data ',data)
        //return duenos;
      } catch (error) {
        console.error('Error:', error);
      }
    }
  return (
    <>
    
    <Navbar expand="lg" fixed="top" className="bg-body-tertiary" >      
    <Container fluid>
        <Navbar.Brand href="#home">Patitas Felices</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" style={{fontWeight: 900}}>Dueños</Nav.Link>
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
    <div className="container text-center">
  <div className="row">
    <div className="col">
      <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Nombre</th>
      <th scope="col">Apellido</th>
      <th scope="col">Teléfono</th>
      <th scope="col">Dirección</th>
    </tr>
  </thead>
  <tbody>
 
    {
        duenos.map ((it)=>(
    <tr>
        <th scope="row">{it.nid_dueno}</th>
        <td>{it.snombre}</td>
        <td>{it.sapellido}</td>
        <td>{it.stelefono}</td>
        <td>{it.sdireccion}</td>
    </tr>
        ))
    }
  </tbody>
</table>
    </div>
    
  </div>
  <div className="row">
    <div className="col">
        <Card style={{ width: '30rem' }}>
      <Card.Body>
        <Card.Text>
       <Form>
      <fieldset>
        <Form.Group className="mb-3">
          {/*<Form.Label htmlFor="nombre">Nombre</Form.Label>*/}
          <Form.Control id="nombre" value={nombre} onChange ={handleNombre} placeholder="Nombre" />
        </Form.Group>
        <Form.Group className="mb-3">
          {/*<Form.Label htmlFor="apellido">Apellido</Form.Label>*/}
          <Form.Control id="apellido" value={apellido} onChange ={handleApellido} placeholder="Apellido" />
          {/*<Form.Select id="disabledSelect">
            <option>Disabled select</option>
          </Form.Select>
          */}
        </Form.Group>
        <Form.Group className="mb-3">
          {/*<Form.Label htmlFor="telefono">Telefono</Form.Label>*/}
          <Form.Control id="telefono" value={telefono} onChange={handleTelefono} placeholder="Teléfono"/>
        </Form.Group>
        <Form.Group className="mb-3">
          {/*<Form.Label htmlFor="direccion">Direccion</Form.Label>*/}
          <Form.Control id="direccion" value={direccion} onChange={handleDireccion} placeholder="Dirección"/>
        </Form.Group>
        {/*<Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            id="disabledFieldsetCheck"
            label="Can't check this"
          />
        </Form.Group>*/}
        <Button type="button" onClick={createDueno}>Crear Dueño</Button>
      </fieldset>
    </Form>

        </Card.Text>
       
      </Card.Body>
    </Card>
          </div>
    
  </div>
  <div className="row">
        <Row>
        <Col>
        <ButtonGroup aria-label="Basic example">
        <Button variant="secondary">Consultar dueño</Button>
        <Button variant="secondary">Crear dueño</Button>
        <Button variant="secondary">Actualizar dueño</Button>
        <Button variant="secondary">Borrar dueño</Button>
        </ButtonGroup>
        </Col>
      </Row>
  </div>
</div>
    
    </>
  );
}


export default Dueno;