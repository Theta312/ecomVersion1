
import { Container, Card, Row, Col, Button, DropdownButton, Dropdown } from "react-bootstrap";
import AboutComponent from "../components/aboutComponent";
import { useState, useEffect } from "react";
  

async function fetchProducts(word) {
    try{
        let response = await fetch(`https://dummyjson.com/products/?limit=30&delay=500`);

        if (response.ok) {
            let data = await response.json();
            let normal;
            if (word === 'fragrances') {
                normal = data.products.filter(obj => word === obj.category || obj.category === 'beauty');
            } else {
                normal = data.products.filter(obj => obj.category === word);
            }

            return normal
        }
    } catch(e) {
        console.log(e)
    }
}

const HomePage = (props) => {
    const { handleCart, wordToSearch } = props;
    const [productArray, setProductArray] = useState([]);
    const [filter, setFilter] = useState('NORMAL')
    

    useEffect(() => {
        
        const fetching = async() => {
            let products = await fetchProducts(wordToSearch);

            if (filter === 'NORMAL') {
                setProductArray(products);
            } else if (filter === 'ASC') {
                setProductArray(products.sort((a,b) => a.price - b.price));
            } else if (filter === 'DESC') {
                setProductArray(products.sort((a,b) => b.price - a.price));
            }
            
        }
        fetching();
        return () => {
            fetching()
        }
    }, [wordToSearch, filter]);

    
    

    return (
        <>
            <AboutComponent />
            <Container className='mt-5' >
                <DropdownButton id="dropdown-item-button" title="Price Filter" className='mb-2' > 
                    <Dropdown.Item as="button" onClick={({target}) => setFilter(target.value)} value='ASC' >ASC</Dropdown.Item>
                    <Dropdown.Item as="button" onClick={({target}) => setFilter(target.value)} value='DESC' >DESC</Dropdown.Item>
                    <Dropdown.Item as="button" onClick={({target}) => setFilter(target.value)} value='NORMAL' >NORMAL</Dropdown.Item>
                </DropdownButton>

                <Card className='text-center my-card' >
                    <Row className='product-page' >

                        {
                            !productArray.length > 0 ? <h1>Loading...</h1> : productArray.map((obj) => {
                                return (
                                    <>
                                        <Col xs={12} sm={6} md={4} lg={4} id={obj.id} className='my-cards' >
                                            <Card style={{ height: '80%' }} >
                                                <div className='text-center' >
                                                    <Card.Img variant="top" src={obj.images[0]} style={{ width: '90%' }} />
                                                </div>

                                                <Card.Body>
                                                    <Card.Title className='card-title' >{obj.title}</Card.Title>
                                                    <Card.Text className="card-text">
                                                        {
                                                            obj.description.length > 20 ? obj.description.slice(0, 20) + '...' : obj.description
                                                        }
                                                        <p className='lead' >${obj.price}</p>
                                                    </Card.Text>
                                                    <Button variant="primary" onClick={() => handleCart(obj)} >Add to cart</Button>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </>
                                )
                            })

                        }

                    </Row>
                </Card>
            </Container>
        </>
    )
};

export default HomePage;