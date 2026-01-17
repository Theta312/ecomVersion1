import { Col, Form, Row, Card, Container,Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';

const SignUpComponent = (props) => {

    const [name, setName] = useState('');
    const [passWord, setPassWord] = useState('')
    const navigate = useNavigate();
    const { createUser } = props

    const handleName = ({target}) => setName(target.value);

    const handlePassword = ({target}) => setPassWord(target.value);

    const makeUser = (e) => {
        e.preventDefault()

        if (name !== '' && passWord !== '') {
            let newUser = {
                name,
                passWord
            };

            createUser(newUser);
            setName('');
            setPassWord('');
            navigate('/')
        } else {
            return
        }

    }

        console.log(name, passWord);

    return (
        <>
            <Container >
                <Link to='/' ><Button variant='secondary' >Go Home</Button></Link>
                <Card className='my-form' style={{backgroundColor:"#E4E4DE"}}  >
                    <Form >
                        <Form.Group className="mb-3" controlId="formGroupEmail">
                            <Form.Label className='fs-3' >Name</Form.Label>
                            <Form.Control type="name" placeholder="Enter Name" onChange={handleName} value={name} />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formGroupPassword">
                            <Form.Label className='fs-3' >Password</Form.Label>
                            <Form.Control type="password" placeholder="Enter Password" onChange={handlePassword} value={passWord} autoComplete='false' />
                        </Form.Group>
                    </Form>
                    <Button variant='success' onClick={makeUser} >Sign in</Button>
                </Card>
            </Container>
        </>
    )
};

export default SignUpComponent;