import { Routes, Route } from 'react-router';
import { useState } from 'react';
import HomePage from './pages/homePage'
import Root from './pages/root'
import CartComponent from './pages/cart'
import SignUpComponent from './pages/signUp'
import NotFoundPage from './pages/notFound'
import './App.css'


function App() {
  const [cart, setCart] = useState([]);
  const [searchWord, setSearchWord] = useState('fragrances')
  const [totalPrice, setTotalPrice] = useState(0);
  const [user, setUser] = useState(null);



  //event handlers
  const handleCart = item => setCart((prev) => [...prev, item]);

  const deleteItem = itemId => setCart((prev) => {
    return prev.filter((obj,index ) => index !== itemId)
  });

  const createUser = item => setUser(item);

  const handleWord = word => setSearchWord(word);

  const handlePrice = number => setTotalPrice(number);
  //console.log(searchWord);

  return (
    <>
      <Routes>
        <Route element={ <Root  cartList={cart} handleWord={handleWord} user={user} createUser={createUser}/> } >
          <Route index element={ <HomePage handleCart={handleCart} wordToSearch={searchWord} /> } />
          <Route path='cart' element={ <CartComponent cart={cart}  deleteItem={deleteItem} totalPrice={totalPrice} setPrice={handlePrice} user={user} /> } />
          <Route path='sign-up' element={ <SignUpComponent createUser={createUser} /> } />
          <Route path='*' element={ <NotFoundPage /> } />
        </Route>
      </Routes>
    </>
  )
}

export default App
