import { Outlet } from "react-router";
import Navigation from "../components/navigation";
import { Container } from 'react-bootstrap';



const Root = (props) => {

    const { handleWord, cartList, user, createUser } = props
    


    return (
        <>
            <Container  className='main' >
                <header>
                    <Navigation handleWord={handleWord} cartList={cartList} user={user} createUser={createUser}  />
                </header>
                <main >
                    <Outlet />
                </main>
            </Container>
        </>
    )
};

export default Root;