import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router'
import ShoppingCart from '../images/shopping-cart.png'

const Navigation = (props) => {

    const { handleWord, cartList, user, createUser } = props
    

    return (
        <>
            <Navbar expand="lg" className="big-nav" fixed="top" >
                <Container fluid>
                    <NavLink to='/' >
                        <Navbar.Brand className='me-4 ms-3' >
                            <img
                                alt="buy best logo"
                                src={ShoppingCart}
                                width="30"
                                height="30"
                                className="d-inline-block align-top me-2"
                            />
                            <h1 className='d-inline-block fs-4' onClick={() => handleWord('fragrances')} >BuyBest</h1>

                        </Navbar.Brand>
                    </NavLink>
                    
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-2 my-lg-0 "
                            navbarScroll
                        >
                            
                                <Nav.Link className='navigation-links' onClick={() => handleWord('furniture')} >
                                    Furniture
                                </Nav.Link>
                                <Nav.Link className='navigation-links' onClick={() => handleWord('groceries')}>
                                    Food
                                </Nav.Link>
                            
                        </Nav>
                        {
                                user ? <div className='me-3 user-title'> <h3>Welcome {user.name}</h3></div> : ''
                            }
                        <div className="d-flex">
                            
                            
                                {
                                    user ? <Button variant="outline-success" onClick={() => createUser(null)} > Sign Out </Button> : <NavLink to='/sign-up' ><Button variant="outline-success">Sign Up</Button></NavLink>
                                }
                            
                            <NavLink to='/cart' >
                                <Button variant="light" className='mx-3' > {cartList.length > 0 ? 'Cart (' + cartList.length + ')' : 'Cart'}</Button>
                            </NavLink>
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
};


export default Navigation;