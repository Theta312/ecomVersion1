import { Container } from "react-bootstrap";
import { Link } from "react-router";

const NotFoundPage = () => {






    return (

        <>
            <Container>
                <div>
                    <h1 className='display-5' >
                        Oops!
                    </h1>
                    <p className='fs-1 lead' >Looks like the page you are looking for got lost..</p>
                    <Link to='/' ><button type='button'>Go to Home</button></Link>
                </div>
            </Container>
        </>
    )
};


export default NotFoundPage;