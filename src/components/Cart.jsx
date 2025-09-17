

import { useState } from 'react';
import { pizzaCart as initialCart } from '../pizzas.js';
import { clp } from '../utils/format';

const Cart = () => {

  const [cart, setCart] = useState(initialCart);


  const increment = (id) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    );
    setCart(newCart);
  };

  const decrement = (id) => {
    const newCart = cart
      .map((item) =>
        item.id === id ? { ...item, count: item.count - 1 } : item
      )
      .filter((item) => item.count > 0); 
    setCart(newCart);
  };


  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);

  return (
    <section className="container my-5">
      <div className="p-4 bg-light rounded-3 shadow">
        <h4 className="mb-4">Detalles del pedido:</h4>
        {cart.map((item) => (
          <div key={item.id} className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center">
              <img src={item.img} alt={item.name} style={{ width: 50, marginRight: 10 }} />
              <p className="mb-0 text-capitalize">{item.name}</p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="fw-bold">${clp(item.price * item.count)}</span>
              <button className="btn btn-sm btn-danger" onClick={() => decrement(item.id)}>-</button>
              <span className="fw-bold">{item.count}</span>
              <button className="btn btn-sm btn-primary" onClick={() => increment(item.id)}>+</button>
            </div>
          </div>
        ))}
        <hr />
        <h5 className="fw-bold">Total: ${clp(total)}</h5>
        <button className="btn btn-success">Ir a Pagar</button>
      </div>
    </section>
  );
};

export default Cart;