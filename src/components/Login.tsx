import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container'
import { useState } from 'react';
import {loginData} from '../Types';
import { useNavigate } from 'react-router-dom';
function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error_msg, setError_msg] = useState('');
    const handlePassword = (event:any) => {
        setPassword(event.target.value);
    };
    const handleEmail = (event:any) => {
        setEmail(event.target.value);
    };
    const navigate = useNavigate();
    const handleSignIn = async()=>{
        console.log('presionando el boton submit');
        console.log(email, password);
        const param:loginData={"usuario":email,"pass":password};
        const authenticated = await createLogin(param);
        console.log(authenticated);
        if (authenticated && authenticated.success)
        {
                        // Save token after login
            localStorage.setItem('authToken', authenticated.data);
            // or
            sessionStorage.setItem('authToken', authenticated.data);
            navigate('/dashboard', { replace: true });
        }
        else {
            setError_msg ('usuario y/o password incorrecto');
        }
    }
const createLogin = async (param:loginData) => {
  try {
    
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer your-token-here'
      },
      body: JSON.stringify(param)
    });

    if (!response.ok) {
      throw new Error('Failed to create user');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
};
  return ( <Container >
    <h1>Login Patitas Felices</h1>
    <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label><br></br>
        <Form.Control type="email" placeholder="Ingrese email" name ="email" value={email} onChange={handleEmail}/>
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label><br></br>
        <Form.Control type="password" placeholder="Ingrese Password" name ="password" value={password} onChange={handlePassword}/>
      </Form.Group>
      <Button variant="primary" type="button" onClick={handleSignIn}>
        Ingresar
      </Button>
      <h6>{error_msg}</h6>
    </Form>
    </Container>
  );
}

export default Login;