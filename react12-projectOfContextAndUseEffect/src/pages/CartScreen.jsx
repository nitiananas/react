import React, { useContext } from 'react'
import CartCard from '../components/CartCard'
import { MyStore } from '../Context/MyContext'

const CartScreen = () => {
    const {cartItems}=useContext(MyStore);
  return (
    <div className='min-h-screen p-6 bg-slate-50'>
      <div className='space-y-6'>
        {cartItems.map((elem) => (
          <CartCard key={elem.id} product={elem} />
        ))}
      </div>
    </div>
  )
}

export default CartScreen
