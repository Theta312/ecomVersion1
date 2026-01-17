import { Button, Card, Col, Row, Container, ListGroup } from "react-bootstrap";
import { useEffect } from "react";
import { Navigate } from "react-router";


const CartComponent = (props) => {

    const { cart, totalPrice, setPrice, deleteItem, user } = props;

    useEffect(() => {
        setPrice(cart.reduce((a,b) => a + b.price, 0).toFixed(2))
    }, [cart]);

    if (!user) {
       return <Navigate to='/sign-up' />
    }

    return (
        <>
            


            <Container>
                <Row>
                    <Col sm={9}>
                        <Card className="mb-2">
                            <Card.Header className='display-5' >Shopping Cart:</Card.Header>
                            <ListGroup variant="flush">
                                {
                                    cart.map((obj, index) => {
                                        return (
                                            <ListGroup.Item>
                                                
                                                    <Card style={{width: '100%'}} >
                                                        <Row>
                                                            <Col lg={4} className='text-center' >
                                                                <Card.Img variant="top" src={obj.images[0]} style={{ width: '90%', }} />
                                                            </Col>
                                                            <Col lg={8}>
                                                                <Card.Body className={{position: 'relative'}} >
                                                                    
                                                                    <Card.Title className='card-title' >{obj.title}</Card.Title>
                                                                    <hr />
                                                                    <Card.Text className="card-text">
                                                                        {
                                                                            obj.description.length > 100 ? obj.description.slice(0, 100) + '...' : obj.description
                                                                        }
                                                                    </Card.Text>
                                                                    <span className='price fs-4' >Price: ${obj.price}</span>
                                                                    <Button variant="primary" onClick={() => deleteItem(index)} >Delete From Cart</Button>
                                                                </Card.Body>
                                                            </Col>
                                                        </Row>
                                                    </Card>
                                                
                                            </ListGroup.Item>
                                        )
                                    })
                                }
                               
                            </ListGroup>
                        </Card>
                    </Col>
                    <Col sm={3}>
                        <Card style={{marginTop: '20px', marginBottom: '20px'}} >
                            <Card.Header className='fs-4 lead' >Subtotal{' (' + cart.length + ' items)'}:</Card.Header>
                            <Card.Body className='text-center fs-3'>
                                <Card.Title>${totalPrice}</Card.Title>
                                <Button variant="primary">Buy Cart</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    )
};



export default CartComponent;